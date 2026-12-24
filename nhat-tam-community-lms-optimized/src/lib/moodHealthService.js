import { doc, onSnapshot, setDoc, runTransaction, serverTimestamp } from 'firebase/firestore';
import { db, isFirebaseConfigured } from './firebase';
import { getEnvCollection } from './envNamespace';
import { loadLocalState, saveLocalState } from './storage';

const MOOD_LOGS_DOC_ID = 'nt_mood_health_logs_v1';
const LOCAL_MOOD_LOGS_KEY = 'nt_mood_health_logs_v1';
const MAX_STORED_MOOD_LOGS = 500;

export const MOOD_OPTIONS = [
  {
    id: 'happy',
    label: 'Vui vẻ',
    emoji: '😊',
    chipCls: 'bg-emerald-50 text-emerald-800 border-emerald-200',
    activeCls: 'bg-emerald-600 text-white border-emerald-600 ring-4 ring-emerald-200'
  },
  {
    id: 'tired',
    label: 'Mệt mỏi',
    emoji: '😮‍💨',
    chipCls: 'bg-slate-100 text-slate-800 border-slate-300',
    activeCls: 'bg-slate-700 text-white border-slate-700 ring-4 ring-slate-200'
  },
  {
    id: 'sad',
    label: 'Buồn',
    emoji: '😢',
    chipCls: 'bg-sky-50 text-sky-800 border-sky-200',
    activeCls: 'bg-sky-600 text-white border-sky-600 ring-4 ring-sky-200'
  },
  {
    id: 'anxious',
    label: 'Lo lắng',
    emoji: '😟',
    chipCls: 'bg-amber-50 text-amber-800 border-amber-200',
    activeCls: 'bg-amber-500 text-slate-950 border-amber-500 ring-4 ring-amber-200'
  },
  {
    id: 'angry',
    label: 'Tức giận',
    emoji: '😡',
    chipCls: 'bg-red-50 text-red-800 border-red-200',
    activeCls: 'bg-red-600 text-white border-red-600 ring-4 ring-red-200'
  }
];

export function getMoodOptionById(moodId) {
  const found = MOOD_OPTIONS.find((m) => m.id === moodId);
  if (found) return found;
  if (moodId === 'joyful') {
    return {
      id: 'joyful',
      label: 'Yêu đời',
      emoji: '🥰',
      chipCls: 'bg-rose-50 text-rose-800 border-rose-200',
      activeCls: 'bg-rose-600 text-white border-rose-600 ring-4 ring-rose-200'
    };
  }
  return MOOD_OPTIONS[0];
}

