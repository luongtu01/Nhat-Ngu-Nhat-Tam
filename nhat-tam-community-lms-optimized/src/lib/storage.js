import { getEnvStorageKey } from './envNamespace';

export function loadLocalState(key, fallback, legacyKeys = []) {
  try {
    const scopedKey = getEnvStorageKey(key);
    const raw = localStorage.getItem(scopedKey);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(fallback)) {
        return Array.isArray(parsed) ? parsed : fallback;
      }
      return parsed ?? fallback;
    }

    // Tự động kế thừa dữ liệu từ phiên bản trước trong cùng môi trường nếu có
    for (const oldKey of legacyKeys) {
      const scopedOldKey = getEnvStorageKey(oldKey);
      const oldRaw = localStorage.getItem(scopedOldKey);
      if (!oldRaw) continue;
      const parsedOld = JSON.parse(oldRaw);
      if (Array.isArray(fallback) && !Array.isArray(parsedOld)) continue;
      if (parsedOld != null) {
        localStorage.setItem(scopedKey, JSON.stringify(parsedOld));
        return parsedOld;
      }
    }
    return fallback;
  } catch {
    return fallback;
  }
}

export function saveLocalState(key, value) {
  try {
    localStorage.setItem(getEnvStorageKey(key), JSON.stringify(value));
  } catch {
    // Bỏ qua nếu vượt quota storage
  }
}

export function loadUserScopedState(baseKey, userId, fallback, legacyKeys = []) {
  const suffix = userId || 'guest';
  return loadLocalState(`${baseKey}__uid_${suffix}`, fallback, legacyKeys);
}

export function saveUserScopedState(baseKey, userId, value) {
  const suffix = userId || 'guest';
  saveLocalState(`${baseKey}__uid_${suffix}`, value);
}

// =============================================================================
// Quản lý phiên đăng nhập (tách riêng theo môi trường Test / Chính thức):
// - Khi chọn "Ghi nhớ mật khẩu": lưu trong localStorage đúng 7 ngày.
// - Khi không chọn: lưu trong sessionStorage (hết hiệu lực khi đóng trình duyệt).
// =============================================================================
const AUTH_PERSIST_KEY = 'nt_auth_persist_v3';
const AUTH_SESSION_KEY = 'nt_auth_session_v3';
const REMEMBER_TTL_MS = 7 * 24 * 60 * 60 * 1000;

export function saveAuthSession(userId, rememberMe = false) {
  try {
    const persistKey = getEnvStorageKey(AUTH_PERSIST_KEY);
    const sessionKey = getEnvStorageKey(AUTH_SESSION_KEY);
    localStorage.removeItem(persistKey);
    sessionStorage.removeItem(sessionKey);

    if (!userId) return;

    if (rememberMe) {
      const payload = {
        userId,
        expiresAt: Date.now() + REMEMBER_TTL_MS
      };
      localStorage.setItem(persistKey, JSON.stringify(payload));
    } else {
      sessionStorage.setItem(sessionKey, JSON.stringify({ userId }));
    }
  } catch {
    // Bỏ qua nếu trình duyệt chặn storage
  }
}

export function loadAuthSession() {
  try {
    const persistKey = getEnvStorageKey(AUTH_PERSIST_KEY);
    const sessionKey = getEnvStorageKey(AUTH_SESSION_KEY);

    const tempRaw = sessionStorage.getItem(sessionKey);
    if (tempRaw) {
      const parsedTemp = JSON.parse(tempRaw);
      if (parsedTemp?.userId) return parsedTemp.userId;
    }

    const persistRaw = localStorage.getItem(persistKey);
    if (persistRaw) {
      const parsed = JSON.parse(persistRaw);
      if (parsed?.userId && typeof parsed.expiresAt === 'number' && Date.now() < parsed.expiresAt) {
        return parsed.userId;
      }
      localStorage.removeItem(persistKey);
    }
  } catch {
    return null;
  }
  return null;
}

export function clearAuthSession() {
  try {
    localStorage.removeItem(getEnvStorageKey(AUTH_PERSIST_KEY));
    sessionStorage.removeItem(getEnvStorageKey(AUTH_SESSION_KEY));
  } catch {
    // Bỏ qua
  }
}

export async function hashPassword(plainText) {
  try {
    if (typeof crypto !== 'undefined' && crypto.subtle) {
      const data = new TextEncoder().encode(plainText);
      const digest = await crypto.subtle.digest('SHA-256', data);
      return Array.from(new Uint8Array(digest))
        .map((b) => b.toString(16).padStart(2, '0'))
        .join('');
    }
  } catch {
    // Fallback môi trường không có HTTPS crypto.subtle
  }
  return 'plain_' + btoa(unescape(encodeURIComponent(plainText)));
}

const TRANSLATION_CACHE_KEY = 'nt_translation_cache_v2';

export function getCachedTranslation(text, targetLang) {
  const cache = loadLocalState(TRANSLATION_CACHE_KEY, {});
  const key = `${targetLang}::${text.trim()}`;
  return cache[key] || null;
}

export function setCachedTranslation(text, targetLang, translatedText) {
  const cache = loadLocalState(TRANSLATION_CACHE_KEY, {});
  const key = `${targetLang}::${text.trim()}`;
  const keys = Object.keys(cache);
  if (keys.length > 200) {
    delete cache[keys[0]];
  }
  cache[key] = translatedText;
  saveLocalState(TRANSLATION_CACHE_KEY, cache);
}
