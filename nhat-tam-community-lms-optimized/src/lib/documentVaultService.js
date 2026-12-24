import {
  collection,
  doc,
  setDoc,
  deleteDoc,
  query,
  orderBy,
  limit,
  startAfter,
  getDocs,
  onSnapshot,
  serverTimestamp
} from 'firebase/firestore';
import { db, isFirebaseConfigured } from './firebase';
import { getEnvCollection } from './envNamespace';
import { loadLocalState, saveLocalState } from './storage';

export const MAX_VAULT_FILE_BYTES = 700 * 1024;
export const VAULT_PAGE_SIZE = 25;
// Hạn mức mặc định cho mỗi Giáo viên thiện nguyện (nội bộ, không hiển thị trên UI thường)
export const MAX_TEACHER_SUBFOLDER_SLOTS = 3;

export const DEFAULT_VAULT_FOLDERS = [
  { id: 'folder_jlpt', name: 'Giáo trình N5 – N1', color: 'indigo', isDefault: true, parentId: null, createdBy: 'Hệ thống' },
  { id: 'folder_exams', name: 'Đề thi & Bài tập', color: 'rose', isDefault: true, parentId: null, createdBy: 'Hệ thống' },
  { id: 'folder_welfare', name: 'Tài liệu 介護・社会福祉士', color: 'emerald', isDefault: true, parentId: null, createdBy: 'Hệ thống' },
  { id: 'folder_general', name: 'Tài liệu chung', color: 'amber', isDefault: true, parentId: null, createdBy: 'Hệ thống' }
];

export function formatFileSize(bytes) {
  if (!bytes || bytes <= 0) return 'Liên kết ngoài';
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

export function detectFileCategory(fileName = '', mimeType = '') {
  const lower = `${fileName} ${mimeType}`.toLowerCase();
  if (lower.includes('pdf')) return 'pdf';
  if (lower.includes('word') || lower.endsWith('.doc') || lower.endsWith('.docx')) return 'word';
  if (lower.includes('sheet') || lower.includes('excel') || lower.endsWith('.xls') || lower.endsWith('.xlsx') || lower.endsWith('.csv')) return 'excel';
  if (lower.includes('presentation') || lower.includes('powerpoint') || lower.endsWith('.ppt') || lower.endsWith('.pptx')) return 'slide';
  if (lower.includes('image/') || /\.(png|jpe?g|webp|gif)$/i.test(fileName)) return 'image';
  if (lower.includes('audio/') || /\.(mp3|m4a|wav)$/i.test(fileName)) return 'audio';
  return 'other';
}

export function readFileAsDataUrl(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result || ''));
    reader.onerror = () => reject(new Error('Không thể đọc tệp từ thiết bị.'));
    reader.readAsDataURL(file);
  });
}

// Nén ảnh đại diện tệp về 240x240px gọn nhẹ để không làm lag/phình Firestore
export function compressVaultCoverImage(file, maxSize = 240) {
  return new Promise((resolve, reject) => {
    if (!file || !file.type?.startsWith('image/')) {
      reject(new Error('Vui lòng chọn tệp hình ảnh hợp lệ.'));
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        try {
          const canvas = document.createElement('canvas');
          canvas.width = maxSize;
          canvas.height = maxSize;
          const ctx = canvas.getContext('2d');
          const minSide = Math.min(img.width, img.height);
          const sx = (img.width - minSide) / 2;
          const sy = (img.height - minSide) / 2;
          ctx.drawImage(img, sx, sy, minSide, minSide, 0, 0, maxSize, maxSize);
          resolve(canvas.toDataURL('image/jpeg', 0.78));
        } catch (err) {
          reject(err);
        }
      };
      img.onerror = () => reject(new Error('Không thể xử lý ảnh đại diện.'));
      img.src = String(reader.result || '');
    };
    reader.onerror = () => reject(new Error('Không thể đọc ảnh từ thiết bị.'));
    reader.readAsDataURL(file);
  });
}

// Tải xuống tệp an toàn trên cả iOS Safari/PWA, Android Chrome và PC
export function triggerVaultFileDownload(docItem) {
  if (!docItem) return false;

  if (docItem.externalUrl) {
    window.open(docItem.externalUrl, '_blank', 'noopener,noreferrer');
    return true;
  }

  if (!docItem.dataUrl) return false;

  try {
    const parts = docItem.dataUrl.split(',');
    const meta = parts[0] || '';
    const base64 = parts[1] || '';
    const mimeMatch = meta.match(/data:([^;]+);base64/);
    const mime = mimeMatch ? mimeMatch[1] : docItem.mimeType || 'application/octet-stream';
    const binaryStr = atob(base64);
    const bytes = new Uint8Array(binaryStr.length);
    for (let i = 0; i < binaryStr.length; i += 1) {
      bytes[i] = binaryStr.charCodeAt(i);
    }
    const blob = new Blob([bytes], { type: mime });
    const blobUrl = URL.createObjectURL(blob);

    const a = document.createElement('a');
    a.href = blobUrl;
    a.download = docItem.name || 'tai-lieu-nhat-tam';
    a.rel = 'noopener noreferrer';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);

    setTimeout(() => {
      try { URL.revokeObjectURL(blobUrl); } catch {}
    }, 10_000);
    return true;
  } catch {
    try {
      window.open(docItem.dataUrl, '_blank', 'noopener,noreferrer');
      return true;
    } catch {
      return false;
    }
  }
}

