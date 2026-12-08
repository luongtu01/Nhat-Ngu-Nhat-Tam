// =============================================================================
// Phân tách tuyệt đối môi trường chạy ứng dụng:
// - Môi trường App chính thức (nhattam.congdong.org / www.nhattam.congdong.org):
//   LUÔN ưu tiên sử dụng trực tiếp không gian dữ liệu chính thức độc lập hoàn toàn.
// - Môi trường Test / Preview (*.vercel.app, localhost, subdomain test/staging/preview):
//   Tự động gắn tiền tố `test_` cho toàn bộ Firestore collections, localStorage,
//   sessionStorage và IndexedDB để dữ liệu thử nghiệm không bao giờ trộn lẫn
//   hay ảnh hưởng đến App bản chính thức.
// =============================================================================

const OFFICIAL_PRODUCTION_HOSTS = new Set([
  'nhattam.congdong.org',
  'www.nhattam.congdong.org'
]);

export function isTestEnvironment() {
  if (typeof window !== 'undefined') {
    const host = String(window.location?.hostname || '').trim().toLowerCase();
    // Bảo vệ tuyệt đối tên miền chính thức: không bao giờ bị chuyển nhầm sang test_
    if (OFFICIAL_PRODUCTION_HOSTS.has(host)) return false;

    try {
      const forcedEnv = String(import.meta?.env?.VITE_APP_ENV || '').trim().toLowerCase();
      if (forcedEnv === 'test' || forcedEnv === 'staging' || forcedEnv === 'preview') return true;
      if (forcedEnv === 'production' || forcedEnv === 'prod') return false;
    } catch {
      // Bỏ qua nếu không có import.meta.env
    }

    if (!host) return false;
    return (
      host.endsWith('.vercel.app') ||
      host === 'localhost' ||
      host === '127.0.0.1' ||
      host.endsWith('.local') ||
      host.includes('test') ||
      host.includes('preview') ||
      host.includes('staging')
    );
  }

  try {
    const forcedEnv = String(import.meta?.env?.VITE_APP_ENV || '').trim().toLowerCase();
    if (forcedEnv === 'test' || forcedEnv === 'staging' || forcedEnv === 'preview') return true;
  } catch {
    // Bỏ qua
  }
  return false;
}

export function getEnvNamespacePrefix() {
  return isTestEnvironment() ? 'test_' : '';
}

export function getEnvCollection(baseCollectionName) {
  const clean = String(baseCollectionName || '').trim();
  if (!clean) return clean;
  const prefix = getEnvNamespacePrefix();
  return prefix && !clean.startsWith(prefix) ? `${prefix}${clean}` : clean;
}

export function getEnvStorageKey(baseKey) {
  const clean = String(baseKey || '').trim();
  if (!clean) return clean;
  const prefix = getEnvNamespacePrefix();
  return prefix && !clean.startsWith(prefix) ? `${prefix}${clean}` : clean;
}

export function getEnvDbName(baseDbName) {
  const clean = String(baseDbName || '').trim();
  if (!clean) return clean;
  const prefix = getEnvNamespacePrefix();
  return prefix && !clean.startsWith(prefix) ? `${prefix}${clean}` : clean;
}
