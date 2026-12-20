import { doc, onSnapshot, setDoc, serverTimestamp } from 'firebase/firestore';
import { db, isFirebaseConfigured } from './firebase';
import { getEnvCollection } from './envNamespace';
import { loadLocalState, saveLocalState } from './storage';

const RUBY_OVERRIDES_DOC_ID = 'nt_config_ruby_overrides_v1';
const LOCAL_RUBY_OVERRIDES_KEY = 'nt_ruby_overrides_v1';

let cachedRubyMap = loadLocalState(LOCAL_RUBY_OVERRIDES_KEY, {});
if (!cachedRubyMap || typeof cachedRubyMap !== 'object' || Array.isArray(cachedRubyMap)) {
  cachedRubyMap = {};
}

let unsubPrimary = null;
let unsubFallback = null;
const listeners = new Set();

function notifyAll() {
  listeners.forEach((cb) => {
    try {
      cb(cachedRubyMap);
    } catch {
      // Bỏ qua lỗi callback đơn lẻ
    }
  });
}

function setRubyMap(incoming, replace = false) {
  if (!incoming || typeof incoming !== 'object' || Array.isArray(incoming)) return;
  cachedRubyMap = replace ? { ...incoming } : { ...cachedRubyMap, ...incoming };
  saveLocalState(LOCAL_RUBY_OVERRIDES_KEY, cachedRubyMap);
  notifyAll();
}

function ensureSub() {
  if (!isFirebaseConfigured || !db) return;
  if (!unsubPrimary) {
    unsubPrimary = onSnapshot(
      doc(db, getEnvCollection('systemConfigs'), RUBY_OVERRIDES_DOC_ID),
      (snap) => {
        if (!snap.exists()) return;
        const data = snap.data() || {};
        if (data.items && typeof data.items === 'object') {
          setRubyMap(data.items, true);
        }
      },
      (err) => console.warn('[RubyEdit] primary sub:', err?.code || err?.message)
    );
  }
  if (!unsubFallback) {
    unsubFallback = onSnapshot(
      doc(db, getEnvCollection('classes'), RUBY_OVERRIDES_DOC_ID),
      (snap) => {
        if (!snap.exists()) return;
        const data = snap.data() || {};
        if (data.items && typeof data.items === 'object') {
          setRubyMap(data.items, true);
        }
      },
      () => {}
    );
  }
}

export function getCachedRubyOverrides() {
  return cachedRubyMap;
}

export function subscribeRubyOverrides(callback) {
  listeners.add(callback);
  callback(cachedRubyMap);
  ensureSub();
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

async function persistRubyMap(nextMap, updatedBy = '') {
  if (!isFirebaseConfigured || !db) return true;
  try {
    await setDoc(
      doc(db, getEnvCollection('systemConfigs'), RUBY_OVERRIDES_DOC_ID),
      { items: nextMap, updatedBy: String(updatedBy || ''), updatedAt: serverTimestamp() },
      { merge: true }
    );
    return true;
  } catch (err) {
    console.warn('[RubyEdit] primary write fallback:', err?.code || err?.message);
    try {
      await setDoc(
        doc(db, getEnvCollection('classes'), RUBY_OVERRIDES_DOC_ID),
        {
          id: RUBY_OVERRIDES_DOC_ID,
          recordType: 'ruby_overrides_config',
          items: nextMap,
          updatedBy: String(updatedBy || ''),
          updatedAt: serverTimestamp()
        },
        { merge: true }
      );
      return true;
    } catch (fallbackErr) {
      console.error('[RubyEdit] save failed:', fallbackErr);
      return false;
    }
  }
}

/**
 * Lưu chỉnh sửa 1 mục thẻ Ruby.
 * - reading = chuỗi Kana -> đổi/thêm cách đọc cho kanjiWord
 * - reading = '' -> ẩn hoàn toàn ふりがな cho kanjiWord trên toàn hệ thống
 */
export async function saveRubyOverride(kanjiWord, reading, updatedBy = '') {
  const key = String(kanjiWord || '').trim();
  if (!key) return false;
  const val = String(reading || '').trim();
  const nextMap = { ...cachedRubyMap, [key]: val };
  setRubyMap(nextMap, true);
  return persistRubyMap(nextMap, updatedBy);
}

/**
 * Xóa bản ghi đè của 1 từ (khôi phục lại cách đọc mặc định của hệ thống).
 */
export async function resetRubyOverride(kanjiWord, updatedBy = '') {
  const key = String(kanjiWord || '').trim();
  if (!key) return false;
  const nextMap = { ...cachedRubyMap };
  delete nextMap[key];
  setRubyMap(nextMap, true);
  return persistRubyMap(nextMap, updatedBy);
}
