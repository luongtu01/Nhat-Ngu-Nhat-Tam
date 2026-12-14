export function loadLocalState(key, fallback, legacyKeys = []) {
  try {
    const raw = localStorage.getItem(key);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(fallback)) {
        return Array.isArray(parsed) ? parsed : fallback;
      }
      return parsed ?? fallback;
    }

    // Tự động kế thừa dữ liệu từ phiên bản trước nếu có để không mất tài khoản / bài viết / từ vựng
    for (const oldKey of legacyKeys) {
      const oldRaw = localStorage.getItem(oldKey);
      if (!oldRaw) continue;
      const parsedOld = JSON.parse(oldRaw);
      if (Array.isArray(fallback) && !Array.isArray(parsedOld)) continue;
      if (parsedOld != null) {
        localStorage.setItem(key, JSON.stringify(parsedOld));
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
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Bỏ qua nếu vượt quota storage
  }
}

// =============================================================================
// Quản lý phiên đăng nhập:
// - Khi chọn "Ghi nhớ mật khẩu": lưu trong localStorage đúng 7 ngày.
// - Khi không chọn: lưu trong sessionStorage (hết hiệu lực khi đóng trình duyệt).
// =============================================================================
const AUTH_PERSIST_KEY = 'nt_auth_persist_v3';
const AUTH_SESSION_KEY = 'nt_auth_session_v3';
const REMEMBER_TTL_MS = 7 * 24 * 60 * 60 * 1000;

export function saveAuthSession(userId, rememberMe = false) {
  try {
    localStorage.removeItem(AUTH_PERSIST_KEY);
    sessionStorage.removeItem(AUTH_SESSION_KEY);

    if (!userId) return;

    if (rememberMe) {
      const payload = {
        userId,
        expiresAt: Date.now() + REMEMBER_TTL_MS
      };
      localStorage.setItem(AUTH_PERSIST_KEY, JSON.stringify(payload));
    } else {
      sessionStorage.setItem(AUTH_SESSION_KEY, JSON.stringify({ userId }));
    }
  } catch {
    // Bỏ qua nếu trình duyệt chặn storage
  }
}

export function loadAuthSession() {
  try {
    const tempRaw = sessionStorage.getItem(AUTH_SESSION_KEY);
    if (tempRaw) {
      const parsedTemp = JSON.parse(tempRaw);
      if (parsedTemp?.userId) return parsedTemp.userId;
    }

    const persistRaw = localStorage.getItem(AUTH_PERSIST_KEY);
    if (persistRaw) {
      const parsed = JSON.parse(persistRaw);
      if (parsed?.userId && typeof parsed.expiresAt === 'number' && Date.now() < parsed.expiresAt) {
        return parsed.userId;
      }
      localStorage.removeItem(AUTH_PERSIST_KEY);
    }
  } catch {
    return null;
  }
  return null;
}

export function clearAuthSession() {
  try {
    localStorage.removeItem(AUTH_PERSIST_KEY);
    sessionStorage.removeItem(AUTH_SESSION_KEY);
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


// =============================================================================
// Định danh thiết bị duy nhất (phục vụ giới hạn tối đa 2 thiết bị / tài khoản)
// =============================================================================
const DEVICE_ID_STORAGE_KEY = 'nt_device_id_v1';

export function getOrCreateDeviceId() {
  if (typeof localStorage === 'undefined') return 'server_device';
  try {
    let existing = localStorage.getItem(DEVICE_ID_STORAGE_KEY);
    if (existing && existing.length >= 8) return existing;
    const randPart =
      typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function'
        ? crypto.randomUUID()
        : `${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 10)}`;
    const newId = `dev_${randPart}`;
    localStorage.setItem(DEVICE_ID_STORAGE_KEY, newId);
    return newId;
  } catch {
    return `dev_session_${Date.now()}`;
  }
}
