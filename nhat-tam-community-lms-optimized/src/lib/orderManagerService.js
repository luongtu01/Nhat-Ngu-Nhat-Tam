import { doc, getDoc, setDoc, serverTimestamp } from 'firebase/firestore';
import { db, isFirebaseConfigured } from './firebase';
import { getEnvCollection } from './envNamespace';
import { loadLocalState, saveLocalState } from './storage';

const DISPLAY_ORDER_DOC_ID = 'nt_config_display_order_v1';
const LOCAL_ORDER_KEY = 'nt_display_order_map_v1';
const LOCAL_ORDER_FETCHED_AT_KEY = 'nt_display_order_fetched_at_v1';
const ORDER_CACHE_TTL_MS = 30 * 60 * 1000;

let cachedOrderMap = loadLocalState(LOCAL_ORDER_KEY, {});
let inFlight = null;
const listeners = new Set();

function notifyAll() {
  listeners.forEach((cb) => {
    try {
      cb(cachedOrderMap);
    } catch {}
  });
}

async function fetchDisplayOrdersOnce({ force = false } = {}) {
  if (!isFirebaseConfigured || !db) return cachedOrderMap;
  const lastAt = Number(loadLocalState(LOCAL_ORDER_FETCHED_AT_KEY, 0)) || 0;
  if (!force && lastAt > 0 && Date.now() - lastAt < ORDER_CACHE_TTL_MS) {
    return cachedOrderMap;
  }
  if (inFlight) return inFlight;

  inFlight = (async () => {
    try {
      const snap = await getDoc(doc(db, getEnvCollection('systemConfigs'), DISPLAY_ORDER_DOC_ID));
      if (snap.exists()) {
        const incoming = snap.data()?.orders;
        if (incoming && typeof incoming === 'object') {
          cachedOrderMap = { ...cachedOrderMap, ...incoming };
          saveLocalState(LOCAL_ORDER_KEY, cachedOrderMap);
          notifyAll();
        }
      }
      saveLocalState(LOCAL_ORDER_FETCHED_AT_KEY, Date.now());
    } catch (err) {
      console.warn('[Order] fetchDisplayOrders:', err?.code || err?.message);
    } finally {
      inFlight = null;
    }
    return cachedOrderMap;
  })();

  return inFlight;
}

export function getCachedDisplayOrderMap() {
  return cachedOrderMap;
}

export function subscribeDisplayOrders(callback) {
  listeners.add(callback);
  callback(cachedOrderMap);
  fetchDisplayOrdersOnce();
  return () => {
    listeners.delete(callback);
  };
}

export async function saveDisplayOrderForScope(scopeKey, orderedIds = [], updatedBy = '') {
  if (!scopeKey || !Array.isArray(orderedIds)) return false;
  const cleanIds = orderedIds.map((id) => String(id)).filter(Boolean);
  const nextMap = { ...cachedOrderMap, [scopeKey]: cleanIds };
  cachedOrderMap = nextMap;
  saveLocalState(LOCAL_ORDER_KEY, nextMap);
  notifyAll();

  if (!isFirebaseConfigured || !db) return true;
  try {
    const docRef = doc(db, getEnvCollection('systemConfigs'), DISPLAY_ORDER_DOC_ID);
    await setDoc(
      docRef,
      {
        orders: { [scopeKey]: cleanIds },
        updatedBy: updatedBy || 'Admin',
        updatedAt: serverTimestamp()
      },
      { merge: true }
    );
    saveLocalState(LOCAL_ORDER_FETCHED_AT_KEY, Date.now());
    return true;
  } catch (err) {
    console.warn('[Order] saveDisplayOrder:', err?.code || err?.message);
    return false;
  }
}

export function applyDisplayOrder(items = [], orderedIds = []) {
  if (!Array.isArray(items) || items.length <= 1) return Array.isArray(items) ? items : [];
  if (!Array.isArray(orderedIds) || orderedIds.length === 0) return items;
  const rankMap = new Map();
  orderedIds.forEach((id, idx) => rankMap.set(String(id), idx));
  return [...items].sort((a, b) => {
    const ra = rankMap.has(String(a?.id)) ? rankMap.get(String(a?.id)) : Number.MAX_SAFE_INTEGER;
    const rb = rankMap.has(String(b?.id)) ? rankMap.get(String(b?.id)) : Number.MAX_SAFE_INTEGER;
    if (ra !== rb) return ra - rb;
    return 0;
  });
}
