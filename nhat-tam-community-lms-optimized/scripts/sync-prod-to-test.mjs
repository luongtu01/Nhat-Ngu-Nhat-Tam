import { initializeApp } from 'firebase/app';
import { getFirestore, collection, doc, getDocs, setDoc } from 'firebase/firestore';

const OFFICIAL_PRODUCTION_CONFIG = {
  apiKey: 'AIzaSyBmY51rrT04blHmEeE_Ye27G-p5ro5rGGw',
  authDomain: 'nhat-ngu-nhat-tam.firebaseapp.com',
  projectId: 'nhat-ngu-nhat-tam',
  storageBucket: 'nhat-ngu-nhat-tam.firebasestorage.app',
  messagingSenderId: '897007127887',
  appId: '1:897007127887:web:50008f9865d5da2812c93a',
  measurementId: 'G-BFGN4PBLF6'
};

const testProjectId = String(process.env.VITE_FIREBASE_PROJECT_ID || '').trim();
const testApiKey = String(process.env.VITE_FIREBASE_API_KEY || '').trim();
const testAppId = String(process.env.VITE_FIREBASE_APP_ID || '').trim();

if (!testProjectId || !testApiKey) {
  console.error('❌ Thiếu biến môi trường VITE_FIREBASE_API_KEY và VITE_FIREBASE_PROJECT_ID của Bản Test.');
  process.exit(1);
}

if (testProjectId === OFFICIAL_PRODUCTION_CONFIG.projectId) {
  console.error('❌ Chặn an toàn: VITE_FIREBASE_PROJECT_ID của Bản Test không được trùng với Bản Chính ("nhat-ngu-nhat-tam").');
  process.exit(1);
}

const TEST_FIREBASE_CONFIG = {
  apiKey: testApiKey,
  authDomain: process.env.VITE_FIREBASE_AUTH_DOMAIN || `${testProjectId}.firebaseapp.com`,
  projectId: testProjectId,
  storageBucket: process.env.VITE_FIREBASE_STORAGE_BUCKET || `${testProjectId}.firebasestorage.app`,
  messagingSenderId: process.env.VITE_FIREBASE_MESSAGING_SENDER_ID || '',
  appId: testAppId || ''
};

const COLLECTIONS = [
  'users',
  'profiles',
  'avatars',
  'posts',
  'classes',
  'groups',
  'documentFolders',
  'documentVault',
  'quizProgress',
  'friendRequests',
  'chats',
  'notifications',
  'supportRequests',
  'reports',
  'systemConfigs'
];

const prodApp = initializeApp(OFFICIAL_PRODUCTION_CONFIG, 'prod-readonly');
const testApp = initializeApp(TEST_FIREBASE_CONFIG, 'test-target');

const prodDb = getFirestore(prodApp);
const testDb = getFirestore(testApp);

console.log(`🔄 Bắt đầu đồng bộ 1 chiều: [${OFFICIAL_PRODUCTION_CONFIG.projectId}] (Read-Only) → [${testProjectId}]`);

let totalCount = 0;
for (const collName of COLLECTIONS) {
  const snap = await getDocs(collection(prodDb, collName));
  let written = 0;
  for (let i = 0; i < snap.docs.length; i += 20) {
    const chunk = snap.docs.slice(i, i + 20);
    await Promise.all(
      chunk.map((d) => setDoc(doc(testDb, collName, d.id), d.data() || {}, { merge: true }))
    );
    written += chunk.length;
  }
  totalCount += written;
  console.log(`  ✅ ${collName}: ${written} bản ghi`);
}

console.log(`🎉 Hoàn tất đồng bộ ${totalCount} bản ghi sang Bản Test (${testProjectId})!`);
process.exit(0);
