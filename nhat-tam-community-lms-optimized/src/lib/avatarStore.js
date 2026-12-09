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

const IDB_NAME = 'nhat_tam_avatars_db_v1';
const IDB_STORE = 'avatars';
const LS_AVATAR_MAP_KEY = 'nt_avatars_persistent_v14';

// ===================== LAYER 1: INDEXEDDB (CHỐNG TRÀN 5MB TRÊN iOS & ANDROID) =====================
function openAvatarDb() {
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

export async function saveAvatarToIndexedDb(record) {
  if (!record?.userId) return false;
  try {
    const database = await openAvatarDb();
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

export async function loadAllAvatarsFromIndexedDb() {
  try {
    const database = await openAvatarDb();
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

// ===================== LAYER 2: LOCALSTORAGE SYNC CACHE (HIỂN THỊ TỨC THÌ 0ms) =====================
export function loadAvatarMapFromLocal() {
  try {
    const raw = localStorage.getItem(getEnvStorageKey(LS_AVATAR_MAP_KEY));
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === 'object' ? parsed : {};
  } catch {
    return {};
  }
}

export function saveAvatarToLocalMap(record) {
  if (!record?.userId) return;
  try {
    const map = loadAvatarMapFromLocal();
    map[record.userId] = record;
    localStorage.setItem(getEnvStorageKey(LS_AVATAR_MAP_KEY), JSON.stringify(map));
  } catch {
    // Nếu localStorage đầy trên thiết bị cũ, lưu riêng cho chính user đang thay đổi
    try {
      const single = { [record.userId]: record };
      localStorage.setItem(getEnvStorageKey(LS_AVATAR_MAP_KEY), JSON.stringify(single));
    } catch {
      // Đã có IndexedDB + Firestore đảm bảo
    }
  }
}


// Ghi gộp nhiều bản ghi Avatar trong 1 giao dịch IndexedDB duy nhất (chống đơ/giật khi 100+ user online cùng lúc)
export async function saveAvatarsBatchToCache(records = []) {
  const valid = (Array.isArray(records) ? records : []).filter((r) => r && r.userId);
  if (valid.length === 0) return;

  try {
    const map = loadAvatarMapFromLocal();
    valid.forEach((rec) => {
      map[rec.userId] = rec;
    });
    localStorage.setItem(getEnvStorageKey(LS_AVATAR_MAP_KEY), JSON.stringify(map));
  } catch {
    // Bỏ qua nếu vượt quota localStorage (đã có IndexedDB bên dưới)
  }

  try {
    const database = await openAvatarDb();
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
// Lưu đồng thời vào cả `users/{userId}` (đủ trường username & name) VÀ `avatars/{userId}`
export async function persistAvatarPermanently(fullUser, avatarUrl) {
  if (!fullUser?.id) return { ok: false, cloudSaved: false, error: 'Thiếu thông tin tài khoản.' };

  const nowMs = Date.now();
  const cleanUrl = typeof avatarUrl === 'string' ? avatarUrl : '';
  const record = {
    userId: fullUser.id,
    username: fullUser.username || '',
    avatarUrl: cleanUrl,
    avatarUpdatedAt: nowMs
  };

  // 1. Lưu ngay vào localStorage + IndexedDB trên máy (iOS & Android)
  saveAvatarToLocalMap(record);
  await saveAvatarToIndexedDb(record);

  // 2. Lưu vĩnh viễn lên Firebase Firestore để tồn tại mãi trên mọi thiết bị iOS / Android / Web
  if (!isFirebaseConfigured || !db) {
    return { ok: true, cloudSaved: false, record };
  }

  let userSaved = false;
  let avatarDocSaved = false;
  let lastError = null;

  // 2a. Ghi vào collection `users/{userId}` kèm đầy đủ username & name (đảm bảo vượt qua mọi Firestore Rules cả create lẫn update)
  try {
    await setDoc(
      doc(db, getEnvCollection('users'), fullUser.id),
      {
        ...fullUser,
        avatarUrl: cleanUrl,
        avatarUpdatedAt: nowMs,
        updatedAt: serverTimestamp()
      },
      { merge: true }
    );
    userSaved = true;
  } catch (err) {
    lastError = err;
    console.error('[Avatar] Lỗi lưu users/{id}:', err);
  }

  // 2b. Ghi vào collection dự phòng vĩnh viễn `avatars/{userId}`
  try {
    await setDoc(
      doc(db, getEnvCollection('avatars'), fullUser.id),
      {
        userId: fullUser.id,
        username: fullUser.username || '',
        avatarUrl: cleanUrl,
        avatarUpdatedAt: nowMs,
        updatedAt: serverTimestamp()
      },
      { merge: true }
    );
    avatarDocSaved = true;
  } catch (err) {
    if (!lastError) lastError = err;
    console.warn('[Avatar] Không thể ghi avatars/{id} (cần cập nhật firestore.rules):', err?.code || err);
  }

  const cloudSaved = userSaved || avatarDocSaved;
  return {
    ok: true,
    cloudSaved,
    record,
    error: cloudSaved ? '' : (lastError?.message || 'Chưa đồng bộ được lên đám mây.')
  };
}

// Lắng nghe toàn bộ ảnh Avatar của tất cả user theo thời gian thực
export function subscribeAvatarsFromFirestore(callback) {
  if (!isFirebaseConfigured || !db) return () => {};
  const q = query(collection(db, getEnvCollection('avatars')), limit(500));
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
          avatarUrl: typeof data.avatarUrl === 'string' ? data.avatarUrl : '',
          avatarUpdatedAt: typeof data.avatarUpdatedAt === 'number' ? data.avatarUpdatedAt : 0
        };
      });
      callback(map);
    },
    (err) => {
      // Nếu người dùng chưa cập nhật rules cho collection `avatars`, không làm crash app (đã có `users.avatarUrl` + IndexedDB)
      console.warn('[Avatar] subscribeAvatars fallback:', err?.code || err?.message);
    }
  );
}

// Hợp nhất ảnh Avatar giữa nhiều nguồn (users doc, avatars collection, IndexedDB, localStorage) theo bản mới nhất
export function resolveBestAvatar(user, avatarMap) {
  if (!user) return '';
  const byId = avatarMap?.[user.id];
  const byUsername =
    !byId && user.username
      ? Object.values(avatarMap || {}).find(
          (r) => r && r.username && r.username.toLowerCase() === user.username.toLowerCase()
        )
      : null;
  const cached = byId || byUsername || null;

  const userTs = typeof user.avatarUpdatedAt === 'number' ? user.avatarUpdatedAt : 0;
  const cachedTs = typeof cached?.avatarUpdatedAt === 'number' ? cached.avatarUpdatedAt : 0;

  // Nếu một bên có timestamp mới hơn rõ ràng -> ưu tiên bản mới nhất (kể cả khi user chủ động gỡ ảnh)
  if (cached && cachedTs > userTs) {
    return cached.avatarUrl || '';
  }
  if (userTs > cachedTs) {
    return user.avatarUrl || '';
  }

  // Nếu bằng timestamp (hoặc dữ liệu cũ chưa có timestamp) -> ưu tiên nguồn nào có ảnh không rỗng
  return user.avatarUrl || cached?.avatarUrl || '';
}