// --- FIRESTORE SYNC: FOLDERS ---
export async function saveVaultFolderToFirestore(folder) {
  if (!isFirebaseConfigured || !db || !folder?.id) return false;
  try {
    await setDoc(
      doc(db, getEnvCollection('documentFolders'), folder.id),
      { ...folder, updatedAt: serverTimestamp() },
      { merge: true }
    );
    return true;
  } catch (err) {
    console.error('[Vault] saveFolder:', err);
    return false;
  }
}

export async function deleteVaultFolderFromFirestore(folderId) {
  if (!isFirebaseConfigured || !db || !folderId) return false;
  try {
    await deleteDoc(doc(db, getEnvCollection('documentFolders'), folderId));
    return true;
  } catch (err) {
    console.error('[Vault] deleteFolder:', err);
    return false;
  }
}

export function subscribeVaultFoldersFromFirestore(callback) {
  if (!isFirebaseConfigured || !db) return () => {};
  const q = query(collection(db, getEnvCollection('documentFolders')), limit(200));
  return onSnapshot(
    q,
    (snap) => {
      const list = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
      callback(list);
    },
    (err) => console.warn('[Vault] subscribeFolders:', err?.code || err?.message)
  );
}

// --- FIRESTORE SYNC: FILES ---
function stripUndefinedFields(obj) {
  const clean = {};
  Object.entries(obj || {}).forEach(([k, v]) => {
    if (v !== undefined) clean[k] = v;
  });
  return clean;
}

export async function saveVaultFileToFirestore(fileDoc) {
  if (!isFirebaseConfigured || !db || !fileDoc?.id) return false;
  try {
    const cleanPayload = stripUndefinedFields(fileDoc);
    await setDoc(
      doc(db, getEnvCollection('documentVault'), fileDoc.id),
      { ...cleanPayload, ts: cleanPayload.ts || Date.now(), updatedAt: serverTimestamp() },
      { merge: true }
    );
    return true;
  } catch (err) {
    console.error('[Vault] saveFile:', err);
    return false;
  }
}

export async function deleteVaultFileFromFirestore(fileId) {
  if (!isFirebaseConfigured || !db || !fileId) return false;
  try {
    await deleteDoc(doc(db, getEnvCollection('documentVault'), fileId));
    return true;
  } catch (err) {
    console.error('[Vault] deleteFile:', err);
    return false;
  }
}

export function subscribeVaultFilesFromFirestore(callback, pageSize = VAULT_PAGE_SIZE) {
  if (!isFirebaseConfigured || !db) return () => {};
  const q = query(collection(db, getEnvCollection('documentVault')), orderBy('ts', 'desc'), limit(pageSize));
  return onSnapshot(
    q,
    (snap) => {
      const list = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
      const lastDocSnap = snap.docs.length > 0 ? snap.docs[snap.docs.length - 1] : null;
      callback(list, { hasMore: snap.docs.length >= pageSize, lastDocSnap });
    },
    (err) => console.warn('[Vault] subscribeFiles:', err?.code || err?.message)
  );
}

export async function fetchOlderVaultFilesFromFirestore(lastDocSnap, pageSize = VAULT_PAGE_SIZE) {
  if (!isFirebaseConfigured || !db || !lastDocSnap) {
    return { files: [], hasMore: false, lastDocSnap: null };
  }
  try {
    const q = query(
      collection(db, getEnvCollection('documentVault')),
      orderBy('ts', 'desc'),
      startAfter(lastDocSnap),
      limit(pageSize)
    );
    const snap = await getDocs(q);
    const files = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
    const nextCursor = snap.docs.length > 0 ? snap.docs[snap.docs.length - 1] : null;
    return {
      files,
      hasMore: snap.docs.length >= pageSize,
      lastDocSnap: nextCursor
    };
  } catch (err) {
    console.warn('[Vault] fetchOlderFiles:', err?.code || err?.message);
    return { files: [], hasMore: false, lastDocSnap: null };
  }
}

// =============================================================================
// ĐỒNG BỘ PHÂN QUYỀN TRUY CẬP TỪNG THƯ MỤC CON (CHO GIÁO VIÊN THIỆN NGUYỆN)
// Lưu trên Firestore systemConfigs/nt_config_folder_permissions_v1 (single listener)
// =============================================================================
const FOLDER_PERMS_DOC_ID = 'nt_config_folder_permissions_v1';
const LOCAL_FOLDER_PERMS_KEY = 'nt_vault_folder_perms_v1';

let cachedFolderPerms = loadLocalState(LOCAL_FOLDER_PERMS_KEY, {});
let sharedFolderPermUnsub = null;
const folderPermListeners = new Set();

