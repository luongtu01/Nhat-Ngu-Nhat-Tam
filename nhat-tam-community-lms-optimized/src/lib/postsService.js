import {
  collection,
  addDoc,
  deleteDoc,
  getDocs,
  doc,
  updateDoc,
  arrayUnion,
  query,
  orderBy,
  limit,
  startAfter,
  onSnapshot,
  serverTimestamp
} from 'firebase/firestore';
import { db, isFirebaseConfigured } from './firebase';
import { getEnvCollection } from './envNamespace';

const getPostsCollectionName = () => getEnvCollection('posts');
export const POSTS_PAGE_SIZE = 20;

export function formatFirestoreTime(createdAt, lang = 'vi') {
  const justNow = lang === 'jp' ? 'たった今' : lang === 'en' ? 'Just now' : lang === 'zh' ? '刚刚' : 'Vừa xong';
  if (!createdAt) return justNow;

  let dateObj = null;
  if (typeof createdAt.toDate === 'function') {
    dateObj = createdAt.toDate();
  } else if (createdAt instanceof Date) {
    dateObj = createdAt;
  } else if (typeof createdAt === 'string' || typeof createdAt === 'number') {
    dateObj = new Date(createdAt);
  }

  if (!dateObj || Number.isNaN(dateObj.getTime())) return justNow;

  const diffSec = Math.floor((Date.now() - dateObj.getTime()) / 1000);
  if (diffSec < 60) return justNow;
  const diffMin = Math.floor(diffSec / 60);
  if (diffMin < 60) {
    return lang === 'jp' ? `${diffMin}分前` : lang === 'en' ? `${diffMin}m ago` : lang === 'zh' ? `${diffMin}分钟前` : `${diffMin} phút trước`;
  }
  const diffHour = Math.floor(diffMin / 60);
  if (diffHour < 24) {
    return lang === 'jp' ? `${diffHour}時間前` : lang === 'en' ? `${diffHour}h ago` : lang === 'zh' ? `${diffHour}小时前` : `${diffHour} giờ trước`;
  }
  const diffDay = Math.floor(diffHour / 24);
  if (diffDay < 7) {
    return lang === 'jp' ? `${diffDay}日前` : lang === 'en' ? `${diffDay}d ago` : lang === 'zh' ? `${diffDay}天前` : `${diffDay} ngày trước`;
  }

  const locale = lang === 'jp' ? 'ja-JP' : lang === 'en' ? 'en-US' : lang === 'zh' ? 'zh-CN' : 'vi-VN';
  return dateObj.toLocaleDateString(locale, {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  });
}

function getPostTimestampMs(data) {
  if (!data) return 0;
  if (typeof data.createdAt?.toMillis === 'function') return data.createdAt.toMillis();
  if (typeof data.createdAt?.toDate === 'function') return data.createdAt.toDate().getTime();
  if (typeof data.createdAtMs === 'number' && Number.isFinite(data.createdAtMs)) return data.createdAtMs;
  if (typeof data.createdAt === 'number') return data.createdAt;
  if (typeof data.createdAt === 'string') {
    const t = new Date(data.createdAt).getTime();
    return Number.isNaN(t) ? 0 : t;
  }
  return Date.now();
}

function normalizePostDoc(snap) {
  const data = snap.data() || {};
  if (data.deleted === true) return null;
  const effectiveTimeSource = data.createdAt || data.createdAtMs || null;
  return {
    id: snap.id,
    authorId: data.authorId || '',
    authorUsername: data.authorUsername || '',
    authorAvatar: data.authorAvatar || '',
    authorSystemRole: data.authorSystemRole || '',
    author: data.author || 'Thành viên',
    roleBadge: data.roleBadge || 'Thành viên',
    tag: data.tag || 'Hỏi đáp',
    content: data.content || '',
    images: Array.isArray(data.images) ? data.images.slice(0, 2) : [],
    reactions: data.reactions && typeof data.reactions === 'object' ? data.reactions : {},
    comments: Array.isArray(data.comments) ? data.comments : [],
    pinned: Boolean(data.pinned),
    pinnedAt: typeof data.pinnedAt === 'number' ? data.pinnedAt : 0,
    createdAt: data.createdAt || null,
    createdAtMs: getPostTimestampMs(data),
    time: formatFirestoreTime(effectiveTimeSource)
  };
}

