import { doc, getDoc, setDoc, serverTimestamp } from 'firebase/firestore';
import { db, isFirebaseConfigured } from './firebase';
import { getEnvCollection } from './envNamespace';
import { loadLocalState, saveLocalState } from './storage';

const RUBY_OVERRIDES_DOC_ID = 'nt_config_ruby_overrides_v1';
const LOCAL_RUBY_OVERRIDES_KEY = 'nt_ruby_overrides_v1';
const LOCAL_RUBY_FETCHED_AT_KEY = 'nt_ruby_overrides_fetched_at_v1';
const RUBY_CACHE_TTL_MS = 30 * 60 * 1000;

let cachedRubyMap = loadLocalState(LOCAL_RUBY_OVERRIDES_KEY, {});
if (!cachedRubyMap || typeof cachedRubyMap !== 'object' || Array.isArray(cachedRubyMap)) {
  cachedRubyMap = {};
}
let inFlightFetch = null;
const listeners = new Set();

function notifyAll() {
  listeners.forEach((cb) => {
    try {
      cb(cachedRubyMap);
    } catch {}
  });
}

function setRubyMap(incoming, replace = false) {
  if (!incoming || typeof incoming !== 'object' || Array.isArray(incoming)) return;
  cachedRubyMap = replace ? { ...incoming } : { ...cachedRubyMap, ...incoming };
  saveLocalState(LOCAL_RUBY_OVERRIDES_KEY, cachedRubyMap);
  notifyAll();
}

async function fetchRubyOverridesOnce({ force = false } = {}) {
  if (!isFirebaseConfigured || !db) return cachedRubyMap;
  const lastAt = Number(loadLocalState(LOCAL_RUBY_FETCHED_AT_KEY, 0)) || 0;
  if (!force && lastAt > 0 && Date.now() - lastAt < RUBY_CACHE_TTL_MS) {
    return cachedRubyMap;
  }
  if (inFlightFetch) return inFlightFetch;

  inFlightFetch = (async () => {
    try {
      const snap = await getDoc(doc(db, getEnvCollection('systemConfigs'), RUBY_OVERRIDES_DOC_ID));
      if (snap.exists() && snap.data()?.items && typeof snap.data().items === 'object') {
        setRubyMap(snap.data().items, true);
      } else {
        const fbSnap = await getDoc(doc(db, getEnvCollection('classes'), RUBY_OVERRIDES_DOC_ID)).catch(() => null);
        if (fbSnap?.exists() && fbSnap.data()?.items && typeof fbSnap.data().items === 'object') {
          setRubyMap(fbSnap.data().items, true);
        }
      }
      saveLocalState(LOCAL_RUBY_FETCHED_AT_KEY, Date.now());
    } catch (err) {
      console.warn('[RubyEdit] fetch:', err?.code || err?.message);
    } finally {
      inFlightFetch = null;
    }
    return cachedRubyMap;
  })();

  return inFlightFetch;
}

export function getCachedRubyOverrides() {
  return cachedRubyMap;
}

export function subscribeRubyOverrides(callback) {
  listeners.add(callback);
  callback(cachedRubyMap);
  fetchRubyOverridesOnce();
  return () => {
    listeners.delete(callback);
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
    saveLocalState(LOCAL_RUBY_FETCHED_AT_KEY, Date.now());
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
      saveLocalState(LOCAL_RUBY_FETCHED_AT_KEY, Date.now());
      return true;
    } catch (fallbackErr) {
      console.error('[RubyEdit] save failed:', fallbackErr);
      return false;
    }
  }
}

export async function saveRubyOverride(kanjiWord, reading, updatedBy = '') {
  const key = String(kanjiWord || '').trim();
  if (!key) return false;
  const val = String(reading || '').trim();
  const nextMap = { ...cachedRubyMap, [key]: val };
  setRubyMap(nextMap, true);
  return persistRubyMap(nextMap, updatedBy);
}

export async function resetRubyOverride(kanjiWord, updatedBy = '') {
  const key = String(kanjiWord || '').trim();
  if (!key) return false;
  const nextMap = { ...cachedRubyMap };
  delete nextMap[key];
  setRubyMap(nextMap, true);
  return persistRubyMap(nextMap, updatedBy);
}
