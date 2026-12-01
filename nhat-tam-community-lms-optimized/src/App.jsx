import React, { useState, useEffect, useMemo, useCallback, lazy, Suspense } from 'react';
import {
  Users, Video, BookOpen, Shield, Lock, GraduationCap,
  Smartphone, ExternalLink, CheckCircle2, X, Flag, ShieldCheck,
  Loader2, ArrowLeft
} from 'lucide-react';

import { TRANSLATIONS } from './lib/i18n';
import {
  APP_SLOGAN, LATEST_POLICY_VERSION, ROLE_META, SYSTEM_ROLES,
  canUserSeeLessons, isAnyAdminRole, isSuperOrDeputy, normalizeRole
} from './lib/constants';
import {
  clearAuthSession, loadAuthSession, loadLocalState,
  saveAuthSession, saveLocalState
} from './lib/storage';
import { isFirebaseConfigured } from './lib/firebase';
import {
  createPost,
  subscribePosts,
  deletePostFromFirestore,
  togglePostReactionInFirestore,
  addCommentToFirestore
} from './lib/postsService';
import {
  INITIAL_CHAT_MESSAGES, INITIAL_CLASSES, INITIAL_FRIEND_REQUESTS,
  INITIAL_POSTS, INITIAL_REPORTS, INITIAL_USERS, INITIAL_VOCAB
} from './data/initialData';
import { INITIAL_LESSONS } from './data/lessonsArchive';
import { lookupLocalDictionary } from './data/dictionaryData';

import { AppUpdateOverlay, useAppUpdater } from './components/AppUpdateManager';
import { AuthModal } from './components/AuthModal';
import { FriendsChatModal } from './components/FriendsChatModal';
import { HeaderMenuDropdown } from './components/HeaderMenuDropdown';
import { InAppBrowserBanner } from './components/InAppBrowserBanner';
import { LanguageFlagSwitcher } from './components/LanguageFlagSwitcher';
import { LogoutConfirmModal } from './components/LogoutConfirmModal';
import { OnboardingProfileModal } from './components/OnboardingProfileModal';
import { PolicyConsentModal } from './components/PolicyConsentModal';
import { PullToRefresh } from './components/PullToRefresh';
import { ReportModal } from './components/ReportModal';
import { UserProfileModal } from './components/UserProfileModal';

// Code-splitting (React.lazy) tối ưu tốc độ tải ban đầu & hiệu suất
const AboutTab = lazy(() => import('./features/AboutTab').then((m) => ({ default: m.AboutTab })));
const FeedTab = lazy(() => import('./features/FeedTab').then((m) => ({ default: m.FeedTab })));
const ClassesTab = lazy(() => import('./features/ClassesTab').then((m) => ({ default: m.ClassesTab })));
const WelfareTab = lazy(() => import('./features/WelfareTab').then((m) => ({ default: m.WelfareTab })));
const AiTutorTab = lazy(() => import('./features/AiTutorTab').then((m) => ({ default: m.AiTutorTab })));
const LessonsTab = lazy(() => import('./features/LessonsTab').then((m) => ({ default: m.LessonsTab })));
const AdminTab = lazy(() => import('./features/AdminTab').then((m) => ({ default: m.AdminTab })));

function TabLoadingFallback() {
  return (
    <div className="py-16 flex flex-col items-center justify-center gap-2 text-xs text-slate-500">
      <Loader2 className="w-6 h-6 text-rose-600 animate-spin" />
      <span>Đang tải nội dung...</span>
    </div>
  );
}

function hydrateUsers(rawUsers) {
  const list = Array.isArray(rawUsers) && rawUsers.length > 0 ? rawUsers : INITIAL_USERS;
  const normalized = list.map((u) => ({
    ...u,
    systemRole: normalizeRole(u.systemRole),
    accessStatus: u.accessStatus || 'active',
    gender: u.gender || 'Khác',
    lessonAccessApproved: Boolean(u.lessonAccessApproved),
    isOnline: Boolean(u.isOnline),
    profileCompleted: typeof u.profileCompleted === 'boolean' ? u.profileCompleted : Boolean(u.memberType)
  }));
  const hasSuper = normalized.some((u) => (u.username || '').toLowerCase() === 'luongtu1st');
  if (!hasSuper) {
    return [INITIAL_USERS[0], ...normalized];
  }
  return normalized;
}

