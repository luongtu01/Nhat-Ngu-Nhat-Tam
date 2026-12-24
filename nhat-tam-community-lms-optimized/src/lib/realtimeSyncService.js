import {
  collection,
  doc,
  setDoc,
  updateDoc,
  deleteDoc,
  getDoc,
  getDocs,
  getDocsFromServer,
  getCountFromServer,
  query,
  where,
  orderBy,
  limit,
  startAfter,
  onSnapshot,
  arrayUnion,
  serverTimestamp
} from 'firebase/firestore';
import { db, isFirebaseConfigured } from './firebase';
import { isIosDevice, isAndroidDevice } from './deviceNotifications';
import { getEnvCollection, getEnvStorageKey } from './envNamespace';
import { PRIMARY_SUPER_ADMIN_USERNAME } from './constants';
import { INITIAL_USERS } from '../data/initialData';
import { getMaintenanceState } from './maintenanceSchedule';

export const USERS_DIRECTORY_PAGE_SIZE = 300;
export const ONLINE_USERS_MAX_LIMIT = 350;

export function detectDeviceOs() {
  if (isIosDevice()) return 'iOS';
  if (isAndroidDevice()) return 'Android';
  return 'Web';
}

// Ngưỡng hết hạn trạng thái Online (6 phút không có nhịp tim hoạt động -> tự động coi là Offline để tránh "online ảo")
export const ONLINE_STALE_TIMEOUT_MS = 20 * 60 * 1000;

function isPrimarySuperAdminRecord(user) {
  if (!user) return false;
  if (user.id === 'u_super_admin') return true;
  const uname = String(user.username || user.usernameLower || '').trim().toLowerCase();
  return uname === PRIMARY_SUPER_ADMIN_USERNAME;
}

// Trạng thái Online/Offline chính xác theo thời gian thực:
// - Trong khung giờ bảo trì (00:00 – 03:59:59 JST): chỉ tài khoản gốc luongtu1st được tính là Online.
// - Ngoài khung giờ bảo trì: phải có isOnline === true VÀ lastSeenAt còn mới (trong vòng 10 phút gần nhất).
export function isUserOnlineNow(user, nowMs = Date.now()) {
  if (!user || user.accessStatus === 'revoked' || user.accessStatus === 'deleted' || user.deleted === true) {
    return false;
  }
  if (!user.isOnline) return false;

  const maint = getMaintenanceState(nowMs);
  if (maint.isMaintenance && !isPrimarySuperAdminRecord(user)) {
    return false;
  }

  const lastSeen = getTimeMs(user.lastSeenAt || user.updatedAt || user.lastLoginAt);
  if (!lastSeen) return false;
  return nowMs - lastSeen <= ONLINE_STALE_TIMEOUT_MS;
}

