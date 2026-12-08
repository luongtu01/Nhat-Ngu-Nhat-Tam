import { initializeApp, getApps, getApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';
import { getAnalytics, isSupported as isAnalyticsSupported } from 'firebase/analytics';

const OFFICIAL_PRODUCTION_HOSTS = new Set([
  'nhattam.congdong.org',
  'www.nhattam.congdong.org'
]);

const OFFICIAL_FIREBASE_CONFIG = {
  apiKey: 'AIzaSyBmY51rrT04blHmEeE_Ye27G-p5ro5rGGw',
  authDomain: 'nhat-ngu-nhat-tam.firebaseapp.com',
  projectId: 'nhat-ngu-nhat-tam',
  storageBucket: 'nhat-ngu-nhat-tam.firebasestorage.app',
  messagingSenderId: '897007127887',
  appId: '1:897007127887:web:50008f9865d5da2812c93a',
  measurementId: 'G-BFGN4PBLF6'
};

const readEnv = (key) => {
  try {
    return String(import.meta?.env?.[key] || '').trim();
  } catch {
    return '';
  }
};

const currentHost =
  typeof window !== 'undefined'
    ? String(window.location?.hostname || '').trim().toLowerCase()
    : '';

export const isOfficialProductionHost = OFFICIAL_PRODUCTION_HOSTS.has(currentHost);

const envConfig = {
  apiKey: readEnv('VITE_FIREBASE_API_KEY'),
  authDomain: readEnv('VITE_FIREBASE_AUTH_DOMAIN'),
  projectId: readEnv('VITE_FIREBASE_PROJECT_ID'),
  storageBucket: readEnv('VITE_FIREBASE_STORAGE_BUCKET'),
  messagingSenderId: readEnv('VITE_FIREBASE_MESSAGING_SENDER_ID'),
  appId: readEnv('VITE_FIREBASE_APP_ID'),
  measurementId: readEnv('VITE_FIREBASE_MEASUREMENT_ID')
};

const hasExplicitEnvFirebase = Boolean(envConfig.apiKey && envConfig.projectId);

let firebaseConfig = null;
let isolationWarning = '';

if (isOfficialProductionHost) {
  // Trên tên miền chính thức nhattam.congdong.org: ưu tiên biến môi trường của máy chủ chính thức, mặc định dùng nhat-ngu-nhat-tam
  firebaseConfig = hasExplicitEnvFirebase
    ? {
        apiKey: envConfig.apiKey,
        authDomain: envConfig.authDomain || `${envConfig.projectId}.firebaseapp.com`,
        projectId: envConfig.projectId,
        storageBucket: envConfig.storageBucket || `${envConfig.projectId}.firebasestorage.app`,
        messagingSenderId: envConfig.messagingSenderId,
        appId: envConfig.appId,
        measurementId: envConfig.measurementId
      }
    : OFFICIAL_FIREBASE_CONFIG;
} else if (hasExplicitEnvFirebase) {
  // Trên máy chủ Test / Preview: bắt buộc dùng dự án Firebase riêng khác với dự án chính thức nhat-ngu-nhat-tam
  if (envConfig.projectId === OFFICIAL_FIREBASE_CONFIG.projectId) {
    isolationWarning =
      'Cảnh báo tách dữ liệu: Máy chủ Test đang gắn trùng VITE_FIREBASE_PROJECT_ID ("nhat-ngu-nhat-tam") của bản Chính thức. Hệ thống đã tạm ngắt kết nối đám mây trên bản Test để bảo vệ dữ liệu trên nhattam.congdong.org — hãy đổi sang mã Project Firebase Test riêng trên Vercel và Redeploy.';
  } else {
    firebaseConfig = {
      apiKey: envConfig.apiKey,
      authDomain: envConfig.authDomain || `${envConfig.projectId}.firebaseapp.com`,
      projectId: envConfig.projectId,
      storageBucket: envConfig.storageBucket || `${envConfig.projectId}.firebasestorage.app`,
      messagingSenderId: envConfig.messagingSenderId,
      appId: envConfig.appId,
      measurementId: envConfig.measurementId
    };
  }
} else {
  // Máy chủ Test chưa khai báo biến môi trường Firebase riêng -> tuyệt đối không tự rơi về dự án chính thức nhat-ngu-nhat-tam
  isolationWarning =
    'Máy chủ Test chưa cấu hình dự án Firebase riêng (VITE_FIREBASE_*). Dữ liệu đang chạy cách ly cục bộ trên trình duyệt để không ảnh hưởng tới nhattam.congdong.org.';
}

export const firebaseIsolationWarning = isolationWarning;
export const activeFirebaseProjectId = firebaseConfig?.projectId || 'Chưa kết nối (Cách ly cục bộ)';

export const isFirebaseConfigured = Boolean(
  firebaseConfig &&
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
