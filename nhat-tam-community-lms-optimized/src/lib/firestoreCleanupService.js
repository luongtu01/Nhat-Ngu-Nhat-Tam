import { collection, deleteDoc, doc, getDocs } from 'firebase/firestore';
import { db, isFirebaseConfigured } from './firebase';
import { getEnvCollection } from './envNamespace';

export const DEFAULT_RETENTION_DAYS = 90;
const DAY_MS = 24 * 60 * 60 * 1000;
const DELETE_CHUNK_SIZE = 20;

function extractTimestampMs(data) {
  if (!data || typeof data !== 'object') return 0;
  if (typeof data.ts === 'number' && data.ts > 0) return data.ts;
  if (data.updatedAt && typeof data.updatedAt.toMillis === 'function') {
    return data.updatedAt.toMillis();
  }
  if (typeof data.createdAt === 'string' && data.createdAt) {
    const parsed = Date.parse(data.createdAt);
    if (!Number.isNaN(parsed) && parsed > 0) return parsed;
  }
  if (typeof data.createdAt === 'number' && data.createdAt > 0) return data.createdAt;
  return 0;
}

function estimateBytes(obj) {
  try {
    return new Blob([JSON.stringify(obj)]).size;
  } catch {
    return JSON.stringify(obj || {}).length;
  }
}

export function formatKbLabel(bytes) {
  if (!bytes || bytes <= 0) return '0 KB';
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

export async function scanOldNotificationsAndChats(retentionDays = DEFAULT_RETENTION_DAYS) {
  if (!isFirebaseConfigured || !db) {
    throw new Error('Chưa kết nối cơ sở dữ liệu Firestore.');
  }

  const cutoffMs = Date.now() - Math.max(1, Number(retentionDays) || DEFAULT_RETENTION_DAYS) * DAY_MS;
  const targetCollections = [
    { id: 'notifications', label: 'Thông báo hệ thống' },
    { id: 'chats', label: 'Tin nhắn Chat 1-1' }
  ];

  const details = [];
  let totalScanned = 0;
  let totalExpired = 0;
  let totalEstimatedBytes = 0;

  for (const meta of targetCollections) {
    const colName = getEnvCollection(meta.id);
    const snap = await getDocs(collection(db, colName));
    const expiredDocs = [];
    let colBytes = 0;

    snap.docs.forEach((d) => {
      const data = d.data() || {};
      const ts = extractTimestampMs(data);
      if (ts > 0 && ts < cutoffMs) {
        const size = estimateBytes(data);
        colBytes += size;
        expiredDocs.push({
          id: d.id,
          ts,
          data
        });
      }
    });

    totalScanned += snap.docs.length;
    totalExpired += expiredDocs.length;
    totalEstimatedBytes += colBytes;

    details.push({
      collectionId: meta.id,
      firestoreName: colName,
      label: meta.label,
      totalCount: snap.docs.length,
      expiredCount: expiredDocs.length,
      estimatedBytes: colBytes,
      expiredDocs
    });
  }

  return {
    scannedAt: new Date().toISOString(),
    retentionDays,
    cutoffIso: new Date(cutoffMs).toISOString(),
    totalScanned,
    totalExpired,
    totalEstimatedBytes,
    details
  };
}

export function downloadFirestoreArchiveJson(scanResult) {
  if (!scanResult || typeof document === 'undefined') return false;
  try {
    const archivePayload = {
      exportedAt: new Date().toISOString(),
      retentionDays: scanResult.retentionDays,
      cutoffIso: scanResult.cutoffIso,
      totalRecords: scanResult.totalExpired,
      collections: Object.fromEntries(
        (scanResult.details || []).map((c) => [
          c.collectionId,
          (c.expiredDocs || []).map((item) => ({ id: item.id, ...item.data }))
        ])
      )
    };
    const blob = new Blob([JSON.stringify(archivePayload, null, 2)], {
      type: 'application/json;charset=utf-8'
    });
    const url = URL.createObjectURL(blob);
    const dateTag = new Date().toISOString().slice(0, 10);
    const a = document.createElement('a');
    a.href = url;
    a.download = `nhat-tam-archive-${scanResult.retentionDays}d-${dateTag}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(() => {
      try { URL.revokeObjectURL(url); } catch {}
    }, 5000);
    return true;
  } catch {
    return false;
  }
}

export async function purgeScannedOldFirestoreData(scanResult, onProgress = null) {
  if (!isFirebaseConfigured || !db || !scanResult?.details) {
    throw new Error('Không có dữ liệu quét hợp lệ để dọn dẹp.');
  }

  let deletedTotal = 0;
  const targetTotal = scanResult.totalExpired || 0;
  const perCollection = [];

  for (const col of scanResult.details) {
    const list = col.expiredDocs || [];
    let deletedInCol = 0;

    for (let i = 0; i < list.length; i += DELETE_CHUNK_SIZE) {
      const chunk = list.slice(i, i + DELETE_CHUNK_SIZE);
      await Promise.all(
        chunk.map((item) => deleteDoc(doc(db, col.firestoreName, item.id)))
      );
      deletedInCol += chunk.length;
      deletedTotal += chunk.length;
      if (typeof onProgress === 'function') {
        onProgress({
          collectionLabel: col.label,
          deletedTotal,
          targetTotal
        });
      }
    }

    perCollection.push({
      collectionId: col.collectionId,
      label: col.label,
      deletedCount: deletedInCol
    });
  }

  return {
    ok: true,
    deletedTotal,
    freedBytes: scanResult.totalEstimatedBytes || 0,
    perCollection
  };
}
