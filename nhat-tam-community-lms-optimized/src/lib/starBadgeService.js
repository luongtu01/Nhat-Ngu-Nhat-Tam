import {
  collection,
  doc,
  getDoc,
  getDocs,
  limit,
  onSnapshot,
  query,
  setDoc,
  serverTimestamp
} from 'firebase/firestore';
import { db, isFirebaseConfigured } from './firebase';
import { getEnvCollection } from './envNamespace';
import {
  clearAuthSession,
  getOrCreateDeviceId,
  loadAuthSession,
  loadLocalState,
  saveLocalState
} from './storage';

export const STAR_DAILY_AD_LIMIT = 10;
export const STAR_AD_COOLDOWN_MS = 5 * 60 * 1000 + 1000;

const LEGACY_STAR_BADGE_DOC_ID = 'nt_config_star_badges_v1';
const LOCAL_STAR_MAP_KEY = 'nt_star_badge_records_v1';
const LOCAL_STAR_FETCHED_AT_KEY = 'nt_star_badge_fetched_at_v2';
const STAR_SELF_TTL_MS = 15 * 60 * 1000;
const STAR_ALL_TTL_MS = 2 * 60 * 1000;
const LOCAL_DEVICE_SESSIONS_KEY = 'nt_device_sessions_map_v1';

let cachedStarMap = loadLocalState(LOCAL_STAR_MAP_KEY, {});
if (!cachedStarMap || typeof cachedStarMap !== 'object' || Array.isArray(cachedStarMap)) {
  cachedStarMap = {};
}
const lastSelfFetchMap = {};
let lastAllFetchAt = 0;
const legacyMigratedUsers = new Set();
const starListeners = new Set();

function notifyStarListeners() {
  starListeners.forEach((cb) => {
    try {
      cb(cachedStarMap);
    } catch {}
  });
}

function mergeStarRecords(incomingMap) {
  if (!incomingMap || typeof incomingMap !== 'object') return;
  let changed = false;
  const next = { ...cachedStarMap };
  Object.entries(incomingMap).forEach(([uid, rec]) => {
    if (!uid || !rec || typeof rec !== 'object') return;
    const prev = next[uid];
    const prevViews = Number(prev?.totalViews) || 0;
    const incViews = Number(rec.totalViews) || 0;
    const prevUpdated = Number(prev?.updatedAt) || 0;
    const incUpdated = Number(rec.updatedAt) || 0;
    if (!prev || incViews > prevViews || incUpdated > prevUpdated) {
      next[uid] = { ...(prev || {}), ...rec };
      changed = true;
    }
  });
  if (changed) {
    cachedStarMap = next;
    saveLocalState(LOCAL_STAR_MAP_KEY, cachedStarMap);
    notifyStarListeners();
  }
}

function getJstDateKey(nowMs = Date.now()) {
  const jstDate = new Date(nowMs + 9 * 60 * 60 * 1000);
  return jstDate.toISOString().slice(0, 10);
}

export async function fetchSingleUserStarBadge(userId, { force = false } = {}) {
  if (!userId || !isFirebaseConfigured || !db) return cachedStarMap[userId] || null;
  const now = Date.now();
  if (!force && lastSelfFetchMap[userId] && now - lastSelfFetchMap[userId] < STAR_SELF_TTL_MS) {
    return cachedStarMap[userId] || null;
  }
  lastSelfFetchMap[userId] = now;

  try {
    const snap = await getDoc(doc(db, getEnvCollection('starBadges'), userId));
    if (snap.exists()) {
      mergeStarRecords({ [userId]: snap.data() });
      return cachedStarMap[userId] || null;
    }
    if (!legacyMigratedUsers.has(userId)) {
      legacyMigratedUsers.add(userId);
      const legacySnap = await getDoc(doc(db, getEnvCollection('systemConfigs'), LEGACY_STAR_BADGE_DOC_ID));
      if (legacySnap.exists()) {
        const byUser = legacySnap.data()?.byUser || {};
        if (byUser[userId]) {
          mergeStarRecords({ [userId]: byUser[userId] });
        }
      }
    }
  } catch (err) {
    console.warn('[StarBadge] fetchSingle:', err?.code || err?.message);
  }
  return cachedStarMap[userId] || null;
}

