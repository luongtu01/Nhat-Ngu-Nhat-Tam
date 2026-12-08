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
  onSnapshot,
  serverTimestamp
} from 'firebase/firestore';
import { db, isFirebaseConfigured } from './firebase';
import { getEnvCollection } from './envNamespace';

const getPostsCollectionName = () => getEnvCollection('posts');
const MAX_POSTS_FETCH = 50;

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

  const cleanContent = String(content || '').trim();
  const images = Array.isArray(meta.images) ? meta.images.slice(0, 2) : [];

  if (!cleanContent && images.length === 0) {
    throw new Error('Nội dung bài đăng không được để trống.');
  }

  const docRef = await addDoc(collection(db, getPostsCollectionName()), {
    author: String(author || 'Thành viên').trim(),
    authorId: meta.authorId || '',
    authorUsername: meta.authorUsername || '',
    authorAvatar: meta.authorAvatar || '',
    authorSystemRole: meta.authorSystemRole || '',
    roleBadge: meta.roleBadge || 'Thành viên',
    tag: String(tag || 'Hỏi đáp').trim(),
    content: cleanContent,
    images,
    reactions: {},
    comments: [],
    pinned: false,
    pinnedAt: 0,
    createdAt: serverTimestamp()
  });

  return docRef.id;
}

export function subscribePosts(callback, onError) {
  if (!isFirebaseConfigured || !db) {
    return () => {};
  }

  const q = query(
    collection(db, getPostsCollectionName()),
    orderBy('createdAt', 'desc'),
    limit(MAX_POSTS_FETCH)
  );

  return onSnapshot(
    q,
    (snapshot) => {
      const list = snapshot.docs
        .map((snap) => {
          const data = snap.data() || {};
          if (data.deleted === true) return null;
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
            time: formatFirestoreTime(data.createdAt)
          };
        })
        .filter(Boolean);
      callback(list);
    },
    (err) => {
      console.error('[Firestore] Lỗi subscribePosts:', err);
      if (typeof onError === 'function') {
        onError(err);
      }
    }
  );
}

export async function updatePostInFirestore(postId, { content, tag }) {
  if (!isFirebaseConfigured || !db) return;
  const payload = {};
  if (typeof content === 'string') payload.content = content.trim();
  if (typeof tag === 'string') payload.tag = tag.trim();
  await updateDoc(doc(db, getPostsCollectionName(), postId), payload);
}

export async function deletePostFromFirestore(postId, meta = {}) {
  if (!isFirebaseConfigured || !db || !postId) return { ok: false, mode: 'none' };
  const docRef = doc(db, getPostsCollectionName(), String(postId));

  try {
    // Lớp 1: Xóa trực tiếp bản ghi trên Firestore
    await deleteDoc(docRef);
    return { ok: true, mode: 'hard' };
  } catch (hardErr) {
    console.warn('[Firestore] deleteDoc bị từ chối/lỗi, chuyển sang cơ chế xóa mềm dự phòng:', hardErr?.code || hardErr);
    // Lớp 2: Dự phòng xóa mềm (giữ nguyên author & content nên vượt qua cả Firestore Rules bản cũ chưa bật allow delete)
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