// Mỗi user CHỈ giữ tối đa 1 icon tương tác trên 1 bài viết; chọn icon mới sẽ xóa icon cũ và thay bằng icon mới
export function computeSingleUserReactionMap(existingReactions, emojiId, userKeys) {
  const keysToMatch = Array.isArray(userKeys) ? userKeys.filter(Boolean) : [userKeys].filter(Boolean);
  const primaryKey = keysToMatch[0];
  const nextReactions = {};

  let hadSameEmoji = false;

  Object.entries(existingReactions || {}).forEach(([k, arr]) => {
    const list = Array.isArray(arr) ? arr : [];
    const containsUser = list.some((id) => keysToMatch.includes(id));
    if (k === emojiId && containsUser) {
      hadSameEmoji = true;
    }
    const cleaned = list.filter((id) => !keysToMatch.includes(id));
    if (cleaned.length > 0) {
      nextReactions[k] = cleaned;
    }
  });

  if (!hadSameEmoji && primaryKey && emojiId) {
    nextReactions[emojiId] = [...(nextReactions[emojiId] || []), primaryKey];
  }

  return nextReactions;
}

export async function createPost(author, tag, content, meta = {}) {
  if (!isFirebaseConfigured || !db) {
    throw new Error('Chưa cấu hình Firebase Firestore.');
  }

  const cleanAuthor = String(author || 'Thành viên').trim().slice(0, 100) || 'Thành viên';
  const cleanTag = String(tag || 'Hỏi & đáp').trim().slice(0, 50) || 'Hỏi & đáp';
  const cleanContent = String(content || '').trim().slice(0, 5000);
  const images = Array.isArray(meta.images) ? meta.images.filter(Boolean).slice(0, 2) : [];

  if (!cleanContent && images.length === 0) {
    throw new Error('Nội dung bài đăng không được để trống.');
  }

  // Không nhúng ảnh base64 avatar nặng vào tài liệu bài viết để tránh vượt giới hạn 1MB Firestore và tải nhanh trên 4G/5G
  const rawAvatar = String(meta.authorAvatar || '');
  const compactAvatar = rawAvatar && !rawAvatar.startsWith('data:') && rawAvatar.length <= 400 ? rawAvatar : '';
  const nowMs = Date.now();

  const docPayload = {
    author: cleanAuthor,
    authorId: meta.authorId || '',
    authorUsername: meta.authorUsername || '',
    authorAvatar: compactAvatar,
    authorSystemRole: meta.authorSystemRole || '',
    roleBadge: meta.roleBadge || 'Thành viên',
    tag: cleanTag,
    content: cleanContent,
    images,
    reactions: {},
    comments: [],
    pinned: false,
    pinnedAt: 0,
    createdAtMs: nowMs,
    createdAt: serverTimestamp()
  };

  const docRef = await addDoc(collection(db, getPostsCollectionName()), docPayload);

  return {
    id: docRef.id,
    post: {
      id: docRef.id,
      authorId: docPayload.authorId,
      authorUsername: docPayload.authorUsername,
      authorAvatar: rawAvatar,
      authorSystemRole: docPayload.authorSystemRole,
      author: docPayload.author,
      roleBadge: docPayload.roleBadge,
      tag: docPayload.tag,
      content: docPayload.content,
      images: docPayload.images,
      reactions: {},
      comments: [],
      pinned: false,
      pinnedAt: 0,
      createdAt: new Date(nowMs),
      createdAtMs: nowMs,
      time: 'Vừa xong'
    }
  };
}

export function subscribePosts(callback, onError, pageSize = POSTS_PAGE_SIZE) {
  if (!isFirebaseConfigured || !db) {
    return () => {};
  }

  let fallbackUnsub = null;
  const collRef = collection(db, getPostsCollectionName());
  const q = query(collRef, orderBy('createdAt', 'desc'), limit(pageSize));

  const primaryUnsub = onSnapshot(
    q,
    (snapshot) => {
      const list = snapshot.docs.map(normalizePostDoc).filter(Boolean);
      const lastDocSnap = snapshot.docs.length > 0 ? snapshot.docs[snapshot.docs.length - 1] : null;
      const hasMore = snapshot.docs.length >= pageSize;
      callback(list, { hasMore, lastDocSnap });
    },
    (err) => {
      console.warn('[Firestore] subscribePosts chính gặp lỗi, thử dự phòng không orderBy:', err?.code || err);
      fallbackUnsub = onSnapshot(
        query(collRef, limit(pageSize)),
        (fbSnap) => {
          const list = fbSnap.docs
            .map(normalizePostDoc)
            .filter(Boolean)
            .sort((a, b) => (b.createdAtMs || 0) - (a.createdAtMs || 0));
          const lastDocSnap = fbSnap.docs.length > 0 ? fbSnap.docs[fbSnap.docs.length - 1] : null;
          callback(list, { hasMore: fbSnap.docs.length >= pageSize, lastDocSnap });
        },
        (fbErr) => {
          console.error('[Firestore] Lỗi subscribePosts:', fbErr);
          if (typeof onError === 'function') {
            onError(fbErr);
          }
        }
      );
    }
  );

  return () => {
    try { primaryUnsub(); } catch {}
    if (typeof fallbackUnsub === 'function') {
      try { fallbackUnsub(); } catch {}
    }
  };
}

