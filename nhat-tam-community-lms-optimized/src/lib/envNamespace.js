// =============================================================================
// ĐỒNG BỘ 1 MÃ NGUỒN DUY NHẤT CHO CẢ BẢN TEST VÀ BẢN CHÍNH THỨC:
// - Không gắn tiền tố test_ hay phân biệt tên miền bên trong mã nguồn để hành vi
//   giữa môi trường Test và Chính thức giống nhau 100%, dễ phát hiện và xử lý lỗi.
// - Tách biệt dữ liệu giữa bản Test và bản Chính thức được thực hiện ở cấp
//   hạ tầng: 2 tài khoản Vercel/tên miền riêng biệt kết nối tới 2 dự án Firebase
//   riêng biệt thông qua Biến môi trường (VITE_FIREBASE_*).
// =============================================================================

export function isTestEnvironment() {
  return false;
}

export function getEnvNamespacePrefix() {
  return '';
}

export function getEnvCollection(baseCollectionName) {
  return String(baseCollectionName || '').trim();
}

export function getEnvStorageKey(baseKey) {
  return String(baseKey || '').trim();
}

export function getEnvDbName(baseDbName) {
  return String(baseDbName || '').trim();
}
