import { doc, getDoc, onSnapshot, setDoc, serverTimestamp } from 'firebase/firestore';
import { db, isFirebaseConfigured } from './firebase';
import { getEnvCollection } from './envNamespace';
import { clearAuthSession, getOrCreateDeviceId, loadLocalState, saveLocalState } from './storage';

// =============================================================================
// HỆ THỐNG HUY HIỆU "⭐" 4 CẤP ĐỘ MÀU & THEO DÕI LƯỢT XEM QUẢNG CÁO
// - Lv 1 (Đỏ): Tất cả Giáo viên thiện nguyện tự động có Lv 1, hoặc 1–99 lượt xem QC
// - Lv 2 (Xanh lá cây): Đủ 100 lượt xem quảng cáo (100–199)
// - Lv 3 (Vàng): Đủ 200 lượt xem quảng cáo (200–299)
// - Lv 4 (Bạc): Đủ 300+ lượt xem quảng cáo
// - Hạn mức ngầm: tối đa 10 video/ngày, mỗi lượt cách nhau trên 5 phút (300.000ms)
// =============================================================================

export const STAR_DAILY_AD_LIMIT = 10;
export const STAR_AD_COOLDOWN_MS = 5 * 60 * 1000 + 1000; // > 5 phút (5 phút 01 giây)

const STAR_BADGE_DOC_ID = 'nt_config_star_badges_v1';
const LOCAL_STAR_MAP_KEY = 'nt_star_badge_records_v1';

const DEVICE_SESSIONS_DOC_ID = 'nt_config_device_sessions_v1';
const LOCAL_DEVICE_SESSIONS_KEY = 'nt_device_sessions_map_v1';

let cachedStarMap = loadLocalState(LOCAL_STAR_MAP_KEY, {});
let sharedStarUnsub = null;
const starListeners = new Set();

function notifyStarListeners() {
  starListeners.forEach((cb) => {
    try {
      cb(cachedStarMap);
    } catch {}
  });
}

function getJstDateKey(nowMs = Date.now()) {
  const jstDate = new Date(nowMs + 9 * 60 * 60 * 1000);
  return jstDate.toISOString().slice(0, 10);
}

export function subscribeStarBadgeRecords(callback) {
  starListeners.add(callback);
  callback(cachedStarMap);

  if (!sharedStarUnsub && isFirebaseConfigured && db) {
    const docRef = doc(db, getEnvCollection('systemConfigs'), STAR_BADGE_DOC_ID);
    sharedStarUnsub = onSnapshot(
      docRef,
      (snap) => {
        if (!snap.exists()) return;
        const data = snap.data() || {};
        const incoming = data.byUser && typeof data.byUser === 'object' ? data.byUser : {};
        cachedStarMap = { ...cachedStarMap, ...incoming };
        saveLocalState(LOCAL_STAR_MAP_KEY, cachedStarMap);
        notifyStarListeners();
      },
      (err) => console.warn('[StarBadge] subscribe:', err?.code || err?.message)
    );
  }

  return () => {
    starListeners.delete(callback);
    if (starListeners.size === 0 && sharedStarUnsub) {
      sharedStarUnsub();
      sharedStarUnsub = null;
    }
  };
}

export function getUserAdRecord(starMap, userId) {
  const raw = (starMap && userId && starMap[userId]) || {};
  const todayKey = getJstDateKey();
  const totalViews = Math.max(0, Number(raw.totalViews) || 0);
  const dailyViews = raw.dailyDate === todayKey ? Math.max(0, Number(raw.dailyViews) || 0) : 0;
  const lastCompletedAt = typeof raw.lastCompletedAt === 'number' ? raw.lastCompletedAt : 0;
  return {
    totalViews,
    dailyDate: todayKey,
    dailyViews,
    lastCompletedAt,
    updatedAt: raw.updatedAt || 0
  };
}

