import { initializeApp, getApps, getApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';
import { getAnalytics, isSupported as isAnalyticsSupported } from 'firebase/analytics';

// Cấu hình Firebase Web App (ưu tiên biến môi trường VITE_FIREBASE_* trên Vercel nếu có, mặc định dùng cấu hình dự án nhat-ngu-nhat-tam)
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY || 'AIzaSyBmY51rrT04blHmEeE_Ye27G-p5ro5rGGw',
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN || 'nhat-ngu-nhat-tam.firebaseapp.com',
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID || 'nhat-ngu-nhat-tam',
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET || 'nhat-ngu-nhat-tam.firebasestorage.app',
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID || '897007127887',
  appId: import.meta.env.VITE_FIREBASE_APP_ID || '1:897007127887:web:50008f9865d5da2812c93a',
  measurementId: import.meta.env.VITE_FIREBASE_MEASUREMENT_ID || 'G-BFGN4PBLF6'
};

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
