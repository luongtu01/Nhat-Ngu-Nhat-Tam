import { doc, onSnapshot, setDoc, runTransaction, serverTimestamp } from 'firebase/firestore';
import { db, isFirebaseConfigured } from './firebase';
import { getEnvCollection } from './envNamespace';
import { loadLocalState, saveLocalState } from './storage';

const QUICK_TEST_RESULTS_DOC_ID = 'nt_kanji_n3_quick_test_results_v1';
const LOCAL_QUICK_TEST_RESULTS_KEY = 'nt_kanji_n3_quick_test_results_v1';

// Thời gian lưu giữ kết quả Test nhanh: 90 phút (sau 90 phút tự động xóa khỏi máy chủ)
export const QUICK_TEST_RESULT_TTL_MS = 90 * 60 * 1000;
const MAX_STORED_QUICK_TEST_RESULTS = 300;

export function pruneExpiredQuickTestResults(items, nowMs = Date.now()) {
  if (!Array.isArray(items)) return [];
  return items
    .filter((item) => {
      if (!item || !item.id || !item.completedAt) return false;
      const completedAt = Number(item.completedAt) || 0;
      const expiresAt = Number(item.expiresAt) || completedAt + QUICK_TEST_RESULT_TTL_MS;
      return expiresAt > nowMs && nowMs - completedAt < QUICK_TEST_RESULT_TTL_MS;
    })
    .sort((a, b) => (Number(b.completedAt) || 0) - (Number(a.completedAt) || 0))
    .slice(0, MAX_STORED_QUICK_TEST_RESULTS);
}

export function formatQuickTestRemainingLabel(item, nowMs = Date.now()) {
  if (!item) return '';
  const completedAt = Number(item.completedAt) || 0;
  const expiresAt = Number(item.expiresAt) || completedAt + QUICK_TEST_RESULT_TTL_MS;
  const diffMs = expiresAt - nowMs;
  if (diffMs <= 0) return 'Sắp tự xóa';
  const mins = Math.ceil(diffMs / 60000);
  return `Còn ${mins} phút`;
}

let cachedResults = pruneExpiredQuickTestResults(loadLocalState(LOCAL_QUICK_TEST_RESULTS_KEY, []));
let unsubPrimary = null;
let unsubFallback = null;
let lastCloudPurgeAt = 0;
const listeners = new Set();

function notifyAll() {
  listeners.forEach((cb) => {
    try {
      cb(cachedResults);
    } catch {
      // Bỏ qua lỗi callback đơn lẻ
    }
  });
}

function setResultsState(incoming) {
  const pruned = pruneExpiredQuickTestResults(incoming);
  cachedResults = pruned;
  saveLocalState(LOCAL_QUICK_TEST_RESULTS_KEY, pruned);
  notifyAll();
  return pruned;
}

async function persistResultsToCloud(nextItems, updatedBy = '') {
  if (!isFirebaseConfigured || !db) return true;
  try {
    await setDoc(
      doc(db, getEnvCollection('systemConfigs'), QUICK_TEST_RESULTS_DOC_ID),
      {
        items: nextItems,
        ttlMinutes: 90,
        updatedBy: String(updatedBy || ''),
        updatedAt: serverTimestamp()
      },
      { merge: true }
    );
    return true;
  } catch (primaryErr) {
    console.warn('[QuickTestResults] primary write fallback:', primaryErr?.code || primaryErr?.message);
    try {
      await setDoc(
        doc(db, getEnvCollection('classes'), QUICK_TEST_RESULTS_DOC_ID),
        {
          id: QUICK_TEST_RESULTS_DOC_ID,
          recordType: 'kanji_n3_quick_test_results_config',
          items: nextItems,
          ttlMinutes: 90,
          updatedBy: String(updatedBy || ''),
          updatedAt: serverTimestamp()
        },
        { merge: true }
      );
      return true;
    } catch (fallbackErr) {
      console.error('[QuickTestResults] save failed:', fallbackErr);
      return false;
    }
  }
}

function handleIncomingSnapshot(rawItems) {
  if (!Array.isArray(rawItems)) return;
  const pruned = setResultsState(rawItems);
  // Nếu máy chủ vẫn còn chứa bản ghi đã quá 90 phút -> tự động ghi lại danh sách sạch để giảm dung lượng Firestore
  const nowMs = Date.now();
  if (rawItems.length > pruned.length && nowMs - lastCloudPurgeAt > 30 * 1000) {
    lastCloudPurgeAt = nowMs;
    persistResultsToCloud(pruned, 'auto-ttl-90m');
  }
}

