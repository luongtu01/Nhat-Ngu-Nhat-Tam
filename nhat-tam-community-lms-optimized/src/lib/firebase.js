import { initializeApp, getApps, getApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';
import { getAnalytics, isSupported as isAnalyticsSupported } from 'firebase/analytics';

const readEnv = (key, fallback = '') => {
  try {
    const val = String(import.meta?.env?.[key] || '').trim();
    return val || fallback;
  } catch {
    return fallback;
  }
};

// Cấu hình Firebase Web App:
// - Luôn ưu tiên Biến môi trường (VITE_FIREBASE_*) trên từng tài khoản Vercel.
// - Khi chạy 2 bản (Test & Chính thức) trên 2 tài khoản máy chủ & tên miền khác nhau,
//   chỉ cần cài bộ biến VITE_FIREBASE_* tương ứng trên từng Vercel Project mà giữ nguyên 1 mã nguồn duy nhất.
const firebaseConfig = {
  apiKey: readEnv('VITE_FIREBASE_API_KEY', 'AIzaSyBmY51rrT04blHmEeE_Ye27G-p5ro5rGGw'),
  authDomain: readEnv('VITE_FIREBASE_AUTH_DOMAIN', 'nhat-ngu-nhat-tam.firebaseapp.com'),
  projectId: readEnv('VITE_FIREBASE_PROJECT_ID', 'nhat-ngu-nhat-tam'),
  storageBucket: readEnv('VITE_FIREBASE_STORAGE_BUCKET', 'nhat-ngu-nhat-tam.firebasestorage.app'),
  messagingSenderId: readEnv('VITE_FIREBASE_MESSAGING_SENDER_ID', '897007127887'),
  appId: readEnv('VITE_FIREBASE_APP_ID', '1:897007127887:web:50008f9865d5da2812c93a'),
  measurementId: readEnv('VITE_FIREBASE_MEASUREMENT_ID', 'G-BFGN4PBLF6')
};

export const activeFirebaseProjectId = firebaseConfig.projectId;

export const isFirebaseConfigured = Boolean(
  firebaseConfig.apiKey &&
  firebaseConfig.projectId &&
  !firebaseConfig.apiKey.includes('your_firebase') &&
  !firebaseConfig.projectId.includes('your-project')
);

let app = null;
let db = null;
let analytics = null;

if (isFirebaseConfigured) {
  try {
    app = getApps().length > 0 ? getApp() : initializeApp(firebaseConfig);
    db = getFirestore(app);

    // Khởi tạo Analytics an toàn (tránh lỗi crash trên WebView Facebook/Zalo hoặc trình duyệt chặn cookie)
    if (typeof window !== 'undefined' && firebaseConfig.measurementId) {
      isAnalyticsSupported()
        .then((supported) => {
          if (supported && app) {
            analytics = getAnalytics(app);
          }
        })
        .catch(() => {
          analytics = null;
        });
    }
  } catch (err) {
    console.error('[Firebase] Không thể khởi tạo Firebase/Firestore:', err);
    db = null;
  }
}

export { app, db, analytics };