export async function fetchOlderPostsFromFirestore(lastDocSnap, pageSize = POSTS_PAGE_SIZE) {
  if (!isFirebaseConfigured || !db || !lastDocSnap) {
    return { posts: [], hasMore: false, lastDocSnap: null };
  }
  try {
    const q = query(
      collection(db, getPostsCollectionName()),
      orderBy('createdAt', 'desc'),
      startAfter(lastDocSnap),
      limit(pageSize)
    );
    const snap = await getDocs(q);
    const posts = snap.docs.map(normalizePostDoc).filter(Boolean);
    const nextCursor = snap.docs.length > 0 ? snap.docs[snap.docs.length - 1] : null;
    return {
      posts,
      hasMore: snap.docs.length >= pageSize,
      lastDocSnap: nextCursor
    };
  } catch (err) {
    console.error('[Firestore] Lỗi fetchOlderPostsFromFirestore:', err);
    return { posts: [], hasMore: false, lastDocSnap: null };
  }
}

export async function updatePostInFirestore(postId, { content, tag }) {
  if (!isFirebaseConfigured || !db) return;
  const payload = {};
  if (typeof content === 'string') payload.content = content.trim().slice(0, 5000);
  if (typeof tag === 'string') payload.tag = tag.trim().slice(0, 50);
  await updateDoc(doc(db, getPostsCollectionName(), postId), payload);
}

export async function deletePostFromFirestore(postId, meta = {}) {
  if (!isFirebaseConfigured || !db || !postId) return { ok: false, mode: 'none' };
  const docRef = doc(db, getPostsCollectionName(), String(postId));

  try {
    await deleteDoc(docRef);
    return { ok: true, mode: 'hard' };
  } catch (hardErr) {
    console.warn('[Firestore] deleteDoc bị từ chối/lỗi, chuyển sang cơ chế xóa mềm dự phòng:', hardErr?.code || hardErr);
    await updateDoc(docRef, {
      deleted: true,
      deletedAt: Date.now(),
      deletedBy: meta.deletedBy || '',
      pinned: false,
      pinnedAt: 0
    });
    return { ok: true, mode: 'soft' };
  }
}

export async function setSinglePostReactionInFirestore(postId, nextReactions) {
  if (!isFirebaseConfigured || !db) return;
  await updateDoc(doc(db, getPostsCollectionName(), postId), {
    reactions: nextReactions
  });
}

export async function addCommentToFirestore(postId, comment) {
  if (!isFirebaseConfigured || !db) return;
  await updateDoc(doc(db, getPostsCollectionName(), postId), {
    comments: arrayUnion(comment)
  });
}

export async function deleteCommentFromFirestore(postId, nextComments) {
  if (!isFirebaseConfigured || !db || !postId) return;
  await updateDoc(doc(db, getPostsCollectionName(), String(postId)), {
    comments: Array.isArray(nextComments) ? nextComments : []
  });
}

export async function togglePinPostInFirestore(postId, nextPinned) {
  if (!isFirebaseConfigured || !db || !postId) return;
  await updateDoc(doc(db, getPostsCollectionName(), postId), {
    pinned: Boolean(nextPinned),
    pinnedAt: nextPinned ? Date.now() : 0
  });
}

export async function deleteAllPostsByAuthorInFirestore(authorId, authorUsername = '') {
  if (!isFirebaseConfigured || !db) return;
  if (!authorId && !authorUsername) return;
  try {
    const snap = await getDocs(collection(db, getPostsCollectionName()));
    const deletions = [];
    snap.forEach((docSnap) => {
      const data = docSnap.data() || {};
      const matchById = Boolean(authorId) && data.authorId === authorId;
      const matchByUsername =
        Boolean(authorUsername) &&
        Boolean(data.authorUsername) &&
        data.authorUsername.toLowerCase() === authorUsername.toLowerCase();
      if (matchById || matchByUsername) {
        deletions.push(deletePostFromFirestore(docSnap.id, { deletedBy: 'account_removal' }));
      }
    });
    if (deletions.length > 0) {
      await Promise.allSettled(deletions);
    }
  } catch (err) {
    console.error('[Firestore] Lỗi deleteAllPostsByAuthorInFirestore:', err);
  }
}