export function computeUserStarBadge(user, starMap) {
  if (!user) {
    return { level: 0, colorKey: 'none', labelVi: 'Chưa có', totalViews: 0, dailyViews: 0 };
  }
  const rec = getUserAdRecord(starMap, user.id);
  const totalViews = rec.totalViews;
  const isVolunteerTeacher = user.memberType === 'teacher';

  let level = 0;
  if (totalViews >= 300) {
    level = 4; // Bạc
  } else if (totalViews >= 200) {
    level = 3; // Vàng
  } else if (totalViews >= 100) {
    level = 2; // Xanh lá cây
  } else if (totalViews >= 1 || isVolunteerTeacher) {
    level = 1; // Đỏ (tất cả Giáo viên thiện nguyện tự động có Lv 1)
  }

  const metaByLevel = {
    0: {
      level: 0,
      colorKey: 'none',
      labelVi: 'Chưa nhận sao',
      pillClass: 'bg-slate-100 text-slate-600 border-slate-200',
      starTintStyle: {},
      hubClass: 'bg-gradient-to-br from-amber-300/65 via-yellow-300/65 to-orange-300/65 border-amber-200/80'
    },
    1: {
      level: 1,
      colorKey: 'red',
      labelVi: 'Cấp 1 • Sao Đỏ',
      pillClass: 'bg-rose-50 text-rose-700 border-rose-300',
      starTintStyle: { filter: 'hue-rotate(-42deg) saturate(2.3) brightness(0.95)' },
      hubClass: 'bg-gradient-to-br from-rose-500/75 via-red-500/75 to-rose-600/75 border-rose-200'
    },
    2: {
      level: 2,
      colorKey: 'green',
      labelVi: 'Cấp 2 • Sao Xanh lá',
      pillClass: 'bg-emerald-50 text-emerald-700 border-emerald-300',
      starTintStyle: { filter: 'hue-rotate(88deg) saturate(1.7) brightness(0.96)' },
      hubClass: 'bg-gradient-to-br from-emerald-500/75 via-green-500/75 to-teal-600/75 border-emerald-200'
    },
    3: {
      level: 3,
      colorKey: 'gold',
      labelVi: 'Cấp 3 • Sao Vàng',
      pillClass: 'bg-amber-50 text-amber-800 border-amber-300',
      starTintStyle: { filter: 'saturate(1.45) brightness(1.04)' },
      hubClass: 'bg-gradient-to-br from-amber-400/80 via-yellow-400/80 to-orange-400/80 border-amber-200'
    },
    4: {
      level: 4,
      colorKey: 'silver',
      labelVi: 'Cấp 4 • Sao Bạc',
      pillClass: 'bg-slate-100 text-slate-800 border-slate-300',
      starTintStyle: { filter: 'grayscale(1) brightness(1.22) contrast(1.15)' },
      hubClass: 'bg-gradient-to-br from-slate-300/85 via-zinc-200/85 to-slate-400/85 border-white'
    }
  };

  return {
    ...metaByLevel[level],
    totalViews,
    dailyViews: rec.dailyViews,
    lastCompletedAt: rec.lastCompletedAt
  };
}

export function getAdCooldownRemainingMs(starMap, userId, nowMs = Date.now()) {
  const rec = getUserAdRecord(starMap, userId);
  if (rec.dailyViews >= STAR_DAILY_AD_LIMIT) {
    // Hết hạn mức 10 video trong ngày -> khóa đến sang ngày mới (JST)
    const jstNow = new Date(nowMs + 9 * 60 * 60 * 1000);
    const nextJstMidnightUtcMs =
      Date.UTC(jstNow.getUTCFullYear(), jstNow.getUTCMonth(), jstNow.getUTCDate() + 1, 0, 0, 0) -
      9 * 60 * 60 * 1000;
    return Math.max(60_000, nextJstMidnightUtcMs - nowMs);
  }
  if (rec.lastCompletedAt > 0) {
    const elapsed = nowMs - rec.lastCompletedAt;
    if (elapsed < STAR_AD_COOLDOWN_MS) {
      return STAR_AD_COOLDOWN_MS - elapsed;
    }
  }
  return 0;
}

export async function recordCompletedAdView(user) {
  if (!user?.id) return null;
  const nowMs = Date.now();
  const current = getUserAdRecord(cachedStarMap, user.id);

  // Kiểm tra điều kiện hợp lệ (tối đa 10/ngày, cách nhau > 5 phút)
  if (current.dailyViews >= STAR_DAILY_AD_LIMIT) return current;
  if (current.lastCompletedAt > 0 && nowMs - current.lastCompletedAt < STAR_AD_COOLDOWN_MS) {
    return current;
  }

  const nextRecord = {
    userId: user.id,
    userName: user.name || '',
    username: user.username || '',
    totalViews: current.totalViews + 1,
    dailyDate: getJstDateKey(nowMs),
    dailyViews: current.dailyViews + 1,
    lastCompletedAt: nowMs,
    updatedAt: nowMs
  };

  cachedStarMap = { ...cachedStarMap, [user.id]: nextRecord };
  saveLocalState(LOCAL_STAR_MAP_KEY, cachedStarMap);
  notifyStarListeners();

  if (isFirebaseConfigured && db) {
    try {
      const docRef = doc(db, getEnvCollection('systemConfigs'), STAR_BADGE_DOC_ID);
      await setDoc(
        docRef,
        {
          byUser: { [user.id]: nextRecord },
          updatedAt: serverTimestamp()
        },
        { merge: true }
      );
    } catch (err) {
      console.warn('[StarBadge] recordCompletedAdView:', err?.code || err?.message);
    }
  }

  return nextRecord;
}

