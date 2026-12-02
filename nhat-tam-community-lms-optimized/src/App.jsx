import React, { useState, useEffect, useMemo, useCallback, useRef, lazy, Suspense } from 'react';
import {
  Users, Video, BookOpen, Shield, Lock, GraduationCap,
  Smartphone, ExternalLink, CheckCircle2, X, ShieldCheck,
  Loader2, ArrowLeft, Bell
} from 'lucide-react';

import { TRANSLATIONS } from './lib/i18n';
import {
  APP_SLOGAN, LATEST_POLICY_VERSION, ROLE_META, SYSTEM_ROLES,
  canUserSeeLessons, isAnyAdminRole, isSuperOrDeputy, normalizeRole
} from './lib/constants';
import { DEFAULT_THEME_ID, applyThemeMetaColor, getThemeById } from './lib/themes';
import { showOsScreenNotification } from './lib/deviceNotifications';
import {
  clearAuthSession, loadAuthSession, loadLocalState,
  saveAuthSession, saveLocalState
} from './lib/storage';
import { isFirebaseConfigured } from './lib/firebase';
import {
  createPost,
  subscribePosts,
  updatePostInFirestore,
  deletePostFromFirestore,
  togglePostReactionInFirestore,
  addCommentToFirestore
} from './lib/postsService';
import {
  INITIAL_CHAT_MESSAGES, INITIAL_CLASSES, INITIAL_FRIEND_REQUESTS,
  INITIAL_POSTS, INITIAL_REPORTS, INITIAL_USERS
} from './data/initialData';
import { INITIAL_LESSONS } from './data/lessonsArchive';
import { DEFAULT_VOCAB_TOPICS, INITIAL_TOPIC_VOCAB } from './data/vocabTopics';
import { lookupLocalDictionary } from './data/dictionaryData';

import { AppUpdateOverlay, useAppUpdater } from './components/AppUpdateManager';
import { AuthModal } from './components/AuthModal';
import { FriendsChatModal } from './components/FriendsChatModal';
import { HeaderMenuDropdown } from './components/HeaderMenuDropdown';
import { InAppBrowserBanner } from './components/InAppBrowserBanner';
import { LanguageFlagSwitcher } from './components/LanguageFlagSwitcher';
import { LogoutConfirmModal } from './components/LogoutConfirmModal';
import { NotificationsModal } from './components/NotificationsModal';
import { OnboardingProfileModal } from './components/OnboardingProfileModal';
import { PolicyConsentModal } from './components/PolicyConsentModal';
import { PullToRefresh } from './components/PullToRefresh';
import { ReportModal } from './components/ReportModal';
import { SettingsModal } from './components/SettingsModal';
import { UserProfileModal } from './components/UserProfileModal';

// Code-splitting (React.lazy) tối ưu tốc độ tải ban đầu & hiệu suất trên iOS / Android
const AboutTab = lazy(() => import('./features/AboutTab').then((m) => ({ default: m.AboutTab })));
const FeedTab = lazy(() => import('./features/FeedTab').then((m) => ({ default: m.FeedTab })));
const ClassesTab = lazy(() => import('./features/ClassesTab').then((m) => ({ default: m.ClassesTab })));
const WelfareTab = lazy(() => import('./features/WelfareTab').then((m) => ({ default: m.WelfareTab })));
const AiTutorTab = lazy(() => import('./features/AiTutorTab').then((m) => ({ default: m.AiTutorTab })));
const LessonsTab = lazy(() => import('./features/LessonsTab').then((m) => ({ default: m.LessonsTab })));
const AdminTab = lazy(() => import('./features/AdminTab').then((m) => ({ default: m.AdminTab })));
const NotificationsTab = lazy(() => import('./features/NotificationsTab').then((m) => ({ default: m.NotificationsTab })));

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
    avatarUrl: u.avatarUrl || '',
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

function getDefaultUserPrefs() {
  return {
    themeId: DEFAULT_THEME_ID,
    fontSizePx: 16,
    notificationsMuted: false
  };
}

