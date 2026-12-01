import { collection, addDoc, query, orderBy, onSnapshot, serverTimestamp } from "firebase/firestore";
import { db } from "./firebase";

// 1. Hàm đăng bài mới lên Firestore
export async function createPost(author: string, tag: string, content: string) {
  await addDoc(collection(db, "posts"), {
    author,
    tag,
    content,
    createdAt: serverTimestamp(),
  });
}

// 2. Hàm lắng nghe danh sách bài đăng theo thời gian thực (dùng trong useEffect)
export function subscribePosts(callback: (posts: any[]) => void) {
  const q = query(collection(db, "posts"), orderBy("createdAt", "desc"));
  return onSnapshot(q, (snapshot) => {
    const list = snapshot.docs.map((doc) => ({
      id: doc.id,
      ...doc.data(),
    }));
    callback(list);
  });
}