function ensureSubscription() {
  if (!isFirebaseConfigured || !db) return;
  const attachFallback = () => {
    if (unsubFallback || !isFirebaseConfigured || !db) return;

    unsubFallback = onSnapshot(
      doc(db, getEnvCollection('classes'), QUICK_TEST_RESULTS_DOC_ID),
      (snap) => {
        if (!snap.exists()) return;
        const data = snap.data() || {};
        if (Array.isArray(data.items)) {
          handleIncomingSnapshot(data.items);
        }
      },
      () => {
        // Bỏ qua nếu chưa có bản ghi dự phòng
      }
    );
  };
  if (!unsubPrimary) {

    unsubPrimary = onSnapshot(
      doc(db, getEnvCollection('systemConfigs'), QUICK_TEST_RESULTS_DOC_ID),
      (snap) => {
        if (!snap.exists()) return;
        const data = snap.data() || {};
        if (Array.isArray(data.items)) {
          handleIncomingSnapshot(data.items);
        }
      },
      (err) => { console.warn('[QuickTestResults] primary sub:', err?.code || err?.message); attachFallback(); }
    );
  }
}

export function getCachedKanjiN3QuickTestResults() {
  cachedResults = pruneExpiredQuickTestResults(cachedResults);
  return cachedResults;
}

export function subscribeKanjiN3QuickTestResults(callback) {
  listeners.add(callback);
  cachedResults = pruneExpiredQuickTestResults(cachedResults);
  callback(cachedResults);
  ensureSubscription();
  return () => {
    listeners.delete(callback);
    if (listeners.size === 0) {
      if (unsubPrimary) {
        unsubPrimary();
        unsubPrimary = null;
      }
      if (unsubFallback) {
        unsubFallback();
        unsubFallback = null;
      }
    }
  };
}

export async function purgeExpiredKanjiN3QuickTestResultsNow() {
  const beforeCount = cachedResults.length;
  const pruned = setResultsState(cachedResults);
  if (pruned.length < beforeCount) {
    lastCloudPurgeAt = Date.now();
    await persistResultsToCloud(pruned, 'auto-ttl-90m');
  }
  return pruned;
}

export async function submitKanjiN3QuickTestResult({
  user,
  lessonId,
  lessonTitle,
  correctCount,
  totalCount
}) {
  if (!user?.id || !lessonId || !totalCount) return false;
  const nowMs = Date.now();
  const safeCorrect = Math.max(0, Number(correctCount) || 0);
  const safeTotal = Math.max(1, Number(totalCount) || 1);
  const percent = Math.round((safeCorrect / safeTotal) * 100);

  const entry = {
    id: `qt_${nowMs}_${Math.random().toString(36).slice(2, 6)}`,
    userId: user.id,
    username: String(user.username || ''),
    userName: String(user.name || 'Thành viên'),
    memberType: String(user.memberType || 'member'),
    lessonId: String(lessonId),
    lessonTitle: String(lessonTitle || ''),
    correctCount: safeCorrect,
    totalCount: safeTotal,
    percent,
    completedAt: nowMs,
    expiresAt: nowMs + QUICK_TEST_RESULT_TTL_MS
  };

  // Lọc bỏ mọi bản ghi quá 90 phút trước khi lưu kết quả mới lên máy chủ
  const activeExisting = pruneExpiredQuickTestResults(cachedResults, nowMs);
  const optimisticItems = [entry, ...activeExisting].slice(0, 300);
  setResultsState(optimisticItems);

  if (!isFirebaseConfigured || !db) return true;
  const primaryRef = doc(db, getEnvCollection('systemConfigs'), QUICK_TEST_RESULTS_DOC_ID);
  try {
    const merged = await runTransaction(db, async (tx) => {
      const snap = await tx.get(primaryRef);
      const serverItems = snap.exists() && Array.isArray(snap.data()?.items) ? snap.data().items : [];
      const activeServer = pruneExpiredQuickTestResults(serverItems, nowMs);
      const nextItems = [entry, ...activeServer.filter((x) => x && x.id !== entry.id)].slice(0, 300);
      tx.set(
        primaryRef,
        { items: nextItems, updatedBy: String(entry.userName || ''), updatedAt: serverTimestamp() },
        { merge: true }
      );
      return nextItems;
    });
    setResultsState(merged);
    return true;
  } catch (txErr) {
    console.warn('[QuickTestResults] transaction fallback:', txErr?.code || txErr?.message);
    return persistResultsToCloud(optimisticItems, entry.userName);
  }
}
