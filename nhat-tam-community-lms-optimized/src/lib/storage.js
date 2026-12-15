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

    const nowMs = Date.now();
    if (rememberMe) {
      const payload = {
        userId,
        loggedInAt: nowMs,
        expiresAt: nowMs + REMEMBER_TTL_MS
      };
      localStorage.setItem(AUTH_PERSIST_KEY, JSON.stringify(payload));
    } else {
      sessionStorage.setItem(AUTH_SESSION_KEY, JSON.stringify({ userId, loggedInAt: nowMs }));
    }
  } catch {
    // Bỏ qua nếu trình duyệt chặn storage
  }
}

export function loadAuthSessionMeta() {
  try {
    const tempRaw = sessionStorage.getItem(AUTH_SESSION_KEY);
    if (tempRaw) {
      const parsedTemp = JSON.parse(tempRaw);
      if (parsedTemp?.userId) {
        return {
          userId: parsedTemp.userId,
          loggedInAt: typeof parsedTemp.loggedInAt === 'number' ? parsedTemp.loggedInAt : 0,
          rememberMe: false
        };
      }
    }

    const persistRaw = localStorage.getItem(AUTH_PERSIST_KEY);
    if (persistRaw) {
      const parsed = JSON.parse(persistRaw);
      if (parsed?.userId && typeof parsed.expiresAt === 'number' && Date.now() < parsed.expiresAt) {
        const inferredLoginAt =
          typeof parsed.loggedInAt === 'number'
            ? parsed.loggedInAt
            : Math.max(0, parsed.expiresAt - REMEMBER_TTL_MS);
        return {
          userId: parsed.userId,
          loggedInAt: inferredLoginAt,
          rememberMe: true
        };
      }
      localStorage.removeItem(AUTH_PERSIST_KEY);
    }
  } catch {
    return null;
  }
  return null;
}

export function loadAuthSession() {
  const meta = loadAuthSessionMeta();
  return meta?.userId || null;
}

export function clearAuthSession() {
  try {
    localStorage.removeItem(AUTH_PERSIST_KEY);
    sessionStorage.removeItem(AUTH_SESSION_KEY);
  } catch {
    // Bỏ qua
  }
}

