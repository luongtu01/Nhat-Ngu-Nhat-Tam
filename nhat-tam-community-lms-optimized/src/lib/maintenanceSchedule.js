import { doc, getDoc } from 'firebase/firestore';
import { PRIMARY_SUPER_ADMIN_USERNAME } from './constants';
import { INITIAL_USERS } from '../data/initialData';
import { db, isFirebaseConfigured } from './firebase';
import { getEnvCollection } from './envNamespace';
import { clearAuthSession, hashPassword, legacyPlainHash, loadAuthSessionMeta, saveAuthSession } from './storage';

// Lịch bảo trì tự động hằng ngày theo Giờ Nhật Bản (JST = UTC+9):
// Từ 00:00:00 đến 03:59:59 JST; từ 04:00:00 JST trở đi mở lại bình thường.
export const MAINTENANCE_START_HOUR = 0;
export const MAINTENANCE_START_MINUTE = 0;
export const MAINTENANCE_END_HOUR = 4;
export const MAINTENANCE_END_MINUTE = 0;

const JST_OFFSET_MS = 9 * 60 * 60 * 1000;
const END_SECONDS = MAINTENANCE_END_HOUR * 3600 + MAINTENANCE_END_MINUTE * 60; // 14400s (04:00:00)

function pad2(num) {
  return String(Math.max(0, Math.floor(num))).padStart(2, '0');
}

export function getJstParts(nowMs = Date.now()) {
  const jstDate = new Date(nowMs + JST_OFFSET_MS);
  const hours = jstDate.getUTCHours();
  const minutes = jstDate.getUTCMinutes();
  const seconds = jstDate.getUTCSeconds();
  return {
    hours,
    minutes,
    seconds,
    formattedTime: `${pad2(hours)}:${pad2(minutes)}:${pad2(seconds)}`
  };
}

export function getMaintenanceState(nowMs = Date.now()) {
  const jst = getJstParts(nowMs);
  const isMaintenance = jst.hours >= MAINTENANCE_START_HOUR && jst.hours < MAINTENANCE_END_HOUR;

  let remainingSeconds = 0;
  if (isMaintenance) {
    const secOfDay = jst.hours * 3600 + jst.minutes * 60 + jst.seconds;
    remainingSeconds = Math.max(0, END_SECONDS - secOfDay);
  }

  const cHours = Math.floor(remainingSeconds / 3600);
  const cMinutes = Math.floor((remainingSeconds % 3600) / 60);
  const cSeconds = remainingSeconds % 60;

  return {
    isMaintenance,
    isApproachingMaintenance: jst.hours === 23 && jst.minutes >= 58,
    remainingSeconds,
    countdown: {
      hours: pad2(cHours),
      minutes: pad2(cMinutes),
      seconds: pad2(cSeconds),
      formatted: `${pad2(cHours)}:${pad2(cMinutes)}:${pad2(cSeconds)}`
    },
    jstTimeFormatted: jst.formattedTime,
    windowLabel: '00:00 – 03:59:59 (JST)'
  };
}

// Tính mốc thời gian (UTC ms) của lần bắt đầu bảo trì 00:00:00 JST gần nhất <= nowMs
export function getLastMaintenanceStartMs(nowMs = Date.now()) {
  const jstDate = new Date(nowMs + JST_OFFSET_MS);
  const y = jstDate.getUTCFullYear();
  const m = jstDate.getUTCMonth();
  const d = jstDate.getUTCDate();
  return Date.UTC(y, m, d, MAINTENANCE_START_HOUR, MAINTENANCE_START_MINUTE, 0, 0) - JST_OFFSET_MS;
}

// Kiểm tra xem tài khoản có phải ID gốc luongtu1st không
export function isMaintenanceExemptSession(sessionUid) {
  if (!sessionUid) return false;
  if (sessionUid === 'u_super_admin') return true;
  if (typeof localStorage === 'undefined') return false;

  try {
    for (let i = 0; i < localStorage.length; i += 1) {
      const k = localStorage.key(i);
      if (!k || !k.includes('nt_users_v8')) continue;
      const raw = localStorage.getItem(k);
      if (!raw) continue;
      const list = JSON.parse(raw);
      if (!Array.isArray(list)) continue;
      const matched = list.find((u) => u && u.id === sessionUid);
      if (matched) {
        const uname = String(matched.username || '').trim().toLowerCase();
        if (uname === PRIMARY_SUPER_ADMIN_USERNAME) return true;
      }
    }
  } catch {
    // Bỏ qua lỗi đọc storage
  }
  return false;
}