export default function App() {
  const [lang, setLang] = useState('vi');
  const t = TRANSLATIONS[lang];

  // Dữ liệu hệ thống (tự kế thừa từ v12/v11)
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

  const [reports, setReports] = useState(() => loadLocalState('nt_reports_v8', INITIAL_REPORTS));
  const [violationLogs, setViolationLogs] = useState(() =>
    loadLocalState('nt_violations_v12', [])
  );
  const [friendRequests, setFriendRequests] = useState(() =>
    loadLocalState('nt_friends_v8', INITIAL_FRIEND_REQUESTS)
  );
  const [chatMessages, setChatMessages] = useState(() =>
    loadLocalState('nt_chats_v8', INITIAL_CHAT_MESSAGES)
  );
  const [examScores, setExamScores] = useState(() =>
    loadLocalState('nt_exam_scores_v9', {})
  );
  const [notifications, setNotifications] = useState(() =>
    loadLocalState('nt_notifications_v12', [])
  );

  // Tùy chọn cá nhân theo từng user (Chủ đề, Cỡ chữ, Tắt thông báo)
  const [userPrefs, setUserPrefs] = useState(() => {
    const uid = loadAuthSession();
    return {
      ...getDefaultUserPrefs(),
      ...loadLocalState(`nt_prefs_v12_${uid || 'guest'}`, getDefaultUserPrefs())
    };
  });

  // Kho từ vựng cá nhân theo chủ đề
  const [vocabTopics, setVocabTopics] = useState(() => {
    const uid = loadAuthSession();
    return loadLocalState(`nt_vocab_topics_v12_${uid || 'guest'}`, DEFAULT_VOCAB_TOPICS);
  });
  const [vocabList, setVocabList] = useState(() => {
    const uid = loadAuthSession();
    const saved = loadLocalState(`nt_vocab_v12_${uid || 'guest'}`, null);
    if (Array.isArray(saved)) return saved;
    const legacy = loadLocalState('nt_vocab_v8', INITIAL_TOPIC_VOCAB);
    return (Array.isArray(legacy) ? legacy : INITIAL_TOPIC_VOCAB).map((v) => ({
      ...v,
      topicId:
        v.topicId ||
        (v.level === '介護'
          ? 'topic_kaigo'
          : v.level === '福祉'
            ? 'topic_shakai'
            : v.level === 'N5' || v.level === 'N4'
              ? 'topic_jlpt_basic'
              : 'topic_jlpt_advanced')
    }));
  });

  const [activeTab, setActiveTab] = useState('feed');
  const [previousTab, setPreviousTab] = useState('feed');
  const [highlightedNotificationId, setHighlightedNotificationId] = useState(null);
  const [welfareTrack, setWelfareTrack] = useState(null);
  const [toastMsg, setToastMsg] = useState('');
  const [liveAlertBanner, setLiveAlertBanner] = useState(null);

  // Modals
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [showInstallModal, setShowInstallModal] = useState(false);
  const [showPolicyReadOnly, setShowPolicyReadOnly] = useState(false);
  const [showLogoutConfirm, setShowLogoutConfirm] = useState(false);
  const [showNotificationsModal, setShowNotificationsModal] = useState(false);
  const [settingsModalState, setSettingsModalState] = useState({ open: false, section: 'theme' });
  const [friendsModalState, setFriendsModalState] = useState({ open: false, chatUserId: null });
  const [teamsModalClass, setTeamsModalClass] = useState(null);
  const [profileUser, setProfileUser] = useState(null);
  const [reportContext, setReportContext] = useState(null);

  // Gia sư Ngọc Lâm (Từ điển Từ vựng & Ngữ pháp tiếng Nhật)
  const [aiMode, setAiMode] = useState('vocab');
  const [aiInput, setAiInput] = useState('');
  const [aiLoading, setAiLoading] = useState(false);
  const [aiMessages, setAiMessages] = useState([
    {
      id: 'm1',
      sender: 'ai',
      text: 'Xin chào! Mình là Gia sư Ngọc Lâm — Từ điển Từ vựng & Ngữ pháp tiếng Nhật của Nhất Tâm.\nHãy chọn chế độ "Từ vựng" hoặc "Ngữ pháp" ở góc trên rồi nhập từ/cấu trúc bạn muốn tra cứu.'
    }
  ]);

  const seenPostIdsRef = useRef(new Set());
  const firstSnapshotRef = useRef(true);

  const showToast = useCallback((msg) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(''), 3200);
  }, []);

  const triggerLiveAlert = useCallback((detail, isAdminBroadcast = false) => {
    setLiveAlertBanner({ headline: 'Bạn có tin mới', detail, isAdminBroadcast });
    setTimeout(() => setLiveAlertBanner(null), 4200);
  }, []);

  const updater = useAppUpdater({ onToast: showToast });
  const { applyDeferredUpdateOnSessionEnd } = updater;

  const activeTheme = useMemo(() => getThemeById(userPrefs.themeId), [userPrefs.themeId]);

  // Đồng bộ màu thanh trạng thái iPhone / Android theo chủ đề đang chọn
  useEffect(() => {
    applyThemeMetaColor(activeTheme);
  }, [activeTheme]);

  // Nạp lại sở thích cá nhân & kho từ vựng khi đổi tài khoản
  useEffect(() => {
    const keySuffix = currentUserId || 'guest';
    const loadedPrefs = {
      ...getDefaultUserPrefs(),
      ...loadLocalState(`nt_prefs_v12_${keySuffix}`, getDefaultUserPrefs())
    };
    setUserPrefs(loadedPrefs);

    const loadedTopics = loadLocalState(`nt_vocab_topics_v12_${keySuffix}`, DEFAULT_VOCAB_TOPICS);
    setVocabTopics(loadedTopics);

    const loadedVocab = loadLocalState(`nt_vocab_v12_${keySuffix}`, INITIAL_TOPIC_VOCAB);
    setVocabList(Array.isArray(loadedVocab) ? loadedVocab : INITIAL_TOPIC_VOCAB);
  }, [currentUserId]);

  // Áp dụng kích cỡ chữ lên root HTML
  useEffect(() => {
    if (typeof document !== 'undefined') {
      document.documentElement.style.fontSize = `${userPrefs.fontSizePx || 16}px`;
    }
  }, [userPrefs.fontSizePx]);

  // Lắng nghe sự kiện người dùng bấm vào thông báo màn hình (iOS & Android) từ Service Worker
  useEffect(() => {
    if (typeof navigator === 'undefined' || !('serviceWorker' in navigator)) return undefined;
    const onSwMessage = (event) => {
      if (event.data?.type === 'OPEN_NOTIFICATIONS_VIEW') {
        setHighlightedNotificationId(event.data.notificationId || null);
        setActiveTab('notifications');
      }
    };
    navigator.serviceWorker.addEventListener('message', onSwMessage);
    return () => navigator.serviceWorker.removeEventListener('message', onSwMessage);
  }, []);

  // Persist states
  useEffect(() => saveLocalState('nt_users_v8', users), [users]);
  useEffect(() => saveLocalState('nt_classes_v8', classes), [classes]);
  useEffect(() => {
    if (!isFirebaseConfigured) {
      saveLocalState('nt_posts_v8', posts);
    }
  }, [posts]);
  useEffect(() => saveLocalState('nt_reports_v8', reports), [reports]);
  useEffect(() => saveLocalState('nt_violations_v12', violationLogs), [violationLogs]);
  useEffect(() => saveLocalState('nt_friends_v8', friendRequests), [friendRequests]);
  useEffect(() => saveLocalState('nt_chats_v8', chatMessages), [chatMessages]);
  useEffect(() => saveLocalState('nt_exam_scores_v9', examScores), [examScores]);
  useEffect(() => saveLocalState('nt_notifications_v12', notifications), [notifications]);

  useEffect(() => {
    const keySuffix = currentUserId || 'guest';
    saveLocalState(`nt_prefs_v12_${keySuffix}`, userPrefs);
  }, [userPrefs, currentUserId]);

  useEffect(() => {
    const keySuffix = currentUserId || 'guest';
    saveLocalState(`nt_vocab_topics_v12_${keySuffix}`, vocabTopics);
  }, [vocabTopics, currentUserId]);

  useEffect(() => {
    const keySuffix = currentUserId || 'guest';
    saveLocalState(`nt_vocab_v12_${keySuffix}`, vocabList);
  }, [vocabList, currentUserId]);

  const currentUser = useMemo(() => {
    const found = users.find((u) => u.id === currentUserId) || null;
    if (found && found.accessStatus === 'revoked') return null;
    return found;
  }, [users, currentUserId]);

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

  const acceptedFriendUsernames = useMemo(() => {
    const set = new Set();
    users.forEach((u) => {
      if (acceptedFriendIds.has(u.id) && u.username) {
        set.add(u.username);
      }
    });
    return set;
  }, [users, acceptedFriendIds]);

  // Phát thông báo trong app + thông báo màn hình native cho iPhone & Android
  const pushNotification = useCallback(
    ({
      targetUserId,
      type,
      detail,
      isAdminBroadcast = false,
      relatedPostId = null,
      relatedUserId = null
    }) => {
      const entry = {
        id: 'noti_' + Date.now() + '_' + Math.random().toString(36).slice(2, 6),
        targetUserId,
        type,
        headline: 'Bạn có tin mới',
        detail,
        isAdminBroadcast,
        relatedPostId,
        relatedUserId,
        readBy: [],
        createdAt: new Date().toISOString()
      };
      setNotifications((prev) => [entry, ...prev].slice(0, 80));

      const isForCurrent =
        currentUser && (targetUserId === 'ALL' || targetUserId === currentUser.id);
      if (isForCurrent && (isAdminBroadcast || !userPrefs.notificationsMuted)) {
        triggerLiveAlert(detail, isAdminBroadcast);
        showOsScreenNotification({
          title: 'Bạn có tin mới',
          body: detail,
          tag: isAdminBroadcast ? 'nhat-tam-admin' : `nhat-tam-${type}`,
          notificationId: entry.id
        });
      }
    },
    [currentUser, userPrefs.notificationsMuted, triggerLiveAlert]
  );

  // Lắng nghe danh sách bài đăng cộng đồng theo thời gian thực từ Firestore
  useEffect(() => {
    if (!isFirebaseConfigured) return undefined;
    setPostsLoading(true);
    const unsubscribe = subscribePosts(
      (cloudPosts) => {
        if (!firstSnapshotRef.current && currentUser) {
          cloudPosts.forEach((p) => {
            if (seenPostIdsRef.current.has(p.id)) return;
            const isOwn =
              p.authorId === currentUser.id ||
              (p.authorUsername && p.authorUsername === currentUser.username);
            if (isOwn) return;

            const isAdminNotice = p.roleBadge === 'Admin' && p.tag === 'Thông báo';
            const isFriendPost =
              acceptedFriendIds.has(p.authorId) ||
              (p.authorUsername && acceptedFriendUsernames.has(p.authorUsername));

            if (isAdminNotice) {
              pushNotification({
                targetUserId: 'ALL',
                type: 'admin_announcement',
                detail: `${p.author} (Admin) vừa đăng thông báo mới trên Cộng đồng.`,
                isAdminBroadcast: true,
                relatedPostId: p.id
              });
            } else if (isFriendPost) {
              pushNotification({
                targetUserId: currentUser.id,
                type: 'friend_post',
                detail: `Bạn bè ${p.author} vừa đăng bài viết mới (#${p.tag}).`,
                isAdminBroadcast: false,
                relatedPostId: p.id
              });
            }
          });
        }
        cloudPosts.forEach((p) => seenPostIdsRef.current.add(p.id));
        firstSnapshotRef.current = false;

        setPosts(cloudPosts);
        setPostsLoading(false);
        setPostsSyncError('');
      },
      (err) => {
        setPostsLoading(false);
        setPostsSyncError(
          err?.message || 'Không thể kết nối Firestore. Vui lòng kiểm tra cấu hình & Firestore Rules.'
        );
      }
    );
    return () => {
      if (typeof unsubscribe === 'function') unsubscribe();
    };
  }, [currentUser, acceptedFriendIds, acceptedFriendUsernames, pushNotification]);

  // Đồng bộ giữa các tab trên cùng thiết bị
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
      } else if (e.key === 'nt_notifications_v12' && e.newValue) {
        try { setNotifications(JSON.parse(e.newValue)); } catch {}
      } else if (e.key === 'nt_violations_v12' && e.newValue) {
        try { setViolationLogs(JSON.parse(e.newValue)); } catch {}
      }
    };
    window.addEventListener('storage', onStorageSync);
    return () => window.removeEventListener('storage', onStorageSync);
  }, []);

  // Online presence tương thích tuyệt đối với iOS Safari (dùng pagehide & visibilitychange thay vì chỉ beforeunload)
  useEffect(() => {
    if (!currentUserId) {
      applyDeferredUpdateOnSessionEnd();
      return;
    }

    const markPresence = (online) => {
      try {
        const latest = loadLocalState('nt_users_v8', []);
        const updated = latest.map((u) =>
          u.id === currentUserId
            ? { ...u, isOnline: online, ...(online ? { lastLoginAt: new Date().toISOString() } : {}) }
            : u
        );
        saveLocalState('nt_users_v8', updated);
      } catch {}
    };

    setUsers((prev) =>
      prev.map((u) =>
        u.id === currentUserId
          ? { ...u, isOnline: true, lastLoginAt: new Date().toISOString() }
          : u
      )
    );

    const handleLeave = () => markPresence(false);
    const handleVisibility = () => {
      if (document.visibilityState === 'hidden') {
        markPresence(false);
      } else if (document.visibilityState === 'visible') {
        const validUid = loadAuthSession();
        if (!validUid) {
          setCurrentUserId(null);
          applyDeferredUpdateOnSessionEnd();
        } else {
          markPresence(true);
        }
      }
    };

    const verifySession = () => {
      const validUid = loadAuthSession();
      if (!validUid) {
        setCurrentUserId(null);
        applyDeferredUpdateOnSessionEnd();
      }
    };

    window.addEventListener('pagehide', handleLeave);
    window.addEventListener('beforeunload', handleLeave);
    document.addEventListener('visibilitychange', handleVisibility);
    window.addEventListener('focus', verifySession);
    return () => {
      window.removeEventListener('pagehide', handleLeave);
      window.removeEventListener('beforeunload', handleLeave);
      document.removeEventListener('visibilitychange', handleVisibility);
      window.removeEventListener('focus', verifySession);
    };
  }, [currentUserId, applyDeferredUpdateOnSessionEnd]);

  const needsProfileOnboarding = !!currentUser && !currentUser.profileCompleted;
  const needsPolicyConsent =
    !!currentUser &&
    currentUser.profileCompleted &&
    currentUser.acceptedPolicyVersion !== LATEST_POLICY_VERSION;

  const pendingFriendCount = useMemo(
    () =>
      currentUser
        ? friendRequests.filter((fr) => fr.toId === currentUser.id && fr.status === 'pending').length
        : 0,
    [friendRequests, currentUser]
  );

  const myVisibleNotifications = useMemo(() => {
    if (!currentUser) return [];
    return notifications
      .filter((n) => n.targetUserId === 'ALL' || n.targetUserId === currentUser.id)
      .filter((n) => (userPrefs.notificationsMuted ? n.isAdminBroadcast : true))
      .map((n) => ({
        ...n,
        read: Array.isArray(n.readBy) ? n.readBy.includes(currentUser.id) : false
      }));
  }, [notifications, currentUser, userPrefs.notificationsMuted]);

  const unreadNotificationCount = useMemo(
    () => myVisibleNotifications.filter((n) => !n.read).length,
    [myVisibleNotifications]
  );

  const handleMarkOneNotificationRead = useCallback(
    (notiId) => {
      if (!currentUser) return;
      setNotifications((prev) =>
        prev.map((n) => {
          if (n.id !== notiId) return n;
          const readBy = Array.isArray(n.readBy) ? n.readBy : [];
          return readBy.includes(currentUser.id)
            ? n
            : { ...n, readBy: [...readBy, currentUser.id] };
        })
      );
    },
    [currentUser]
  );

  const handleMarkAllNotificationsRead = useCallback(() => {
    if (!currentUser) return;
    setNotifications((prev) =>
      prev.map((n) => {
        const readBy = Array.isArray(n.readBy) ? n.readBy : [];
        if (readBy.includes(currentUser.id)) return n;
        return { ...n, readBy: [...readBy, currentUser.id] };
      })
    );
  }, [currentUser]);

  // Mở giao diện chi tiết tất cả thông báo khi nhấn "Mở xem" trong Check nhanh thông báo mới
  const handleOpenFullNotifications = useCallback(
    (focusNotiId = null) => {
      setShowNotificationsModal(false);
      if (focusNotiId) {
        handleMarkOneNotificationRead(focusNotiId);
      }
      setHighlightedNotificationId(focusNotiId);
      if (activeTab !== 'notifications') {
        setPreviousTab(activeTab);
      }
      setActiveTab('notifications');
    },
    [activeTab, handleMarkOneNotificationRead]
  );

  const handleJumpToNotificationSource = useCallback(
    (noti) => {
      handleMarkOneNotificationRead(noti.id);
      if (noti.type === 'friend_chat' && noti.relatedUserId) {
        setFriendsModalState({ open: true, chatUserId: noti.relatedUserId });
      } else {
        setActiveTab('feed');
      }
    },
    [handleMarkOneNotificationRead]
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

  // --- VIOLATION LOGGING ---
  const handleRecordViolation = useCallback((entry) => {
    setViolationLogs((prev) => [
      {
        id: 'vio_' + Date.now(),
        ...entry,
        createdAt: new Date().toISOString()
      },
      ...prev
    ]);
  }, []);

  const handleDismissViolationLog = useCallback(
    (logId) => {
      setViolationLogs((prev) => prev.filter((item) => item.id !== logId));
      showToast('Đã xác nhận xử lý cảnh báo vi phạm.');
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
      pushNotification({
        targetUserId: toUserId,
        type: 'friend_chat',
        detail: `${currentUser.name} đã gửi cho bạn tin nhắn mới.`,
        isAdminBroadcast: false,
        relatedUserId: currentUser.id
      });
    },
    [currentUser, acceptedFriendIds, pushNotification, showToast]
  );

  // --- MENU & LOGO NAVIGATION HANDLERS ---
  const handleOpenAbout = useCallback(() => {
    if (activeTab !== 'about') setPreviousTab(activeTab);
    setActiveTab('about');
  }, [activeTab]);

  const handleNavigatePractice = useCallback((trackId) => {
    setWelfareTrack(trackId);
    setActiveTab('welfare');
  }, []);

  // --- FEED HANDLERS ---
  const handleAddPost = useCallback(
    async (content, tag, images = []) => {
      if (!currentUser) return false;
      const isAdminAuthor = isAnyAdminRole(currentUser.systemRole);
      const roleBadge = isAdminAuthor ? 'Admin' : 'Thành viên';

      let createdId = 'p_' + Date.now();

      if (isFirebaseConfigured) {
        try {
          createdId = await createPost(currentUser.name, tag, content, {
            authorId: currentUser.id,
            authorUsername: currentUser.username || '',
            authorAvatar: currentUser.avatarUrl || '',
            roleBadge,
            images
          });
          showToast('Đã đăng bài thành công!');
        } catch (err) {
          console.error('[Firestore] Lỗi createPost:', err);
          showToast('Không thể đăng bài lên Firestore. Vui lòng kiểm tra kết nối hoặc Rules.');
          return false;
        }
      } else {
        const post = {
          id: createdId,
          authorId: currentUser.id,
          authorUsername: currentUser.username || '',
          authorAvatar: currentUser.avatarUrl || '',
          author: currentUser.name,
          roleBadge,
          time: 'Vừa xong',
          tag,
          content,
          images,
          reactions: {},
          comments: []
        };
        setPosts((prev) => [post, ...prev]);
        showToast('Đã đăng bài lên bảng tin cộng đồng!');
      }

      if (isAdminAuthor && tag === 'Thông báo') {
        pushNotification({
          targetUserId: 'ALL',
          type: 'admin_announcement',
          detail: `${currentUser.name} (${ROLE_META[currentUser.systemRole]?.label}) vừa đăng thông báo mới.`,
          isAdminBroadcast: true,
          relatedPostId: createdId
        });
      } else {
        acceptedFriendIds.forEach((friendId) => {
          pushNotification({
            targetUserId: friendId,
            type: 'friend_post',
            detail: `${currentUser.name} vừa đăng bài viết mới (#${tag}).`,
            isAdminBroadcast: false,
            relatedPostId: createdId
          });
        });
      }

      return true;
    },
    [currentUser, acceptedFriendIds, pushNotification, showToast]
  );

  const handleEditPost = useCallback(
    async (postId, content, tag) => {
      if (!currentUser) return;
      const target = posts.find((p) => p.id === postId);
      if (!target) return;
      const isOwner =
        target.authorId === currentUser.id ||
        (target.authorUsername && target.authorUsername === currentUser.username);
      if (!isOwner && !isSuperOrDeputy(currentUser.systemRole)) {
        showToast('Bạn chỉ có thể chỉnh sửa bài đăng của chính mình!');
        return;
      }

      if (isFirebaseConfigured) {
        try {
          await updatePostInFirestore(postId, { content, tag });
          showToast('Đã cập nhật nội dung bài đăng!');
        } catch (err) {
          console.error('[Firestore] Lỗi sửa bài:', err);
          showToast('Không thể cập nhật bài đăng trên Firestore.');
        }
        return;
      }

      setPosts((prev) =>
        prev.map((p) => (p.id === postId ? { ...p, content, tag } : p))
      );
      showToast('Đã cập nhật nội dung bài đăng!');
    },
    [currentUser, posts, showToast]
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
        const keyToToggle =
          currentList.includes(currentUser.id) && !currentList.includes(userKey)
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
      const targetPost = posts.find((p) => p.id === postId);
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
          return;
        }
      } else {
        setPosts((prev) =>
          prev.map((p) =>
            p.id === postId
              ? { ...p, comments: [...(p.comments || []), newComment] }
              : p
          )
        );
      }

      if (targetPost && targetPost.authorId && targetPost.authorId !== currentUser.id) {
        pushNotification({
          targetUserId: targetPost.authorId,
          type: 'post_comment',
          detail: `${currentUser.name} đã bình luận trong bài viết của bạn: "${text.slice(0, 60)}"`,
          isAdminBroadcast: false,
          relatedPostId: postId
        });
      }
    },
    [currentUser, posts, pushNotification, showToast]
  );

  // --- PERSONAL VOCABULARY & CUSTOM TOPICS HANDLERS ---
  const handleAddVocabTopic = useCallback(
    ({ name, description, icon, colorKey }) => {
      const id = 'topic_custom_' + Date.now();
      setVocabTopics((prev) => [
        ...prev,
        { id, name, description, icon, colorKey, isSystem: false }
      ]);
      showToast(`Đã tạo chủ đề từ vựng "${name}"!`);
      return id;
    },
    [showToast]
  );

  const handleDeleteVocabTopic = useCallback(
    (topicId) => {
      setVocabTopics((prev) => prev.filter((tp) => tp.id !== topicId || tp.isSystem));
      setVocabList((prev) =>
        prev.map((v) => (v.topicId === topicId ? { ...v, topicId: 'topic_daily' } : v))
      );
      showToast('Đã xóa chủ đề tùy chỉnh.');
    },
    [showToast]
  );

  const handleSaveVocab = useCallback(
    (item) => {
      if (vocabList.some((v) => v.word === item.word)) {
        showToast('Từ vựng này đã có trong kho cá nhân của bạn!');
        return;
      }
      const inferredTopic =
        item.topicId ||
        (item.level === '介護'
          ? 'topic_kaigo'
          : item.level === '福祉'
            ? 'topic_shakai'
            : item.level === 'N5' || item.level === 'N4'
              ? 'topic_jlpt_basic'
              : 'topic_jlpt_advanced');

      setVocabList((prev) => [
        { id: 'v_' + Date.now(), ...item, topicId: inferredTopic },
        ...prev
      ]);
      showToast(`Đã lưu "${item.word}" vào Kho từ vựng cá nhân!`);
    },
    [vocabList, showToast]
  );

  const handleDeleteVocab = useCallback((vid) => {
    setVocabList((prev) => prev.filter((item) => item.id !== vid));
  }, []);

  // --- GIA SƯ NGỌC LÂM ---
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
                topicId: 'topic_jlpt_advanced',
                example: ''
              }
            }
          ]);
          setAiLoading(false);
          return;
        }
      } catch {
        // Fallback từ điển nội bộ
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
              text: `Chưa tìm thấy mục "${cleanQuery}" trong bộ từ điển cục bộ.\nHãy gắn biến môi trường GEMINI_API_KEY trên Vercel để Gia sư Ngọc Lâm tra cứu toàn bộ từ vựng và cấu trúc ngữ pháp N5–N1, 介護・社会福祉士.`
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

  const handleAdminEditUser = useCallback(
    (targetUid, patch) => {
      if (!currentUser || !isSuperOrDeputy(currentUser.systemRole)) {
        showToast('Chỉ Super Admin hoặc Phó Super Admin mới có quyền chỉnh sửa tài khoản người dùng!');
        return;
      }
      const target = users.find((u) => u.id === targetUid);
      if (!target) return;
      if (
        currentUser.systemRole === SYSTEM_ROLES.DEPUTY_SUPER_ADMIN &&
        target.systemRole === SYSTEM_ROLES.SUPER_ADMIN
      ) {
        showToast('Phó Super Admin không có quyền chỉnh sửa tài khoản Super Admin!');
        return;
      }
      setUsers((prev) => prev.map((u) => (u.id === targetUid ? { ...u, ...patch } : u)));
      showToast(`Đã cập nhật thông tin tài khoản ${target.name}!`);
    },
    [currentUser, users, showToast]
  );

  const handleUpdateSystemRole = useCallback(
    (targetUid, nextRole) => {
      if (!currentUser || !isSuperOrDeputy(currentUser.systemRole)) {
        showToast('Chỉ Super Admin hoặc Phó Super Admin mới có quyền thay đổi vai trò Admin!');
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

  const handleSendSystemBroadcast = useCallback(
    (messageText) => {
      if (!currentUser || !isAnyAdminRole(currentUser.systemRole)) return;
      pushNotification({
        targetUserId: 'ALL',
        type: 'admin_announcement',
        detail: `[${ROLE_META[currentUser.systemRole]?.label} — ${currentUser.name}]: ${messageText}`,
        isAdminBroadcast: true
      });
      showToast('Đã phát thông báo đến toàn bộ người dùng!');
    },
    [currentUser, pushNotification, showToast]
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
    <div className={`min-h-dvh pb-24 md:pb-12 transition-colors duration-300 ${activeTheme.bgClass}`}>
      <PullToRefresh />
      <InAppBrowserBanner t={t} />

      <AppUpdateOverlay
        showPrompt={updater.showPrompt}
        updating={updater.updating}
        availableVersion={updater.availableVersion}
        onAccept={updater.applyUpdateNow}
        onDecline={updater.handleDeclineUpdate}
      />

      {/* Thông báo nổi "Bạn có tin mới" */}
      {liveAlertBanner && (
        <button
          type="button"
          onClick={() => {
            setLiveAlertBanner(null);
            handleOpenFullNotifications(null);
          }}
          className={`fixed top-16 right-3 pt-safe z-50 max-w-xs text-left px-4 py-3 rounded-2xl shadow-xl border flex items-start gap-2.5 transition ${
            liveAlertBanner.isAdminBroadcast
              ? 'bg-rose-700 text-white border-rose-500'
              : 'bg-slate-900 text-white border-slate-700'
          }`}
        >
          <Bell className="w-4 h-4 text-amber-300 shrink-0 mt-0.5 animate-bounce" />
          <div className="min-w-0">
            <p className="font-bold text-xs">{liveAlertBanner.headline}</p>
            <p className="text-[11px] opacity-90 line-clamp-2 mt-0.5">{liveAlertBanner.detail}</p>
          </div>
        </button>
      )}

      {/* Toast thông báo */}
      {toastMsg && (
        <div className="fixed top-20 left-1/2 -translate-x-1/2 z-50 bg-slate-900 text-white text-xs font-medium px-4 py-2.5 rounded-full shadow-lg flex items-center gap-2 max-w-[92vw]">
          <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
          <span className="truncate">{toastMsg}</span>
        </div>
      )}

      {/* Header (pt-safe cho tai thỏ / Dynamic Island iPhone + Icon bấm mở Giới thiệu Nhất Tâm) */}
      <header className={`sticky top-0 z-30 pt-safe backdrop-blur border-b transition-colors duration-300 ${activeTheme.headerClass}`}>
        <div className="max-w-5xl mx-auto px-2.5 sm:px-6 h-16 flex items-center justify-between gap-2">
          {/* Nhấn vào icon Nhật Ngữ Nhất Tâm -> mở Giới thiệu Nhất Tâm */}
          <button
            type="button"
            onClick={handleOpenAbout}
            title="Giới thiệu Nhật Ngữ Nhất Tâm"
            className="flex items-center gap-2 min-w-0 text-left group rounded-xl py-1 pr-1 hover:opacity-90 active:scale-[0.98] transition"
          >
            <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-white p-0.5 border border-black/10 shadow-xs shrink-0 flex items-center justify-center group-hover:ring-2 group-hover:ring-rose-300 transition">
              <img
                src="/logo.png"
                alt="Logo Nhật Ngữ Nhất Tâm"
                className="w-full h-full object-contain rounded-lg"
              />
            </div>
            <div className="min-w-0">
              <h1 className="font-bold text-slate-900 leading-tight">
                <span className="block text-[13px] sm:text-base truncate">{t.appName}</span>
                <span className={`block text-[11px] sm:text-xs font-semibold truncate ${activeTheme.subTitleClass}`}>
                  {t.appSubName}
                </span>
              </h1>
            </div>
          </button>

          {/* 1 hàng ngang duy nhất bên phải trên cùng: Tải App | Lá cờ | Menu */}
          <div className="flex items-center gap-1 sm:gap-1.5 shrink-0">
            <button
              type="button"
              onClick={() => setShowInstallModal(true)}
              className={`flex items-center gap-1 px-2 sm:px-2.5 py-1.5 rounded-lg border text-xs font-semibold transition whitespace-nowrap ${activeTheme.softBtnClass}`}
              title="Tải App"
            >
              <Smartphone className="w-3.5 h-3.5 shrink-0" />
              <span>Tải App</span>
            </button>

            <LanguageFlagSwitcher lang={lang} onChange={setLang} />

            <HeaderMenuDropdown
              t={t}
              activeTheme={activeTheme}
              currentUser={currentUser}
              pendingFriendCount={pendingFriendCount}
              unreadNotificationCount={unreadNotificationCount}
              hasUpdateAvailable={updater.hasUpdateAvailable}
              checkingUpdate={updater.checking}
              onOpenProfile={setProfileUser}
              onOpenFriends={() => setFriendsModalState({ open: true, chatUserId: null })}
              onOpenNotifications={() => setShowNotificationsModal(true)}
              onOpenAbout={handleOpenAbout}
              onNavigatePractice={handleNavigatePractice}
              onOpenSettings={(sec) => setSettingsModalState({ open: true, section: sec || 'theme' })}
              onOpenReport={setReportContext}
              onCheckUpdate={() => updater.checkForUpdate({ manual: true })}
              onOpenPolicy={() => setShowPolicyReadOnly(true)}
              onOpenInstall={() => setShowInstallModal(true)}
              onRequestLogout={() => setShowLogoutConfirm(true)}
            />
          </div>
        </div>

        {/* Desktop Tab Bar đồng bộ màu chủ đề */}
        <div className={`hidden md:block border-t transition-colors duration-300 ${activeTheme.tabBarClass}`}>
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
                      ? activeTheme.activeTabDesktopClass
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
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-600 hover:text-slate-900 bg-white border border-slate-200 px-3 py-1.5 rounded-xl shadow-xs transition"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  <span>Quay lại</span>
                </button>
              </div>
              <AboutTab
                t={t}
                activeTheme={activeTheme}
                onNavigateTab={setActiveTab}
              />
            </div>
          )}

          {activeTab === 'notifications' && (
            <NotificationsTab
              activeTheme={activeTheme}
              notifications={myVisibleNotifications}
              highlightedId={highlightedNotificationId}
              onMarkOneRead={handleMarkOneNotificationRead}
              onMarkAllRead={handleMarkAllNotificationsRead}
              onJumpToSource={handleJumpToNotificationSource}
              onBack={() => setActiveTab(previousTab === 'notifications' ? 'feed' : previousTab)}
            />
          )}

          {activeTab === 'feed' && (
            <FeedTab
              t={t}
              activeTheme={activeTheme}
              posts={posts}
              postsLoading={postsLoading}
              postsSyncError={postsSyncError}
              users={users}
              currentUser={currentUser}
              pendingFriendCount={pendingFriendCount}
              acceptedFriendIds={acceptedFriendIds}
              onAddPost={handleAddPost}
              onDeletePost={handleDeletePost}
              onToggleReaction={handleToggleReaction}
              onAddComment={handleAddComment}
              onRecordViolation={handleRecordViolation}
              onOpenFriendsModal={(uid) => setFriendsModalState({ open: true, chatUserId: uid })}
              onOpenChatWithUser={(uid) => setFriendsModalState({ open: true, chatUserId: uid })}
              onSendFriendRequest={handleSendFriendRequest}
              onViewProfile={setProfileUser}
              showToast={showToast}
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
              vocabTopics={vocabTopics}
              vocabList={vocabList}
              currentUser={currentUser}
              onAddVocabTopic={handleAddVocabTopic}
              onDeleteVocabTopic={handleDeleteVocabTopic}
              onAddVocab={handleSaveVocab}
              onDeleteVocab={handleDeleteVocab}
              onOpenReport={setReportContext}
              showToast={showToast}
            />
          )}

          {activeTab === 'admin' && isAnyAdmin && (
            <AdminTab
              activeTheme={activeTheme}
              currentUser={currentUser}
              users={users}
              posts={posts}
              classes={classes}
              reports={reports}
              violationLogs={violationLogs}
              onCreateClass={handleCreateClass}
              onToggleClassMember={handleToggleClassMember}
              onUpdateSystemRole={handleUpdateSystemRole}
              onAdminEditUser={handleAdminEditUser}
              onToggleLessonAccess={handleToggleLessonAccess}
              onToggleUserAccess={handleToggleUserAccess}
              onDeletePost={handleDeletePost}
              onDismissViolationLog={handleDismissViolationLog}
              onSendSystemBroadcast={handleSendSystemBroadcast}
              onUpdateReportStatus={handleUpdateReportStatus}
              onViewProfile={setProfileUser}
            />
          )}
        </Suspense>

        {/* Footer 2 dòng (đã gỡ nút Báo lỗi ở Footer — Báo cáo & Phản hồi vi phạm chỉ nằm trong Menu) */}
        <footer className={`mt-10 pt-5 border-t flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-slate-500 ${activeTheme.footerBorderClass}`}>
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
          </div>
        </footer>
      </main>

      {/* Bottom Navigation Mobile (pb-safe chuẩn iPhone Home Indicator + đồng bộ màu chủ đề) */}
      <nav className={`md:hidden fixed bottom-0 inset-x-0 z-30 pb-safe backdrop-blur border-t flex items-center justify-around py-1.5 px-1 shadow-lg overflow-x-auto transition-colors duration-300 ${activeTheme.bottomNavClass}`}>
        {navItems.map((item) => {
          const Icon = item.icon;
          const active = activeTab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setActiveTab(item.id)}
              className={`flex flex-col items-center justify-center py-1 px-2 rounded-xl min-w-[52px] transition ${
                active ? activeTheme.activeTabMobileClass : 'text-slate-500'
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

      {/* Modal Check nhanh thông báo mới -> nhấn "Mở xem" mở giao diện chi tiết toàn bộ thông báo */}
      {showNotificationsModal && (
        <NotificationsModal
          activeTheme={activeTheme}
          notifications={myVisibleNotifications}
          notificationsMuted={userPrefs.notificationsMuted}
          onMarkAllRead={handleMarkAllNotificationsRead}
          onOpenFullNotifications={handleOpenFullNotifications}
          onOpenSettings={(sec) => setSettingsModalState({ open: true, section: sec || 'notifications' })}
          onClose={() => setShowNotificationsModal(false)}
        />
      )}

      {/* Modal Cài đặt (Chủ đề có Xem trước + Áp dụng, Cỡ chữ, Thông báo màn hình iPhone/Android, Lịch sử bài, Cập nhật) */}
      {settingsModalState.open && (
        <SettingsModal
          initialSection={settingsModalState.section}
          activeTheme={activeTheme}
          currentUser={currentUser}
          themeId={userPrefs.themeId}
          onSelectTheme={(nextThemeId) => {
            setUserPrefs((prev) => ({ ...prev, themeId: nextThemeId }));
            showToast('Đã áp dụng chủ đề mới cho toàn bộ hệ thống!');
          }}
          fontSizePx={userPrefs.fontSizePx}
          onSelectFontSize={(px) => setUserPrefs((prev) => ({ ...prev, fontSizePx: px }))}
          notificationsMuted={userPrefs.notificationsMuted}
          onToggleNotificationsMuted={() =>
            setUserPrefs((prev) => ({
              ...prev,
              notificationsMuted: !prev.notificationsMuted
            }))
          }
          posts={posts}
          onEditPost={handleEditPost}
          onDeletePost={handleDeletePost}
          hasUpdateAvailable={updater.hasUpdateAvailable}
          checkingUpdate={updater.checking}
          onCheckUpdate={() => updater.checkForUpdate({ manual: true })}
          onClose={() => setSettingsModalState({ open: false, section: 'theme' })}
          showToast={showToast}
        />
      )}

      {/* Modal Bạn bè & Chat */}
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
          onRecordViolation={handleRecordViolation}
          onSendFriendRequest={handleSendFriendRequest}
          onRespondFriendRequest={handleRespondFriendRequest}
          onOpenChatWithUser={(uid) => setFriendsModalState({ open: true, chatUserId: uid })}
          onReportUser={(ctx) => setReportContext(ctx)}
          onOpenPolicy={() => {
            setProfileUser(null);
            setShowPolicyReadOnly(true);
          }}
          onClose={() => setProfileUser(null)}
          showToast={showToast}
        />
      )}

      {/* Modal Báo cáo & Phản hồi vi phạm (chỉ mở từ Menu) */}
      {reportContext && (
        <ReportModal
          context={reportContext}
          myReports={myReports}
          onSubmitReport={handleSubmitReport}
          onClose={() => setReportContext(null)}
        />
      )}

      {/* Modal Hướng Dẫn Tải App */}
      {showInstallModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-end sm:items-center justify-center p-3">
          <div className="bg-white rounded-2xl max-w-md w-full p-5 pb-safe space-y-4 shadow-xl">
            <div className="flex items-center justify-between">
              <h3 className="font-bold text-slate-900 text-base flex items-center gap-2">
                <Smartphone className="w-5 h-5 text-rose-600" />
                <span>Tải App</span>
              </h3>
              <button onClick={() => setShowInstallModal(false)} className="p-1 text-slate-400 hover:text-slate-700">
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="space-y-3 text-xs text-slate-700">
              <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 space-y-1">
                <p className="font-bold text-slate-900">1. Trên iPhone / iPad (Safari):</p>
                <p>• Mở link bằng <strong>Safari</strong> → bấm <strong>Chia sẻ (Share)</strong> → <strong>Thêm vào MH chính</strong>.</p>
                <p>• Sau khi mở app từ Màn hình chính, vào <strong>Menu → Cài đặt → Thông báo</strong> để bật thông báo màn hình iPhone.</p>
              </div>
              <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 space-y-1">
                <p className="font-bold text-slate-900">2. Trên Android (Chrome):</p>
                <p>• Mở link bằng <strong>Chrome</strong> → bấm dấu <strong>3 chấm dọc (⋮)</strong> → <strong>Tải / Cài đặt ứng dụng</strong>.</p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setShowInstallModal(false)}
              className={`w-full py-2.5 rounded-xl text-xs font-bold ${activeTheme.primaryBtnClass}`}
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