export async function fetchAllStarBadgesForAdmin({ force = false } = {}) {
  if (!isFirebaseConfigured || !db) return cachedStarMap;
  const now = Date.now();
  if (!force && lastAllFetchAt > 0 && now - lastAllFetchAt < STAR_ALL_TTL_MS) {
    return cachedStarMap;
  }
  lastAllFetchAt = now;

  try {
    const [newSnap, legacySnap] = await Promise.all([
      getDocs(query(collection(db, getEnvCollection('starBadges')), limit(400))).catch(() => null),
      getDoc(doc(db, getEnvCollection('systemConfigs'), LEGACY_STAR_BADGE_DOC_ID)).catch(() => null)
    ]);
    const combined = {};
    if (legacySnap?.exists()) {
      const byUser = legacySnap.data()?.byUser || {};
      Object.assign(combined, byUser);
    }
    if (newSnap && !newSnap.empty) {
      newSnap.docs.forEach((d) => {
        const rec = d.data() || {};
        const prev = combined[d.id];
        if (!prev || (Number(rec.totalViews) || 0) >= (Number(prev.totalViews) || 0)) {
          combined[d.id] = rec;
        }
      });
    }
    mergeStarRecords(combined);
    saveLocalState(LOCAL_STAR_FETCHED_AT_KEY, now);
  } catch (err) {
    console.warn('[StarBadge] fetchAllForAdmin:', err?.code || err?.message);
  }
  return cachedStarMap;
}

export function subscribeStarBadgeRecords(callback, options = {}) {
  starListeners.add(callback);
  callback(cachedStarMap);

  if (options?.includeAll) {
    fetchAllStarBadgesForAdmin({ force: Boolean(options.force) });
  } else {
    const uid = options?.targetUserId || loadAuthSession();
    if (uid) {
      fetchSingleUserStarBadge(uid, { force: Boolean(options?.force) });
    }
  }

  return () => {
    starListeners.delete(callback);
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
    level = 4;
  } else if (totalViews >= 200) {
    level = 3;
  } else if (totalViews >= 100) {
    level = 2;
  } else if (totalViews >= 1 || isVolunteerTeacher) {
    level = 1;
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
      await setDoc(
        doc(db, getEnvCollection('starBadges'), user.id),
        { ...nextRecord, serverUpdatedAt: serverTimestamp() },
        { merge: true }
      );
    } catch {
      try {
        await setDoc(
          doc(db, getEnvCollection('systemConfigs'), LEGACY_STAR_BADGE_DOC_ID),
          { byUser: { [user.id]: nextRecord }, updatedAt: serverTimestamp() },
          { merge: true }
        );
      } catch (e2) {
        console.warn('[StarBadge] recordCompletedAdView:', e2?.code || e2?.message);
      }
    }
  }

  return nextRecord;
}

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
  const userSessionRef = doc(db, getEnvCollection('deviceSessions'), userId);

  try {
    const snap = await getDoc(userSessionRef);
    const data = snap.exists() ? snap.data() || {} : {};
    const prevList = Array.isArray(data.sessions) ? data.sessions : [];

    const alreadyActive = prevList.some((s) => s && s.deviceId === deviceId);
    if (alreadyActive) {
      const existing = prevList.find((s) => s && s.deviceId === deviceId);
      if (existing && Date.now() - (Number(existing.lastSeenAt) || 0) < 10 * 60 * 1000) {
        return;
      }
    }

    const nextSessions = alreadyActive
      ? prevList.map((s) =>
          s && s.deviceId === deviceId ? { ...s, lastSeenAt: Date.now() } : s
        )
      : [
          ...prevList.filter((s) => s && s.deviceId),
          {
            deviceId,
            deviceOs: detectCompactDeviceOs(),
            loginAt: Date.now(),
            lastSeenAt: Date.now()
          }
        ].slice(-2);

    const localCache = loadLocalState(LOCAL_DEVICE_SESSIONS_KEY, {});
    saveLocalState(LOCAL_DEVICE_SESSIONS_KEY, { ...localCache, [userId]: nextSessions });

    await setDoc(
      userSessionRef,
      {
        userId,
        sessions: nextSessions,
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

  const userSessionRef = doc(db, getEnvCollection('deviceSessions'), userId);
  const unsub = onSnapshot(
    userSessionRef,
    (snap) => {
      if (!registeredDone || evictedTriggered || !snap.exists()) return;
      const data = snap.data() || {};
      const list = Array.isArray(data.sessions) ? data.sessions : null;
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