/**
 * Quy tắc đăng xuất bắt buộc khi đến giờ bảo trì (00:00:00 JST):
 * 1. MỌI phiên đăng nhập tạo TRƯỚC mốc 00:00:00 JST hôm nay (loggedInAt < lastCutoffMs)
 *    đều BẮT BUỘC đăng xuất — áp dụng cho TẤT CẢ user (kể cả ID: luongtu1st!).
 * 2. Trong khung giờ bảo trì (00:00:00 – 03:59:59 JST):
 *    - Chỉ duy nhất ID: luongtu1st đã chủ động đăng nhập LẠI sau 00:00:00 JST mới được phép hoạt động.
 *    - Mọi tài khoản khác đều bắt buộc đăng xuất.
 */
export function isSessionExpiredByMaintenance(sessionMeta, nowMs = Date.now()) {
  if (!sessionMeta?.userId) return false;
  const lastCutoffMs = getLastMaintenanceStartMs(nowMs);
  const loggedInAt = typeof sessionMeta.loggedInAt === 'number' ? sessionMeta.loggedInAt : 0;

  if (loggedInAt < lastCutoffMs) {
    return true;
  }

  const maint = getMaintenanceState(nowMs);
  if (maint.isMaintenance) {
    return !isMaintenanceExemptSession(sessionMeta.userId);
  }

  return false;
}

export function enforceMaintenanceLogoutSync(nowMs = Date.now()) {
  const meta = loadAuthSessionMeta();
  const uid = meta?.userId || null;
  if (!uid) return { loggedOut: false, previousUid: null, activeUid: null };

  if (isSessionExpiredByMaintenance(meta, nowMs)) {
    clearAuthSession();
    return { loggedOut: true, previousUid: uid, activeUid: null };
  }
  return { loggedOut: false, previousUid: null, activeUid: uid };
}

// Cho phép duy nhất tài khoản ID: luongtu1st đăng nhập trong khung giờ bảo trì
export async function loginMaintenanceSuperAdmin(usernameInput, passwordInput) {
  const cleanUser = String(usernameInput || '').trim().toLowerCase();
  const cleanPass = String(passwordInput || '').trim();

  if (cleanUser !== PRIMARY_SUPER_ADMIN_USERNAME || !cleanPass) {
    return { ok: false, reason: 'not_allowed' };
  }

  let targetAdmin = INITIAL_USERS.find(
    (u) => String(u.username || '').trim().toLowerCase() === PRIMARY_SUPER_ADMIN_USERNAME
  );

  if (isFirebaseConfigured && db) {
    try {
      const snap = await getDoc(doc(db, getEnvCollection('users'), 'u_super_admin'));
      if (snap.exists()) {
        targetAdmin = { ...targetAdmin, ...snap.data(), id: snap.id };
      }
    } catch {
      // Fallback sang dữ liệu cục bộ nếu mạng yếu
    }
  }

  if (typeof localStorage !== 'undefined') {
    try {
      const raw = localStorage.getItem('nt_users_v8');
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) {
          const localAdmin = parsed.find(
            (u) => u && String(u.username || '').trim().toLowerCase() === PRIMARY_SUPER_ADMIN_USERNAME
          );
          if (localAdmin?.passwordHash && (!targetAdmin || !isFirebaseConfigured)) {
            targetAdmin = { ...targetAdmin, ...localAdmin };
          }
        }
      }
    } catch {
      // Bỏ qua
    }
  }

  if (!targetAdmin) return { ok: false, reason: 'invalid' };

  const hashed = await hashPassword(cleanPass);
  const plainB64 = legacyPlainHash(cleanPass);
  const isMatch =
    (targetAdmin.passwordHash && targetAdmin.passwordHash === hashed) ||
    (targetAdmin.fallbackPlainB64 && targetAdmin.fallbackPlainB64 === plainB64);

  if (!isMatch) {
    return { ok: false, reason: 'wrong_password' };
  }

  const adminUid = targetAdmin.id || 'u_super_admin';
  saveAuthSession(adminUid, true);
  return { ok: true, userId: adminUid };
}