export default function App() {
  const [lang, setLang] = useState('vi');
  const t = TRANSLATIONS[lang];

  // Dữ liệu sạch v8 (đã xóa toàn bộ tài khoản & bài đăng thử nghiệm)
  const [users, setUsers] = useState(() =>
    hydrateUsers(loadLocalState('nt_users_v8', INITIAL_USERS))
  );
  const [currentUserId, setCurrentUserId] = useState(() => loadAuthSession());
  const [classes, setClasses] = useState(() => loadLocalState('nt_classes_v8', INITIAL_CLASSES));
  const [posts, setPosts] = useState(() =>
    isFirebaseConfigured ? [] : loadLocalState('nt_posts_v8', INITIAL_POSTS)
  );
  const [postsLoading, setPostsLoading] = useState(() => isFirebaseConfigured);
  const [postsSyncError, setPostsSyncError] = useState('');
  const [vocabList, setVocabList] = useState(() => loadLocalState('nt_vocab_v8', INITIAL_VOCAB));
  const [reports, setReports] = useState(() => loadLocalState('nt_reports_v8', INITIAL_REPORTS));
  const [friendRequests, setFriendRequests] = useState(() =>
    loadLocalState('nt_friends_v8', INITIAL_FRIEND_REQUESTS)
  );
  const [chatMessages, setChatMessages] = useState(() =>
    loadLocalState('nt_chats_v8', INITIAL_CHAT_MESSAGES)
  );
  const [examScores, setExamScores] = useState(() =>
    loadLocalState('nt_exam_scores_v9', {})
  );

  const [activeTab, setActiveTab] = useState('feed');
  const [previousTab, setPreviousTab] = useState('feed');
  const [welfareTrack, setWelfareTrack] = useState(null);
  const [toastMsg, setToastMsg] = useState('');

  // Modals
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [showInstallModal, setShowInstallModal] = useState(false);
  const [showPolicyReadOnly, setShowPolicyReadOnly] = useState(false);
  const [showLogoutConfirm, setShowLogoutConfirm] = useState(false);
  const [friendsModalState, setFriendsModalState] = useState({ open: false, chatUserId: null });
  const [teamsModalClass, setTeamsModalClass] = useState(null);
  const [profileUser, setProfileUser] = useState(null);
  const [reportContext, setReportContext] = useState(null);

  // Gia sư Ngọc Lâm (Từ điển Từ vựng & Ngữ pháp tiếng Nhật)
  const [aiMode, setAiMode] = useState('vocab'); // 'vocab' | 'grammar'
  const [aiInput, setAiInput] = useState('');
  const [aiLoading, setAiLoading] = useState(false);
  const [aiMessages, setAiMessages] = useState([
    {
      id: 'm1',
      sender: 'ai',
      text: 'Xin chào! Mình là Gia sư Ngọc Lâm — Từ điển Từ vựng & Ngữ pháp tiếng Nhật của Nhất Tâm.\nHãy chọn chế độ "Từ vựng" hoặc "Ngữ pháp" ở góc trên rồi nhập từ/cấu trúc bạn muốn tra cứu.'
    }
  ]);

  const showToast = useCallback((msg) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(''), 3200);
  }, []);

  // Quản lý cập nhật tự động (Có / Không + Tự cập nhật khi kết thúc phiên)
  const updater = useAppUpdater({ onToast: showToast });
  const { applyDeferredUpdateOnSessionEnd } = updater;

  // Persist states
  useEffect(() => saveLocalState('nt_users_v8', users), [users]);
  useEffect(() => saveLocalState('nt_classes_v8', classes), [classes]);
  useEffect(() => {
    if (!isFirebaseConfigured) {
      saveLocalState('nt_posts_v8', posts);
    }
  }, [posts]);

  // Lắng nghe danh sách bài đăng cộng đồng chung theo thời gian thực từ Firestore
  useEffect(() => {
    if (!isFirebaseConfigured) return undefined;
    setPostsLoading(true);
    const unsubscribe = subscribePosts(
      (cloudPosts) => {
        setPosts(cloudPosts);
        setPostsLoading(false);
        setPostsSyncError('');
      },
      (err) => {
        setPostsLoading(false);
        setPostsSyncError(err?.message || 'Không thể kết nối Firestore. Vui lòng kiểm tra cấu hình & Firestore Rules.');
      }
    );
    return () => {
      if (typeof unsubscribe === 'function') unsubscribe();
    };
  }, []);
  useEffect(() => saveLocalState('nt_vocab_v8', vocabList), [vocabList]);
  useEffect(() => saveLocalState('nt_reports_v8', reports), [reports]);
  useEffect(() => saveLocalState('nt_friends_v8', friendRequests), [friendRequests]);
  useEffect(() => saveLocalState('nt_chats_v8', chatMessages), [chatMessages]);
  useEffect(() => saveLocalState('nt_exam_scores_v9', examScores), [examScores]);

  // Đồng bộ dữ liệu real-time giữa các tab trình duyệt cùng thiết bị
  useEffect(() => {
    const onStorageSync = (e) => {
      if (e.key === 'nt_users_v8' && e.newValue) {
        try { setUsers(hydrateUsers(JSON.parse(e.newValue))); } catch {}
      } else if (!isFirebaseConfigured && e.key === 'nt_posts_v8' && e.newValue) {
        try { setPosts(JSON.parse(e.newValue)); } catch {}
      } else if (e.key === 'nt_friends_v8' && e.newValue) {
        try { setFriendRequests(JSON.parse(e.newValue)); } catch {}
      } else if (e.key === 'nt_chats_v8' && e.newValue) {
        try { setChatMessages(JSON.parse(e.newValue)); } catch {}
      }
    };
    window.addEventListener('storage', onStorageSync);
    return () => window.removeEventListener('storage', onStorageSync);
  }, []);

  // Đánh dấu người dùng hiện tại đang Online khi mở app & kiểm tra phiên khi focus lại
  useEffect(() => {
    if (!currentUserId) {
      applyDeferredUpdateOnSessionEnd();
      return;
    }

    setUsers((prev) =>
      prev.map((u) =>
        u.id === currentUserId
          ? { ...u, isOnline: true, lastLoginAt: new Date().toISOString() }
          : u
      )
    );

    const handleBeforeUnload = () => {
      try {
        const latest = loadLocalState('nt_users_v8', []);
        const updated = latest.map((u) =>
          u.id === currentUserId ? { ...u, isOnline: false } : u
        );
        saveLocalState('nt_users_v8', updated);
      } catch {}
    };

    const verifySession = () => {
      const validUid = loadAuthSession();
      if (!validUid) {
        setCurrentUserId(null);
        applyDeferredUpdateOnSessionEnd();
      }
    };

    window.addEventListener('beforeunload', handleBeforeUnload);
    window.addEventListener('focus', verifySession);
    return () => {
      window.removeEventListener('beforeunload', handleBeforeUnload);
      window.removeEventListener('focus', verifySession);
    };
  }, [currentUserId, applyDeferredUpdateOnSessionEnd]);

  const currentUser = useMemo(() => {
    const found = users.find((u) => u.id === currentUserId) || null;
    if (found && found.accessStatus === 'revoked') return null;
    return found;
  }, [users, currentUserId]);

  const needsProfileOnboarding = !!currentUser && !currentUser.profileCompleted;
  const needsPolicyConsent =
    !!currentUser &&
    currentUser.profileCompleted &&
    currentUser.acceptedPolicyVersion !== LATEST_POLICY_VERSION;

  // Đếm số người đang online & bạn bè đang online
  const onlineCount = useMemo(
    () => users.filter((u) => u.isOnline && u.accessStatus !== 'revoked').length,
    [users]
  );

  const acceptedFriendIds = useMemo(() => {
    const ids = new Set();
    if (!currentUser) return ids;
    friendRequests.forEach((fr) => {
      if (fr.status !== 'accepted') return;
      if (fr.fromId === currentUser.id) ids.add(fr.toId);
      if (fr.toId === currentUser.id) ids.add(fr.fromId);
    });
    return ids;
  }, [friendRequests, currentUser]);

  const onlineFriendsCount = useMemo(
    () =>
      users.filter(
        (u) => acceptedFriendIds.has(u.id) && u.isOnline && u.accessStatus !== 'revoked'
      ).length,
    [users, acceptedFriendIds]
  );

  const pendingFriendCount = useMemo(
    () =>
      currentUser
        ? friendRequests.filter((fr) => fr.toId === currentUser.id && fr.status === 'pending').length
        : 0,
    [friendRequests, currentUser]
  );

  const getFriendRelationWith = useCallback(
    (otherId) => {
      if (!currentUser || !otherId || otherId === currentUser.id) return 'self';
      if (acceptedFriendIds.has(otherId)) return 'friend';
      const sent = friendRequests.find(
        (fr) => fr.fromId === currentUser.id && fr.toId === otherId && fr.status === 'pending'
      );
      if (sent) return 'sent';
      const received = friendRequests.find(
        (fr) => fr.fromId === otherId && fr.toId === currentUser.id && fr.status === 'pending'
      );
      if (received) return { type: 'received', requestId: received.id };
      return 'none';
    },
    [currentUser, acceptedFriendIds, friendRequests]
  );

  // --- AUTH & PROFILE HANDLERS ---
  const handleCreateAccount = useCallback((newUser) => {
    setUsers((prev) => [...prev, newUser]);
  }, []);

  const handleLoginUser = useCallback(
    (uid, rememberMe = false) => {
      const target = users.find((u) => u.id === uid);
      if (!target || target.accessStatus === 'revoked') {
        showToast('Tài khoản này đã bị thu hồi quyền truy cập.');
        return;
      }

      const now = new Date().toISOString();
      setUsers((prev) =>
        prev.map((u) => (u.id === uid ? { ...u, isOnline: true, lastLoginAt: now } : u))
      );
      saveAuthSession(uid, rememberMe);
      setCurrentUserId(uid);
      setShowAuthModal(false);

      if (!isAnyAdminRole(target.systemRole) && activeTab === 'admin') {
        setActiveTab('feed');
      }
      showToast(`Đã đăng nhập: ${target.name}`);
    },
    [users, activeTab, showToast]
  );

  const handleCompleteOnboarding = useCallback(
    (profilePatch) => {
      if (!currentUser) return;
      setUsers((prev) =>
        prev.map((u) => (u.id === currentUser.id ? { ...u, ...profilePatch } : u))
      );
      showToast('Đã lưu thông tin vai trò & giới thiệu bản thân!');
    },
    [currentUser, showToast]
  );

  const handleConfirmLogout = useCallback(async () => {
    const leavingUid = currentUserId;
    if (leavingUid) {
      setUsers((prev) =>
        prev.map((u) => (u.id === leavingUid ? { ...u, isOnline: false } : u))
      );
    }
    clearAuthSession();
    setCurrentUserId(null);
    setShowLogoutConfirm(false);
    setShowAuthModal(false);
    setActiveTab('feed');

    const triggered = await applyDeferredUpdateOnSessionEnd();
    if (!triggered) {
      showToast('Đã đăng xuất khỏi tài khoản.');
    }
  }, [currentUserId, applyDeferredUpdateOnSessionEnd, showToast]);

  const handleAcceptPolicy = useCallback(() => {
    if (!currentUser) return;
    const now = new Date().toISOString();
    setUsers((prev) =>
      prev.map((u) =>
        u.id === currentUser.id
          ? { ...u, acceptedPolicyVersion: LATEST_POLICY_VERSION, acceptedPolicyAt: now }
          : u
      )
    );
    showToast(`Đã ghi nhận đồng ý Chính sách & Quyền riêng tư v${LATEST_POLICY_VERSION}!`);
  }, [currentUser, showToast]);

  const handleUpdateProfile = useCallback(
    (uid, patch) => {
      setUsers((prev) => prev.map((u) => (u.id === uid ? { ...u, ...patch } : u)));
      setProfileUser((prev) => (prev && prev.id === uid ? { ...prev, ...patch } : prev));
      showToast('Đã cập nhật Hồ sơ & Giới thiệu bản thân!');
    },
    [showToast]
  );

  // --- FRIENDS & CHAT HANDLERS ---
  const handleSendFriendRequest = useCallback(
    (toUserId) => {
      if (!currentUser || toUserId === currentUser.id) return;
      const existing = friendRequests.find(
        (fr) =>
          ((fr.fromId === currentUser.id && fr.toId === toUserId) ||
            (fr.fromId === toUserId && fr.toId === currentUser.id)) &&
          (fr.status === 'pending' || fr.status === 'accepted')
      );
      if (existing) {
        showToast(existing.status === 'accepted' ? 'Hai bạn đã là bạn bè!' : 'Lời mời kết bạn đã được gửi trước đó.');
        return;
      }
      setFriendRequests((prev) => [
        ...prev,
        {
          id: 'fr_' + Date.now(),
          fromId: currentUser.id,
          toId: toUserId,
          status: 'pending',
          createdAt: new Date().toISOString()
        }
      ]);
      showToast('Đã gửi lời mời kết bạn! Chờ đối phương đồng ý.');
    },
    [currentUser, friendRequests, showToast]
  );

  const handleRespondFriendRequest = useCallback(
    (requestId, status) => {
      setFriendRequests((prev) =>
        prev.map((fr) => (fr.id === requestId ? { ...fr, status } : fr))
      );
      showToast(status === 'accepted' ? 'Đã đồng ý kết bạn! Hai bạn có thể trò chuyện ngay.' : 'Đã từ chối lời mời kết bạn.');
    },
    [showToast]
  );

  const handleRemoveFriend = useCallback(
    (friendId) => {
      if (!currentUser) return;
      setFriendRequests((prev) =>
        prev.filter(
          (fr) =>
            !(
              fr.status === 'accepted' &&
              ((fr.fromId === currentUser.id && fr.toId === friendId) ||
                (fr.fromId === friendId && fr.toId === currentUser.id))
            )
        )
      );
      showToast('Đã hủy kết bạn.');
    },
    [currentUser, showToast]
  );

  const handleSendChatMessage = useCallback(
    (toUserId, text) => {
      if (!currentUser || !acceptedFriendIds.has(toUserId)) {
        showToast('Chỉ có thể nhắn tin sau khi hai bên đã đồng ý kết bạn!');
        return;
      }
      setChatMessages((prev) => [
        ...prev,
        {
          id: 'chat_' + Date.now(),
          fromId: currentUser.id,
          toId: toUserId,
          text,
          createdAt: new Date().toISOString()
        }
      ]);
    },
    [currentUser, acceptedFriendIds, showToast]
  );

  // --- MENU NAVIGATION HANDLERS ---
  const handleOpenAbout = useCallback(() => {
    if (activeTab !== 'about') setPreviousTab(activeTab);
    setActiveTab('about');
  }, [activeTab]);

  const handleNavigatePractice = useCallback((trackId) => {
    setWelfareTrack(trackId);
    setActiveTab('welfare');
  }, []);

  // --- FEED HANDLERS (FIRESTORE REAL-TIME + FALLBACK LOCAL) ---
  const handleAddPost = useCallback(
    async (content, tag) => {
      if (!currentUser) return false;
      const roleBadge = isAnyAdminRole(currentUser.systemRole) ? 'Admin' : 'Thành viên';

      if (isFirebaseConfigured) {
        try {
          await createPost(currentUser.name, tag, content, {
            authorId: currentUser.id,
            authorUsername: currentUser.username || '',
            roleBadge
          });
          showToast('Đã đăng bài lên cộng đồng chung!');
          return true;
        } catch (err) {
          console.error('[Firestore] Lỗi createPost:', err);
          showToast('Không thể đăng bài lên Firestore. Vui lòng kiểm tra kết nối hoặc Rules.');
          return false;
        }
      }

      const post = {
        id: 'p_' + Date.now(),
        authorId: currentUser.id,
        authorUsername: currentUser.username || '',
        author: currentUser.name,
        roleBadge,
        time: 'Vừa xong',
        tag,
        content,
        reactions: {},
        comments: []
      };
      setPosts((prev) => [post, ...prev]);
      showToast('Đã đăng bài lên bảng tin cộng đồng!');
      return true;
    },
    [currentUser, showToast]
  );

  const handleDeletePost = useCallback(
    async (postId) => {
      if (!currentUser) return;
      const target = posts.find((p) => p.id === postId);
      if (!target) return;
      const isOwner =
        target.authorId === currentUser.id ||
        (target.authorUsername && target.authorUsername === currentUser.username);
      const allowed = isSuperOrDeputy(currentUser.systemRole) || isOwner;
      if (!allowed) {
        showToast('Bạn chỉ có thể tự xóa bài đăng của mình!');
        return;
      }

      if (isFirebaseConfigured) {
        try {
          await deletePostFromFirestore(postId);
          showToast('Đã xóa bài đăng!');
        } catch (err) {
          console.error('[Firestore] Lỗi xóa bài:', err);
          showToast('Không thể xóa bài đăng trên Firestore.');
        }
        return;
      }

      setPosts((prev) => prev.filter((p) => p.id !== postId));
      showToast('Đã xóa bài đăng!');
    },
    [currentUser, posts, showToast]
  );

  const handleToggleReaction = useCallback(
    async (postId, emojiId) => {
      if (!currentUser) return;
      const userKey = currentUser.username || currentUser.id;

      if (isFirebaseConfigured) {
        const target = posts.find((p) => p.id === postId);
        const currentList = target?.reactions?.[emojiId] || [];
        const hasReacted = currentList.includes(userKey) || currentList.includes(currentUser.id);
        const keyToToggle = currentList.includes(currentUser.id) && !currentList.includes(userKey)
          ? currentUser.id
          : userKey;
        try {
          await togglePostReactionInFirestore(postId, emojiId, keyToToggle, hasReacted);
        } catch (err) {
          console.error('[Firestore] Lỗi reaction:', err);
          showToast('Không thể cập nhật tương tác lúc này.');
        }
        return;
      }

      setPosts((prev) =>
        prev.map((p) => {
          if (p.id !== postId) return p;
          const reactions = { ...(p.reactions || {}) };
          const currentList = reactions[emojiId] || [];
          const hasReacted = currentList.includes(userKey) || currentList.includes(currentUser.id);
          reactions[emojiId] = hasReacted
            ? currentList.filter((id) => id !== userKey && id !== currentUser.id)
            : [...currentList, userKey];
          return { ...p, reactions };
        })
      );
    },
    [currentUser, posts, showToast]
  );

  const handleAddComment = useCallback(
    async (postId, text) => {
      if (!currentUser) return;
      const newComment = {
        id: 'c_' + Date.now(),
        authorId: currentUser.id,
        authorUsername: currentUser.username || '',
        author: currentUser.name,
        text
      };

      if (isFirebaseConfigured) {
        try {
          await addCommentToFirestore(postId, newComment);
        } catch (err) {
          console.error('[Firestore] Lỗi comment:', err);
          showToast('Không thể gửi bình luận lúc này.');
        }
        return;
      }

      setPosts((prev) =>
        prev.map((p) =>
          p.id === postId
            ? { ...p, comments: [...(p.comments || []), newComment] }
            : p
        )
      );
    },
    [currentUser, showToast]
  );

  // --- VOCAB HANDLERS ---
  const handleSaveVocab = useCallback(
    (item) => {
      if (vocabList.some((v) => v.word === item.word)) {
        showToast('Từ vựng này đã có trong sổ tay của bạn!');
        return;
      }
      setVocabList((prev) => [{ id: 'v_' + Date.now(), ...item }, ...prev]);
      showToast(`Đã lưu "${item.word}" vào Kho từ vựng!`);
    },
    [vocabList, showToast]
  );

  const handleDeleteVocab = useCallback((vid) => {
    setVocabList((prev) => prev.filter((item) => item.id !== vid));
  }, []);

  // --- GIA SƯ NGỌC LÂM (TỪ ĐIỂN TỪ VỰNG & NGỮ PHÁP TIẾNG NHẬT) ---
  const lookupWithDictionary = useCallback(
    async (queryText, forcedMode) => {
      const cleanQuery = queryText.trim();
      if (!cleanQuery || aiLoading) return;
      const modeToUse = forcedMode === 'grammar' ? 'grammar' : 'vocab';

      setAiMessages((prev) => [
        ...prev,
        {
          id: 'u_' + Date.now(),
          sender: 'user',
          text: `[${modeToUse === 'grammar' ? 'Ngữ pháp' : 'Từ vựng'}] ${cleanQuery}`
        }
      ]);
      setAiInput('');
      setAiLoading(true);

      try {
        const res = await fetch('/api/ai-tutor', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ prompt: cleanQuery, mode: modeToUse })
        });
        const data = await res.json();
        if (data.reply) {
          setAiMessages((prev) => [
            ...prev,
            {
              id: 'ai_' + Date.now(),
              sender: 'ai',
              text: data.reply,
              vocabSuggestion: {
                word: cleanQuery,
                reading: '',
                meaning: 'Lưu từ mục tra cứu Gia sư Ngọc Lâm',
                level: modeToUse === 'grammar' ? 'Ngữ pháp' : 'Từ vựng',
                example: ''
              }
            }
          ]);
          setAiLoading(false);
          return;
        }
      } catch {
        // Fallback từ điển nội bộ bên dưới
      }

      setTimeout(() => {
        const localHit = lookupLocalDictionary(cleanQuery, modeToUse);
        if (localHit) {
          setAiMessages((prev) => [
            ...prev,
            {
              id: 'ai_' + Date.now(),
              sender: 'ai',
              text: localHit.text,
              vocabSuggestion: localHit.vocabSuggestion
            }
          ]);
        } else {
          setAiMessages((prev) => [
            ...prev,
            {
              id: 'ai_' + Date.now(),
              sender: 'ai',
              text: `Chưa tìm thấy mục "${cleanQuery}" trong bộ từ điển cục bộ.
Hãy gắn biến môi trường GEMINI_API_KEY trên Vercel để Gia sư Ngọc Lâm tra cứu toàn bộ từ vựng và cấu trúc ngữ pháp N5–N1, 介護・社会福祉士 với độ chính xác cao.`
            }
          ]);
        }
        setAiLoading(false);
      }, 300);
    },
    [aiLoading]
  );

  const handleSendAi = useCallback(
    (e) => {
      e.preventDefault();
      lookupWithDictionary(aiInput, aiMode);
    },
    [aiInput, aiMode, lookupWithDictionary]
  );

  const handleAskAiExplain = useCallback(
    (promptText) => {
      setAiMode('vocab');
      setActiveTab('ai');
      lookupWithDictionary(promptText, 'vocab');
    },
    [lookupWithDictionary]
  );

  // --- ADMIN & 4-TIER RBAC HANDLERS ---
  const handleCreateClass = useCallback(
    (newClass) => {
      if (!currentUser || !isAnyAdminRole(currentUser.systemRole)) return;
      setClasses((prev) => [newClass, ...prev]);
      showToast(`Đã tạo lớp ${newClass.code}!`);
    },
    [currentUser, showToast]
  );

  const handleToggleClassMember = useCallback(
    (classId, userId, roleInClass) => {
      if (!currentUser || !isAnyAdminRole(currentUser.systemRole)) return;
      const targetUser = users.find((u) => u.id === userId);
      if (
        currentUser.systemRole === SYSTEM_ROLES.ADMIN &&
        targetUser &&
        isSuperOrDeputy(targetUser.systemRole)
      ) {
        const targetClass = classes.find((c) => c.id === classId);
        const field = roleInClass === 'teacher' ? 'teacherIds' : 'studentIds';
        if (targetClass && targetClass[field].includes(userId)) {
          showToast('Admin không có quyền xóa Super Admin hoặc Phó Super Admin!');
          return;
        }
      }

      setClasses((prev) =>
        prev.map((cls) => {
          if (cls.id !== classId) return cls;
          const field = roleInClass === 'teacher' ? 'teacherIds' : 'studentIds';
          const exists = cls[field].includes(userId);
          const updatedList = exists
            ? cls[field].filter((id) => id !== userId)
            : [...cls[field], userId];
          return { ...cls, [field]: updatedList };
        })
      );
      showToast('Đã cập nhật danh sách lớp học!');
    },
    [currentUser, users, classes, showToast]
  );

  const handleUpdateSystemRole = useCallback(
    (targetUid, nextRole) => {
      if (!currentUser || !isSuperOrDeputy(currentUser.systemRole)) {
        showToast('Chỉ Super Admin hoặc Phó Super Admin mới có quyền thêm/xóa quyền Admin!');
        return;
      }
      const target = users.find((u) => u.id === targetUid);
      if (!target) return;

      if (currentUser.systemRole === SYSTEM_ROLES.DEPUTY_SUPER_ADMIN) {
        if (target.systemRole === SYSTEM_ROLES.SUPER_ADMIN || nextRole === SYSTEM_ROLES.SUPER_ADMIN) {
          showToast('Phó Super Admin không có quyền thay đổi vai trò của Super Admin!');
          return;
        }
      }

      const activeSuperCount = users.filter(
        (u) => u.systemRole === SYSTEM_ROLES.SUPER_ADMIN && u.accessStatus !== 'revoked'
      ).length;

      if (
        target.systemRole === SYSTEM_ROLES.SUPER_ADMIN &&
        nextRole !== SYSTEM_ROLES.SUPER_ADMIN &&
        activeSuperCount <= 1
      ) {
        showToast('Không thể hạ bậc Super Admin duy nhất của hệ thống!');
        return;
      }

      setUsers((prev) =>
        prev.map((u) => (u.id === targetUid ? { ...u, systemRole: nextRole } : u))
      );
      showToast(`Đã cập nhật quyền của ${target.name} thành "${ROLE_META[nextRole]?.label}"!`);
    },
    [currentUser, users, showToast]
  );

  const handleToggleLessonAccess = useCallback(
    (targetUid) => {
      if (!currentUser || !isSuperOrDeputy(currentUser.systemRole)) {
        showToast('Chỉ Super Admin hoặc Phó Super Admin mới có quyền cấp quyền Giáo án!');
        return;
      }
      const target = users.find((u) => u.id === targetUid);
      if (!target) return;
      const nextApproved = !target.lessonAccessApproved;
      setUsers((prev) =>
        prev.map((u) =>
          u.id === targetUid ? { ...u, lessonAccessApproved: nextApproved } : u
        )
      );
      showToast(
        nextApproved
          ? `Đã cấp quyền xem mục Giáo án cho ${target.name}!`
          : `Đã thu hồi quyền xem mục Giáo án của ${target.name}.`
      );
    },
    [currentUser, users, showToast]
  );

  const handleToggleUserAccess = useCallback(
    (targetUid) => {
      if (!currentUser || !isSuperOrDeputy(currentUser.systemRole)) {
        showToast('Bạn không có quyền xóa hoặc khôi phục quyền truy cập tài khoản!');
        return;
      }
      const target = users.find((u) => u.id === targetUid);
      if (!target) return;
      if (target.id === currentUser.id) {
        showToast('Không thể tự xóa quyền truy cập của chính mình!');
        return;
      }
      if (
        currentUser.systemRole === SYSTEM_ROLES.DEPUTY_SUPER_ADMIN &&
        target.systemRole === SYSTEM_ROLES.SUPER_ADMIN
      ) {
        showToast('Phó Super Admin không thể xóa quyền của Super Admin khỏi hệ thống!');
        return;
      }
      const activeSuperCount = users.filter(
        (u) => u.systemRole === SYSTEM_ROLES.SUPER_ADMIN && u.accessStatus !== 'revoked'
      ).length;
      if (target.systemRole === SYSTEM_ROLES.SUPER_ADMIN && activeSuperCount <= 1) {
        showToast('Không thể xóa quyền truy cập của Super Admin duy nhất!');
        return;
      }

      const nextStatus = target.accessStatus === 'revoked' ? 'active' : 'revoked';
      setUsers((prev) =>
        prev.map((u) =>
          u.id === targetUid
            ? { ...u, accessStatus: nextStatus, isOnline: nextStatus === 'revoked' ? false : u.isOnline }
            : u
        )
      );
      showToast(
        nextStatus === 'revoked'
          ? `Đã xóa quyền truy cập của tài khoản ${target.name}!`
          : `Đã khôi phục quyền truy cập cho tài khoản ${target.name}!`
      );
    },
    [currentUser, users, showToast]
  );

  // --- REPORT HANDLERS ---
  const handleSubmitReport = useCallback(
    (payload) => {
      if (!currentUser) return;
      const newReport = {
        id: 'rep_' + Date.now(),
        reporterId: currentUser.id,
        reporterName: currentUser.name,
        ...payload,
        status: 'pending',
        adminNote: '',
        createdAt: new Date().toISOString()
      };
      setReports((prev) => [newReport, ...prev]);
      showToast('Đã gửi phản hồi thành công! Cảm ơn bạn đã đóng góp cho cộng đồng.');
    },
    [currentUser, showToast]
  );

  const handleUpdateReportStatus = useCallback(
    (reportId, status, adminNote) => {
      setReports((prev) =>
        prev.map((r) => (r.id === reportId ? { ...r, status, adminNote } : r))
      );
      showToast('Đã cập nhật trạng thái báo cáo!');
    },
    [showToast]
  );

  const handleSaveExamScore = useCallback((setId, score, total) => {
    setExamScores((prev) => {
      const existing = prev[setId];
      const best = existing ? Math.max(existing.best, score) : score;
      return {
        ...prev,
        [setId]: { best, last: score, total, updatedAt: new Date().toISOString() }
      };
    });
  }, []);

  const isAnyAdmin = !!currentUser && isAnyAdminRole(currentUser.systemRole);
  const userCanSeeLessons = canUserSeeLessons(currentUser);

  // Thanh điều hướng chính (Đã gộp Từ vựng vào Giáo án; người không có quyền chỉ thấy "Từ vựng")
  const navItems = useMemo(
    () => [
      { id: 'feed', label: t.tabs.feed, icon: Users },
      { id: 'classes', label: t.tabs.classes, icon: Video },
      { id: 'welfare', label: t.tabs.welfare, icon: GraduationCap },
      { id: 'ai', label: t.tabs.ai, icon: BookOpen },
      {
        id: 'lessons',
        label: userCanSeeLessons ? t.tabs.lessons : t.tabs.vocabOnly,
        icon: userCanSeeLessons ? Lock : BookOpen
      },
      ...(isAnyAdmin ? [{ id: 'admin', label: t.tabs.admin, icon: Shield }] : [])
    ],
    [t, isAnyAdmin, userCanSeeLessons]
  );

  const myReports = useMemo(
    () => (currentUser ? reports.filter((r) => r.reporterId === currentUser.id) : []),
    [reports, currentUser]
  );

  // TRANG ĐẦU TIÊN KHI KHỞI ĐỘNG APP: ĐĂNG NHẬP
  if (!currentUser) {
    return (
      <>
        <PullToRefresh />
        <InAppBrowserBanner t={t} />
        <AppUpdateOverlay
          showPrompt={updater.showPrompt}
          updating={updater.updating}
          availableVersion={updater.availableVersion}
          onAccept={updater.applyUpdateNow}
          onDecline={updater.handleDeclineUpdate}
        />
        <AuthModal
          users={users}
          onLoginUser={handleLoginUser}
          onCreateAccount={handleCreateAccount}
          allowClose={false}
        />
      </>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 pb-24 md:pb-12">
      {/* Vuốt màn hình từ trên xuống để "Tải lại trang này" */}
      <PullToRefresh />

      {/* Banner nhắc mở bằng Safari / Chrome nếu vào từ Facebook / Zalo */}
      <InAppBrowserBanner t={t} />

      {/* Hộp thoại hỏi "Có / Không" cập nhật phiên bản mới */}
      <AppUpdateOverlay
        showPrompt={updater.showPrompt}
        updating={updater.updating}
        availableVersion={updater.availableVersion}
        onAccept={updater.applyUpdateNow}
        onDecline={updater.handleDeclineUpdate}
      />

      {/* Toast thông báo */}
      {toastMsg && (
        <div className="fixed top-20 left-1/2 -translate-x-1/2 z-50 bg-slate-900 text-white text-xs font-medium px-4 py-2.5 rounded-full shadow-lg flex items-center gap-2 max-w-[92vw]">
          <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
          <span className="truncate">{toastMsg}</span>
        </div>
      )}

      {/* Header: Lá cờ ở trên, Menu thả xuống ngay dưới lá cờ */}
      <header className="sticky top-0 z-30 bg-white/95 backdrop-blur border-b border-slate-200/90">
        <div className="max-w-5xl mx-auto px-3 sm:px-6 py-2 flex items-center justify-between gap-2">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="w-11 h-11 rounded-xl bg-white p-0.5 border border-rose-100 shadow-xs shrink-0 flex items-center justify-center">
              <img
                src="/logo.png"
                alt="Logo Nhật Ngữ Nhất Tâm"
                className="w-full h-full object-contain rounded-lg"
              />
            </div>
            <div className="min-w-0">
              <h1 className="font-bold text-slate-900 leading-tight">
                <span className="block text-sm sm:text-base truncate">{t.appName}</span>
                <span className="block text-[11px] sm:text-xs font-semibold text-rose-600 truncate">
                  {t.appSubName}
                </span>
              </h1>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setShowInstallModal(true)}
              className="flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-rose-50 text-rose-700 hover:bg-rose-100 text-xs font-semibold transition"
              title={t.installBtn}
            >
              <Smartphone className="w-3.5 h-3.5" />
              <span className="hidden xs:inline">{t.installBtn}</span>
            </button>

            <div className="flex flex-col items-stretch gap-1 w-[84px]">
              <LanguageFlagSwitcher lang={lang} onChange={setLang} />
              <HeaderMenuDropdown
                t={t}
                currentUser={currentUser}
                pendingFriendCount={pendingFriendCount}
                hasUpdateAvailable={updater.hasUpdateAvailable}
                checkingUpdate={updater.checking}
                onOpenProfile={setProfileUser}
                onOpenFriends={() => setFriendsModalState({ open: true, chatUserId: null })}
                onOpenAbout={handleOpenAbout}
                onNavigatePractice={handleNavigatePractice}
                onOpenReport={setReportContext}
                onCheckUpdate={() => updater.checkForUpdate({ manual: true })}
                onOpenPolicy={() => setShowPolicyReadOnly(true)}
                onOpenInstall={() => setShowInstallModal(true)}
                onRequestLogout={() => setShowLogoutConfirm(true)}
              />
            </div>
          </div>
        </div>

        {/* Desktop Tab Bar */}
        <div className="hidden md:block border-t border-slate-100 bg-slate-50/70">
          <div className="max-w-5xl mx-auto px-6 flex items-center gap-1 overflow-x-auto">
            {navItems.map((item) => {
              const Icon = item.icon;
              const active = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveTab(item.id)}
                  className={`flex items-center gap-2 px-3.5 py-2.5 text-sm font-medium border-b-2 transition whitespace-nowrap ${
                    active
                      ? 'border-rose-600 text-rose-700 bg-white'
                      : 'border-transparent text-slate-600 hover:text-slate-900'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span>{item.label}</span>

                </button>
              );
            })}
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-5xl mx-auto px-3 sm:px-6 pt-4 sm:pt-6">
        <Suspense fallback={<TabLoadingFallback />}>
          {activeTab === 'about' && (
            <div className="space-y-3">
              <div className="max-w-3xl mx-auto">
                <button
                  type="button"
                  onClick={() => setActiveTab(previousTab === 'about' ? 'feed' : previousTab)}
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-600 hover:text-rose-600 bg-white border border-slate-200 px-3 py-1.5 rounded-xl shadow-xs transition"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  <span>Quay lại</span>
                </button>
              </div>
              <AboutTab
                t={t}
                onNavigateTab={setActiveTab}
                onOpenReport={setReportContext}
              />
            </div>
          )}

          {activeTab === 'feed' && (
            <FeedTab
              t={t}
              posts={posts}
              postsLoading={postsLoading}
              postsSyncError={postsSyncError}
              isCloudFeed={isFirebaseConfigured}
              users={users}
              currentUser={currentUser}
              onlineCount={onlineCount}
              onlineFriendsCount={onlineFriendsCount}
              pendingFriendCount={pendingFriendCount}
              acceptedFriendIds={acceptedFriendIds}
              onAddPost={handleAddPost}
              onDeletePost={handleDeletePost}
              onToggleReaction={handleToggleReaction}
              onAddComment={handleAddComment}
              onOpenFriendsModal={(uid) => setFriendsModalState({ open: true, chatUserId: uid })}
              onOpenChatWithUser={(uid) => setFriendsModalState({ open: true, chatUserId: uid })}
              onSendFriendRequest={handleSendFriendRequest}
              onViewProfile={setProfileUser}
              onOpenReport={setReportContext}
            />
          )}

          {activeTab === 'classes' && (
            <ClassesTab
              t={t}
              classes={classes}
              users={users}
              currentUser={currentUser}
              onSelectTeamsClass={setTeamsModalClass}
              onViewProfile={setProfileUser}
            />
          )}

          {activeTab === 'welfare' && (
            <WelfareTab
              t={t}
              selectedTrack={welfareTrack}
              onSelectTrack={setWelfareTrack}
              examScores={examScores}
              onSaveScore={handleSaveExamScore}
              onAskAiExplain={handleAskAiExplain}
              onOpenReport={setReportContext}
            />
          )}

          {activeTab === 'ai' && (
            <AiTutorTab
              t={t}
              aiMode={aiMode}
              setAiMode={setAiMode}
              aiInput={aiInput}
              setAiInput={setAiInput}
              aiLoading={aiLoading}
              aiMessages={aiMessages}
              onSendAi={handleSendAi}
              onQuickLookup={lookupWithDictionary}
              onSaveVocab={handleSaveVocab}
            />
          )}

          {activeTab === 'lessons' && (
            <LessonsTab
              t={t}
              lessons={INITIAL_LESSONS}
              vocabList={vocabList}
              currentUser={currentUser}
              onAddVocab={handleSaveVocab}
              onDeleteVocab={handleDeleteVocab}
              onOpenReport={setReportContext}
              showToast={showToast}
            />
          )}

          {activeTab === 'admin' && isAnyAdmin && (
            <AdminTab
              currentUser={currentUser}
              users={users}
              classes={classes}
              reports={reports}
              onCreateClass={handleCreateClass}
              onToggleClassMember={handleToggleClassMember}
              onUpdateSystemRole={handleUpdateSystemRole}
              onToggleLessonAccess={handleToggleLessonAccess}
              onToggleUserAccess={handleToggleUserAccess}
              onUpdateReportStatus={handleUpdateReportStatus}
              onViewProfile={setProfileUser}
            />
          )}
        </Suspense>

        {/* Footer 2 dòng theo yêu cầu: Bold trên, Màu đỏ dưới */}
        <footer className="mt-10 pt-5 border-t border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-slate-500">
          <div className="space-y-0.5">
            <p className="font-bold text-slate-900 text-xs sm:text-sm">
              ©︎Thiện Nguyện Nhật Ngữ Nhất Tâm
            </p>
            <p className="text-red-600 font-semibold text-xs">
              {APP_SLOGAN}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={() => setShowPolicyReadOnly(true)}
              className="inline-flex items-center gap-1 hover:text-rose-600 font-medium"
            >
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>Chính sách & Quyền riêng tư (v{LATEST_POLICY_VERSION})</span>
            </button>
            <button
              type="button"
              onClick={() =>
                setReportContext({
                  targetType: 'general',
                  targetId: 'footer',
                  targetLabel: 'Báo lỗi / Báo cáo vi phạm / Góp ý cải tiến app',
                  defaultCategory: 'app_bug'
                })
              }
              className="inline-flex items-center gap-1 hover:text-rose-600 font-medium"
            >
              <Flag className="w-3.5 h-3.5" />
              <span>Báo lỗi & Phản hồi</span>
            </button>
          </div>
        </footer>
      </main>

      {/* Bottom Navigation Mobile */}
      <nav className="md:hidden fixed bottom-0 inset-x-0 z-30 bg-white border-t border-slate-200 flex items-center justify-around py-1.5 px-1 shadow-lg overflow-x-auto">
        {navItems.map((item) => {
          const Icon = item.icon;
          const active = activeTab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setActiveTab(item.id)}
              className={`flex flex-col items-center justify-center py-1 px-1.5 rounded-xl min-w-[52px] transition ${
                active ? 'text-rose-600 font-bold' : 'text-slate-500'
              }`}
            >
              <Icon className="w-4 h-4" />
              <span className="text-[10px] mt-0.5 truncate max-w-[58px]">{item.label}</span>
            </button>
          );
        })}
      </nav>

      {/* HOÀN TẤT HỒ SƠ SAU KHI ĐĂNG NHẬP LẦN ĐẦU */}
      {needsProfileOnboarding && (
        <OnboardingProfileModal
          userName={currentUser.name}
          onComplete={handleCompleteOnboarding}
          onLogout={() => setShowLogoutConfirm(true)}
        />
      )}

      {/* CỔNG BẮT BUỘC XÁC NHẬN CHÍNH SÁCH & QUYỀN RIÊNG TƯ */}
      {needsPolicyConsent && (
        <PolicyConsentModal
          mandatory
          userName={currentUser.name}
          onAccept={handleAcceptPolicy}
          onLogout={() => setShowLogoutConfirm(true)}
        />
      )}

      {/* Xem lại chính sách */}
      {showPolicyReadOnly && !needsPolicyConsent && (
        <PolicyConsentModal
          mandatory={false}
          userName={currentUser.name}
          onClose={() => setShowPolicyReadOnly(false)}
        />
      )}

      {/* Màn hình xác nhận Đăng xuất */}
      {showLogoutConfirm && (
        <LogoutConfirmModal
          userName={currentUser.name}
          onConfirm={handleConfirmLogout}
          onCancel={() => setShowLogoutConfirm(false)}
        />
      )}

      {/* Modal Danh sách bạn bè & Chat */}
      {friendsModalState.open && (
        <FriendsChatModal
          currentUser={currentUser}
          users={users}
          friendRequests={friendRequests}
          chatMessages={chatMessages}
          initialChatUserId={friendsModalState.chatUserId}
          onSendFriendRequest={handleSendFriendRequest}
          onRespondFriendRequest={handleRespondFriendRequest}
          onRemoveFriend={handleRemoveFriend}
          onSendMessage={handleSendChatMessage}
          onViewProfile={setProfileUser}
          onClose={() => setFriendsModalState({ open: false, chatUserId: null })}
        />
      )}

      {/* Modal Đổi / Tạo tài khoản */}
      {showAuthModal && (
        <AuthModal
          users={users}
          onLoginUser={handleLoginUser}
          onCreateAccount={handleCreateAccount}
          onClose={() => setShowAuthModal(false)}
          allowClose
        />
      )}

      {/* Modal Hồ sơ & Giới thiệu bản thân */}
      {profileUser && (
        <UserProfileModal
          targetUser={profileUser}
          currentUser={currentUser}
          classes={classes}
          friendRelation={getFriendRelationWith(profileUser.id)}
          onUpdateProfile={handleUpdateProfile}
          onSendFriendRequest={handleSendFriendRequest}
          onRespondFriendRequest={handleRespondFriendRequest}
          onOpenChatWithUser={(uid) => setFriendsModalState({ open: true, chatUserId: uid })}
          onReportUser={(ctx) => setReportContext(ctx)}
          onOpenPolicy={() => {
            setProfileUser(null);
            setShowPolicyReadOnly(true);
          }}
          onClose={() => setProfileUser(null)}
        />
      )}

      {/* Modal Báo lỗi & Phản hồi vi phạm */}
      {reportContext && (
        <ReportModal
          context={reportContext}
          myReports={myReports}
          onSubmitReport={handleSubmitReport}
          onClose={() => setReportContext(null)}
        />
      )}

      {/* Modal Hướng Dẫn Tải App PWA */}
      {showInstallModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-end sm:items-center justify-center p-3">
          <div className="bg-white rounded-2xl max-w-md w-full p-5 space-y-4 shadow-xl">
            <div className="flex items-center justify-between">
              <h3 className="font-bold text-slate-900 text-base flex items-center gap-2">
                <Smartphone className="w-5 h-5 text-rose-600" />
                <span>Tải App Lên Điện Thoại (PWA)</span>
              </h3>
              <button onClick={() => setShowInstallModal(false)} className="p-1 text-slate-400 hover:text-slate-700">
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="space-y-3 text-xs text-slate-700">
              <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 space-y-1">
                <p className="font-bold text-slate-900">1. Trên iPhone / iPad (Safari):</p>
                <p>• Mở link bằng <strong>Safari</strong> → bấm <strong>Chia sẻ (Share)</strong> → <strong>Thêm vào MH chính</strong>.</p>
              </div>
              <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 space-y-1">
                <p className="font-bold text-slate-900">2. Trên Android (Chrome):</p>
                <p>• Mở link bằng <strong>Chrome</strong> → bấm dấu <strong>3 chấm dọc (⋮)</strong> → <strong>Tải / Cài đặt ứng dụng</strong>.</p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setShowInstallModal(false)}
              className="w-full py-2.5 rounded-xl bg-rose-600 text-white text-xs font-semibold"
            >
              Đã hiểu
            </button>
          </div>
        </div>
      )}

      {/* Modal Xác Nhận Nội Quy Trước Khi Vào Phòng Học */}
      {teamsModalClass && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-5 space-y-4 shadow-xl">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold px-2.5 py-1 rounded-lg bg-indigo-50 text-indigo-700">
                {teamsModalClass.code}
              </span>
              <button onClick={() => setTeamsModalClass(null)} className="p-1 text-slate-400">
                <X className="w-5 h-5" />
              </button>
            </div>
            <h3 className="font-bold text-slate-900 text-base">{t.teamsRuleTitle}</h3>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{t.teamsRuleDesc}</p>
            <div className="flex gap-2 pt-1">
              <button
                type="button"
                onClick={() => setTeamsModalClass(null)}
                className="flex-1 py-2.5 rounded-xl bg-slate-100 text-slate-700 text-xs font-semibold"
              >
                Đóng
              </button>
              <a
                href={teamsModalClass.teamsUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setTeamsModalClass(null)}
                className="flex-1 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold flex items-center justify-center gap-1.5"
              >
                <span>{t.confirmJoin}</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
