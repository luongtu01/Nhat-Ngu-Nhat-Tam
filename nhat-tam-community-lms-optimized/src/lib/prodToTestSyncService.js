import { collection, doc, getDocs, setDoc } from 'firebase/firestore';
import {
  OFFICIAL_PRODUCTION_PROJECT_ID,
  activeFirebaseProjectId,
  canSyncFromProductionToTest,
  db,
  isFirebaseConfigured,
  isOfficialProductionHost,
  productionReadOnlyDb
} from './firebase';

export const SYNCABLE_FIRESTORE_COLLECTIONS = [
  { id: 'users', label: 'Tài khoản người dùng' },
  { id: 'profiles', label: 'Hồ sơ cá nhân' },
  { id: 'avatars', label: 'Ảnh đại diện' },
  { id: 'posts', label: 'Bài đăng Cộng đồng' },
  { id: 'classes', label: 'Lớp học & Điểm danh' },
  { id: 'groups', label: 'Nhóm học tập & Tin nhắn nhóm' },
  { id: 'documentFolders', label: 'Thư mục Kho tài liệu' },
  { id: 'documentVault', label: 'Tệp & Tài liệu học tập' },
  { id: 'quizProgress', label: 'Điểm Quiz & Luyện đề' },
  { id: 'friendRequests', label: 'Kết bạn & Lời mời' },
  { id: 'chats', label: 'Tin nhắn Chat 1-1' },
  { id: 'notifications', label: 'Thông báo hệ thống' },
  { id: 'supportRequests', label: 'Yêu cầu hỗ trợ (☎️)' },
  { id: 'reports', label: 'Báo lỗi & Phản hồi' },
  { id: 'deviceSessions', label: 'Phiên đăng nhập thiết bị' },
  { id: 'starBadges', label: 'Huy hiệu ⭐ & Lượt xem QC' },
  { id: 'systemConfigs', label: 'Cấu hình sắp xếp & Phân quyền' }
];

const WRITE_CHUNK_SIZE = 20;

function clearStaleLocalFilterCaches() {
  if (typeof localStorage === 'undefined') return;
  try {
    localStorage.removeItem('nt_deleted_users_v1');
    localStorage.removeItem('nt_users_v8');
    localStorage.removeItem('nt_recalled_chat_ids_v1');
  } catch {
    // Bỏ qua nếu trình duyệt chặn storage
  }
}

export async function syncAllProductionDataToTest(onProgress = null) {
  if (isOfficialProductionHost) {
    throw new Error('Thao tác này chỉ được phép thực hiện trên môi trường Bản Test.');
  }

  if (!isFirebaseConfigured || !db || !canSyncFromProductionToTest || !productionReadOnlyDb) {
    throw new Error(
      'Bản Test chưa kết nối cơ sở dữ liệu Firebase riêng biệt. Vui lòng cấu hình biến môi trường VITE_FIREBASE_* cho Bản Test trước khi đồng bộ.'
    );
  }

  const targetProjectId = String(db.app?.options?.projectId || activeFirebaseProjectId || '').trim();
  if (!targetProjectId || targetProjectId === OFFICIAL_PRODUCTION_PROJECT_ID) {
    throw new Error(
      'Phát hiện đích ghi trùng với dự án Bản Chính. Hệ thống đã chặn đồng bộ để bảo vệ dữ liệu Bản Chính.'
    );
  }

  const sourceProjectId = String(productionReadOnlyDb.app?.options?.projectId || '').trim();
  if (sourceProjectId !== OFFICIAL_PRODUCTION_PROJECT_ID) {
    throw new Error('Nguồn đọc dữ liệu Bản Chính chưa sẵn sàng.');
  }

  const startedAt = Date.now();
  const collectionResults = [];
  let totalDocsRead = 0;
  let totalDocsWritten = 0;

  for (let i = 0; i < SYNCABLE_FIRESTORE_COLLECTIONS.length; i += 1) {
    const meta = SYNCABLE_FIRESTORE_COLLECTIONS[i];
    if (typeof onProgress === 'function') {
      onProgress({
        stepIndex: i + 1,
        totalSteps: SYNCABLE_FIRESTORE_COLLECTIONS.length,
        collectionId: meta.id,
        collectionLabel: meta.label,
        status: 'reading',
        totalDocsWritten
      });
    }

    try {
      const prodSnap = await getDocs(collection(productionReadOnlyDb, meta.id));
      const docs = prodSnap.docs;
      totalDocsRead += docs.length;

      let writtenInColl = 0;
      for (let start = 0; start < docs.length; start += WRITE_CHUNK_SIZE) {
        const chunk = docs.slice(start, start + WRITE_CHUNK_SIZE);
        await Promise.all(
          chunk.map((d) => {
            const payload = d.data() || {};
            return setDoc(doc(db, meta.id, d.id), payload, { merge: true });
          })
        );
        writtenInColl += chunk.length;
        totalDocsWritten += chunk.length;

        if (typeof onProgress === 'function') {
          onProgress({
            stepIndex: i + 1,
            totalSteps: SYNCABLE_FIRESTORE_COLLECTIONS.length,
            collectionId: meta.id,
            collectionLabel: meta.label,
            status: 'writing',
            currentCollWritten: writtenInColl,
            currentCollTotal: docs.length,
            totalDocsWritten
          });
        }
      }

      collectionResults.push({
        id: meta.id,
        label: meta.label,
        count: writtenInColl,
        ok: true
      });
    } catch (err) {
      console.warn(`[ProdToTestSync] Lỗi tại mục ${meta.id}:`, err?.code || err?.message || err);
      collectionResults.push({
        id: meta.id,
        label: meta.label,
        count: 0,
        ok: false,
        error: err?.code || err?.message || 'Lỗi đồng bộ'
      });
    }
  }

  clearStaleLocalFilterCaches();

  return {
    ok: true,
    sourceProjectId,
    targetProjectId,
    totalDocsRead,
    totalDocsWritten,
    durationMs: Date.now() - startedAt,
    collections: collectionResults
  };
}