// SHA-256 thuần JS (chuẩn FIPS 180-4) đảm bảo mọi thiết bị/WebView/HTTP/HTTPS đều ra cùng 1 mã băm giống hệt crypto.subtle
function sha256PureJs(inputStr) {
  const utf8 = unescape(encodeURIComponent(String(inputStr || '')));
  const bytes = [];
  for (let i = 0; i < utf8.length; i += 1) {
    bytes.push(utf8.charCodeAt(i));
  }
  const bitLen = bytes.length * 8;
  bytes.push(0x80);
  while (bytes.length % 64 !== 56) {
    bytes.push(0);
  }
  const hiBits = Math.floor(bitLen / 0x100000000);
  const loBits = bitLen >>> 0;
  bytes.push(
    (hiBits >>> 24) & 0xff, (hiBits >>> 16) & 0xff, (hiBits >>> 8) & 0xff, hiBits & 0xff,
    (loBits >>> 24) & 0xff, (loBits >>> 16) & 0xff, (loBits >>> 8) & 0xff, loBits & 0xff
  );

  const K = [
    0x428a2f98, 0x71374491, 0xb5c0fbcf, 0xe9b5dba5, 0x3956c25b, 0x59f111f1, 0x923f82a4, 0xab1c5ed5,
    0xd807aa98, 0x12835b01, 0x243185be, 0x550c7dc3, 0x72be5d74, 0x80deb1fe, 0x9bdc06a7, 0xc19bf174,
    0xe49b69c1, 0xefbe4786, 0x0fc19dc6, 0x240ca1cc, 0x2de92c6f, 0x4a7484aa, 0x5cb0a9dc, 0x76f988da,
    0x983e5152, 0xa831c66d, 0xb00327c8, 0xbf597fc7, 0xc6e00bf3, 0xd5a79147, 0x06ca6351, 0x14292967,
    0x27b70a85, 0x2e1b2138, 0x4d2c6dfc, 0x53380d13, 0x650a7354, 0x766a0abb, 0x81c2c92e, 0x92722c85,
    0xa2bfe8a1, 0xa81a664b, 0xc24b8b70, 0xc76c51a3, 0xd192e819, 0xd6990624, 0xf40e3585, 0x106aa070,
    0x19a4c116, 0x1e376c08, 0x2748774c, 0x34b0bcb5, 0x391c0cb3, 0x4ed8aa4a, 0x5b9cca4f, 0x682e6ff3,
    0x748f82ee, 0x78a5636f, 0x84c87814, 0x8cc70208, 0x90befffa, 0xa4506ceb, 0xbef9a3f7, 0xc67178f2
  ];
  let h0 = 0x6a09e667;
  let h1 = 0xbb67ae85;
  let h2 = 0x3c6ef372;
  let h3 = 0xa54ff53a;
  let h4 = 0x510e527f;
  let h5 = 0x9b05688c;
  let h6 = 0x1f83d9ab;
  let h7 = 0x5be0cd19;
  const w = new Array(64);

  for (let offset = 0; offset < bytes.length; offset += 64) {
    for (let i = 0; i < 16; i += 1) {
      w[i] =
        ((bytes[offset + i * 4] << 24) |
          (bytes[offset + i * 4 + 1] << 16) |
          (bytes[offset + i * 4 + 2] << 8) |
          bytes[offset + i * 4 + 3]) >>> 0;
    }
    for (let i = 16; i < 64; i += 1) {
      const s0 = ((w[i - 15] >>> 7) | (w[i - 15] << 25)) ^ ((w[i - 15] >>> 18) | (w[i - 15] << 14)) ^ (w[i - 15] >>> 3);
      const s1 = ((w[i - 2] >>> 17) | (w[i - 2] << 15)) ^ ((w[i - 2] >>> 19) | (w[i - 2] << 13)) ^ (w[i - 2] >>> 10);
      w[i] = (w[i - 16] + s0 + w[i - 7] + s1) >>> 0;
    }
    let a = h0;
    let b = h1;
    let c = h2;
    let d = h3;
    let e = h4;
    let f = h5;
    let g = h6;
    let h = h7;

    for (let i = 0; i < 64; i += 1) {
      const S1 = ((e >>> 6) | (e << 26)) ^ ((e >>> 11) | (e << 21)) ^ ((e >>> 25) | (e << 7));
      const ch = (e & f) ^ (~e & g);
      const temp1 = (h + S1 + ch + K[i] + w[i]) >>> 0;
      const S0 = ((a >>> 2) | (a << 30)) ^ ((a >>> 13) | (a << 19)) ^ ((a >>> 22) | (a << 10));
      const maj = (a & b) ^ (a & c) ^ (b & c);
      const temp2 = (S0 + maj) >>> 0;

      h = g;
      g = f;
      f = e;
      e = (d + temp1) >>> 0;
      d = c;
      c = b;
      b = a;
      a = (temp1 + temp2) >>> 0;
    }

    h0 = (h0 + a) >>> 0;
    h1 = (h1 + b) >>> 0;
    h2 = (h2 + c) >>> 0;
    h3 = (h3 + d) >>> 0;
    h4 = (h4 + e) >>> 0;
    h5 = (h5 + f) >>> 0;
    h6 = (h6 + g) >>> 0;
    h7 = (h7 + h) >>> 0;
  }

  return [h0, h1, h2, h3, h4, h5, h6, h7]
    .map((v) => v.toString(16).padStart(8, '0'))
    .join('');
}

export function legacyPlainHash(plainText) {
  try {
    return 'plain_' + btoa(unescape(encodeURIComponent(String(plainText || ''))));
  } catch {
    return '';
  }
}

export async function hashPassword(plainText) {
  const str = String(plainText || '');
  try {
    if (typeof crypto !== 'undefined' && crypto.subtle) {
      const data = new TextEncoder().encode(str);
      const digest = await crypto.subtle.digest('SHA-256', data);
      return Array.from(new Uint8Array(digest))
        .map((b) => b.toString(16).padStart(2, '0'))
        .join('');
    }
  } catch {
    // Dự phòng bằng SHA-256 thuần JS (cho kết quả trùng khớp 100% với crypto.subtle)
  }
  return sha256PureJs(str);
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