function getTodayDateKeyJst() {
  const now = new Date();
  const jst = new Date(now.getTime() + 9 * 60 * 60 * 1000);
  const y = jst.getUTCFullYear();
  const m = String(jst.getUTCMonth() + 1).padStart(2, '0');
  const d = String(jst.getUTCDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

let cachedLogs = loadLocalState(LOCAL_MOOD_LOGS_KEY, []);
if (!Array.isArray(cachedLogs)) cachedLogs = [];

let unsubPrimary = null;
let unsubFallback = null;
const listeners = new Set();

function notifyAll() {
  listeners.forEach((cb) => {
    try {
      cb(cachedLogs);
    } catch {
      // Bỏ qua lỗi callback đơn lẻ
    }
  });
}

function setLogsState(incoming) {
  if (!Array.isArray(incoming)) return;
  const sorted = [...incoming]
    .filter((item) => item && item.id && item.userId)
    .sort((a, b) => (Number(b.createdAt) || 0) - (Number(a.createdAt) || 0))
    .slice(0, MAX_STORED_MOOD_LOGS);
  cachedLogs = sorted;
  saveLocalState(LOCAL_MOOD_LOGS_KEY, sorted);
  notifyAll();
}

function ensureSubscription() {
  if (!isFirebaseConfigured || !db) return;
  const attachFallback = () => {
    if (unsubFallback || !isFirebaseConfigured || !db) return;

    unsubFallback = onSnapshot(
      doc(db, getEnvCollection('classes'), MOOD_LOGS_DOC_ID),
      (snap) => {
        if (!snap.exists()) return;
        const data = snap.data() || {};
        if (Array.isArray(data.items)) {
          setLogsState(data.items);
        }
      },
      () => {
        // Bỏ qua nếu chưa có bản ghi dự phòng
      }
    );
  };
  if (!unsubPrimary) {

    unsubPrimary = onSnapshot(
      doc(db, getEnvCollection('systemConfigs'), MOOD_LOGS_DOC_ID),
      (snap) => {
        if (!snap.exists()) return;
        const data = snap.data() || {};
        if (Array.isArray(data.items)) {
          setLogsState(data.items);
        }
      },
      (err) => { console.warn('[MoodHealth] primary sub:', err?.code || err?.message); attachFallback(); }
    );
  }
}

export function getCachedMoodHealthLogs() {
  return cachedLogs;
}

export function subscribeMoodHealthLogs(callback) {
  listeners.add(callback);
  callback(cachedLogs);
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

async function persistLogsToCloud(nextItems, updatedBy = '') {
  if (!isFirebaseConfigured || !db) return true;
  try {
    await setDoc(
      doc(db, getEnvCollection('systemConfigs'), MOOD_LOGS_DOC_ID),
      {
        items: nextItems,
        updatedBy: String(updatedBy || ''),
        updatedAt: serverTimestamp()
      },
      { merge: true }
    );
    return true;
  } catch (primaryErr) {
    console.warn('[MoodHealth] primary write fallback:', primaryErr?.code || primaryErr?.message);
    try {
      await setDoc(
        doc(db, getEnvCollection('classes'), MOOD_LOGS_DOC_ID),
        {
          id: MOOD_LOGS_DOC_ID,
          recordType: 'mood_health_logs_config',
          items: nextItems,
          updatedBy: String(updatedBy || ''),
          updatedAt: serverTimestamp()
        },
        { merge: true }
      );
      return true;
    } catch (fallbackErr) {
      console.error('[MoodHealth] save failed:', fallbackErr);
      return false;
    }
  }
}

const LOCAL_MOOD_DAY_PREFIX = 'nt_mood_submitted_day_v1_';

export function hasUserSubmittedMoodToday(userId) {
  if (!userId) return false;
  const todayKey = getTodayDateKeyJst();
  try {
    if (typeof localStorage !== 'undefined') {
      const savedDay = localStorage.getItem(`${LOCAL_MOOD_DAY_PREFIX}${userId}`);
      if (savedDay === todayKey) return true;
    }
  } catch {
    // Bỏ qua lỗi đọc storage
  }
  return cachedLogs.some((item) => item && item.userId === userId && item.dateKeyJst === todayKey);
}

export async function submitUserMoodCheckin(user, moodId, noteText = '') {
  if (!user?.id || !moodId) return false;
  const moodObj = getMoodOptionById(moodId);
  const nowMs = Date.now();
  const todayKey = getTodayDateKeyJst();
  const entry = {
    id: `mood_${nowMs}_${Math.random().toString(36).slice(2, 6)}`,
    userId: user.id,
    username: String(user.username || ''),
    userName: String(user.name || 'Thành viên'),
    memberType: String(user.memberType || 'member'),
    moodId: moodObj.id,
    moodLabel: moodObj.label,
    moodEmoji: moodObj.emoji,
    note: String(noteText || '').trim().slice(0, 500),
    dateKeyJst: todayKey,
    createdAt: nowMs
  };

  try {
    if (typeof localStorage !== 'undefined') {
      localStorage.setItem(`${LOCAL_MOOD_DAY_PREFIX}${user.id}`, todayKey);
    }
  } catch {
    // Bỏ qua lỗi ghi storage
  }

  const optimistic = [entry, ...cachedLogs].slice(0, MAX_STORED_MOOD_LOGS);
  setLogsState(optimistic);
  if (!isFirebaseConfigured || !db) return true;
  const primaryRef = doc(db, getEnvCollection('systemConfigs'), MOOD_HEALTH_DOC_ID);
  try {
    const merged = await runTransaction(db, async (tx) => {
      const snap = await tx.get(primaryRef);
      const serverItems = snap.exists() && Array.isArray(snap.data()?.items) ? snap.data().items : [];
      const nextItems = [entry, ...serverItems.filter((x) => x && x.id !== entry.id)].slice(0, MAX_STORED_MOOD_LOGS);
      tx.set(
        primaryRef,
        { items: nextItems, updatedBy: String(entry.userName || ''), updatedAt: serverTimestamp() },
        { merge: true }
      );
      return nextItems;
    });
    setLogsState(merged);
    return true;
  } catch (txErr) {
    console.warn('[MoodHealth] transaction fallback:', txErr?.code || txErr?.message);
    return persistLogsToCloud(optimistic, entry.userName);
  }
}

export async function deleteMoodHealthLog(entryId, deletedBy = '') {
  if (!entryId) return false;
  const optimistic = cachedLogs.filter((item) => item && item.id !== entryId);
  setLogsState(optimistic);
  if (!isFirebaseConfigured || !db) return true;
  const primaryRef = doc(db, getEnvCollection('systemConfigs'), MOOD_HEALTH_DOC_ID);
  try {
    const merged = await runTransaction(db, async (tx) => {
      const snap = await tx.get(primaryRef);
      const serverItems = snap.exists() && Array.isArray(snap.data()?.items) ? snap.data().items : [];
      const nextItems = serverItems.filter((item) => item && item.id !== entryId);
      tx.set(
        primaryRef,
        { items: nextItems, updatedBy: String(deletedBy || ''), updatedAt: serverTimestamp() },
        { merge: true }
      );
      return nextItems;
    });
    setLogsState(merged);
    return true;
  } catch (txErr) {
    console.warn('[MoodHealth] delete transaction fallback:', txErr?.code || txErr?.message);
    return persistLogsToCloud(optimistic, deletedBy);
  }
}
