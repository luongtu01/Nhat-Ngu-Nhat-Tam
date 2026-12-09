import {
  collection,
  doc,
  setDoc,
  query,
  limit,
  onSnapshot,
  serverTimestamp
} from 'firebase/firestore';
import { db, isFirebaseConfigured } from './firebase';
import { getEnvCollection, getEnvDbName, getEnvStorageKey } from './envNamespace';

const IDB_NAME = 'nhat_tam_profiles_db_v1';
const IDB_STORE = 'profiles';
const LS_PROFILE_MAP_KEY = 'nt_profiles_persistent_v14';

// ===================== LAYER 1: INDEXEDDB (LƯU BỀN VỮNG TRÊN iOS & ANDROID) =====================
function openProfileDb() {
  return new Promise((resolve, reject) => {
    if (typeof indexedDB === 'undefined') {
      reject(new Error('IndexedDB unavailable'));
      return;
    }
    const req = indexedDB.open(getEnvDbName(IDB_NAME), 1);
    req.onupgradeneeded = () => {
      const database = req.result;
      if (!database.objectStoreNames.contains(IDB_STORE)) {
        database.createObjectStore(IDB_STORE, { keyPath: 'userId' });
      }
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error || new Error('IndexedDB open error'));
  });
}

export async function saveProfileToIndexedDb(record) {
  if (!record?.userId) return false;
  try {
    const database = await openProfileDb();
    await new Promise((resolve, reject) => {
      const tx = database.transaction(IDB_STORE, 'readwrite');
      tx.objectStore(IDB_STORE).put(record);
      tx.oncomplete = () => resolve(true);
      tx.onerror = () => reject(tx.error);
    });
    database.close();
    return true;
  } catch {
    return false;
  }
}

export async function loadAllProfilesFromIndexedDb() {
  try {
    const database = await openProfileDb();
    const rows = await new Promise((resolve, reject) => {
      const tx = database.transaction(IDB_STORE, 'readonly');
      const req = tx.objectStore(IDB_STORE).getAll();
      req.onsuccess = () => resolve(Array.isArray(req.result) ? req.result : []);
      req.onerror = () => reject(req.error);
    });
    database.close();
    const map = {};
    rows.forEach((row) => {
      if (row && row.userId) {
        map[row.userId] = row;
      }
    });
    return map;
  } catch {
    return {};
  }
}

// ===================== LAYER 2: LOCALSTORAGE SYNC CACHE =====================
export function loadProfileMapFromLocal() {
  try {
    const raw = localStorage.getItem(getEnvStorageKey(LS_PROFILE_MAP_KEY));
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === 'object' ? parsed : {};
  } catch {
    return {};
  }
}

export function saveProfileToLocalMap(record) {
  if (!record?.userId) return;
  try {
    const map = loadProfileMapFromLocal();
    map[record.userId] = record;
    localStorage.setItem(getEnvStorageKey(LS_PROFILE_MAP_KEY), JSON.stringify(map));
  } catch {
    try {
      localStorage.setItem(getEnvStorageKey(LS_PROFILE_MAP_KEY), JSON.stringify({ [record.userId]: record }));
    } catch {}
  }
}


// Ghi gộp nhiều hồ sơ cá nhân trong 1 giao dịch IndexedDB duy nhất (chống giật lag khi nhiều user truy cập đồng thời)
export async function saveProfilesBatchToCache(records = []) {
  const valid = (Array.isArray(records) ? records : []).filter((r) => r && r.userId);
  if (valid.length === 0) return;

  try {
    const map = loadProfileMapFromLocal();
    valid.forEach((rec) => {
      map[rec.userId] = rec;
    });
    localStorage.setItem(getEnvStorageKey(LS_PROFILE_MAP_KEY), JSON.stringify(map));
  } catch {
    // Bỏ qua nếu vượt quota localStorage
  }

  try {
    const database = await openProfileDb();
    await new Promise((resolve, reject) => {
      const tx = database.transaction(IDB_STORE, 'readwrite');
      const store = tx.objectStore(IDB_STORE);
      valid.forEach((rec) => store.put(rec));
      tx.oncomplete = () => resolve(true);
      tx.onerror = () => reject(tx.error);
    });
    database.close();
  } catch {
    // Bỏ qua nếu IndexedDB tạm bị khóa
  }
}

