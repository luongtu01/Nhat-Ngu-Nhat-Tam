import { doc, getDoc } from 'firebase/firestore';
import { PRIMARY_SUPER_ADMIN_USERNAME } from './constants';
import { INITIAL_USERS } from '../data/initialData';
import { db, isFirebaseConfigured } from './firebase';
import { getEnvCollection } from './envNamespace';
import { hashPassword, saveAuthSession } from './storage';

// Lịch bảo trì tự động hằng ngày theo Giờ Nhật Bản (JST = UTC+9):
// Từ 23:30:00 đến 03:59:59 JST; từ 04:00:00 JST trở đi mở lại bình thường.
export const MAINTENANCE_START_HOUR = 23;
export const MAINTENANCE_START_MINUTE = 30;
export const MAINTENANCE_END_HOUR = 4;
export const MAINTENANCE_END_MINUTE = 0;

const JST_OFFSET_MS = 9 * 60 * 60 * 1000;
const DAY_SECONDS = 24 * 60 * 60;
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
  const isMaintenance =
    (jst.hours === MAINTENANCE_START_HOUR && jst.minutes >= MAINTENANCE_START_MINUTE) ||
    (jst.hours >= 0 && jst.hours < MAINTENANCE_END_HOUR);

  let remainingSeconds = 0;
  if (isMaintenance) {
    const secOfDay = jst.hours * 3600 + jst.minutes * 60 + jst.seconds;
    if (jst.hours === MAINTENANCE_START_HOUR) {
      remainingSeconds = (DAY_SECONDS - secOfDay) + END_SECONDS;
    } else {
      remainingSeconds = Math.max(0, END_SECONDS - secOfDay);
    }
  }

  const cHours = Math.floor(remainingSeconds / 3600);
  const cMinutes = Math.floor((remainingSeconds % 3600) / 60);
  const cSeconds = remainingSeconds % 60;

  return {
    isMaintenance,
    remainingSeconds,
    countdown: {
      hours: pad2(cHours),
      minutes: pad2(cMinutes),
      seconds: pad2(cSeconds),
      formatted: `${pad2(cHours)}:${pad2(cMinutes)}:${pad2(cSeconds)}`
    },
    jstTimeFormatted: jst.formattedTime,
    windowLabel: '23:30 – 04:00 (JST)'
  };
}


// Tính mốc thời gian (UTC ms) của lần bắt đầu bảo trì 23:30 JST gần nhất <= nowMs
export function getLastMaintenanceStartMs(nowMs = Date.now()) {
  const jstDate = new Date(nowMs + JST_OFFSET_MS);
  const y = jstDate.getUTCFullYear();
  const m = jstDate.getUTCMonth();
  const d = jstDate.getUTCDate();
  const h = jstDate.getUTCHours();
  const min = jstDate.getUTCMinutes();

  // Mốc 23:30:00 JST của ngày hiện tại (quy đổi về UTC ms)
  const todayCutoffUtcMs = Date.UTC(y, m, d, MAINTENANCE_START_HOUR, MAINTENANCE_START_MINUTE, 0, 0) - JST_OFFSET_MS;
  if (h > MAINTENANCE_START_HOUR || (h === MAINTENANCE_START_HOUR && min >= MAINTENANCE_START_MINUTE)) {
    return todayCutoffUtcMs;
  }
  // Nếu chưa tới 23:30 JST hôm nay -> lần bảo trì gần nhất bắt đầu lúc 23:30 JST hôm qua
  return todayCutoffUtcMs - DAY_SECONDS * 1000;
}

// Kiểm tra xem phiên đăng nhập có bị hết hạn do đã bước qua khung giờ bảo trì 23:30 JST hay không
export function isSessionExpiredByMaintenance(sessionMeta, nowMs = Date.now()) {
  if (!sessionMeta?.userId) return false;
  if (isMaintenanceExemptSession(sessionMeta.userId)) return false;
  const maint = getMaintenanceState(nowMs);
  if (maint.isMaintenance) return true;
  const lastCutoffMs = getLastMaintenanceStartMs(nowMs);
  const loggedInAt = typeof sessionMeta.loggedInAt === 'number' ? sessionMeta.loggedInAt : 0;
  return loggedInAt < lastCutoffMs;
}

// Kiểm tra xem phiên đăng nhập hiện tại có phải tài khoản gốc luongtu1st không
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

  // Ưu tiên lấy mật khẩu mới nhất của luongtu1st từ Firestore (nếu đã đổi mật khẩu)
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

  // Kiểm tra thêm trong localStorage nếu có bản mới hơn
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
  const plainB64 = 'plain_' + btoa(unescape(encodeURIComponent(cleanPass)));
  const isMatch =
    (targetAdmin.passwordHash && targetAdmin.passwordHash === hashed) ||
    (targetAdmin.fallbackPlainB64 && targetAdmin.fallbackPlainB64 === plainB64);

  if (!isMatch) {
    return { ok: false, reason: 'wrong_password' };
  }

  saveAuthSession(targetAdmin.id || 'u_super_admin', true);
  return { ok: true, userId: targetAdmin.id || 'u_super_admin' };
}