function notifyFolderPermListeners() {
  folderPermListeners.forEach((cb) => {
    try {
      cb(cachedFolderPerms);
    } catch {}
  });
}

function normalizeUserPermRecord(rec) {
  const approvedFolderIds = Array.isArray(rec?.approvedFolderIds)
    ? Array.from(new Set(rec.approvedFolderIds.filter(Boolean)))
    : [];
  const pendingRequests = Array.isArray(rec?.pendingRequests)
    ? rec.pendingRequests.filter((r) => r && r.folderId && !approvedFolderIds.includes(r.folderId))
    : [];
  return { approvedFolderIds, pendingRequests };
}

export function getUserSubfolderPermissions(permMap, userId) {
  if (!userId || !permMap || typeof permMap !== 'object') {
    return { approvedFolderIds: [], pendingRequests: [] };
  }
  return normalizeUserPermRecord(permMap[userId]);
}

export function subscribeFolderPermissionsFromFirestore(callback) {
  folderPermListeners.add(callback);
  callback(cachedFolderPerms);

  if (!sharedFolderPermUnsub && isFirebaseConfigured && db) {
    const docRef = doc(db, getEnvCollection('systemConfigs'), FOLDER_PERMS_DOC_ID);
    sharedFolderPermUnsub = onSnapshot(
      docRef,
      (snap) => {
        if (!snap.exists()) return;
        const data = snap.data() || {};
        const incoming = data.byUser && typeof data.byUser === 'object' ? data.byUser : {};
        cachedFolderPerms = { ...cachedFolderPerms, ...incoming };
        saveLocalState(LOCAL_FOLDER_PERMS_KEY, cachedFolderPerms);
        notifyFolderPermListeners();
      },
      (err) => console.warn('[Vault] subscribeFolderPerms:', err?.code || err?.message)
    );
  }

  return () => {
    folderPermListeners.delete(callback);
    if (folderPermListeners.size === 0 && sharedFolderPermUnsub) {
      sharedFolderPermUnsub();
      sharedFolderPermUnsub = null;
    }
  };
}

async function persistUserFolderPermRecord(userId, nextRecord) {
  if (!userId) return false;
  const cleanRec = normalizeUserPermRecord(nextRecord);
  cachedFolderPerms = { ...cachedFolderPerms, [userId]: cleanRec };
  saveLocalState(LOCAL_FOLDER_PERMS_KEY, cachedFolderPerms);
  notifyFolderPermListeners();

  if (!isFirebaseConfigured || !db) return true;
  try {
    const docRef = doc(db, getEnvCollection('systemConfigs'), FOLDER_PERMS_DOC_ID);
    await setDoc(
      docRef,
      {
        byUser: { [userId]: cleanRec },
        updatedAt: serverTimestamp()
      },
      { merge: true }
    );
    return true;
  } catch (err) {
    console.warn('[Vault] persistFolderPerm:', err?.code || err?.message);
    return false;
  }
}

export async function requestSubfolderAccessInFirestore(
  userId,
  folderId,
  folderName = '',
  removeOldFolderId = null,
  requesterMeta = null
) {
  if (!userId || !folderId) return false;
  const current = getUserSubfolderPermissions(cachedFolderPerms, userId);
  let approvedFolderIds = [...current.approvedFolderIds];
  let pendingRequests = [...current.pendingRequests];

  if (removeOldFolderId) {
    approvedFolderIds = approvedFolderIds.filter((id) => id !== removeOldFolderId);
    pendingRequests = pendingRequests.filter((r) => r.folderId !== removeOldFolderId);
  }

  if (!approvedFolderIds.includes(folderId) && !pendingRequests.some((r) => r.folderId === folderId)) {
    pendingRequests.push({
      folderId,
      folderName: folderName || folderId,
      requestedAt: Date.now(),
      userName: String(requesterMeta?.name || '').trim(),
      username: String(requesterMeta?.username || '').trim()
    });
  }

  return persistUserFolderPermRecord(userId, { approvedFolderIds, pendingRequests });
}

export async function approveSubfolderAccessInFirestore(userId, folderId) {
  if (!userId || !folderId) return false;
  const current = getUserSubfolderPermissions(cachedFolderPerms, userId);
  const approvedFolderIds = Array.from(new Set([...current.approvedFolderIds, folderId]));
  const pendingRequests = current.pendingRequests.filter((r) => r.folderId !== folderId);
  return persistUserFolderPermRecord(userId, { approvedFolderIds, pendingRequests });
}

export async function revokeSubfolderAccessInFirestore(userId, folderId) {
  if (!userId || !folderId) return false;
  const current = getUserSubfolderPermissions(cachedFolderPerms, userId);
  const approvedFolderIds = current.approvedFolderIds.filter((id) => id !== folderId);
  const pendingRequests = current.pendingRequests.filter((r) => r.folderId !== folderId);
  return persistUserFolderPermRecord(userId, { approvedFolderIds, pendingRequests });
}