// ===================== LAYER 3: FIRESTORE CLOUD PERMANENT STORAGE =====================
// Lưu đồng thời vào cả `users/{userId}` VÀ `profiles/{userId}` để thông tin cá nhân của user
// (Tên hiển thị, Giới tính, Giới thiệu bản thân, Mục tiêu học tập) tồn tại vĩnh viễn trên mọi thiết bị
// cho tới khi chính user cập nhật mới hoặc tự thay đổi.
export async function persistProfilePermanently(fullUser, profilePatch) {
  if (!fullUser?.id) {
    return { ok: false, cloudSaved: false, error: 'Thiếu thông tin tài khoản.' };
  }

  const nowMs =
    typeof profilePatch.profileUpdatedAt === 'number' && profilePatch.profileUpdatedAt > 0
      ? profilePatch.profileUpdatedAt
      : Date.now();

  const cleanName = String(profilePatch.name ?? fullUser.name ?? '').trim();
  const cleanGender = String(profilePatch.gender ?? fullUser.gender ?? 'Khác').trim() || 'Khác';
  const cleanBio = String(profilePatch.bio ?? fullUser.bio ?? '').trim();
  const cleanStudyGoal = String(profilePatch.studyGoal ?? fullUser.studyGoal ?? '').trim();
  const hasPasswordChange = typeof profilePatch.passwordHash === 'string' && profilePatch.passwordHash.length > 0;
  const nextPasswordHash = hasPasswordChange ? profilePatch.passwordHash : (fullUser.passwordHash || '');
  const nextFallbackPlain = hasPasswordChange ? '' : (fullUser.fallbackPlainB64 || '');
  const nextPasswordUpdatedAt = hasPasswordChange
    ? (profilePatch.passwordUpdatedAt || nowMs)
    : (typeof fullUser.passwordUpdatedAt === 'number' ? fullUser.passwordUpdatedAt : 0);

  const record = {
    userId: fullUser.id,
    username: fullUser.username || '',
    name: cleanName,
    gender: cleanGender,
    bio: cleanBio,
    studyGoal: cleanStudyGoal,
    ...(nextPasswordHash ? { passwordHash: nextPasswordHash, fallbackPlainB64: nextFallbackPlain, passwordUpdatedAt: nextPasswordUpdatedAt } : {}),
    profileUpdatedAt: nowMs
  };

  // 1. Lưu ngay vào localStorage + IndexedDB trên máy (iOS & Android)
  saveProfileToLocalMap(record);
  await saveProfileToIndexedDb(record);

  if (!isFirebaseConfigured || !db) {
    return { ok: true, cloudSaved: false, record };
  }

  let userDocSaved = false;
  let profileDocSaved = false;
  let lastError = null;

  // 2a. Ghi vào `users/{userId}` kèm đầy đủ định danh
  try {
    await setDoc(
      doc(db, getEnvCollection('users'), fullUser.id),
      {
        ...fullUser,
        name: cleanName,
        gender: cleanGender,
        bio: cleanBio,
        studyGoal: cleanStudyGoal,
        ...(nextPasswordHash ? { passwordHash: nextPasswordHash, fallbackPlainB64: nextFallbackPlain, passwordUpdatedAt: nextPasswordUpdatedAt } : {}),
        profileCompleted: true,
        profileUpdatedAt: nowMs,
        updatedAt: serverTimestamp()
      },
      { merge: true }
    );
    userDocSaved = true;
  } catch (err) {
    lastError = err;
    console.error('[Profile] Lỗi lưu users/{id}:', err);
  }

  // 2b. Ghi vào collection chuyên biệt `profiles/{userId}`
  try {
    await setDoc(
      doc(db, getEnvCollection('profiles'), fullUser.id),
      {
        userId: fullUser.id,
        username: fullUser.username || '',
        name: cleanName,
        gender: cleanGender,
        bio: cleanBio,
        studyGoal: cleanStudyGoal,
        ...(nextPasswordHash ? { passwordHash: nextPasswordHash, fallbackPlainB64: nextFallbackPlain, passwordUpdatedAt: nextPasswordUpdatedAt } : {}),
        profileUpdatedAt: nowMs,
        updatedAt: serverTimestamp()
      },
      { merge: true }
    );
    profileDocSaved = true;
  } catch (err) {
    if (!lastError) lastError = err;
    console.warn('[Profile] Fallback profiles/{id}:', err?.code || err);
  }

  const cloudSaved = userDocSaved || profileDocSaved;
  return {
    ok: true,
    cloudSaved,
    record,
    error: cloudSaved ? '' : (lastError?.message || 'Chưa đồng bộ được lên đám mây.')
  };
}