// =============================================================================
// GIỚI HẠN ĐĂNG NHẬP TỐI ĐA 2 THIẾT BỊ / TÀI KHOẢN
// Khi đăng nhập thêm ở thiết bị thứ 3 -> tự động đẩy thiết bị thứ 1 đăng xuất
// =============================================================================
function detectCompactDeviceOs() {
  if (typeof navigator === 'undefined') return 'Web';
  const ua = navigator.userAgent || '';
  if (/iPhone|iPad|iPod/i.test(ua)) return 'iOS';
  if (/Android/i.test(ua)) return 'Android';
  return 'PC';
}

export async function registerActiveDeviceSession(userId) {
  if (!userId || !isFirebaseConfigured || !db) return;
  const deviceId = getOrCreateDeviceId();
  const docRef = doc(db, getEnvCollection('systemConfigs'), DEVICE_SESSIONS_DOC_ID);

  try {
    const snap = await getDoc(docRef);
    const data = snap.exists() ? snap.data() || {} : {};
    const byUser = data.byUser && typeof data.byUser === 'object' ? data.byUser : {};
    const prevList = Array.isArray(byUser[userId]) ? byUser[userId] : [];

    // Nếu thiết bị này đã nằm trong danh sách 2 thiết bị hiện hành -> chỉ cập nhật dấu thời gian
    const alreadyActive = prevList.some((s) => s && s.deviceId === deviceId);
    let nextSessions;
    if (alreadyActive) {
      nextSessions = prevList.map((s) =>
        s && s.deviceId === deviceId ? { ...s, lastSeenAt: Date.now() } : s
      );
    } else {
      // Thêm thiết bị mới và giữ đúng 2 thiết bị gần nhất -> thiết bị thứ 1 tự động bị loại
      nextSessions = [
        ...prevList.filter((s) => s && s.deviceId),
        {
          deviceId,
          deviceOs: detectCompactDeviceOs(),
          loginAt: Date.now(),
          lastSeenAt: Date.now()
        }
      ].slice(-2);
    }

    const localCache = loadLocalState(LOCAL_DEVICE_SESSIONS_KEY, {});
    saveLocalState(LOCAL_DEVICE_SESSIONS_KEY, { ...localCache, [userId]: nextSessions });

    await setDoc(
      docRef,
      {
        byUser: { [userId]: nextSessions },
        updatedAt: serverTimestamp()
      },
      { merge: true }
    );
  } catch (err) {
    console.warn('[DeviceLimit] registerActiveDeviceSession:', err?.code || err?.message);
  }
}

export function subscribeTwoDeviceEnforcement(userId, onEvicted) {
  if (!userId || !isFirebaseConfigured || !db) return () => {};
  const deviceId = getOrCreateDeviceId();
  let registeredDone = false;
  let evictedTriggered = false;

  registerActiveDeviceSession(userId).finally(() => {
    registeredDone = true;
  });

  const docRef = doc(db, getEnvCollection('systemConfigs'), DEVICE_SESSIONS_DOC_ID);
  const unsub = onSnapshot(
    docRef,
    (snap) => {
      if (!registeredDone || evictedTriggered || !snap.exists()) return;
      const data = snap.data() || {};
      const byUser = data.byUser && typeof data.byUser === 'object' ? data.byUser : {};
      const list = Array.isArray(byUser[userId]) ? byUser[userId] : null;
      if (!list || list.length === 0) return;

      const stillAllowed = list.some((s) => s && s.deviceId === deviceId);
      if (!stillAllowed) {
        evictedTriggered = true;
        clearAuthSession();
        if (typeof onEvicted === 'function') {
          onEvicted();
        }
      }
    },
    (err) => console.warn('[DeviceLimit] subscribe:', err?.code || err?.message)
  );

  return () => {
    unsub();
  };
}
