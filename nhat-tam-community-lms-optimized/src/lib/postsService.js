import {
  collection,
  addDoc,
  deleteDoc,
  doc,
  updateDoc,
  arrayUnion,
  arrayRemove,
  query,
  orderBy,
  limit,
  onSnapshot,
  serverTimestamp
} from 'firebase/firestore';
import { db, isFirebaseConfigured } from './firebase';

const POSTS_COLLECTION = 'posts';
const MAX_POSTS_FETCH = 50;

export function formatFirestoreTime(createdAt) {
  if (!createdAt) return 'Vừa xong';

  let dateObj = null;
  if (typeof createdAt.toDate === 'function') {
    dateObj = createdAt.toDate();
  } else if (createdAt instanceof Date) {
    dateObj = createdAt;
  } else if (typeof createdAt === 'string' || typeof createdAt === 'number') {
    dateObj = new Date(createdAt);
  }

  if (!dateObj || Number.isNaN(dateObj.getTime())) return 'Vừa xong';

  const diffSec = Math.floor((Date.now() - dateObj.getTime()) / 1000);
  if (diffSec < 60) return 'Vừa xong';
  const diffMin = Math.floor(diffSec / 60);
  if (diffMin < 60) return `${diffMin} phút trước`;
  const diffHour = Math.floor(diffMin / 60);
  if (diffHour < 24) return `${diffHour} giờ trước`;
  const diffDay = Math.floor(diffHour / 24);
  if (diffDay < 7) return `${diffDay} ngày trước`;

  return dateObj.toLocaleDateString('vi-VN', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  });
}

// 1. Hàm đăng bài mới lên Firestore (tương thích chữ ký createPost(author, tag, content) + metadata tùy chọn)
export async function createPost(author, tag, content, meta = {}) {
  if (!isFirebaseConfigured || !db) {
    throw new Error('Chưa cấu hình Firebase Firestore.');
  }

  const cleanContent = String(content || '').trim();
  if (!cleanContent) {
    throw new Error('Nội dung bài đăng không được để trống.');
  }

  const docRef = await addDoc(collection(db, POSTS_COLLECTION), {
    author: String(author || 'Thành viên').trim(),
    authorId: meta.authorId || '',
    authorUsername: meta.authorUsername || '',
    roleBadge: meta.roleBadge || 'Thành viên',
    tag: String(tag || 'Hỏi đáp').trim(),
    content: cleanContent,
    reactions: {},
    comments: [],
    createdAt: serverTimestamp()
  });

  return docRef.id;
}

// 2. Hàm lắng nghe danh sách bài đăng chung theo thời gian thực (dùng trong useEffect)
export function subscribePosts(callback, onError) {
  if (!isFirebaseConfigured || !db) {
    return () => {};
  }

  const q = query(
    collection(db, POSTS_COLLECTION),
    orderBy('createdAt', 'desc'),
    limit(MAX_POSTS_FETCH)
  );

  return onSnapshot(
    q,
    (snapshot) => {
      const list = snapshot.docs.map((snap) => {
        const data = snap.data() || {};
        return {
          id: snap.id,
          authorId: data.authorId || '',
          authorUsername: data.authorUsername || '',
          author: data.author || 'Thành viên',
          roleBadge: data.roleBadge || 'Thành viên',
          tag: data.tag || 'Hỏi đáp',
          content: data.content || '',
          reactions: data.reactions && typeof data.reactions === 'object' ? data.reactions : {},
          comments: Array.isArray(data.comments) ? data.comments : [],
          createdAt: data.createdAt || null,
          time: formatFirestoreTime(data.createdAt)
        };
      });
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

// 3. Xóa bài đăng trên Firestore
export async function deletePostFromFirestore(postId) {
  if (!isFirebaseConfigured || !db) return;
  await deleteDoc(doc(db, POSTS_COLLECTION, postId));
}

// 4. Tương tác icon mặt cười vàng (atomic arrayUnion / arrayRemove tránh race condition)
export async function togglePostReactionInFirestore(postId, emojiId, userKey, hasReacted) {
  if (!isFirebaseConfigured || !db) return;
  await updateDoc(doc(db, POSTS_COLLECTION, postId), {
    [`reactions.${emojiId}`]: hasReacted ? arrayRemove(userKey) : arrayUnion(userKey)
  });
}

// 5. Thêm bình luận vào bài đăng trên Firestore (atomic arrayUnion)
export async function addCommentToFirestore(postId, comment) {
  if (!isFirebaseConfigured || !db) return;
  await updateDoc(doc(db, POSTS_COLLECTION, postId), {
    comments: arrayUnion(comment)
  });
}