// Lắng nghe thông tin hồ sơ đã lưu của tất cả user theo thời gian thực
export function subscribeProfilesFromFirestore(callback) {
  if (!isFirebaseConfigured || !db) return () => {};
  const q = query(collection(db, getEnvCollection('profiles')), limit(500));
  return onSnapshot(
    q,
    (snap) => {
      const map = {};
      snap.docs.forEach((d) => {
        const data = d.data() || {};
        const uid = data.userId || d.id;
        map[uid] = {
          userId: uid,
          username: data.username || '',
          name: typeof data.name === 'string' ? data.name : '',
          gender: typeof data.gender === 'string' ? data.gender : 'Khác',
          bio: typeof data.bio === 'string' ? data.bio : '',
          studyGoal: typeof data.studyGoal === 'string' ? data.studyGoal : '',
          passwordHash: typeof data.passwordHash === 'string' ? data.passwordHash : '',
          fallbackPlainB64: typeof data.fallbackPlainB64 === 'string' ? data.fallbackPlainB64 : '',
          passwordUpdatedAt: typeof data.passwordUpdatedAt === 'number' ? data.passwordUpdatedAt : 0,
          profileUpdatedAt: typeof data.profileUpdatedAt === 'number' ? data.profileUpdatedAt : 0
        };
      });
      callback(map);
    },
    (err) => {
      console.warn('[Profile] subscribeProfiles fallback:', err?.code || err?.message);
    }
  );
}

// Hợp nhất thông tin hồ sơ (Tên hiển thị, Giới tính, Giới thiệu bản thân, Mục tiêu học tập) theo bản mới nhất
export function resolveBestProfile(user, profileMap) {
  if (!user) {
    return { name: '', gender: 'Khác', bio: '', studyGoal: '', profileUpdatedAt: 0 };
  }

  const byId = profileMap?.[user.id];
  const byUsername =
    !byId && user.username
      ? Object.values(profileMap || {}).find(
          (r) => r && r.username && r.username.toLowerCase() === user.username.toLowerCase()
        )
      : null;
  const cached = byId || byUsername || null;

  const userTs = typeof user.profileUpdatedAt === 'number' ? user.profileUpdatedAt : 0;
  const cachedTs = typeof cached?.profileUpdatedAt === 'number' ? cached.profileUpdatedAt : 0;

  const userPwTs = typeof user.passwordUpdatedAt === 'number' ? user.passwordUpdatedAt : 0;
  const cachedPwTs = typeof cached?.passwordUpdatedAt === 'number' ? cached.passwordUpdatedAt : 0;
  const useCachedPw = Boolean(cached?.passwordHash) && cachedPwTs > userPwTs;

  const resolvedPasswordFields = useCachedPw
    ? {
        passwordHash: cached.passwordHash,
        fallbackPlainB64: cached.fallbackPlainB64 || '',
        passwordUpdatedAt: cachedPwTs
      }
    : {
        passwordHash: user.passwordHash || cached?.passwordHash || '',
        fallbackPlainB64: user.passwordHash ? (user.fallbackPlainB64 || '') : (cached?.fallbackPlainB64 || ''),
        passwordUpdatedAt: Math.max(userPwTs, cachedPwTs)
      };

  if (cached && cachedTs > userTs) {
    return {
      name: cached.name || user.name || '',
      gender: cached.gender || user.gender || 'Khác',
      bio: typeof cached.bio === 'string' ? cached.bio : (user.bio || ''),
      studyGoal: typeof cached.studyGoal === 'string' ? cached.studyGoal : (user.studyGoal || ''),
      ...resolvedPasswordFields,
      profileUpdatedAt: cachedTs
    };
  }

  return {
    name: user.name || cached?.name || '',
    gender: user.gender || cached?.gender || 'Khác',
    bio: typeof user.bio === 'string' ? user.bio : (cached?.bio || ''),
    studyGoal: typeof user.studyGoal === 'string' ? user.studyGoal : (cached?.studyGoal || ''),
    ...resolvedPasswordFields,
    profileUpdatedAt: Math.max(userTs, cachedTs)
  };
}
