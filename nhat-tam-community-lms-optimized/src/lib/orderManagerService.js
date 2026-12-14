import { doc, onSnapshot, setDoc, serverTimestamp } from 'firebase/firestore';
import { db, isFirebaseConfigured } from './firebase';
import { getEnvCollection } from './envNamespace';
import { loadLocalState, saveLocalState } from './storage';

const DISPLAY_ORDER_DOC_ID = 'nt_config_display_order_v1';
const LOCAL_ORDER_KEY = 'nt_display_order_map_v1';

let cachedOrderMap = loadLocalState(LOCAL_ORDER_KEY, {});
let sharedUnsub = null;
const listeners = new Set();

function notifyAll() {
  listeners.forEach((cb) => {
    try {
      cb(cachedOrderMap);
    } catch {
      // Bỏ qua lỗi callback đơn lẻ
    }
  });
}

function ensureSharedSubscription() {
  if (sharedUnsub || !isFirebaseConfigured || !db) return;
  const docRef = doc(db, getEnvCollection('systemConfigs'), DISPLAY_ORDER_DOC_ID);
  sharedUnsub = onSnapshot(
    docRef,
    (snap) => {
      if (!snap.exists()) return;
      const data = snap.data() || {};
      const incoming = data.orders && typeof data.orders === 'object' ? data.orders : {};
      cachedOrderMap = { ...cachedOrderMap, ...incoming };
      saveLocalState(LOCAL_ORDER_KEY, cachedOrderMap);
      notifyAll();
    },
    (err) => console.warn('[Order] subscribeDisplayOrders:', err?.code || err?.message)
  );
}

export function getCachedDisplayOrderMap() {
  return cachedOrderMap;
}

export function subscribeDisplayOrders(callback) {
  listeners.add(callback);
  callback(cachedOrderMap);
  ensureSharedSubscription();
  return () => {
    listeners.delete(callback);
    if (listeners.size === 0 && sharedUnsub) {
      sharedUnsub();
      sharedUnsub = null;
    }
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
