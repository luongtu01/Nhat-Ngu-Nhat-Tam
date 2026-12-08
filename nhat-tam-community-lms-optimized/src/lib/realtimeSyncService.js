import {
  collection,
  doc,
  setDoc,
  updateDoc,
  deleteDoc,
  query,
  orderBy,
  limit,
  onSnapshot,
  arrayUnion,
  serverTimestamp
} from 'firebase/firestore';
import { db, isFirebaseConfigured } from './firebase';
import { isIosDevice, isAndroidDevice } from './deviceNotifications';
import { getEnvCollection } from './envNamespace';

export function detectDeviceOs() {
  if (isIosDevice()) return 'iOS';
  if (isAndroidDevice()) return 'Android';
  return 'Web';
}

// Trạng thái Online/Offline hoàn toàn theo sự kiện tức thời (login, logout, visibilitychange, pagehide, online/offline)
// Không còn chu kỳ gửi tín hiệu 25 giây định kỳ để tiết kiệm pin và lượt ghi Firestore.
export function isUserOnlineNow(user) {
  if (!user || user.accessStatus === 'revoked') return false;
  return Boolean(user.isOnline);
}

// --- 1. USERS & EVENT-DRIVEN PRESENCE ---
export async function saveUserToFirestore(user) {
  if (!isFirebaseConfigured || !db || !user?.id) return false;
  try {
    await setDoc(
      doc(db, getEnvCollection('users'), user.id),
      { ...user, updatedAt: serverTimestamp() },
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
    // Luôn kèm username & name (nếu có) để Firestore Rules vượt qua cả trường hợp tạo mới (create) lẫn cập nhật (update)
    const identityFields = fullUserSnapshot
      ? {
          id: fullUserSnapshot.id || userId,
          username: fullUserSnapshot.username,
          name: fullUserSnapshot.name,
          systemRole: fullUserSnapshot.systemRole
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

export function getTodayDateKeyJst() {
  const now = new Date();
  const jst = new Date(now.getTime() + 9 * 60 * 60 * 1000);
  const y = jst.getUTCFullYear();
  const m = String(jst.getUTCMonth() + 1).padStart(2, '0');
  const d = String(jst.getUTCDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export async function syncUserPresence(userId, isOnline) {
  if (!isFirebaseConfigured || !db || !userId) return;
  try {
    const nowMs = Date.now();
    const todayKey = getTodayDateKeyJst();
    await setDoc(
      doc(db, getEnvCollection('users'), userId),
      {
        isOnline: Boolean(isOnline),
        lastSeenAt: nowMs,
        deviceOs: detectDeviceOs(),
        ...(isOnline
          ? {
              lastLoginAt: new Date(nowMs).toISOString(),
              attendanceDays: arrayUnion(todayKey)
            }
          : {}),
        updatedAt: serverTimestamp()
      },
      { merge: true }
    );
  } catch {
    // Bỏ qua khi thiết bị tạm mất kết nối
  }
}

export async function deleteUserFromFirestore(userId) {
  if (!isFirebaseConfigured || !db || !userId) return false;
  try {
    await Promise.allSettled([
      deleteDoc(doc(db, getEnvCollection('users'), userId)),
      deleteDoc(doc(db, getEnvCollection('profiles'), userId)),
      deleteDoc(doc(db, getEnvCollection('avatars'), userId))
    ]);
    return true;
  } catch (err) {
    console.error('[Sync] deleteUserFromFirestore:', err);
    return false;
  }
}

export function subscribeUsersFromFirestore(callback) {
  if (!isFirebaseConfigured || !db) return () => {};
  const q = query(collection(db, getEnvCollection('users')), limit(2000));
  return onSnapshot(
    q,
    (snap) => {
      const list = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
      callback(list);
    },
    (err) => console.error('[Sync] subscribeUsers:', err)
  );
}

// --- 2. FRIEND REQUESTS ---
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

export function subscribeFriendRequestsFromFirestore(callback) {
  if (!isFirebaseConfigured || !db) return () => {};
  const q = query(collection(db, getEnvCollection('friendRequests')), limit(500));
  return onSnapshot(
    q,
    (snap) => {
      const list = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
      callback(list);
    },
    (err) => console.error('[Sync] subscribeFriendRequests:', err)
  );
}

// --- 3. DIRECT CHAT MESSAGES ---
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

export function subscribeChatMessagesFromFirestore(callback) {
  if (!isFirebaseConfigured || !db) return () => {};
  const q = query(collection(db, getEnvCollection('chats')), orderBy('ts', 'asc'), limit(300));
  return onSnapshot(
    q,
    (snap) => {
      const list = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
      callback(list);
    },
    (err) => console.error('[Sync] subscribeChatMessages:', err)
  );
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

export function subscribeGroupsFromFirestore(callback) {
  if (!isFirebaseConfigured || !db) return () => {};
  const q = query(collection(db, getEnvCollection('groups')), limit(100));
  return onSnapshot(
    q,
    (snap) => {
      const list = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
      callback(list);
    },
    (err) => console.error('[Sync] subscribeGroups:', err)
  );
}

// --- 5. NOTIFICATIONS ---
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

export function subscribeNotificationsFromFirestore(callback) {
  if (!isFirebaseConfigured || !db) return () => {};
  const q = query(collection(db, getEnvCollection('notifications')), orderBy('ts', 'desc'), limit(80));
  return onSnapshot(
    q,
    (snap) => {
      const list = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
      callback(list);
    },
    (err) => console.error('[Sync] subscribeNotifications:', err)
  );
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

export function subscribeQuizProgressFromFirestore(callback, onExamScoresCallback = null) {
  if (!isFirebaseConfigured || !db) return () => {};
  const q = query(collection(db, getEnvCollection('quizProgress')), limit(2000));
  return onSnapshot(
    q,
    (snap) => {
      const map = {};
      const examMap = {};
      snap.docs.forEach((d) => {
        const data = d.data() || {};
        map[d.id] = data.collections && typeof data.collections === 'object' ? data.collections : {};
        if (data.examScores && typeof data.examScores === 'object') {
          examMap[d.id] = data.examScores;
        }
      });
      callback(map);
      if (typeof onExamScoresCallback === 'function') {
        onExamScoresCallback(examMap);
      }
    },
    (err) => console.error('[Sync] subscribeQuizProgress:', err)
  );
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

export function subscribeSupportRequestsFromFirestore(callback) {
  if (!isFirebaseConfigured || !db) return () => {};
  const q = query(collection(db, getEnvCollection('supportRequests')), orderBy('ts', 'desc'), limit(120));
  return onSnapshot(
    q,
    (snap) => {
      const list = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
      callback(list);
    },
    (err) => console.error('[Sync] subscribeSupportRequests:', err)
  );
}

// --- 8. LIVE CLASSES & REPORTS SYNC (ĐỒNG BỘ LỚP HỌC TRÊN iOS, ANDROID & WEB) ---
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

export function subscribeClassesFromFirestore(callback) {
  if (!isFirebaseConfigured || !db) return () => {};
  const q = query(collection(db, getEnvCollection('classes')), limit(200));
  return onSnapshot(
    q,
    (snap) => {
      const list = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
      callback(list);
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

export function subscribeReportsFromFirestore(callback) {
  if (!isFirebaseConfigured || !db) return () => {};
  const q = query(collection(db, getEnvCollection('reports')), limit(200));
  return onSnapshot(
    q,
    (snap) => {
      const list = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
      callback(list);
    },
    (err) => console.error('[Sync] subscribeReports:', err)
  );
}