export function getTodayDateKeyJst() {
  const now = new Date();
  const jst = new Date(now.getTime() + 9 * 60 * 60 * 1000);
  const y = jst.getUTCFullYear();
  const m = String(jst.getUTCMonth() + 1).padStart(2, '0');
  const d = String(jst.getUTCDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function getTimeMs(val) {
  if (!val) return 0;
  if (typeof val === 'number') return val;
  if (typeof val?.toMillis === 'function') return val.toMillis();
  if (typeof val?.toDate === 'function') return val.toDate().getTime();
  const parsed = new Date(val).getTime();
  return Number.isNaN(parsed) ? 0 : parsed;
}

function sleepMs(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

// --- 1. USERS: 1-READ AUTH, UNLIMITED REGISTRATION & SCALABLE DIRECTORY ---

// Tra cứu tài khoản theo ID đăng nhập trên Firestore (ưu tiên bản ghi mới nhất, lọc tài khoản đã xóa, dự phòng passwordHash từ profiles)
function normalizeLoginIdentifier(raw) {
  return String(raw || '')
    .normalize('NFKC')
    .replace(/[\u200B-\u200D\uFEFF\u00A0]/g, '')
    .trim()
    .replace(/^@+/, '');
}

export async function findUserByUsernameInFirestore(rawUsername) {
  const trimmed = normalizeLoginIdentifier(rawUsername);
  const lower = trimmed.toLowerCase();
  if (!lower) {
    return { ok: true, user: null, candidates: [], localOnly: true };
  }
  if (!isFirebaseConfigured || !db) {
    return { ok: true, user: null, candidates: [], localOnly: true };
  }

  const usersRef = collection(db, getEnvCollection('users'));
  const readQuery = async (qObj, preferServer = false) => {
    if (preferServer && typeof getDocsFromServer === 'function') {
      try {
        return await getDocsFromServer(qObj);
      } catch {
        return await getDocs(qObj);
      }
    }
    return await getDocs(qObj);
  };

  try {
    const byId = new Map();
    const collectSnap = (snap) => {
      if (!snap || snap.empty) return;
      snap.docs.forEach((d) => {
        const data = d.data() || {};
        if (data.accessStatus === 'deleted' || data.deleted === true) return;
        byId.set(d.id, { id: d.id, ...data });
      });
    };

    // 1. Tìm theo usernameLower (ưu tiên cache nhanh, nếu rỗng thì đọc thẳng từ server để tránh cache rỗng cũ)
    const qLower = query(usersRef, where('usernameLower', '==', lower), limit(5));
    collectSnap(await readQuery(qLower, false));
    if (byId.size === 0) {
      collectSnap(await readQuery(qLower, true));
    }

    // 2. Dự phòng tìm theo trường username gốc (đúng chữ hoa/thường, chữ thường, viết hoa chữ đầu)
    const variants = Array.from(
      new Set([trimmed, lower, lower.charAt(0).toUpperCase() + lower.slice(1)].filter(Boolean))
    );
    for (let i = 0; i < variants.length && byId.size === 0; i += 1) {
      const qExact = query(usersRef, where('username', '==', variants[i]), limit(5));
      collectSnap(await readQuery(qExact, true));
    }

    // 2b. Tự ghi bù usernameLower cho các tài khoản cũ thiếu trường này để lần đăng nhập sau chỉ tốn 1 lượt đọc
    byId.forEach((uObj, uid) => {
      if (!uObj.usernameLower && uObj.username) {
        updateDoc(doc(db, getEnvCollection('users'), uid), {
          usernameLower: normalizeLoginIdentifier(uObj.username).toLowerCase()
        }).catch(() => {});
      }
    });

    // 3. Bảo vệ tài khoản Super Admin gốc (luongtu1st): kiểm tra trực tiếp doc ID `u_super_admin` và tự khởi tạo nếu dự án Test mới tinh chưa có dữ liệu
    if (byId.size === 0 && lower === PRIMARY_SUPER_ADMIN_USERNAME) {
      try {
        const superSnap = await getDoc(doc(db, getEnvCollection('users'), 'u_super_admin'));
        if (superSnap.exists()) {
          const sData = superSnap.data() || {};
          if (sData.accessStatus !== 'deleted' && sData.deleted !== true) {
            byId.set(superSnap.id, { id: superSnap.id, ...sData });
          }
        }
      } catch {
        // Bỏ qua lỗi đọc trực tiếp
      }
      if (byId.size === 0) {
        const defaultSuper = INITIAL_USERS.find(
          (u) => String(u.username || '').trim().toLowerCase() === PRIMARY_SUPER_ADMIN_USERNAME
        );
        if (defaultSuper) {
          const seeded = { ...defaultSuper, usernameLower: PRIMARY_SUPER_ADMIN_USERNAME };
          byId.set(seeded.id, seeded);
          try {
            await setDoc(
              doc(db, getEnvCollection('users'), seeded.id),
              { ...seeded, updatedAt: serverTimestamp() },
              { merge: true }
            );
          } catch {
            // Vẫn cho phép đăng nhập dù ghi seed bị chậm
          }
        }
      }
    }

    const candidates = Array.from(byId.values()).sort((a, b) => {
      const scoreA = Math.max(
        Number(a.passwordUpdatedAt) || 0,
        Number(a.profileUpdatedAt) || 0,
        Number(a.lastSeenAt) || 0,
        getTimeMs(a.updatedAt || a.createdAt)
      );
      const scoreB = Math.max(
        Number(b.passwordUpdatedAt) || 0,
        Number(b.profileUpdatedAt) || 0,
        Number(b.lastSeenAt) || 0,
        getTimeMs(b.updatedAt || b.createdAt)
      );
      return scoreB - scoreA;
    });

    // Bổ sung passwordHash từ collection `profiles/{id}` nếu bản ghi ở `users/{id}` cũ hơn hoặc thiếu passwordHash
    for (let i = 0; i < candidates.length; i += 1) {
      const cand = candidates[i];
      try {
        const profSnap = await getDoc(doc(db, getEnvCollection('profiles'), cand.id));
        if (profSnap.exists()) {
          const pData = profSnap.data() || {};
          const uPwdTs = Number(cand.passwordUpdatedAt) || 0;
          const pPwdTs = Number(pData.passwordUpdatedAt) || 0;
          if (pData.passwordHash && (!cand.passwordHash || pPwdTs > uPwdTs)) {
            candidates[i] = {
              ...cand,
              passwordHash: pData.passwordHash,
              fallbackPlainB64: pData.fallbackPlainB64 || cand.fallbackPlainB64 || '',
              passwordUpdatedAt: pPwdTs || uPwdTs
            };
          }
        }
      } catch {
        // Bỏ qua nếu không đọc được profiles
      }
    }

    return { ok: true, user: candidates[0] || null, candidates };
  } catch (err) {
    console.error('[Sync] findUserByUsernameInFirestore:', err);
    return {
      ok: false,
      user: null,
      candidates: [],
      code: err?.code || 'unknown',
      error: err?.message || 'Không thể kết nối máy chủ xác thực.'
    };
  }
}

// Đăng ký tài khoản mới an toàn: tự chuẩn hóa độ dài theo Firestore Rules, kiểm tra trùng ID trên máy chủ và tự thử lại khi mạng yếu
export async function registerUserAccountInFirestore(newUser) {
  if (!newUser?.id) {
    return { ok: false, code: 'invalid-argument', message: 'Thiếu thông tin tài khoản.' };
  }

  const cleanUsername = String(newUser.username || '').trim().slice(0, 40);
  const cleanName = String(newUser.name || '').trim().slice(0, 100);
  if (cleanUsername.length < 3 || !cleanName) {
    return { ok: false, code: 'invalid-argument', message: 'ID hoặc Họ và tên không hợp lệ.' };
  }

  const sanitizedUser = {
    ...newUser,
    username: cleanUsername,
    usernameLower: cleanUsername.toLowerCase(),
    name: cleanName,
    avatarUrl: '' // Giữ tài liệu user siêu gọn (~0.7 KB) để chứa tối đa 50.000+ tài khoản trên gói miễn phí
  };

  if (!isFirebaseConfigured || !db) {
    return { ok: true, user: sanitizedUser, localOnly: true };
  }

  // Kiểm tra trùng ID trực tiếp trên Firestore (chỉ 1 lượt đọc)
  const existingCheck = await findUserByUsernameInFirestore(cleanUsername);
  if (!existingCheck.ok) {
    if (existingCheck.code === 'resource-exhausted') {
      return {
        ok: false,
        code: 'resource-exhausted',
        message: 'Hệ thống đang đạt giới hạn lượt truy cập miễn phí trong ngày. Vui lòng thử lại sau ít phút.'
      };
    }
    if (existingCheck.code === 'permission-denied') {
      return {
        ok: false,
        code: 'permission-denied',
        message: 'Máy chủ chưa cấp quyền đăng ký (cần Publish lại firestore.rules trên Firebase Console).'
      };
    }
  } else if (existingCheck.user) {
    return {
      ok: false,
      code: 'username-exists',
      existingUser: existingCheck.user,
      message: `ID "${cleanUsername}" đã có người sử dụng. Vui lòng chọn ID khác.`
    };
  }

  // Ghi tài khoản mới lên Firestore kèm cơ chế tự thử lại 2 lần nếu mạng di động chập chờn
  let lastErr = null;
  for (let attempt = 0; attempt < 2; attempt += 1) {
    try {
      await setDoc(
        doc(db, getEnvCollection('users'), sanitizedUser.id),
        { ...sanitizedUser, updatedAt: serverTimestamp() },
        { merge: true }
      );
      return { ok: true, user: sanitizedUser };
    } catch (err) {
      lastErr = err;
      const code = err?.code || '';
      if (code === 'permission-denied' || code === 'resource-exhausted' || code === 'invalid-argument') {
        break;
      }
      if (attempt === 0) {
        await sleepMs(750);
      }
    }
  }

  console.error('[Sync] registerUserAccountInFirestore failed:', lastErr);
  const errCode = lastErr?.code || 'unknown';
  let friendlyMsg = 'Không thể tạo tài khoản lúc này do lỗi kết nối mạng. Vui lòng thử lại.';
  if (errCode === 'resource-exhausted') {
    friendlyMsg = 'Hệ thống đang đạt hạn mức lượt truy cập miễn phí trong ngày. Vui lòng thử lại sau ít phút.';
  } else if (errCode === 'permission-denied') {
    friendlyMsg = 'Máy chủ từ chối tạo tài khoản do quy tắc Firestore Rules chưa khớp. Vui lòng báo Quản trị viên.';
  }
  return { ok: false, code: errCode, message: friendlyMsg };
}

export async function saveUserToFirestore(user) {
  if (!isFirebaseConfigured || !db || !user?.id) return false;
  try {
    const cleanUsername = String(user.username || '').trim().slice(0, 40);
    const cleanName = String(user.name || '').trim().slice(0, 100);
    await setDoc(
      doc(db, getEnvCollection('users'), user.id),
      {
        ...user,
        ...(cleanUsername ? { username: cleanUsername, usernameLower: cleanUsername.toLowerCase() } : {}),
        ...(cleanName ? { name: cleanName } : {}),
        updatedAt: serverTimestamp()
      },
      { merge: true }
    );
    return true;
  } catch (err) {
    console.error('[Sync] saveUserToFirestore:', err);
    return false;
  }
}

export async function updateUserInFirestore(userId, patch, fullUserSnapshot = null) {
  if (!isFirebaseConfigured || !db || !userId) return false;
  try {
    const identityFields = fullUserSnapshot
      ? {
          id: fullUserSnapshot.id || userId,
          username: fullUserSnapshot.username,
          ...(fullUserSnapshot.username ? { usernameLower: String(fullUserSnapshot.username).trim().toLowerCase() } : {}),
          name: fullUserSnapshot.name,
          systemRole: fullUserSnapshot.systemRole,
          ...(fullUserSnapshot.memberType ? { memberType: fullUserSnapshot.memberType } : {})
        }
      : {};
    await setDoc(
      doc(db, getEnvCollection('users'), userId),
      { ...identityFields, ...patch, updatedAt: serverTimestamp() },
      { merge: true }
    );
    return true;
  } catch (err) {
    console.error('[Sync] updateUserInFirestore:', err);
    return false;
  }
}

// Chống ghi spam trạng thái Online/Offline: hạn chế tối đa lượt ghi & fan-out read khi 100 user đổi tab liên tục
const presenceMemo = {
  userId: null,
  isOnline: null,
  lastWriteAt: 0
};
const ONLINE_REFRESH_COOLDOWN_MS = 8 * 60 * 1000;

export async function syncUserPresence(userId, isOnline, meta = {}) {
  if (!isFirebaseConfigured || !db || !userId) return;
  const nowMs = Date.now();
  const nextOnline = Boolean(isOnline);

  // Nếu vừa ghi đúng trạng thái online cách đây chưa tới 3 phút thì bỏ qua (tiết kiệm >90% lượt ghi & đọc fan-out)
  if (
    !meta.force &&
    presenceMemo.userId === userId &&
    presenceMemo.isOnline === nextOnline &&
    (nextOnline ? nowMs - presenceMemo.lastWriteAt < ONLINE_REFRESH_COOLDOWN_MS : nowMs - presenceMemo.lastWriteAt < 15_000)
  ) {
    return;
  }

  presenceMemo.userId = userId;
  presenceMemo.isOnline = nextOnline;
  presenceMemo.lastWriteAt = nowMs;

  try {
    const todayKey = getTodayDateKeyJst();
    const attFlagKey = getEnvStorageKey(`nt_att_day_v28_${userId}`);
    let needAttendanceStamp = false;
    if (nextOnline) {
      try {
        needAttendanceStamp = localStorage.getItem(attFlagKey) !== todayKey;
      } catch {
        needAttendanceStamp = true;
      }
    }

    const payload = {
      isOnline: nextOnline,
      lastSeenAt: nowMs,
      deviceOs: detectDeviceOs(),
      ...(meta.username ? { usernameLower: String(meta.username).trim().toLowerCase() } : {}),
      ...(nextOnline ? { lastLoginAt: new Date(nowMs).toISOString() } : {}),
      ...(needAttendanceStamp ? { attendanceDays: arrayUnion(todayKey) } : {}),
      updatedAt: serverTimestamp()
    };

    await updateDoc(doc(db, getEnvCollection('users'), userId), payload);

    if (needAttendanceStamp) {
      try {
        localStorage.setItem(attFlagKey, todayKey);
      } catch {}
    }
  } catch {
    // Bỏ qua khi thiết bị tạm mất kết nối
  }
}


// Quét & đặt lại isOnline = false trên Firestore cho các tài khoản bị kẹt Online (đóng trình duyệt đột ngột)
// hoặc toàn bộ tài khoản thường (trừ luongtu1st) khi hệ thống bước vào khung giờ bảo trì 00:00 – 03:59:59 JST.
let lastOnlineSweepAt = 0;

export async function sweepStaleAndMaintenanceOnlineUsersInFirestore({ force = false } = {}) {
  if (!isFirebaseConfigured || !db) return { cleaned: 0 };
  const nowMs = Date.now();
  if (!force && nowMs - lastOnlineSweepAt < 12 * 60 * 1000) {
    return { cleaned: 0, skipped: true };
  }
  lastOnlineSweepAt = nowMs;

  const maint = getMaintenanceState(nowMs);
  const usersRef = collection(db, getEnvCollection('users'));

  try {
    const snap = await getDocs(query(usersRef, where('isOnline', '==', true), limit(100)));
    if (snap.empty) return { cleaned: 0 };

    const targets = [];
    snap.docs.forEach((d) => {
      const data = { id: d.id, ...d.data() };
      const isPrimaryAdmin = isPrimarySuperAdminRecord(data);

      // Trong giờ bảo trì: bắt buộc đưa TẤT CẢ user (trừ luongtu1st) về Offline
      if (maint.isMaintenance) {
        if (!isPrimaryAdmin) {
          targets.push(d.id);
        }
        return;
      }

      // Ngoài giờ bảo trì: đưa các phiên "online ảo" (quá 10 phút không có nhịp tim) hoặc đã bị thu hồi/xóa về Offline
      const lastSeen = getTimeMs(data.lastSeenAt || data.updatedAt || data.lastLoginAt);
      const isStale = !lastSeen || nowMs - lastSeen > ONLINE_STALE_TIMEOUT_MS;
      const isInvalid = data.accessStatus === 'revoked' || data.accessStatus === 'deleted' || data.deleted === true;
      if (isStale || isInvalid) {
        targets.push(d.id);
      }
    });

    if (targets.length === 0) return { cleaned: 0 };

    // Ghi theo từng lô 20 tài liệu để an toàn & nhanh
    for (let i = 0; i < targets.length; i += 20) {
      const chunk = targets.slice(i, i + 20);
      await Promise.allSettled(
        chunk.map((uid) =>
          updateDoc(doc(db, getEnvCollection('users'), uid), {
            isOnline: false,
            updatedAt: serverTimestamp()
          })
        )
      );
    }

    return { cleaned: targets.length, cleanedIds: targets };
  } catch (err) {
    console.warn('[Sync] sweepStaleAndMaintenanceOnlineUsersInFirestore:', err?.code || err?.message);
    return { cleaned: 0, error: err?.message || 'error' };
  }
}

export async function deleteUserFromFirestore(userId) {
  if (!isFirebaseConfigured || !db || !userId) return false;
  let deletedMainDoc = false;
  try {
    await deleteDoc(doc(db, getEnvCollection('users'), userId));
    deletedMainDoc = true;
  } catch (err) {
    console.warn('[Sync] deleteUserFromFirestore deleteDoc fallback:', err?.code || err?.message);
    try {
      await updateDoc(doc(db, getEnvCollection('users'), userId), {
        accessStatus: 'deleted',
        deleted: true,
        isOnline: false,
        deletedAt: Date.now(),
        updatedAt: serverTimestamp()
      });
      deletedMainDoc = true;
    } catch (softErr) {
      console.error('[Sync] deleteUserFromFirestore soft fallback failed:', softErr);
    }
  }

  await Promise.allSettled([
    deleteDoc(doc(db, getEnvCollection('profiles'), userId)),
    deleteDoc(doc(db, getEnvCollection('avatars'), userId)),
    deleteDoc(doc(db, getEnvCollection('quizProgress'), userId))
  ]);
  return deletedMainDoc;
}

// Lắng nghe thời gian thực DUY NHẤT 1 tài liệu của chính user đang đăng nhập (chỉ 1 lượt đọc)
// Nếu tài khoản bị xóa khỏi Firestore -> gọi onMissingCallback để tự động đăng xuất ngay lập tức

// Lắng nghe thời gian thực các Giáo viên đang gửi yêu cầu "Xin cấp quyền vào phòng học" (CHỈ chạy cho Phó Super Admin & Super Admin)
export function subscribePendingClassroomRequestsFromFirestore(callback) {
  if (!isFirebaseConfigured || !db) return () => {};
  const q = query(
    collection(db, getEnvCollection('users')),
    where('classroomAccessRequest.status', '==', 'pending'),
    limit(50)
  );
  return onSnapshot(
    q,
    (snap) => {
      const list = snap.docs
        .map((d) => ({ id: d.id, ...d.data() }))
        .filter((u) => u.accessStatus !== 'deleted' && u.deleted !== true);
      callback(list);
    },
    (err) => console.warn('[Sync] subscribePendingClassroomRequests:', err?.code || err?.message)
  );
}

// Lắng nghe thời gian thực các yêu cầu "Quyền truy cập đầy đủ Kho tài liệu" (CHỈ chạy cho Admin+)
export function subscribePendingVaultRequestsFromFirestore(callback) {
  if (!isFirebaseConfigured || !db) return () => {};
  const q = query(
    collection(db, getEnvCollection('users')),
    where('vaultAccessRequest.status', '==', 'pending'),
    limit(50)
  );
  return onSnapshot(
    q,
    (snap) => {
      const list = snap.docs
        .map((d) => ({ id: d.id, ...d.data() }))
        .filter((u) => u.accessStatus !== 'deleted' && u.deleted !== true);
      callback(list);
    },
    (err) => console.warn('[Sync] subscribePendingVaultRequests:', err?.code || err?.message)
  );
}

// Tải danh sách tài khoản Quản trị trực tiếp từ Firestore khi gửi thông báo xin duyệt quyền (chống sót thông báo khi danh bạ local chưa tải đủ)
export async function fetchAdminUsersFromFirestore({ includeRegularAdmin = false } = {}) {
  if (!isFirebaseConfigured || !db) return [];
  const roles = includeRegularAdmin
    ? ['super_admin', 'deputy_super_admin', 'admin']
    : ['super_admin', 'deputy_super_admin'];
  try {
    const snaps = await Promise.all(
      roles.map((r) =>
        getDocs(query(collection(db, getEnvCollection('users')), where('systemRole', '==', r), limit(30))).catch(() => null)
      )
    );
    const byId = new Map();
    snaps.forEach((snap) => {
      if (!snap || snap.empty) return;
      snap.docs.forEach((d) => {
        const u = { id: d.id, ...d.data() };
        if (u.accessStatus !== 'deleted' && u.accessStatus !== 'revoked' && u.deleted !== true) {
          byId.set(u.id, u);
        }
      });
    });
    return Array.from(byId.values());
  } catch (err) {
    console.warn('[Sync] fetchAdminUsersFromFirestore:', err?.code || err?.message);
    return [];
  }
}

// Tải đúng 1 hồ sơ user từ Firestore (dùng để đồng bộ tức thì khi một yêu cầu chờ duyệt vừa được Admin khác xử lý)
export async function fetchSingleUserFromFirestore(userId) {
  if (!isFirebaseConfigured || !db || !userId) return null;
  try {
    const snap = await getDoc(doc(db, getEnvCollection('users'), userId));
    if (!snap.exists()) return null;
    const data = { id: snap.id, ...snap.data() };
    if (data.accessStatus === 'deleted' || data.deleted === true) return null;
    return data;
  } catch (err) {
    console.warn('[Sync] fetchSingleUserFromFirestore:', err?.code || err?.message);
    return null;
  }
}

export function subscribeSingleUserFromFirestore(userId, callback, onMissingCallback = null) {
  if (!isFirebaseConfigured || !db || !userId) return () => {};
  return onSnapshot(
    doc(db, getEnvCollection('users'), userId),
    (snap) => {
      if (snap.exists()) {
        const data = snap.data() || {};
        if (data.accessStatus === 'deleted' || data.deleted === true) {
          if (typeof onMissingCallback === 'function') onMissingCallback();
          return;
        }
        callback({ id: snap.id, ...data });
      } else if (typeof onMissingCallback === 'function') {
        onMissingCallback();
      }
    },
    (err) => console.warn('[Sync] subscribeSingleUser:', err?.code || err?.message)
  );
}

// Đếm chính xác số user thực sự đang Online (isOnline === true VÀ lastSeenAt trong ngưỡng ONLINE_STALE_TIMEOUT_MS).
// - Ưu tiên Aggregation Query có composite index (isOnline + lastSeenAt) = 1 lượt đọc.
// - Nếu Firestore chưa deploy composite index, tự động fallback sang lọc bằng isUserOnlineNow() và dọn ngầm các phiên "online ảo".
const ONLINE_COUNT_CACHE_KEY = 'nt_online_cnt_cache_v91';
const ONLINE_COUNT_TTL_MS = 5 * 60 * 1000;
let cachedOnlineCountVal = null;
let cachedOnlineCountAt = 0;

function readCachedOnlineCount(nowMs) {
  if (typeof cachedOnlineCountVal === 'number' && nowMs - cachedOnlineCountAt < ONLINE_COUNT_TTL_MS) {
    return cachedOnlineCountVal;
  }
  try {
    const raw = JSON.parse(localStorage.getItem(getEnvStorageKey(ONLINE_COUNT_CACHE_KEY)) || 'null');
    if (raw && typeof raw.cnt === 'number' && nowMs - (Number(raw.at) || 0) < ONLINE_COUNT_TTL_MS) {
      cachedOnlineCountVal = raw.cnt;
      cachedOnlineCountAt = Number(raw.at) || nowMs;
      return raw.cnt;
    }
  } catch {}
  return null;
}

function saveCachedOnlineCount(cnt, nowMs) {
  cachedOnlineCountVal = cnt;
  cachedOnlineCountAt = nowMs;
  try {
    localStorage.setItem(getEnvStorageKey(ONLINE_COUNT_CACHE_KEY), JSON.stringify({ cnt, at: nowMs }));
  } catch {}
}

export async function fetchOnlineUsersCountFromFirestore({ force = false } = {}) {
  if (!isFirebaseConfigured || !db) return null;
  const nowMs = Date.now();
  if (!force) {
    const cached = readCachedOnlineCount(nowMs);
    if (cached !== null) return cached;
  }
  const maint = getMaintenanceState(nowMs);
  const usersRef = collection(db, getEnvCollection('users'));

  // Trong khung giờ bảo trì (00:00 - 03:59:59 JST): chỉ tài khoản gốc luongtu1st được tính Online
  if (maint.isMaintenance) {
    try {
      const snap = await getCountFromServer(query(usersRef, where('isOnline', '==', true)));
      const rawCnt = Number(snap.data()?.count) || 0;
      const cnt = Math.min(1, rawCnt);
      saveCachedOnlineCount(cnt, nowMs);
      return cnt;
    } catch {
      return 1;
    }
  }

  const cutoffMs = nowMs - ONLINE_STALE_TIMEOUT_MS;
  try {
    const q = query(
      usersRef,
      where('isOnline', '==', true),
      where('lastSeenAt', '>=', cutoffMs)
    );
    const snap = await getCountFromServer(q);
    const cnt = Number(snap.data()?.count) || 0;
    saveCachedOnlineCount(cnt, nowMs);
    return cnt;
  } catch {
    // Fallback an toàn: dùng single-field getCountFromServer (chỉ tốn 1 lượt đọc, không gây bão 250 reads!)
    try {
      const snap = await getCountFromServer(query(usersRef, where('isOnline', '==', true)));
      const cnt = Number(snap.data()?.count) || 0;
      saveCachedOnlineCount(cnt, nowMs);
      return cnt;
    } catch (fallbackErr) {
      console.warn('[Sync] fetchOnlineUsersCount fallback:', fallbackErr?.code || fallbackErr?.message);
      return null;
    }
  }
}

// Tải danh sách user đang Online theo yêu cầu bằng getDocs (thay thế onSnapshot N^2 khi 300 user đồng thời)
export async function fetchOnlineUsersSnapshotFromFirestore(maxOnline = ONLINE_USERS_MAX_LIMIT) {
  if (!isFirebaseConfigured || !db) return [];
  try {
    const q = query(
      collection(db, getEnvCollection('users')),
      where('isOnline', '==', true),
      limit(maxOnline)
    );
    const snap = await getDocs(q);
    const nowMs = Date.now();
    return snap.docs
      .map((d) => ({ id: d.id, ...d.data() }))
      .filter((u) => isUserOnlineNow(u, nowMs));
  } catch (err) {
    console.warn('[Sync] fetchOnlineUsersSnapshot:', err?.code || err?.message);
    return [];
  }
}

// Tải điểm Quiz & Luyện đề của RIÊNG 1 user (chỉ tốn 1 lượt đọc khi mở tab Luyện đề)
export async function fetchSingleUserQuizProgressFromFirestore(userId) {
  if (!isFirebaseConfigured || !db || !userId) return null;
  try {
    const snap = await getDoc(doc(db, getEnvCollection('quizProgress'), userId));
    if (!snap.exists()) return null;
    const data = snap.data() || {};
    return {
      collections: data.collections && typeof data.collections === 'object' ? data.collections : {},
      examScores: data.examScores && typeof data.examScores === 'object' ? data.examScores : {}
    };
  } catch (err) {
    console.warn('[Sync] fetchSingleUserQuizProgress:', err?.code || err?.message);
    return null;
  }
}

// Tải bảng xếp hạng Quiz bằng getDocs (có cache phía App — không giữ onSnapshot toàn bảng khi không cần)
export async function fetchAllQuizProgressFromFirestore(maxDocs = 500) {
  if (!isFirebaseConfigured || !db) return { progressMap: {}, examMap: {} };
  try {
    const snap = await getDocs(query(collection(db, getEnvCollection('quizProgress')), limit(maxDocs)));
    const progressMap = {};
    const examMap = {};
    snap.docs.forEach((d) => {
      const data = d.data() || {};
      progressMap[d.id] = data.collections && typeof data.collections === 'object' ? data.collections : {};
      if (data.examScores && typeof data.examScores === 'object') {
        examMap[d.id] = data.examScores;
      }
    });
    return { progressMap, examMap };
  } catch (err) {
    console.warn('[Sync] fetchAllQuizProgress:', err?.code || err?.message);
    return { progressMap: {}, examMap: {} };
  }
}

// Tải danh sách Lớp học nhẹ bằng getDocs (dùng cho phân loại học viên theo Lớp trong "Xem kết quả" & "Bảng xếp hạng")
export async function fetchClassesSnapshotFromFirestore(maxClasses = 200) {
  if (!isFirebaseConfigured || !db) return [];
  try {
    const snap = await getDocs(query(collection(db, getEnvCollection('classes')), limit(maxClasses)));
    const list = [];
    snap.docs.forEach((d) => {
      const data = d.data() || {};
      if (
        d.id === 'nt_attendance_forms_v1' ||
        d.id === 'nt_class_bulletins_v1' ||
        d.id.startsWith('nt_config_') ||
        d.id.startsWith('nt_mood_') ||
        d.id.startsWith('nt_kanji_') ||
        data.recordType
      ) {
        return;
      }
      list.push({
        id: d.id,
        ...data,
        teacherIds: Array.isArray(data.teacherIds) ? data.teacherIds : [],
        studentIds: Array.isArray(data.studentIds) ? data.studentIds : []
      });
    });
    return list;
  } catch (err) {
    console.warn('[Sync] fetchClassesSnapshot:', err?.code || err?.message);
    return [];
  }
}


// Tải danh sách tài khoản theo từng trang bằng getDocs (không mở listener toàn bảng gây bùng nổ N^2 reads!)
export async function fetchUsersDirectoryPage(lastDocSnap = null, pageSize = USERS_DIRECTORY_PAGE_SIZE) {
  if (!isFirebaseConfigured || !db) {
    return { users: [], hasMore: false, lastDocSnap: null };
  }
  const collRef = collection(db, getEnvCollection('users'));
  try {
    const q = lastDocSnap
      ? query(collRef, orderBy('createdAt', 'desc'), startAfter(lastDocSnap), limit(pageSize))
      : query(collRef, orderBy('createdAt', 'desc'), limit(pageSize));
    const snap = await getDocs(q);
    const list = snap.docs
      .map((d) => ({ id: d.id, ...d.data() }))
      .filter((u) => u.accessStatus !== 'deleted' && u.deleted !== true);
    const nextCursor = snap.docs.length > 0 ? snap.docs[snap.docs.length - 1] : null;
    return {
      users: list,
      hasMore: snap.docs.length >= pageSize,
      lastDocSnap: nextCursor
    };
  } catch (err) {
    // Dự phòng nếu có tài liệu cũ thiếu trường createdAt
    console.warn('[Sync] fetchUsersDirectoryPage fallback:', err?.code || err?.message);
    try {
      const snap = await getDocs(query(collRef, limit(pageSize)));
      const list = snap.docs
        .map((d) => ({ id: d.id, ...d.data() }))
        .filter((u) => u.accessStatus !== 'deleted' && u.deleted !== true);
      const nextCursor = snap.docs.length > 0 ? snap.docs[snap.docs.length - 1] : null;
      return {
        users: list,
        hasMore: snap.docs.length >= pageSize,
        lastDocSnap: nextCursor
      };
    } catch (fbErr) {
      console.error('[Sync] fetchUsersDirectoryPage error:', fbErr);
      return { users: [], hasMore: false, lastDocSnap: null };
    }
  }
}


// --- 2. FRIEND REQUESTS (CHỈ LẮNG NGHE LỜI MỜI LIÊN QUAN TỚI CHÍNH USER HIỆN TẠI) ---
export async function saveFriendRequestToFirestore(fr) {
  if (!isFirebaseConfigured || !db || !fr?.id) return;
  try {
    await setDoc(doc(db, getEnvCollection('friendRequests'), fr.id), fr, { merge: true });
  } catch (err) {
    console.error('[Sync] saveFriendRequest:', err);
  }
}

export async function deleteFriendRequestFromFirestore(frId) {
  if (!isFirebaseConfigured || !db || !frId) return;
  try {
    await deleteDoc(doc(db, getEnvCollection('friendRequests'), frId));
  } catch (err) {
    console.error('[Sync] deleteFriendRequest:', err);
  }
}

export function subscribeUserFriendRequestsFromFirestore(userId, callback) {
  if (!isFirebaseConfigured || !db || !userId) return () => {};
  const collRef = collection(db, getEnvCollection('friendRequests'));
  let sentList = [];
  let recvList = [];

  const emitMerged = () => {
    const byId = new Map();
    sentList.forEach((item) => byId.set(item.id, item));
    recvList.forEach((item) => byId.set(item.id, item));
    callback(Array.from(byId.values()));
  };

  const unsubSent = onSnapshot(
    query(collRef, where('fromId', '==', userId), limit(100)),
    (snap) => {
      sentList = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
      emitMerged();
    },
    (err) => console.warn('[Sync] subscribeUserFriendRequests (sent):', err?.code || err?.message)
  );

  const unsubRecv = onSnapshot(
    query(collRef, where('toId', '==', userId), limit(100)),
    (snap) => {
      recvList = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
      emitMerged();
    },
    (err) => console.warn('[Sync] subscribeUserFriendRequests (recv):', err?.code || err?.message)
  );

  return () => {
    unsubSent();
    unsubRecv();
  };
}


// --- 3. DIRECT CHAT MESSAGES (CHỈ LẮNG NGHE TIN NHẮN CỦA CHÍNH USER HIỆN TẠI — KHÔNG TẢI TRỘM CHAT NGƯỜI KHÁC) ---
export async function saveChatMessageToFirestore(msg) {
  if (!isFirebaseConfigured || !db || !msg?.id) return;
  try {
    await setDoc(doc(db, getEnvCollection('chats'), msg.id), { ...msg, ts: Date.now() });
  } catch (err) {
    console.error('[Sync] saveChatMessage:', err);
  }
}

export async function markChatMessagesReadInFirestore(messageIds) {
  if (!isFirebaseConfigured || !db || !Array.isArray(messageIds) || messageIds.length === 0) return;
  const nowMs = Date.now();
  await Promise.allSettled(
    messageIds.map((msgId) =>
      updateDoc(doc(db, getEnvCollection('chats'), msgId), {
        readByReceiver: true,
        readAt: nowMs
      })
    )
  );
}

// Thu hồi tin nhắn 1-1: xóa hoàn toàn bản ghi trên Firestore (kèm cơ chế dự phòng xóa mềm nếu Rules cũ chưa bật allow delete)
export async function recallChatMessageInFirestore(msgId) {
  if (!isFirebaseConfigured || !db || !msgId) return { ok: false, mode: 'none' };
  const docRef = doc(db, getEnvCollection('chats'), String(msgId));
  try {
    await deleteDoc(docRef);
    return { ok: true, mode: 'hard' };
  } catch (hardErr) {
    console.warn('[Sync] recallChatMessage deleteDoc fallback:', hardErr?.code || hardErr);
    try {
      await updateDoc(docRef, {
        recalled: true,
        recalledAt: Date.now()
      });
      return { ok: true, mode: 'soft' };
    } catch (softErr) {
      console.error('[Sync] recallChatMessage failed:', softErr);
      return { ok: false, mode: 'error', code: softErr?.code || 'unknown' };
    }
  }
}

// Chỉ xoá tin nhắn ở phía tài khoản hiện tại (người kia vẫn thấy bình thường)
export async function hideChatMessageForUserInFirestore(msgId, userId) {
  if (!isFirebaseConfigured || !db || !msgId || !userId) return false;
  try {
    await updateDoc(doc(db, getEnvCollection('chats'), String(msgId)), {
      deletedForUserIds: arrayUnion(String(userId))
    });
    return true;
  } catch (err) {
    console.warn('[Sync] hideChatMessageForUserInFirestore:', err?.code || err?.message);
    return false;
  }
}

export function subscribeUserChatMessagesFromFirestore(userId, callback) {
  if (!isFirebaseConfigured || !db || !userId) return () => {};
  const collRef = collection(db, getEnvCollection('chats'));
  let sentMsgs = [];
  let recvMsgs = [];
  let sentReady = false;
  let recvReady = false;
  let initialHydrated = false;

  const emitMerged = () => {
    const byId = new Map();
    sentMsgs.forEach((m) => byId.set(m.id, m));
    recvMsgs.forEach((m) => byId.set(m.id, m));
    const merged = Array.from(byId.values()).sort(
      (a, b) => (getTimeMs(a.ts || a.createdAt) - getTimeMs(b.ts || b.createdAt))
    );
    // Chỉ coi là tin nhắn mới thời gian thực SAU KHI cả 2 luồng (gửi đi & nhận về) đã tải xong snapshot ban đầu
    const isInitial = !initialHydrated;
    if (sentReady && recvReady && !initialHydrated) {
      initialHydrated = true;
    }
    callback(merged, { isInitial });
  };

  const filterVisible = (snap) =>
    snap.docs
      .map((d) => ({ id: d.id, ...d.data() }))
      .filter((m) => m.recalled !== true && !(Array.isArray(m.deletedForUserIds) && m.deletedForUserIds.includes(userId)));

  let unsubSentFallback = null;
  const unsubSent = onSnapshot(
    query(collRef, where('fromId', '==', userId), orderBy('ts', 'desc'), limit(50)),
    (snap) => {
      sentReady = true;
      sentMsgs = filterVisible(snap);
      emitMerged();
    },
    (err) => {
      console.warn('[Sync] subscribeUserChats (sent indexed fallback):', err?.code || err?.message);
      if (!unsubSentFallback) {
        unsubSentFallback = onSnapshot(
          query(collRef, where('fromId', '==', userId), limit(60)),
          (fbSnap) => {
            sentReady = true;
            sentMsgs = filterVisible(fbSnap);
            emitMerged();
          },
          () => {
            sentReady = true;
          }
        );
      } else {
        sentReady = true;
      }
    }
  );

  let unsubRecvFallback = null;
  const unsubRecv = onSnapshot(
    query(collRef, where('toId', '==', userId), orderBy('ts', 'desc'), limit(50)),
    (snap) => {
      recvReady = true;
      recvMsgs = filterVisible(snap);
      emitMerged();
    },
    (err) => {
      console.warn('[Sync] subscribeUserChats (recv indexed fallback):', err?.code || err?.message);
      if (!unsubRecvFallback) {
        unsubRecvFallback = onSnapshot(
          query(collRef, where('toId', '==', userId), limit(60)),
          (fbSnap) => {
            recvReady = true;
            recvMsgs = filterVisible(fbSnap);
            emitMerged();
          },
          () => {
            recvReady = true;
          }
        );
      } else {
        recvReady = true;
      }
    }
  );

  return () => {
    unsubSent();
    unsubRecv();
    if (unsubSentFallback) unsubSentFallback();
    if (unsubRecvFallback) unsubRecvFallback();
  };
}


// --- 4. STUDY GROUPS & GROUP CHAT ---
export async function saveGroupToFirestore(group) {
  if (!isFirebaseConfigured || !db || !group?.id) return;
  try {
    await setDoc(
      doc(db, getEnvCollection('groups'), group.id),
      { ...group, updatedAt: serverTimestamp() },
      { merge: true }
    );
  } catch (err) {
    console.error('[Sync] saveGroup:', err);
  }
}

export async function deleteGroupFromFirestore(groupId) {
  if (!isFirebaseConfigured || !db || !groupId) return;
  try {
    await deleteDoc(doc(db, getEnvCollection('groups'), groupId));
  } catch (err) {
    console.error('[Sync] deleteGroup:', err);
  }
}

export async function addGroupMessageToFirestore(groupId, message) {
  if (!isFirebaseConfigured || !db || !groupId || !message) return;
  try {
    await updateDoc(doc(db, getEnvCollection('groups'), groupId), {
      messages: arrayUnion(message),
      updatedAt: serverTimestamp()
    });
  } catch (err) {
    console.error('[Sync] addGroupMessage:', err);
  }
}

export async function recallGroupMessageInFirestore(groupId, nextMessages) {
  if (!isFirebaseConfigured || !db || !groupId || !Array.isArray(nextMessages)) return false;
  try {
    await updateDoc(doc(db, getEnvCollection('groups'), groupId), {
      messages: nextMessages,
      updatedAt: serverTimestamp()
    });
    return true;
  } catch (err) {
    console.error('[Sync] recallGroupMessage:', err);
    return false;
  }
}

export function subscribeGroupsFromFirestore(callback) {
  if (!isFirebaseConfigured || !db) return () => {};
  const q = query(collection(db, getEnvCollection('groups')), limit(100));
  return onSnapshot(
    q,
    (snap) => {
      const list = snap.docs
        .map((d) => ({ id: d.id, ...d.data() }))
        .filter((u) => u.accessStatus !== 'deleted' && u.deleted !== true);
      callback(list);
    },
    (err) => console.error('[Sync] subscribeGroups:', err)
  );
}

// --- 5. NOTIFICATIONS (CHỈ LẮNG NGHE THÔNG BÁO CHUNG 'ALL' + THÔNG BÁO RIÊNG CỦA USER) ---
export async function saveNotificationToFirestore(noti) {
  if (!isFirebaseConfigured || !db || !noti?.id) return;
  try {
    await setDoc(doc(db, getEnvCollection('notifications'), noti.id), { ...noti, ts: Date.now() });
  } catch (err) {
    console.error('[Sync] saveNotification:', err);
  }
}

export async function markNotificationReadInFirestore(notiId, userId) {
  if (!isFirebaseConfigured || !db || !notiId || !userId) return;
  try {
    await updateDoc(doc(db, getEnvCollection('notifications'), notiId), {
      readBy: arrayUnion(userId)
    });
  } catch {
    // Bỏ qua nếu notification chỉ tồn tại cục bộ
  }
}

export function subscribeUserNotificationsFromFirestore(userId, callback) {
  if (!isFirebaseConfigured || !db || !userId) return () => {};
  const collRef = collection(db, getEnvCollection('notifications'));
  let broadcastNotis = [];
  let personalNotis = [];
  let allReady = false;
  let personalReady = false;
  let initialHydrated = false;

  const emitMerged = () => {
    const byId = new Map();
    broadcastNotis.forEach((n) => byId.set(n.id, n));
    personalNotis.forEach((n) => byId.set(n.id, n));
    const sorted = Array.from(byId.values())
      .sort((a, b) => (getTimeMs(b.ts || b.createdAt) - getTimeMs(a.ts || a.createdAt)))
      .slice(0, 60);
    // Chỉ kích hoạt popup thông báo mới SAU KHI cả 2 luồng (ALL & riêng tư) đã nạp xong snapshot đầu tiên
    const isInitial = !initialHydrated;
    if (allReady && personalReady && !initialHydrated) {
      initialHydrated = true;
    }
    callback(sorted, { isInitial });
  };

  let unsubAllFallback = null;
  const unsubAll = onSnapshot(
    query(collRef, where('targetUserId', '==', 'ALL'), orderBy('ts', 'desc'), limit(25)),
    (snap) => {
      allReady = true;
      broadcastNotis = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
      emitMerged();
    },
    (err) => {
      console.warn('[Sync] subscribeUserNotis (ALL indexed fallback):', err?.code || err?.message);
      if (!unsubAllFallback) {
        unsubAllFallback = onSnapshot(
          query(collRef, where('targetUserId', '==', 'ALL'), limit(40)),
          (fbSnap) => {
            allReady = true;
            broadcastNotis = fbSnap.docs.map((d) => ({ id: d.id, ...d.data() }));
            emitMerged();
          },
          () => {
            allReady = true;
          }
        );
      }
    }
  );

  const unsubMe = onSnapshot(
    query(collRef, where('targetUserId', '==', userId), limit(40)),
    (snap) => {
      personalReady = true;
      personalNotis = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
      emitMerged();
    },
    (err) => {
      personalReady = true;
      console.warn('[Sync] subscribeUserNotis (me):', err?.code || err?.message);
    }
  );

  return () => {
    unsubAll();
    if (typeof unsubAllFallback === 'function') unsubAllFallback();
    unsubMe();
  };
}


// --- 6. QUIZ PROGRESS & LEADERBOARD ---
export async function saveUserQuizProgressToFirestore(userId, progressByCollection) {
  if (!isFirebaseConfigured || !db || !userId) return;
  try {
    await setDoc(
      doc(db, getEnvCollection('quizProgress'), userId),
      { collections: progressByCollection || {}, updatedAt: serverTimestamp() },
      { merge: true }
    );
  } catch (err) {
    console.error('[Sync] saveUserQuizProgress:', err);
  }
}

export async function saveUserExamScoresToFirestore(userId, examScores) {
  if (!isFirebaseConfigured || !db || !userId) return;
  try {
    await setDoc(
      doc(db, getEnvCollection('quizProgress'), userId),
      { examScores: examScores || {}, updatedAt: serverTimestamp() },
      { merge: true }
    );
  } catch (err) {
    console.error('[Sync] saveUserExamScores:', err);
  }
}


// --- 7. CONTACT ADMIN SUPPORT REQUESTS (NÚT ☎️) ---
export async function saveSupportRequestToFirestore(reqItem) {
  if (!isFirebaseConfigured || !db || !reqItem?.id) return false;
  try {
    await setDoc(
      doc(db, getEnvCollection('supportRequests'), reqItem.id),
      { ...reqItem, updatedAt: serverTimestamp() },
      { merge: true }
    );
    return true;
  } catch (err) {
    console.error('[Sync] saveSupportRequest:', err);
    return false;
  }
}

export async function updateSupportRequestInFirestore(reqId, patch) {
  if (!isFirebaseConfigured || !db || !reqId) return false;
  try {
    await setDoc(
      doc(db, getEnvCollection('supportRequests'), reqId),
      { ...patch, updatedAt: serverTimestamp() },
      { merge: true }
    );
    return true;
  } catch (err) {
    console.error('[Sync] updateSupportRequest:', err);
    return false;
  }
}

export async function deleteSupportRequestFromFirestore(reqId) {
  if (!isFirebaseConfigured || !db || !reqId) return false;
  try {
    await deleteDoc(doc(db, getEnvCollection('supportRequests'), reqId));
    return true;
  } catch (err) {
    console.error('[Sync] deleteSupportRequest:', err);
    return false;
  }
}

export function subscribeUserSupportRequestsFromFirestore(userId, isAdmin, callback) {
  if (!isFirebaseConfigured || !db || !userId) return () => {};
  const collRef = collection(db, getEnvCollection('supportRequests'));
  const q = isAdmin
    ? query(collRef, orderBy('ts', 'desc'), limit(120))
    : query(collRef, where('userId', '==', userId), limit(50));
  return onSnapshot(
    q,
    (snap) => {
      const list = snap.docs
        .map((d) => ({ id: d.id, ...d.data() }))
        .sort((a, b) => (getTimeMs(b.ts || b.createdAt) - getTimeMs(a.ts || a.createdAt)));
      callback(list);
    },
    (err) => console.warn('[Sync] subscribeSupportRequests:', err?.code || err?.message)
  );
}


// --- 8. LIVE CLASSES & REPORTS SYNC ---
export async function saveClassToFirestore(clsItem) {
  if (!isFirebaseConfigured || !db || !clsItem?.id) return false;
  try {
    await setDoc(
      doc(db, getEnvCollection('classes'), clsItem.id),
      { ...clsItem, updatedAt: serverTimestamp() },
      { merge: true }
    );
    return true;
  } catch (err) {
    console.error('[Sync] saveClassToFirestore:', err);
    return false;
  }
}

export async function deleteClassFromFirestore(classId) {
  if (!isFirebaseConfigured || !db || !classId) return false;
  try {
    await deleteDoc(doc(db, getEnvCollection('classes'), classId));
    return true;
  } catch (err) {
    console.error('[Sync] deleteClassFromFirestore:', err);
    return false;
  }
}

// Lưu ý: Firestore cấm Document ID khớp mẫu __.*__, nên sử dụng ID hợp lệ không có dấu gạch dưới kép đầu/cuối
export const ATTENDANCE_FORMS_DOC_ID = 'nt_config_attendance_forms_v1';
export const CLASS_BULLETINS_DOC_ID = 'nt_config_class_bulletins_v1';

export async function saveAttendanceFormsToFirestore(formsList) {
  if (!isFirebaseConfigured || !db) return false;
  try {
    const cleanItems = (Array.isArray(formsList) ? formsList : []).map((f) => ({
      id: String(f.id || ''),
      title: String(f.title || '').trim(),
      url: String(f.url || '').trim(),
      note: String(f.note || '').trim(),
      createdBy: String(f.createdBy || ''),
      updatedAtMs: typeof f.updatedAtMs === 'number' ? f.updatedAtMs : Date.now()
    })).filter((f) => f.id && f.title && f.url);

    await setDoc(
      doc(db, getEnvCollection('classes'), ATTENDANCE_FORMS_DOC_ID),
      {
        id: ATTENDANCE_FORMS_DOC_ID,
        recordType: 'attendance_forms_config',
        forms: cleanItems,
        updatedAt: serverTimestamp()
      },
      { merge: true }
    );
    return true;
  } catch (err) {
    console.error('[Sync] saveAttendanceFormsToFirestore:', err);
    return false;
  }
}

export function subscribeAttendanceFormsFromFirestore(callback) {
  if (!isFirebaseConfigured || !db) return () => {};
  return onSnapshot(
    doc(db, getEnvCollection('classes'), ATTENDANCE_FORMS_DOC_ID),
    (snap) => {
      if (snap.exists()) {
        const data = snap.data() || {};
        callback(Array.isArray(data.forms) ? data.forms : [], { exists: true });
      } else {
        callback([], { exists: false });
      }
    },
    (err) => console.error('[Sync] subscribeAttendanceForms:', err)
  );
}

export async function saveClassBulletinsToFirestore(bulletinsList) {
  if (!isFirebaseConfigured || !db) return false;
  try {
    const cleanItems = (Array.isArray(bulletinsList) ? bulletinsList : []).map((b) => ({
      id: String(b.id || ''),
      title: String(b.title || '').trim(),
      content: String(b.content || '').trim(),
      tag: String(b.tag || 'Thông báo chung').trim(),
      linkUrl: String(b.linkUrl || '').trim(),
      pinned: Boolean(b.pinned),
      authorName: String(b.authorName || 'Ban quản trị'),
      createdAt: String(b.createdAt || new Date().toISOString()),
      updatedAtMs: typeof b.updatedAtMs === 'number' ? b.updatedAtMs : Date.now()
    })).filter((b) => b.id && b.title);

    await setDoc(
      doc(db, getEnvCollection('classes'), CLASS_BULLETINS_DOC_ID),
      {
        id: CLASS_BULLETINS_DOC_ID,
        recordType: 'class_bulletins_config',
        items: cleanItems,
        updatedAt: serverTimestamp()
      },
      { merge: true }
    );
    return true;
  } catch (err) {
    console.error('[Sync] saveClassBulletinsToFirestore:', err);
    return false;
  }
}

export function subscribeClassBulletinsFromFirestore(callback) {
  if (!isFirebaseConfigured || !db) return () => {};
  return onSnapshot(
    doc(db, getEnvCollection('classes'), CLASS_BULLETINS_DOC_ID),
    (snap) => {
      if (snap.exists()) {
        const data = snap.data() || {};
        callback(Array.isArray(data.items) ? data.items : [], { exists: true });
      } else {
        callback([], { exists: false });
      }
    },
    (err) => console.error('[Sync] subscribeClassBulletins:', err)
  );
}

export function subscribeClassesFromFirestore(
  callback,
  onAttendanceFormsCallback = null,
  onClassBulletinsCallback = null
) {
  if (!isFirebaseConfigured || !db) return () => {};
  const q = query(collection(db, getEnvCollection('classes')), limit(200));
  return onSnapshot(
    q,
    (snap) => {
      const classList = [];
      let foundAttendanceForms = null;
      let foundClassBulletins = null;
      snap.docs.forEach((d) => {
        const data = d.data() || {};
        if (d.id === ATTENDANCE_FORMS_DOC_ID || data.recordType === 'attendance_forms_config') {
          foundAttendanceForms = Array.isArray(data.forms) ? data.forms : [];
        } else if (d.id === CLASS_BULLETINS_DOC_ID || data.recordType === 'class_bulletins_config') {
          foundClassBulletins = Array.isArray(data.items) ? data.items : [];
        } else if (d.id === 'nt_config_learn_lessons_overrides_v1' || data.recordType === 'learn_lessons_overrides_config' || d.id === 'nt_mood_health_logs_v1' || data.recordType === 'mood_health_logs_config' || d.id === 'nt_config_dokkai_overrides_v1' || data.recordType === 'dokkai_overrides_config' || d.id === 'nt_config_exam_question_overrides_v1' || data.recordType === 'exam_overrides_config' || d.id === 'nt_kanji_n3_quick_test_results_v1' || data.recordType === 'kanji_n3_quick_test_results_config' || d.id === 'nt_config_kaiwa_overrides_v1' || data.recordType === 'kaiwa_overrides_config' || d.id === 'nt_config_ruby_overrides_v1' || data.recordType === 'ruby_overrides_config') {
          // Bản ghi cấu hình bài học Học cùng Nhất Tâm (bỏ qua khỏi danh sách lớp)
        } else {
          classList.push({ id: d.id, ...data });
        }
      });
      callback(classList);
      if (typeof onAttendanceFormsCallback === 'function' && foundAttendanceForms !== null) {
        onAttendanceFormsCallback(foundAttendanceForms);
      }
      if (typeof onClassBulletinsCallback === 'function' && foundClassBulletins !== null) {
        onClassBulletinsCallback(foundClassBulletins);
      }
    },
    (err) => console.error('[Sync] subscribeClasses:', err)
  );
}

export async function saveReportToFirestore(repItem) {
  if (!isFirebaseConfigured || !db || !repItem?.id) return false;
  try {
    await setDoc(
      doc(db, getEnvCollection('reports'), repItem.id),
      { ...repItem, updatedAt: serverTimestamp() },
      { merge: true }
    );
    return true;
  } catch (err) {
    console.error('[Sync] saveReportToFirestore:', err);
    return false;
  }
}

export function subscribeUserReportsFromFirestore(userId, isAdmin, callback) {
  if (!isFirebaseConfigured || !db || !userId) return () => {};
  const collRef = collection(db, getEnvCollection('reports'));
  const q = isAdmin
    ? query(collRef, limit(200))
    : query(collRef, where('reporterId', '==', userId), limit(50));
  return onSnapshot(
    q,
    (snap) => {
      const list = snap.docs
        .map((d) => ({ id: d.id, ...d.data() }))
        .sort((a, b) => (getTimeMs(b.createdAt) - getTimeMs(a.createdAt)));
      callback(list);
    },
    (err) => console.warn('[Sync] subscribeReports:', err?.code || err?.message)
  );
}

