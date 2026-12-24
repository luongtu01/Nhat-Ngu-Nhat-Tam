import React, { useState, useEffect, useMemo, useCallback, useRef, lazy, Suspense } from 'react';
import {
  Users, Video, BookOpen, Shield, Lock, GraduationCap,
  Smartphone, ExternalLink, CheckCircle2, X, ShieldCheck,
  Loader2, ArrowLeft, Trophy
} from 'lucide-react';

import { TRANSLATIONS } from './lib/i18n';
import {
  LATEST_POLICY_VERSION, ROLE_META, SYSTEM_ROLES,
  PRIMARY_SUPER_ADMIN_USERNAME, canUserPinPosts, canUserSeeMaterialsTab, canUserTransferVaultFiles, getEffectiveSystemRole, inferClassCategory, isAnyAdminRole, isPrimarySuperAdmin, isSuperOrDeputy, normalizeRole
} from './lib/constants';
import { DEFAULT_THEME_ID, applyThemeMetaColor, getThemeById } from './lib/themes';
import {
  getOsNotificationSupport,
  hasInstalledAppOnDevice,
  isStandalonePwa,
  markAppInstalledOnDevice,
  requestOsNotificationPermission,
  showOsScreenNotification
} from './lib/deviceNotifications';
import {
  clearAuthSession, hashPassword, loadAuthSession, loadLocalState,
  saveAuthSession, saveLocalState
} from './lib/storage';
import { isFirebaseConfigured, firebaseIsolationWarning } from './lib/firebase';
import {
  loadAllAvatarsFromIndexedDb,
  loadAvatarMapFromLocal,
  persistAvatarPermanently,
  resolveBestAvatar,
  saveAvatarsBatchToCache
} from './lib/avatarStore';
import {
  loadAllProfilesFromIndexedDb,
  loadProfileMapFromLocal,
  persistProfilePermanently,
  resolveBestProfile,
  saveProfilesBatchToCache
} from './lib/profileStore';
import {
  DEFAULT_VAULT_FOLDERS,
  saveVaultFolderToFirestore,
  deleteVaultFolderFromFirestore,
  subscribeVaultFoldersFromFirestore,
  saveVaultFileToFirestore,
  VAULT_PAGE_SIZE,
  deleteVaultFileFromFirestore,
  subscribeVaultFilesFromFirestore,
  fetchOlderVaultFilesFromFirestore
} from './lib/documentVaultService';
import {
  POSTS_PAGE_SIZE,
  createPost,
  subscribePosts,
  fetchOlderPostsFromFirestore,
  updatePostInFirestore,
  deletePostFromFirestore,
  deleteAllPostsByAuthorInFirestore,
  computeSingleUserReactionMap,
  setSinglePostReactionInFirestore,
  addCommentToFirestore,
  deleteCommentFromFirestore,
  togglePinPostInFirestore
} from './lib/postsService';
import {
  USERS_DIRECTORY_PAGE_SIZE,
  ONLINE_USERS_MAX_LIMIT,
  isUserOnlineNow,
  findUserByUsernameInFirestore,
  registerUserAccountInFirestore,
  saveUserToFirestore,
  updateUserInFirestore,
  deleteUserFromFirestore,
  sweepStaleAndMaintenanceOnlineUsersInFirestore,
  syncUserPresence,
  subscribeSingleUserFromFirestore,
  subscribePendingClassroomRequestsFromFirestore,
  subscribePendingVaultRequestsFromFirestore,
  fetchAdminUsersFromFirestore,
  fetchSingleUserFromFirestore,
  fetchOnlineUsersCountFromFirestore,
  fetchOnlineUsersSnapshotFromFirestore,
  fetchSingleUserQuizProgressFromFirestore,
  fetchAllQuizProgressFromFirestore,
  fetchClassesSnapshotFromFirestore,
  fetchUsersDirectoryPage,
  saveFriendRequestToFirestore,
  deleteFriendRequestFromFirestore,
  subscribeUserFriendRequestsFromFirestore,
  saveChatMessageToFirestore,
  markChatMessagesReadInFirestore,
  recallChatMessageInFirestore,
  hideChatMessageForUserInFirestore,
  subscribeUserChatMessagesFromFirestore,
  saveGroupToFirestore,
  deleteGroupFromFirestore,
  addGroupMessageToFirestore,
  recallGroupMessageInFirestore,
  saveNotificationToFirestore,
  markNotificationReadInFirestore,
  subscribeUserNotificationsFromFirestore,
  saveUserQuizProgressToFirestore,
  saveUserExamScoresToFirestore,
  saveSupportRequestToFirestore,
  updateSupportRequestInFirestore,
  deleteSupportRequestFromFirestore,
  subscribeUserSupportRequestsFromFirestore,
  saveClassToFirestore,
  deleteClassFromFirestore,
  saveAttendanceFormsToFirestore,
  subscribeAttendanceFormsFromFirestore,
  saveClassBulletinsToFirestore,
  subscribeClassBulletinsFromFirestore,
  subscribeClassesFromFirestore,
  saveReportToFirestore,
  subscribeUserReportsFromFirestore
} from './lib/realtimeSyncService';
import {
  INITIAL_CHAT_MESSAGES, INITIAL_CLASSES, INITIAL_FRIEND_REQUESTS,
  INITIAL_POSTS, INITIAL_REPORTS, INITIAL_USERS
} from './data/initialData';
import { INITIAL_LESSONS } from './data/lessonsArchive';
import { DEFAULT_VOCAB_TOPICS, INITIAL_TOPIC_VOCAB } from './data/vocabTopics';
import { lookupLocalDictionary } from './data/dictionaryData';

import { AppUpdateOverlay, useAppUpdater } from './components/AppUpdateManager';
import { AuthModal } from './components/AuthModal';
import { FloatingActionDock } from './components/FloatingActionDock';
import { ContactAdminDock } from './components/ContactAdminDock';
import { MobileInstallPromptModal, isMobileWebNotInstalled } from './components/MobileInstallPromptModal';
import { InstallGuideVideoModal } from './components/InstallGuideVideoModal';
import { FriendsChatModal } from './components/FriendsChatModal';
import { HeaderMenuDropdown } from './components/HeaderMenuDropdown';
import { InAppBrowserBanner } from './components/InAppBrowserBanner';
import { LanguageFlagSwitcher } from './components/LanguageFlagSwitcher';
import { LogoutConfirmModal } from './components/LogoutConfirmModal';
import { DeleteAccountConfirmModal } from './components/DeleteAccountConfirmModal';
import { ShareAppModal } from './components/ShareAppModal';
import { NotificationsModal } from './components/NotificationsModal';
import { OnboardingProfileModal } from './components/OnboardingProfileModal';
import { MoodCheckinModal } from './components/MoodCheckinModal';
import { hasUserSubmittedMoodToday, submitUserMoodCheckin } from './lib/moodHealthService';
import { PolicyConsentModal } from './components/PolicyConsentModal';
import { PullToRefresh } from './components/PullToRefresh';
import { ReportModal } from './components/ReportModal';
import { SettingsModal } from './components/SettingsModal';
import { SnowfallPresencePulse } from './components/SnowfallPresencePulse';
import { UiDomTranslator } from './lib/uiTranslator';
import { RubyGlobalDeduplicator } from './components/RubyText';
import { UserProfileModal } from './components/UserProfileModal';
import { UserGuideModal } from './components/UserGuideModal';

// Code-splitting (React.lazy) tối ưu tốc độ tải ban đầu & hiệu suất trên iOS / Android
const AboutTab = lazy(() => import('./features/AboutTab').then((m) => ({ default: m.AboutTab })));
const FeedTab = lazy(() => import('./features/FeedTab').then((m) => ({ default: m.FeedTab })));
const ClassesTab = lazy(() => import('./features/ClassesTab').then((m) => ({ default: m.ClassesTab })));
const WelfareTab = lazy(() => import('./features/WelfareTab').then((m) => ({ default: m.WelfareTab })));
const WelfareLeaderboardView = lazy(() => import('./features/welfare/WelfareLeaderboardView').then((m) => ({ default: m.WelfareLeaderboardView })));
const LessonsTab = lazy(() => import('./features/LessonsTab').then((m) => ({ default: m.LessonsTab })));
const AdminTab = lazy(() => import('./features/AdminTab').then((m) => ({ default: m.AdminTab })));
const NotificationsTab = lazy(() => import('./features/NotificationsTab').then((m) => ({ default: m.NotificationsTab })));

function TabLoadingFallback({ label }) {
  return (
    <div className="py-16 flex flex-col items-center justify-center gap-2 text-xs text-slate-500">
      <Loader2 className="w-6 h-6 text-rose-600 animate-spin" />
      <span>{label || 'Đang tải nội dung...'}</span>
    </div>
  );
}

function hydrateUsers(rawUsers, avatarMap = {}, profileMap = {}) {
  const list = Array.isArray(rawUsers) && rawUsers.length > 0 ? rawUsers : INITIAL_USERS;
  const byId = new Map();
  list.forEach((u) => {
    if (!u || !u.id) return;
    const resolvedAvatar = resolveBestAvatar(u, avatarMap);
    const cachedAvatar = avatarMap?.[u.id];
    const resolvedAvatarTs = Math.max(
      typeof u.avatarUpdatedAt === 'number' ? u.avatarUpdatedAt : 0,
      typeof cachedAvatar?.avatarUpdatedAt === 'number' ? cachedAvatar.avatarUpdatedAt : 0
    );
    const resolvedProf = resolveBestProfile(u, profileMap);

    const isPrimaryDefaultSuper =
      String(u.username || '').trim().toLowerCase() === PRIMARY_SUPER_ADMIN_USERNAME;

    byId.set(u.id, {
      ...u,
      name: resolvedProf.name,
      gender: resolvedProf.gender,
      bio: resolvedProf.bio,
      studyGoal: resolvedProf.studyGoal,
      passwordHash: resolvedProf.passwordHash || u.passwordHash,
      fallbackPlainB64: resolvedProf.fallbackPlainB64 ?? u.fallbackPlainB64,
      passwordUpdatedAt: resolvedProf.passwordUpdatedAt || 0,
      profileUpdatedAt: resolvedProf.profileUpdatedAt,
      systemRole: isPrimaryDefaultSuper ? SYSTEM_ROLES.SUPER_ADMIN : normalizeRole(u.systemRole),
      accessStatus: isPrimaryDefaultSuper ? 'active' : (u.accessStatus || 'active'),
      avatarUrl: resolvedAvatar,
      avatarUpdatedAt: resolvedAvatarTs,
      classroomAccessApproved: Boolean(u.classroomAccessApproved),
      approvedClassroomId: u.approvedClassroomId || '',
      approvedClassroomName: u.approvedClassroomName || '',
      classroomAccessRequest: u.classroomAccessRequest || null,
      lessonAccessApproved: Boolean(u.lessonAccessApproved),
      docVaultApproved: Boolean(u.docVaultApproved),
      vaultAccessRequest: u.vaultAccessRequest || null,
      isOnline: Boolean(u.isOnline),
      lastSeenAt: typeof u.lastSeenAt === 'number' ? u.lastSeenAt : 0,
      profileCompleted: typeof u.profileCompleted === 'boolean' ? u.profileCompleted : Boolean(u.memberType)
    });
  });

  const normalized = Array.from(byId.values());
  const existingUsernames = new Set(
    normalized.map((u) => (u.username || '').toLowerCase()).filter(Boolean)
  );
  const deletedUsernames = new Set(
    (loadLocalState('nt_deleted_users_v1', []) || [])
      .map((u) => String(u || '').toLowerCase())
      .filter((uname) => uname !== PRIMARY_SUPER_ADMIN_USERNAME)
  );
  const missingDefaults = INITIAL_USERS
    .filter(
      (defUser) =>
        !existingUsernames.has(defUser.username.toLowerCase()) &&
        !deletedUsernames.has(defUser.username.toLowerCase())
    )
    .map((defUser) => {
      const resolvedProf = resolveBestProfile(defUser, profileMap);
      return {
        ...defUser,
        name: resolvedProf.name,
        gender: resolvedProf.gender,
        bio: resolvedProf.bio,
        studyGoal: resolvedProf.studyGoal,
        profileUpdatedAt: resolvedProf.profileUpdatedAt,
        avatarUrl: resolveBestAvatar(defUser, avatarMap)
      };
    });
  if (missingDefaults.length > 0) {
    return [...missingDefaults, ...normalized];
  }
  return normalized;
}

function getDefaultUserPrefs() {
  return {
    themeId: DEFAULT_THEME_ID,
    fontSizePx: 16,
    osScreenNotificationsEnabled: true,
    notificationsMuted: false
  };
}

export default function App() {
  const [lang, setLang] = useState(() => loadLocalState('nt_lang_v14', 'vi'));
  const t = TRANSLATIONS[lang] || TRANSLATIONS.vi;

  // Kho Avatar & Hồ sơ cá nhân bền vững (Firestore + IndexedDB + localStorage) trên iOS & Android
  const avatarMapRef = useRef(loadAvatarMapFromLocal());
  const profileMapRef = useRef(loadProfileMapFromLocal());

  // Dữ liệu đồng bộ thời gian thực qua Firestore + bộ đệm localStorage
  const [users, setUsers] = useState(() =>
    hydrateUsers(
      loadLocalState('nt_users_v8', INITIAL_USERS),
      avatarMapRef.current,
      profileMapRef.current
    )
  );
  const [currentUserId, setCurrentUserId] = useState(() => loadAuthSession());

  // Đồng bộ đăng xuất tức thì trong React state khi MaintenanceGate kích hoạt bảo trì lúc 00:00 JST
  useEffect(() => {
    const onMaintLogout = () => {
      setCurrentUserId(null);
    };
    window.addEventListener('nt_maintenance_force_logout', onMaintLogout);
    return () => window.removeEventListener('nt_maintenance_force_logout', onMaintLogout);
  }, []);
  const [hasMoreUsers, setHasMoreUsers] = useState(false);
  const [loadingMoreUsers, setLoadingMoreUsers] = useState(false);
  const usersLastDocRef = useRef(null);
  const usersDirFetchedAtRef = useRef(Number(loadLocalState('nt_users_dir_fetched_at_v1', 0)) || 0);
  const quizBoardFetchedAtRef = useRef(0);
  const classesSnapFetchedAtRef = useRef(0);
  const prevPendingClassroomIdsRef = useRef(new Set());
  const prevPendingVaultIdsRef = useRef(new Set());
  const [serverOnlineCount, setServerOnlineCount] = useState(null);
  const [classes, setClasses] = useState(() => loadLocalState('nt_classes_v8', INITIAL_CLASSES));
  const [attendanceForms, setAttendanceForms] = useState(() =>
    loadLocalState('nt_attendance_forms_v34', [])
  );
  const attendanceFormsRef = useRef(attendanceForms);
  attendanceFormsRef.current = attendanceForms;
  const [classBulletins, setClassBulletins] = useState(() =>
    loadLocalState('nt_class_bulletins_v35', [])
  );
  const classBulletinsRef = useRef(classBulletins);
  classBulletinsRef.current = classBulletins;
  const [posts, setPosts] = useState(() =>
    isFirebaseConfigured ? [] : loadLocalState('nt_posts_v8', INITIAL_POSTS)
  );
  const [postsLoading, setPostsLoading] = useState(() => isFirebaseConfigured);
  const [postsSyncError, setPostsSyncError] = useState('');
  const [postsSyncNonce, setPostsSyncNonce] = useState(0);
  const [hasMorePosts, setHasMorePosts] = useState(false);
  const [loadingMorePosts, setLoadingMorePosts] = useState(false);
  const postsLastDocRef = useRef(null);
  const olderPostsRef = useRef([]);

  const [groups, setGroups] = useState(() => loadLocalState('nt_groups_v14', []));
  const [vaultFolders, setVaultFolders] = useState(() =>
    loadLocalState('nt_vault_folders_sw01', DEFAULT_VAULT_FOLDERS)
  );
  const [vaultFiles, setVaultFiles] = useState(() =>
    loadLocalState('nt_vault_files_sw01', [])
  );
  const [hasMoreVaultFiles, setHasMoreVaultFiles] = useState(false);
  const [loadingMoreVaultFiles, setLoadingMoreVaultFiles] = useState(false);
  const vaultLastDocRef = useRef(null);
  const olderVaultFilesRef = useRef([]);
  const vaultFilesRef = useRef(vaultFiles);
  vaultFilesRef.current = vaultFiles;
  const [reports, setReports] = useState(() => loadLocalState('nt_reports_v8', INITIAL_REPORTS));
  const [violationLogs, setViolationLogs] = useState(() =>
    loadLocalState('nt_violations_v12', [])
  );
  const [friendRequests, setFriendRequests] = useState(() =>
    loadLocalState('nt_friends_v8', INITIAL_FRIEND_REQUESTS)
  );
  const [chatMessages, setChatMessages] = useState(() => {
    const uid = loadAuthSession() || 'guest';
    const hiddenSet = new Set(
      Array.isArray(loadLocalState(`nt_hidden_chats_v35_${uid}`, []))
        ? loadLocalState(`nt_hidden_chats_v35_${uid}`, [])
        : []
    );
    const recalledSet = new Set(
      Array.isArray(loadLocalState('nt_recalled_chats_v29', []))
        ? loadLocalState('nt_recalled_chats_v29', [])
        : []
    );
    return loadLocalState('nt_chats_v8', INITIAL_CHAT_MESSAGES).filter(
      (m) =>
        m?.id &&
        m.recalled !== true &&
        !recalledSet.has(m.id) &&
        !hiddenSet.has(m.id) &&
        !(Array.isArray(m.deletedForUserIds) && m.deletedForUserIds.includes(uid))
    );
  });
  const [chatReadMap, setChatReadMap] = useState(() => {
    const uid = loadAuthSession();
    return loadLocalState(`nt_chat_read_v14_${uid || 'guest'}`, {});
  });
  const [examScores, setExamScores] = useState(() => {
    const uid = loadAuthSession();
    return loadLocalState(`nt_exam_scores_v21_${uid || 'guest'}`, {}, ['nt_exam_scores_v9']);
  });
  const [quizProgressByUser, setQuizProgressByUser] = useState(() =>
    loadLocalState('nt_quiz_progress_sw018', {})
  );
  const [examScoresByUser, setExamScoresByUser] = useState(() =>
    loadLocalState('nt_exam_scores_all_v26', {})
  );
  const [lessonsForcedSubTab, setLessonsForcedSubTab] = useState(null);
  const [notifications, setNotifications] = useState(() =>
    loadLocalState('nt_notifications_v12', [])
  );
  const [supportRequests, setSupportRequests] = useState(() =>
    loadLocalState('nt_support_requests_v1', [])
  );


  // Tùy chọn cá nhân theo từng user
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
  const LEGACY_SAMPLE_VOCAB_IDS = useMemo(
    () => new Set(['v1', 'v2', 'v3', 'v4', 'v5', 'v6', 'v7', 'v8', 'v9', 'v10']),
    []
  );

  const [vocabList, setVocabList] = useState(() => {
    const uid = loadAuthSession();
    const sampleIds = new Set(['v1', 'v2', 'v3', 'v4', 'v5', 'v6', 'v7', 'v8', 'v9', 'v10']);
    const saved = loadLocalState(`nt_vocab_v12_${uid || 'guest'}`, null);
    if (Array.isArray(saved)) return saved.filter((v) => v && !sampleIds.has(v.id));
    const legacy = loadLocalState('nt_vocab_v8', INITIAL_TOPIC_VOCAB);
    return (Array.isArray(legacy) ? legacy : INITIAL_TOPIC_VOCAB)
      .filter((v) => v && !sampleIds.has(v.id))
      .map((v) => ({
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
  const [liveAlerts, setLiveAlerts] = useState([]);
  const [dockPanel, setDockPanel] = useState(null); // null | 'notifications' | 'chat'
  const [dockChatPeerId, setDockChatPeerId] = useState(null);

  // Modals
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [isAppInstalled, setIsAppInstalled] = useState(() => hasInstalledAppOnDevice());
  const [showInstallModal, setShowInstallModal] = useState(false);
  const [showInstallVideoModal, setShowInstallVideoModal] = useState(false);
  const [deferredInstallPrompt, setDeferredInstallPrompt] = useState(null);
  const [showMobileInstallModal, setShowMobileInstallModal] = useState(false);
  const [feedFocusTarget, setFeedFocusTarget] = useState(null);
  const [classesFocusTarget, setClassesFocusTarget] = useState(null);
  const [showPolicyReadOnly, setShowPolicyReadOnly] = useState(false);
  const [showLogoutConfirm, setShowLogoutConfirm] = useState(false);
  const [showMoodCheckin, setShowMoodCheckin] = useState(false);
  const [showDeleteAccountConfirm, setShowDeleteAccountConfirm] = useState(false);
  const [showShareAppModal, setShowShareAppModal] = useState(false);
  const [showUserGuideModal, setShowUserGuideModal] = useState(false);
  const [showNotificationsModal, setShowNotificationsModal] = useState(false);
  const [settingsModalState, setSettingsModalState] = useState({ open: false, section: 'theme' });
  const [friendsModalState, setFriendsModalState] = useState({ open: false, chatUserId: null });
  const [teamsModalClass, setTeamsModalClass] = useState(null);
  const [profileUser, setProfileUser] = useState(null);
  const [reportContext, setReportContext] = useState(null);

  // Gia sư Ngọc Lâm state (bên trong tab Nhóm — dành cho Super Admin & Phó Super Admin)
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

  const initialSessionUid = loadAuthSession() || 'guest';
  const sessionStartedAtRef = useRef(Date.now());
  const seenPostIdsRef = useRef(
    new Set(
      Array.isArray(loadLocalState(`nt_seen_posts_v30_${initialSessionUid}`, []))
        ? loadLocalState(`nt_seen_posts_v30_${initialSessionUid}`, [])
        : []
    )
  );
  const deletedPostIdsRef = useRef(
    new Set(
      Array.isArray(loadLocalState('nt_deleted_posts_v25', []))
        ? loadLocalState('nt_deleted_posts_v25', [])
        : []
    )
  );
  const postsRef = useRef(posts);
  postsRef.current = posts;
  const firstSnapshotRef = useRef(true);
  const seenChatIdsRef = useRef(
    new Set(
      Array.isArray(loadLocalState(`nt_seen_chats_v30_${initialSessionUid}`, []))
        ? loadLocalState(`nt_seen_chats_v30_${initialSessionUid}`, [])
        : []
    )
  );
  const recalledChatIdsRef = useRef(
    new Set(
      Array.isArray(loadLocalState('nt_recalled_chats_v29', []))
        ? loadLocalState('nt_recalled_chats_v29', [])
        : []
    )
  );
  const hiddenChatIdsRef = useRef(
    new Set(
      Array.isArray(loadLocalState(`nt_hidden_chats_v35_${initialSessionUid}`, []))
        ? loadLocalState(`nt_hidden_chats_v35_${initialSessionUid}`, [])
        : []
    )
  );
  const hiddenGroupMsgIdsRef = useRef(
    new Set(
      Array.isArray(loadLocalState(`nt_hidden_gmsgs_v35_${initialSessionUid}`, []))
        ? loadLocalState(`nt_hidden_gmsgs_v35_${initialSessionUid}`, [])
        : []
    )
  );
  const firstChatSnapshotRef = useRef(true);
  const seenNotiIdsRef = useRef(
    new Set(
      Array.isArray(loadLocalState(`nt_seen_notis_v30_${initialSessionUid}`, []))
        ? loadLocalState(`nt_seen_notis_v30_${initialSessionUid}`, [])
        : []
    )
  );
  const firstNotiSnapshotRef = useRef(true);
  const latestContextRef = useRef({
    currentUser: null,
    users: [],
    acceptedFriendIds: new Set(),
    acceptedFriendUsernames: new Set(),
    chatReadMap: {},
    userPrefs: getDefaultUserPrefs(),
    dockPanel: null,
    dockChatPeerId: null,
    newHeadline: 'Bạn có thông báo mới',
    pushLiveScreenAlert: null
  });

  const showToast = useCallback((msg) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(''), 3200);
  }, []);

  const pushLiveScreenAlert = useCallback(
    ({ kind = 'system', headline, detail, isAdminBroadcast = false, chatPeerId = null, notificationId = null }) => {
      const alertId = 'alert_' + Date.now() + '_' + Math.random().toString(36).slice(2, 6);
      const item = {
        id: alertId,
        kind, // 'system' | 'chat'
        headline: headline || t.notifications.newHeadline,
        detail: detail || '',
        isAdminBroadcast: Boolean(isAdminBroadcast),
        chatPeerId,
        notificationId
      };
      setLiveAlerts((prev) => [item, ...prev].slice(0, 3));
      setTimeout(() => {
        setLiveAlerts((prev) => prev.filter((a) => a.id !== alertId));
      }, 5200);
    },
    [t.notifications.newHeadline]
  );

  const dismissLiveAlert = useCallback((alertId) => {
    setLiveAlerts((prev) => prev.filter((a) => a.id !== alertId));
  }, []);

  const updater = useAppUpdater({ onToast: showToast });
  const { applyDeferredUpdateOnSessionEnd } = updater;

  const activeTheme = useMemo(() => getThemeById(userPrefs.themeId), [userPrefs.themeId]);

  useEffect(() => {
    saveLocalState('nt_lang_v14', lang);
    if (typeof document !== 'undefined') {
      document.documentElement.lang = lang === 'jp' ? 'ja' : lang;
    }
  }, [lang]);

  useEffect(() => {
    applyThemeMetaColor(activeTheme);
  }, [activeTheme]);

  // Nạp lại toàn bộ dữ liệu cá nhân (giao diện, cỡ chữ, từ vựng, lịch sử đọc chat, điểm luyện thi) khi đổi user
  useEffect(() => {
    const keySuffix = currentUserId || 'guest';
    setUserPrefs({
      ...getDefaultUserPrefs(),
      ...loadLocalState(`nt_prefs_v12_${keySuffix}`, getDefaultUserPrefs())
    });
    setVocabTopics(loadLocalState(`nt_vocab_topics_v12_${keySuffix}`, DEFAULT_VOCAB_TOPICS));
    const loadedVocab = loadLocalState(`nt_vocab_v12_${keySuffix}`, INITIAL_TOPIC_VOCAB);
    setVocabList(
      (Array.isArray(loadedVocab) ? loadedVocab : INITIAL_TOPIC_VOCAB).filter(
        (v) => v && !LEGACY_SAMPLE_VOCAB_IDS.has(v.id)
      )
    );
    setChatReadMap(loadLocalState(`nt_chat_read_v14_${keySuffix}`, {}));
    sessionStartedAtRef.current = Date.now();
    firstSnapshotRef.current = true;
    firstChatSnapshotRef.current = true;
    firstNotiSnapshotRef.current = true;
    const savedSeenPosts = loadLocalState(`nt_seen_posts_v30_${keySuffix}`, []);
    seenPostIdsRef.current = new Set(Array.isArray(savedSeenPosts) ? savedSeenPosts : []);
    const savedSeenChats = loadLocalState(`nt_seen_chats_v30_${keySuffix}`, []);
    seenChatIdsRef.current = new Set(Array.isArray(savedSeenChats) ? savedSeenChats : []);
    const savedHiddenChats = loadLocalState(`nt_hidden_chats_v35_${keySuffix}`, []);
    hiddenChatIdsRef.current = new Set(Array.isArray(savedHiddenChats) ? savedHiddenChats : []);
    const savedHiddenGmsgs = loadLocalState(`nt_hidden_gmsgs_v35_${keySuffix}`, []);
    hiddenGroupMsgIdsRef.current = new Set(Array.isArray(savedHiddenGmsgs) ? savedHiddenGmsgs : []);
    const savedSeenNotis = loadLocalState(`nt_seen_notis_v30_${keySuffix}`, []);
    seenNotiIdsRef.current = new Set(Array.isArray(savedSeenNotis) ? savedSeenNotis : []);
    setExamScores(
      loadLocalState(
        `nt_exam_scores_v21_${keySuffix}`,
        {},
        currentUserId ? ['nt_exam_scores_v9'] : []
      )
    );
  }, [currentUserId]);

  useEffect(() => {
    if (typeof document !== 'undefined') {
      document.documentElement.style.fontSize = `${userPrefs.fontSizePx || 16}px`;
    }
  }, [userPrefs.fontSizePx]);

  // Mặc định BẬT thông báo trên màn hình khi vừa tải app: tự động kích hoạt xin quyền OS ngay ở chạm đầu tiên
  useEffect(() => {
    if (!currentUserId || !userPrefs.osScreenNotificationsEnabled) return undefined;
    const status = getOsNotificationSupport();
    if (!status.supported || status.permission !== 'default') return undefined;
    try {
      if (sessionStorage.getItem('nt_os_noti_auto_asked_v14') === '1') return undefined;
    } catch {
      return undefined;
    }

    const askOnceOnGesture = () => {
      try {
        sessionStorage.setItem('nt_os_noti_auto_asked_v14', '1');
      } catch {}
      requestOsNotificationPermission().catch(() => {});
      window.removeEventListener('pointerdown', askOnceOnGesture);
      window.removeEventListener('keydown', askOnceOnGesture);
    };

    window.addEventListener('pointerdown', askOnceOnGesture, { once: true, passive: true });
    window.addEventListener('keydown', askOnceOnGesture, { once: true });
    return () => {
      window.removeEventListener('pointerdown', askOnceOnGesture);
      window.removeEventListener('keydown', askOnceOnGesture);
    };
  }, [currentUserId, userPrefs.osScreenNotificationsEnabled]);

  useEffect(() => {
    if (typeof navigator === 'undefined' || !('serviceWorker' in navigator)) return undefined;
    const onSwMessage = (event) => {
      if (event.data?.type === 'OPEN_CHAT_VIEW') {
        if (event.data.chatPeerId) {
          setDockChatPeerId(event.data.chatPeerId);
        }
        setDockPanel('chat');
      } else if (event.data?.type === 'OPEN_NOTIFICATIONS_VIEW') {
        setHighlightedNotificationId(event.data.notificationId || null);
        setDockPanel('notifications');
      }
    };
    navigator.serviceWorker.addEventListener('message', onSwMessage);
    return () => navigator.serviceWorker.removeEventListener('message', onSwMessage);
  }, []);

  // Persist local caches
  // Nạp kho Avatar & Hồ sơ cá nhân từ IndexedDB ngay khi mở app trên iOS / Android
  useEffect(() => {
    let active = true;
    Promise.all([loadAllAvatarsFromIndexedDb(), loadAllProfilesFromIndexedDb()]).then(
      ([idbAvatars, idbProfiles]) => {
        if (!active) return;
        let changed = false;

        if (idbAvatars && Object.keys(idbAvatars).length > 0) {
          const mergedAv = { ...avatarMapRef.current };
          Object.entries(idbAvatars).forEach(([uid, rec]) => {
            const prev = mergedAv[uid];
            if (!prev || (rec.avatarUpdatedAt || 0) >= (prev.avatarUpdatedAt || 0)) {
              mergedAv[uid] = rec;
              changed = true;
            }
          });
          avatarMapRef.current = mergedAv;
        }

        if (idbProfiles && Object.keys(idbProfiles).length > 0) {
          const mergedPr = { ...profileMapRef.current };
          Object.entries(idbProfiles).forEach(([uid, rec]) => {
            const prev = mergedPr[uid];
            if (!prev || (rec.profileUpdatedAt || 0) >= (prev.profileUpdatedAt || 0)) {
              mergedPr[uid] = rec;
              changed = true;
            }
          });
          profileMapRef.current = mergedPr;
        }

        if (changed) {
          setUsers((prev) => hydrateUsers(prev, avatarMapRef.current, profileMapRef.current));
        }
      }
    );
    return () => { active = false; };
  }, []);

  // Lắng nghe sự kiện cài đặt PWA & chế độ chạy độc lập để ẩn hoàn toàn nút Tải app khi user đã cài đặt
  useEffect(() => {
    if (hasInstalledAppOnDevice()) {
      setIsAppInstalled(true);
    }
    const handleBeforeInstall = (e) => {
      e.preventDefault();
      setDeferredInstallPrompt(e);
    };
    const handleAppInstalled = () => {
      markAppInstalledOnDevice();
      setIsAppInstalled(true);
      setDeferredInstallPrompt(null);
      setShowInstallModal(false);
      setShowMobileInstallModal(false);
    };
    const mql = window.matchMedia?.('(display-mode: standalone)');
    const handleDisplayModeChange = (e) => {
      if (e.matches || isStandalonePwa()) {
        handleAppInstalled();
      }
    };

    window.addEventListener('beforeinstallprompt', handleBeforeInstall);
    window.addEventListener('appinstalled', handleAppInstalled);
    if (mql && typeof mql.addEventListener === 'function') {
      mql.addEventListener('change', handleDisplayModeChange);
    }
    return () => {
      window.removeEventListener('beforeinstallprompt', handleBeforeInstall);
      window.removeEventListener('appinstalled', handleAppInstalled);
      if (mql && typeof mql.removeEventListener === 'function') {
        mql.removeEventListener('change', handleDisplayModeChange);
      }
    };
  }, []);

  // Lưu danh sách user dạng gọn (không lặp lại chuỗi base64 avatar vì avatarStore đã lưu riêng ở IndexedDB + localStorage)
  // kèm debounce 700ms để không bao giờ gây giật/lag khi nhiều user online/offline cùng lúc
  useEffect(() => {
    const timer = setTimeout(() => {
      const slimUsers = users.map((u) => (u.avatarUrl ? { ...u, avatarUrl: '' } : u));
      saveLocalState('nt_users_v8', slimUsers);
    }, 700);
    return () => clearTimeout(timer);
  }, [users]);
  useEffect(() => saveLocalState('nt_classes_v8', classes), [classes]);
  useEffect(() => saveLocalState('nt_attendance_forms_v34', attendanceForms), [attendanceForms]);
  useEffect(() => saveLocalState('nt_class_bulletins_v35', classBulletins), [classBulletins]);
  useEffect(() => {
    if (!isFirebaseConfigured) saveLocalState('nt_posts_v8', posts);
  }, [posts]);
  useEffect(() => saveLocalState('nt_groups_v14', groups), [groups]);
  useEffect(() => saveLocalState('nt_vault_folders_sw01', vaultFolders), [vaultFolders]);
  useEffect(() => {
    if (!isFirebaseConfigured) {
      saveLocalState('nt_vault_files_sw01', vaultFiles);
    }
  }, [vaultFiles]);
  useEffect(() => saveLocalState('nt_reports_v8', reports), [reports]);
  useEffect(() => saveLocalState('nt_violations_v12', violationLogs), [violationLogs]);
  useEffect(() => saveLocalState('nt_friends_v8', friendRequests), [friendRequests]);
  useEffect(() => saveLocalState('nt_chats_v8', chatMessages), [chatMessages]);
  useEffect(() => {
    saveLocalState(`nt_exam_scores_v21_${currentUserId || 'guest'}`, examScores);
  }, [examScores, currentUserId]);
  useEffect(() => saveLocalState('nt_quiz_progress_sw018', quizProgressByUser), [quizProgressByUser]);
  useEffect(() => saveLocalState('nt_exam_scores_all_v26', examScoresByUser), [examScoresByUser]);
  useEffect(() => saveLocalState('nt_notifications_v12', notifications), [notifications]);
  useEffect(() => saveLocalState('nt_support_requests_v1', supportRequests), [supportRequests]);

  useEffect(() => {
    saveLocalState(`nt_prefs_v12_${currentUserId || 'guest'}`, userPrefs);
  }, [userPrefs, currentUserId]);
  useEffect(() => {
    saveLocalState(`nt_vocab_topics_v12_${currentUserId || 'guest'}`, vocabTopics);
  }, [vocabTopics, currentUserId]);
  useEffect(() => {
    saveLocalState(`nt_vocab_v12_${currentUserId || 'guest'}`, vocabList);
  }, [vocabList, currentUserId]);
  useEffect(() => {
    saveLocalState(`nt_chat_read_v14_${currentUserId || 'guest'}`, chatReadMap);
  }, [chatReadMap, currentUserId]);

  // Helper hợp nhất danh sách user từ Firestore kèm ghi gộp 1 giao dịch IndexedDB duy nhất (chống giật lag khi 100+ user online)
  const syncIncomingUsersBatch = useCallback((incomingList, { replaceOnlineFlags = false, replaceAll = false } = {}) => {
    const validIncoming = (Array.isArray(incomingList) ? incomingList : []).filter(
      (u) => u && u.id && u.accessStatus !== 'deleted' && u.deleted !== true
    );
    if (validIncoming.length === 0 && !replaceOnlineFlags && !replaceAll) return;

    const changedAvatars = [];
    const changedProfiles = [];

    validIncoming.forEach((cu) => {
      const existingAv = avatarMapRef.current[cu.id];
      const cuAvTs = typeof cu.avatarUpdatedAt === 'number' ? cu.avatarUpdatedAt : 0;
      const exAvTs = typeof existingAv?.avatarUpdatedAt === 'number' ? existingAv.avatarUpdatedAt : 0;
      if ((cu.avatarUrl && (!existingAv || cuAvTs > exAvTs || !existingAv.avatarUrl)) || cuAvTs > exAvTs) {
        const rec = {
          userId: cu.id,
          username: cu.username || '',
          avatarUrl: cu.avatarUrl || '',
          avatarUpdatedAt: cuAvTs
        };
        avatarMapRef.current = { ...avatarMapRef.current, [cu.id]: rec };
        changedAvatars.push(rec);
      }

      const existingPr = profileMapRef.current[cu.id];
      const cuPrTs = typeof cu.profileUpdatedAt === 'number' ? cu.profileUpdatedAt : 0;
      const exPrTs = typeof existingPr?.profileUpdatedAt === 'number' ? existingPr.profileUpdatedAt : 0;
      if (cuPrTs > exPrTs || (!existingPr && cu.name)) {
        const prRec = {
          userId: cu.id,
          username: cu.username || '',
          name: cu.name || '',
          gender: cu.gender || 'Khác',
          bio: cu.bio || '',
          studyGoal: cu.studyGoal || '',
          profileUpdatedAt: cuPrTs
        };
        profileMapRef.current = { ...profileMapRef.current, [cu.id]: prRec };
        changedProfiles.push(prRec);
      }
    });

    if (changedAvatars.length > 0) {
      saveAvatarsBatchToCache(changedAvatars);
    }
    if (changedProfiles.length > 0) {
      saveProfilesBatchToCache(changedProfiles);
    }

    const onlineIdSet = replaceOnlineFlags ? new Set(validIncoming.map((u) => u.id)) : null;

    setUsers((prev) => {
      const byId = new Map();
      if (!replaceAll) {
        (prev || []).forEach((u) => {
          if (!u?.id || u.accessStatus === 'deleted' || u.deleted === true) return;
          if (onlineIdSet && !onlineIdSet.has(u.id) && u.isOnline) {
            byId.set(u.id, { ...u, isOnline: false });
          } else {
            byId.set(u.id, u);
          }
        });
      }
      validIncoming.forEach((cu) => {
        const prevUser = byId.get(cu.id);
        byId.set(cu.id, prevUser ? { ...prevUser, ...cu } : cu);
      });
      const nextUsers = hydrateUsers(Array.from(byId.values()), avatarMapRef.current, profileMapRef.current);
      if (replaceAll) {
        try {
          const slim = nextUsers.map((u) => (u.avatarUrl ? { ...u, avatarUrl: '' } : u));
          saveLocalState('nt_users_v8', slim);
        } catch {}
      }
      return nextUsers;
    });
  }, []);

  // Tải danh bạ tài khoản theo trang (dùng getDocs có cache 5 phút — không mở onSnapshot toàn bảng để tiết kiệm >90% lượt đọc!)
  const handleRefreshUsersDirectory = useCallback(async ({ force = false } = {}) => {
    if (!isFirebaseConfigured) return;
    const nowMs = Date.now();
    if (!force && usersDirFetchedAtRef.current > 0 && nowMs - usersDirFetchedAtRef.current < 6 * 60 * 60 * 1000 && (latestContextRef.current.users || []).length > 1) {
      return;
    }
    setLoadingMoreUsers(true);
    try {
      const res = await fetchUsersDirectoryPage(null, USERS_DIRECTORY_PAGE_SIZE);
      const fetchedTs = Date.now();
      usersDirFetchedAtRef.current = fetchedTs;
      saveLocalState('nt_users_dir_fetched_at_v1', fetchedTs);
      usersLastDocRef.current = res.lastDocSnap || null;
      setHasMoreUsers(Boolean(res.hasMore));

      const fetched = (res.users || []).filter(
        (u) => u && u.id && u.accessStatus !== 'deleted' && u.deleted !== true
      );
      if (fetched.length > 0) {
        // Khi trang đầu đã tải trọn bộ danh bạ (!res.hasMore), thay thế hoàn toàn bộ nhớ đệm để loại bỏ ngay các user đã bị xóa
        syncIncomingUsersBatch(fetched, { replaceAll: !res.hasMore });
      } else {
        // Nếu dự án Firestore hoàn toàn trống (mới tạo), chỉ seed tài khoản mặc định đúng 1 lần duy nhất
        const alreadySeededUsers = loadLocalState('nt_users_initial_seeded_v28', false);
        if (!alreadySeededUsers) {
          saveLocalState('nt_users_initial_seeded_v28', true);
          INITIAL_USERS.forEach((defUser) => saveUserToFirestore(defUser));
        } else {
          syncIncomingUsersBatch([], { replaceAll: true });
        }
      }
    } finally {
      setLoadingMoreUsers(false);
    }
  }, [syncIncomingUsersBatch]);

  const handleLoadMoreUsers = useCallback(async () => {
    if (!isFirebaseConfigured || loadingMoreUsers || !hasMoreUsers || !usersLastDocRef.current) return;
    setLoadingMoreUsers(true);
    try {
      const res = await fetchUsersDirectoryPage(usersLastDocRef.current, USERS_DIRECTORY_PAGE_SIZE);
      usersLastDocRef.current = res.lastDocSnap || null;
      setHasMoreUsers(Boolean(res.hasMore));
      if (res.users && res.users.length > 0) {
        syncIncomingUsersBatch(res.users);
      }
    } finally {
      setLoadingMoreUsers(false);
    }
  }, [loadingMoreUsers, hasMoreUsers, syncIncomingUsersBatch]);

  // =========================================================================
  // ĐỒNG BỘ LÕI KHI ĐÃ ĐĂNG NHẬP (0 LƯỢT ĐỌC TRƯỚC KHI ĐĂNG NHẬP — CHỊU TẢI 100+ USER ĐỒNG THỜI)
  // =========================================================================
  useEffect(() => {
    if (!isFirebaseConfigured || !currentUserId) return undefined;

    // 1. Chỉ tải danh bạ khi bộ nhớ đệm đã quá 6 giờ hoặc đang trống (tránh 300 user đọc lại 300 doc lúc đăng nhập)
    if ((latestContextRef.current.users || []).length <= 2) {
      handleRefreshUsersDirectory({ force: false });
    }

    // 2. Lắng nghe thời gian thực DUY NHẤT tài liệu của chính user đang đăng nhập (1 lượt đọc)
    const unsubSelf = subscribeSingleUserFromFirestore(
      currentUserId,
      (selfDoc) => {
        syncIncomingUsersBatch([selfDoc]);
      },
      () => {
        const ctxUser = latestContextRef.current.currentUser;
        if (ctxUser && isPrimarySuperAdmin(ctxUser)) return;
        clearAuthSession();
        setUsers((prev) => {
          const next = (prev || []).filter((u) => u.id !== currentUserId);
          try {
            saveLocalState('nt_users_v8', next.map((u) => (u.avatarUrl ? { ...u, avatarUrl: '' } : u)));
          } catch {}
          return next;
        });
        setCurrentUserId(null);
        showToast('Tài khoản này đã bị xóa khỏi hệ thống.');
      }
    );

    // 3. Đếm chính xác số người đang Online thực tế (lọc theo lastSeenAt, tránh đếm phiên "online ảo")
    let onlineCountMounted = true;
    const pollOnlineCount = async () => {
      if (document.visibilityState === 'hidden') return;
      const cnt = await fetchOnlineUsersCountFromFirestore();
      if (onlineCountMounted && typeof cnt === 'number') {
        setServerOnlineCount(Math.max(0, cnt));
      }
    };
    pollOnlineCount();
    const onlineCountIntervalMs = (10 * 60 * 1000) + Math.floor(Math.random() * 60_000);
    const onlineCountTimer = setInterval(pollOnlineCount, onlineCountIntervalMs);
    const handleOnlineCountVisibility = () => {
      if (document.visibilityState === 'visible') {
        pollOnlineCount();
      }
    };
    document.addEventListener('visibilitychange', handleOnlineCountVisibility);

    // 4. Lắng nghe lời mời kết bạn CỦA RIÊNG USER HIỆN TẠI
    const unsubFriends = subscribeUserFriendRequestsFromFirestore(currentUserId, (cloudFr) => {
      setFriendRequests(cloudFr);
    });

    // 5. Lắng nghe tin nhắn chat 1-1 CỦA RIÊNG USER HIỆN TẠI (chống tuyệt đối lặp lại thông báo cũ khi tải lại trang)
    const unsubChats = subscribeUserChatMessagesFromFirestore(currentUserId, (cloudChats, meta = {}) => {
      const ctx = latestContextRef.current;
      const me = ctx.currentUser;
      const isInitialLoad = Boolean(meta.isInitial) || firstChatSnapshotRef.current;

      const visibleChats = cloudChats.filter(
        (m) =>
          m?.id &&
          m.recalled !== true &&
          !recalledChatIdsRef.current.has(m.id) &&
          !hiddenChatIdsRef.current.has(m.id) &&
          !(Array.isArray(m.deletedForUserIds) && m.deletedForUserIds.includes(currentUserId))
      );

      if (!isInitialLoad && me) {
        visibleChats.forEach((m) => {
          if (!m?.id || seenChatIdsRef.current.has(m.id)) return;
          if (m.toId !== me.id || m.fromId === me.id) return;
          // Bỏ qua mọi tin nhắn đã đọc hoặc tin nhắn cũ tồn tại trước khi mở/tải lại trang
          if (m.readByReceiver === true) return;
          const msgTs = typeof m.ts === 'number' ? m.ts : new Date(m.createdAt || 0).getTime();
          const lastReadTs = ctx.chatReadMap?.[m.fromId] || 0;
          if (msgTs > 0 && lastReadTs > 0 && msgTs <= lastReadTs) return;
          if (msgTs > 0 && msgTs < sessionStartedAtRef.current - 5000) return;

          const viewingSamePeer = ctx.dockPanel === 'chat' && ctx.dockChatPeerId === m.fromId;
          if (viewingSamePeer) return;

          seenChatIdsRef.current.add(m.id);
          const sender = ctx.users.find((u) => u.id === m.fromId);
          const senderName = sender?.name || 'Bạn bè';
          const preview = String(m.text || '').slice(0, 80);

          pushLiveScreenAlert({
            kind: 'chat',
            headline: `Tin nhắn mới từ ${senderName}`,
            detail: preview,
            chatPeerId: m.fromId
          });

          if (ctx.userPrefs?.osScreenNotificationsEnabled !== false) {
            showOsScreenNotification({
              title: `💬 Tin nhắn mới từ ${senderName}`,
              body: preview,
              tag: `nhat-tam-chat-${m.fromId}`,
              chatPeerId: m.fromId
            });
          }
        });
      }

      let seenChatChanged = false;
      visibleChats.forEach((m) => {
        if (m?.id && !seenChatIdsRef.current.has(m.id)) {
          seenChatIdsRef.current.add(m.id);
          seenChatChanged = true;
        }
      });
      if (seenChatChanged) {
        saveLocalState(
          `nt_seen_chats_v30_${currentUserId}`,
          Array.from(seenChatIdsRef.current).slice(-300)
        );
      }
      if (!meta.isInitial) {
        firstChatSnapshotRef.current = false;
      }
      setChatMessages(visibleChats);
    });

    // 6. Lắng nghe thông báo chung ('ALL') & thông báo riêng CỦA USER HIỆN TẠI (chống lặp lại thông báo cũ khi reload)
    const unsubNotis = subscribeUserNotificationsFromFirestore(currentUserId, (cloudNotis, meta = {}) => {
      const ctx = latestContextRef.current;
      const me = ctx.currentUser;
      const isInitialLoad = Boolean(meta.isInitial) || firstNotiSnapshotRef.current;

      if (!isInitialLoad && me) {
        cloudNotis.forEach((n) => {
          if (!n?.id || seenNotiIdsRef.current.has(n.id)) return;
          if (n.type === 'friend_chat') return;
          const isForMe = n.targetUserId === 'ALL' || n.targetUserId === me.id;
          if (!isForMe) return;
          const alreadyRead = Array.isArray(n.readBy) && n.readBy.includes(me.id);
          if (alreadyRead) return;

          const notiTs = typeof n.ts === 'number' ? n.ts : new Date(n.createdAt || 0).getTime();
          if (notiTs > 0 && notiTs < sessionStartedAtRef.current - 5000) return;

          const canShow = n.isAdminBroadcast || !ctx.userPrefs?.notificationsMuted;
          if (!canShow) return;

          seenNotiIdsRef.current.add(n.id);
          pushLiveScreenAlert({
            kind: 'system',
            headline: n.headline || ctx.newHeadline,
            detail: n.detail || '',
            isAdminBroadcast: Boolean(n.isAdminBroadcast),
            notificationId: n.id
          });

          if (ctx.userPrefs?.osScreenNotificationsEnabled !== false) {
            showOsScreenNotification({
              title: n.headline || ctx.newHeadline,
              body: n.detail || '',
              tag: n.isAdminBroadcast ? 'nhat-tam-admin' : `nhat-tam-${n.type || 'noti'}`,
              notificationId: n.id
            });
          }
        });
      }

      let seenNotiChanged = false;
      cloudNotis.forEach((n) => {
        if (n?.id && !seenNotiIdsRef.current.has(n.id)) {
          seenNotiIdsRef.current.add(n.id);
          seenNotiChanged = true;
        }
      });
      if (seenNotiChanged) {
        saveLocalState(
          `nt_seen_notis_v30_${currentUserId}`,
          Array.from(seenNotiIdsRef.current).slice(-200)
        );
      }
      if (!meta.isInitial) {
        firstNotiSnapshotRef.current = false;
      }
      setNotifications(cloudNotis);
    });

    return () => {
      onlineCountMounted = false;
      clearInterval(onlineCountTimer);
      document.removeEventListener('visibilitychange', handleOnlineCountVisibility);
      unsubSelf();
      unsubFriends();
      unsubChats();
      unsubNotis();
    };
  }, [currentUserId, handleRefreshUsersDirectory, syncIncomingUsersBatch, pushLiveScreenAlert]);

  // =========================================================================
  // ĐỒNG BỘ THEO NHU CẦU TỪNG TAB (LAZY LISTENERS — TIẾT KIỆM >85% HẠN MỨC MIỄN PHÍ)
  // =========================================================================
  useEffect(() => {
    if (isFirebaseConfigured && currentUserId && activeTab === 'admin') {
      handleRefreshUsersDirectory({ force: true });
    }
  }, [currentUserId, activeTab, handleRefreshUsersDirectory]);

  const needClassesSync = Boolean(currentUserId) && (activeTab === 'classes' || activeTab === 'admin' || Boolean(profileUser));
  useEffect(() => {
    if (!isFirebaseConfigured || !needClassesSync) return undefined;
    let didCheckInitialClassSeed = false;
    let didAttemptAttMigration = false;
    let didAttemptBulMigration = false;

    const unsubClasses = subscribeClassesFromFirestore((cloudClasses) => {
      if (!didCheckInitialClassSeed) {
        didCheckInitialClassSeed = true;
        const alreadySeeded = loadLocalState('nt_classes_initial_seeded_v21', false);
        if (cloudClasses.length === 0 && !alreadySeeded) {
          saveLocalState('nt_classes_initial_seeded_v21', true);
          INITIAL_CLASSES.forEach((item) => {
            if (item?.id) saveClassToFirestore(item);
          });
        } else if (cloudClasses.length > 0 && !alreadySeeded) {
          saveLocalState('nt_classes_initial_seeded_v21', true);
        }
      }

      const byId = new Map();
      cloudClasses.forEach((c) => {
        if (c?.id) {
          byId.set(c.id, {
            ...c,
            teacherIds: Array.isArray(c.teacherIds) ? c.teacherIds : [],
            studentIds: Array.isArray(c.studentIds) ? c.studentIds : []
          });
        }
      });
      const mergedList = Array.from(byId.values()).sort((a, b) =>
        String(b.id || '').localeCompare(String(a.id || ''))
      );
      setClasses(mergedList);
    });

    // Đồng bộ trực tiếp thời gian thực tài liệu Điểm danh (Google Form) trên toàn hệ thống
    const unsubAttendanceForms = subscribeAttendanceFormsFromFirestore((cloudForms, meta = {}) => {
      if (meta.exists) {
        setAttendanceForms(Array.isArray(cloudForms) ? cloudForms : []);
      } else if (!didAttemptAttMigration) {
        didAttemptAttMigration = true;
        const me = latestContextRef.current.currentUser;
        const localForms = Array.isArray(attendanceFormsRef.current) ? attendanceFormsRef.current : [];
        if (me && isSuperOrDeputy(getEffectiveSystemRole(me)) && localForms.length > 0) {
          saveAttendanceFormsToFirestore(localForms);
        } else {
          setAttendanceForms([]);
        }
      }
    });

    // Đồng bộ trực tiếp thời gian thực Bảng Tin Lớp Học trên toàn hệ thống
    const unsubClassBulletins = subscribeClassBulletinsFromFirestore((cloudBulletins, meta = {}) => {
      if (meta.exists) {
        setClassBulletins(Array.isArray(cloudBulletins) ? cloudBulletins : []);
      } else if (!didAttemptBulMigration) {
        didAttemptBulMigration = true;
        const me = latestContextRef.current.currentUser;
        const localBulletins = Array.isArray(classBulletinsRef.current) ? classBulletinsRef.current : [];
        if (me && isSuperOrDeputy(getEffectiveSystemRole(me)) && localBulletins.length > 0) {
          saveClassBulletinsToFirestore(localBulletins);
        } else {
          setClassBulletins([]);
        }
      }
    });

    return () => {
      unsubClasses();
      unsubAttendanceForms();
      unsubClassBulletins();
    };
  }, [needClassesSync]);

  // Tải danh sách user Online & danh bạ theo yêu cầu khi mở Chat / Bảng xếp hạng / Quản trị (tiết kiệm >95% lượt đọc)
  useEffect(() => {
    if (!isFirebaseConfigured || !currentUserId) return;
    if (dockPanel === 'chat' || activeTab === 'admin') {
      fetchOnlineUsersSnapshotFromFirestore(ONLINE_USERS_MAX_LIMIT).then((onlineList) => {
        if (Array.isArray(onlineList) && onlineList.length > 0) {
          syncIncomingUsersBatch(onlineList, { replaceOnlineFlags: true });
        }
      });
    }
    if (dockPanel === 'chat' || activeTab === 'leaderboard') {
      handleRefreshUsersDirectory({ force: false });
    }
  }, [currentUserId, dockPanel, activeTab, syncIncomingUsersBatch, handleRefreshUsersDirectory]);

  // Nạp danh sách Lớp học bằng getDocs (cache 10 phút) cho tab Tài liệu (Xem kết quả theo Lớp) & Bảng xếp hạng
  useEffect(() => {
    if (!isFirebaseConfigured || !currentUserId) return;
    if (activeTab !== 'lessons' && activeTab !== 'leaderboard') return;
    const nowMs = Date.now();
    if (classesSnapFetchedAtRef.current > 0 && nowMs - classesSnapFetchedAtRef.current < 10 * 60 * 1000 && classes.length > 0) {
      return;
    }
    classesSnapFetchedAtRef.current = nowMs;
    fetchClassesSnapshotFromFirestore().then((list) => {
      if (Array.isArray(list) && list.length > 0) {
        setClasses(list);
      }
    });
  }, [currentUserId, activeTab, classes.length]);

  const needVaultSync = Boolean(currentUserId) && activeTab === 'lessons';
  useEffect(() => {
    if (!isFirebaseConfigured || !needVaultSync) return undefined;
    const unsubVaultFolders = subscribeVaultFoldersFromFirestore((cloudFolders) => {
      setVaultFolders(() => {
        const byId = new Map();
        DEFAULT_VAULT_FOLDERS.forEach((f) => byId.set(f.id, f));
        cloudFolders.forEach((f) => { if (f?.id) byId.set(f.id, f); });
        return Array.from(byId.values());
      });
    });

    const unsubVaultFiles = subscribeVaultFilesFromFirestore((cloudFiles, meta = {}) => {
      if (!vaultLastDocRef.current || olderVaultFilesRef.current.length === 0) {
        vaultLastDocRef.current = meta.lastDocSnap || null;
        setHasMoreVaultFiles(Boolean(meta.hasMore));
      }
      const byId = new Map();
      cloudFiles.forEach((f) => { if (f?.id) byId.set(f.id, f); });
      olderVaultFilesRef.current.forEach((f) => {
        if (f?.id && !byId.has(f.id)) byId.set(f.id, f);
      });
      setVaultFiles(Array.from(byId.values()));
    }, VAULT_PAGE_SIZE);

    return () => {
      unsubVaultFolders();
      unsubVaultFiles();
    };
  }, [needVaultSync]);

  // Tối ưu điểm Quiz & Luyện đề cho 300 user:
  // - Tab Luyện đề ('welfare'): chỉ tải đúng 1 doc của chính user hiện tại (1 read!).
  // - Tab Bảng xếp hạng ('leaderboard') & Quản trị ('admin'): tải bằng getDocs có cache 3 phút (không mở listener toàn bảng).
  useEffect(() => {
    if (!isFirebaseConfigured || !currentUserId) return;
    if (activeTab === 'welfare') {
      fetchSingleUserQuizProgressFromFirestore(currentUserId).then((selfRes) => {
        if (!selfRes) return;
        setQuizProgressByUser((prev) => ({ ...prev, [currentUserId]: selfRes.collections }));
        setExamScoresByUser((prev) => ({ ...prev, [currentUserId]: selfRes.examScores }));
        if (selfRes.examScores && typeof selfRes.examScores === 'object' && Object.keys(selfRes.examScores).length > 0) {
          setExamScores((prev) => {
            const merged = { ...(prev || {}) };
            let changed = false;
            Object.entries(selfRes.examScores).forEach(([setId, cloudRec]) => {
              if (!cloudRec || typeof cloudRec !== 'object') return;
              const localRec = merged[setId];
              const cloudBest = Number(cloudRec.best) || 0;
              const localBest = Number(localRec?.best) || 0;
              if (!localRec || cloudBest > localBest) {
                merged[setId] = { ...(localRec || {}), ...cloudRec, best: Math.max(cloudBest, localBest) };
                changed = true;
              }
            });
            return changed ? merged : prev;
          });
        }
      });
      return;
    }
    if (activeTab === 'leaderboard' || activeTab === 'admin') {
      const nowMs = Date.now();
      if (activeTab === 'leaderboard' && quizBoardFetchedAtRef.current > 0 && nowMs - quizBoardFetchedAtRef.current < 10 * 60 * 1000) {
        return;
      }
      quizBoardFetchedAtRef.current = nowMs;
      fetchAllQuizProgressFromFirestore(500).then(({ progressMap, examMap }) => {
        if (progressMap && Object.keys(progressMap).length > 0) {
          setQuizProgressByUser((prev) => ({ ...prev, ...progressMap }));
        }
        if (examMap && Object.keys(examMap).length > 0) {
          setExamScoresByUser((prev) => ({ ...prev, ...examMap }));
        }
      });
    }
  }, [currentUserId, activeTab]);

  const currentUser = useMemo(() => {
    const found = users.find((u) => u.id === currentUserId) || null;
    if (found && found.accessStatus === 'revoked') return null;
    return found;
  }, [users, currentUserId]);

  const currentUserEffectiveRole = getEffectiveSystemRole(currentUser);
  const currentUserIsAnyAdmin = Boolean(currentUser && isAnyAdminRole(currentUserEffectiveRole));
  const currentUserIsSuperOrDeputy = Boolean(currentUser && isSuperOrDeputy(currentUserEffectiveRole));

  // Lắng nghe thời gian thực các yêu cầu xin vào phòng học (cho Phó Super Admin / Super Admin)
  // & tự động làm mới user vừa rời khỏi danh sách chờ (khi Admin khác đã duyệt)
  useEffect(() => {
    if (!isFirebaseConfigured || !currentUserId || !currentUserIsSuperOrDeputy) return undefined;
    const unsubPendingClassroom = subscribePendingClassroomRequestsFromFirestore((pendingTeachers) => {
      const safeList = Array.isArray(pendingTeachers) ? pendingTeachers : [];
      const nextIds = new Set(safeList.map((u) => u?.id).filter(Boolean));
      const resolvedIds = Array.from(prevPendingClassroomIdsRef.current).filter((id) => !nextIds.has(id));
      prevPendingClassroomIdsRef.current = nextIds;

      if (safeList.length > 0) {
        syncIncomingUsersBatch(safeList);
      }
      if (resolvedIds.length > 0) {
        Promise.all(resolvedIds.map((uid) => fetchSingleUserFromFirestore(uid))).then((freshDocs) => {
          const valid = freshDocs.filter(Boolean);
          if (valid.length > 0) {
            syncIncomingUsersBatch(valid);
          } else {
            const resolvedSet = new Set(resolvedIds);
            setUsers((prev) =>
              (prev || []).map((u) =>
                resolvedSet.has(u.id) && u.classroomAccessRequest?.status === 'pending'
                  ? { ...u, classroomAccessRequest: null }
                  : u
              )
            );
          }
        });
      }
    });
    return () => {
      prevPendingClassroomIdsRef.current = new Set();
      unsubPendingClassroom();
    };
  }, [currentUserId, currentUserIsSuperOrDeputy, syncIncomingUsersBatch]);

  useEffect(() => {
    if (!isFirebaseConfigured || !currentUserId || !currentUserIsAnyAdmin) return undefined;
    const unsubPendingVault = subscribePendingVaultRequestsFromFirestore((pendingVaultUsers) => {
      const safeList = Array.isArray(pendingVaultUsers) ? pendingVaultUsers : [];
      const nextIds = new Set(safeList.map((u) => u?.id).filter(Boolean));
      const resolvedIds = Array.from(prevPendingVaultIdsRef.current).filter((id) => !nextIds.has(id));
      prevPendingVaultIdsRef.current = nextIds;

      if (safeList.length > 0) {
        syncIncomingUsersBatch(safeList);
      }
      if (resolvedIds.length > 0) {
        Promise.all(resolvedIds.map((uid) => fetchSingleUserFromFirestore(uid))).then((freshDocs) => {
          const valid = freshDocs.filter(Boolean);
          if (valid.length > 0) {
            syncIncomingUsersBatch(valid);
          } else {
            const resolvedSet = new Set(resolvedIds);
            setUsers((prev) =>
              (prev || []).map((u) =>
                resolvedSet.has(u.id) && u.vaultAccessRequest?.status === 'pending'
                  ? { ...u, vaultAccessRequest: null }
                  : u
              )
            );
          }
        });
      }
    });
    return () => {
      prevPendingVaultIdsRef.current = new Set();
      unsubPendingVault();
    };
  }, [currentUserId, currentUserIsAnyAdmin, syncIncomingUsersBatch]);

  const needReportsSync = Boolean(currentUserId) && (activeTab === 'admin' || Boolean(reportContext));
  useEffect(() => {
    if (!isFirebaseConfigured || !needReportsSync) return undefined;
    const unsubReports = subscribeUserReportsFromFirestore(currentUserId, currentUserIsAnyAdmin, (cloudReports) => {
      setReports(cloudReports);
    });
    return () => unsubReports();
  }, [needReportsSync, currentUserId, currentUserIsAnyAdmin]);

  // Admin luôn lắng nghe yêu cầu hỗ trợ để hiện chấm đỏ & rung nút ☎️; user thường chỉ tải khi mở ☎️
  const needSupportSync = Boolean(currentUserId) && (dockPanel === 'support' || currentUserIsAnyAdmin);
  useEffect(() => {
    if (!isFirebaseConfigured || !needSupportSync) return undefined;
    const unsubSupport = subscribeUserSupportRequestsFromFirestore(currentUserId, currentUserIsAnyAdmin, (cloudSupport) => {
      setSupportRequests(cloudSupport);
    });
    return () => unsubSupport();
  }, [needSupportSync, currentUserId, currentUserIsAnyAdmin]);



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
      if (acceptedFriendIds.has(u.id) && u.username) set.add(u.username);
    });
    return set;
  }, [users, acceptedFriendIds]);

  latestContextRef.current = {
    currentUser,
    users,
    acceptedFriendIds,
    acceptedFriendUsernames,
    chatReadMap,
    userPrefs,
    dockPanel,
    dockChatPeerId,
    newHeadline: t.notifications.newHeadline,
    pushLiveScreenAlert
  };

  const pushNotification = useCallback(
    ({
      targetUserId,
      type,
      detail,
      isAdminBroadcast = false,
      relatedPostId = null,
      relatedCommentId = null,
      relatedUserId = null,
      relatedClassId = null,
      relatedClassCode = null
    }) => {
      const entry = {
        id: 'noti_' + Date.now() + '_' + Math.random().toString(36).slice(2, 6),
        targetUserId,
        type,
        headline: t.notifications.newHeadline,
        detail,
        isAdminBroadcast,
        relatedPostId,
        relatedCommentId,
        relatedUserId,
        relatedClassId,
        relatedClassCode,
        readBy: [],
        createdAt: new Date().toISOString()
      };
      seenNotiIdsRef.current.add(entry.id);
      setNotifications((prev) => [entry, ...prev].slice(0, 80));
      saveNotificationToFirestore(entry);

      const isForCurrent =
        currentUser && (targetUserId === 'ALL' || targetUserId === currentUser.id);
      if (isForCurrent && (isAdminBroadcast || !userPrefs.notificationsMuted)) {
        pushLiveScreenAlert({
          kind: 'system',
          headline: t.notifications.newHeadline,
          detail,
          isAdminBroadcast,
          notificationId: entry.id
        });
        if (userPrefs.osScreenNotificationsEnabled !== false) {
          showOsScreenNotification({
            title: t.notifications.newHeadline,
            body: detail,
            tag: isAdminBroadcast ? 'nhat-tam-admin' : `nhat-tam-${type}`,
            notificationId: entry.id
          });
        }
      }
    },
    [currentUser, userPrefs.notificationsMuted, userPrefs.osScreenNotificationsEnabled, pushLiveScreenAlert, t.notifications.newHeadline]
  );

  // Lắng nghe bảng tin Cộng đồng theo trang đầu (20 bài mới nhất) CHỈ KHI ĐÃ ĐĂNG NHẬP + hỗ trợ tải thêm (Load More)
  useEffect(() => {
    if (!isFirebaseConfigured || !currentUserId) return undefined;
    setPostsLoading((prev) => (firstSnapshotRef.current ? true : prev));
    const unsubscribe = subscribePosts(
      (cloudPosts, meta = {}) => {
        const ctx = latestContextRef.current;
        const me = ctx.currentUser;
        if (!firstSnapshotRef.current && me) {
          cloudPosts.forEach((p) => {
            if (!p?.id || seenPostIdsRef.current.has(p.id)) return;
            const postTs = typeof p.createdAtMs === 'number' ? p.createdAtMs : 0;
            if (postTs > 0 && postTs < sessionStartedAtRef.current - 5000) return;
            const isOwn =
              p.authorId === me.id ||
              (p.authorUsername && p.authorUsername === me.username);
            if (isOwn) return;

            const postAuthorObj = ctx.users.find(
              (u) =>
                (p.authorId && u.id === p.authorId) ||
                (p.authorUsername && u.username === p.authorUsername)
            );
            const authorSysRole = p.authorSystemRole || postAuthorObj?.systemRole || '';
            const isAdminNotice = isSuperOrDeputy(authorSysRole) && p.tag === 'Thông báo';
            const isFriendPost =
              ctx.acceptedFriendIds.has(p.authorId) ||
              (p.authorUsername && ctx.acceptedFriendUsernames.has(p.authorUsername));

            if (isAdminNotice) {
              if (ctx.pushLiveScreenAlert) {
                ctx.pushLiveScreenAlert({
                  kind: 'system',
                  headline: ctx.newHeadline,
                  detail: `${p.author} (Admin): ${p.content.slice(0, 60)}`,
                  isAdminBroadcast: true
                });
              }
              if (ctx.userPrefs?.osScreenNotificationsEnabled !== false) {
                showOsScreenNotification({
                  title: ctx.newHeadline,
                  body: `${p.author} (Admin): ${p.content.slice(0, 80)}`,
                  tag: 'nhat-tam-admin-post'
                });
              }
            } else if (isFriendPost && !ctx.userPrefs?.notificationsMuted) {
              if (ctx.pushLiveScreenAlert) {
                ctx.pushLiveScreenAlert({
                  kind: 'system',
                  headline: ctx.newHeadline,
                  detail: `${p.author}: ${p.content.slice(0, 60)}`,
                  isAdminBroadcast: false
                });
              }
              if (ctx.userPrefs?.osScreenNotificationsEnabled !== false) {
                showOsScreenNotification({
                  title: ctx.newHeadline,
                  body: `${p.author}: ${p.content.slice(0, 80)}`,
                  tag: 'nhat-tam-friend-post'
                });
              }
            }
          });
        }

        if (!postsLastDocRef.current || olderPostsRef.current.length === 0) {
          postsLastDocRef.current = meta.lastDocSnap || null;
          setHasMorePosts(Boolean(meta.hasMore));
        }

        const mergedById = new Map();
        cloudPosts.forEach((p) => {
          if (p?.id && !deletedPostIdsRef.current.has(p.id)) {
            mergedById.set(p.id, p);
          }
        });
        olderPostsRef.current.forEach((p) => {
          if (p?.id && !deletedPostIdsRef.current.has(p.id) && !mergedById.has(p.id)) {
            mergedById.set(p.id, p);
          }
        });

        const visibleCloudPosts = Array.from(mergedById.values());
        let seenPostsChanged = false;
        visibleCloudPosts.forEach((p) => {
          if (p?.id && !seenPostIdsRef.current.has(p.id)) {
            seenPostIdsRef.current.add(p.id);
            seenPostsChanged = true;
          }
        });
        if (seenPostsChanged && currentUserId) {
          saveLocalState(
            `nt_seen_posts_v30_${currentUserId}`,
            Array.from(seenPostIdsRef.current).slice(-200)
          );
        }
        firstSnapshotRef.current = false;

        setPosts(visibleCloudPosts);
        setPostsLoading(false);
        setPostsSyncError('');
      },
      (err) => {
        setPostsLoading(false);
        setPostsSyncError(
          err?.message || 'Firestore connection error. Please check Firestore Rules.'
        );
      },
      POSTS_PAGE_SIZE
    );
    return () => {
      if (typeof unsubscribe === 'function') unsubscribe();
    };
  }, [currentUserId, postsSyncNonce]);

  const handleRetryPostsSync = useCallback(() => {
    setPostsSyncError('');
    setPostsLoading(true);
    postsLastDocRef.current = null;
    olderPostsRef.current = [];
    setPostsSyncNonce((n) => n + 1);
  }, []);

  const handleLoadMorePosts = useCallback(async () => {
    if (loadingMorePosts || !hasMorePosts || !postsLastDocRef.current) return;
    setLoadingMorePosts(true);
    try {
      const res = await fetchOlderPostsFromFirestore(postsLastDocRef.current, POSTS_PAGE_SIZE);
      postsLastDocRef.current = res.lastDocSnap || null;
      setHasMorePosts(Boolean(res.hasMore));

      const freshOlder = (res.posts || []).filter((p) => p?.id && !deletedPostIdsRef.current.has(p.id));
      if (freshOlder.length > 0) {
        const olderMap = new Map();
        olderPostsRef.current.forEach((p) => { if (p?.id) olderMap.set(p.id, p); });
        freshOlder.forEach((p) => olderMap.set(p.id, p));
        olderPostsRef.current = Array.from(olderMap.values());

        setPosts((prev) => {
          const byId = new Map();
          prev.forEach((p) => { if (p?.id) byId.set(p.id, p); });
          freshOlder.forEach((p) => {
            if (!byId.has(p.id)) byId.set(p.id, p);
          });
          return Array.from(byId.values());
        });
      }
    } finally {
      setLoadingMorePosts(false);
    }
  }, [loadingMorePosts, hasMorePosts]);

  const handleLoadMoreVaultFiles = useCallback(async () => {
    if (loadingMoreVaultFiles || !hasMoreVaultFiles || !vaultLastDocRef.current) return;
    setLoadingMoreVaultFiles(true);
    try {
      const res = await fetchOlderVaultFilesFromFirestore(vaultLastDocRef.current, VAULT_PAGE_SIZE);
      vaultLastDocRef.current = res.lastDocSnap || null;
      setHasMoreVaultFiles(Boolean(res.hasMore));

      const freshOlder = (res.files || []).filter((f) => Boolean(f?.id));
      if (freshOlder.length > 0) {
        const olderMap = new Map();
        olderVaultFilesRef.current.forEach((f) => { if (f?.id) olderMap.set(f.id, f); });
        freshOlder.forEach((f) => olderMap.set(f.id, f));
        olderVaultFilesRef.current = Array.from(olderMap.values());

        setVaultFiles((prev) => {
          const byId = new Map();
          prev.forEach((f) => { if (f?.id) byId.set(f.id, f); });
          freshOlder.forEach((f) => {
            if (!byId.has(f.id)) byId.set(f.id, f);
          });
          return Array.from(byId.values());
        });
      }
    } finally {
      setLoadingMoreVaultFiles(false);
    }
  }, [loadingMoreVaultFiles, hasMoreVaultFiles]);

  // Presence thông minh tối ưu cho 100+ user đồng thời: gộp chuyển tab nhanh 15 giây để tránh spam lượt ghi Firestore
  useEffect(() => {
    if (!currentUserId) {
      applyDeferredUpdateOnSessionEnd();
      return undefined;
    }

    let hiddenOfflineTimer = null;

    const markOnline = (force = false) => {
      if (hiddenOfflineTimer) {
        clearTimeout(hiddenOfflineTimer);
        hiddenOfflineTimer = null;
      }
      const nowMs = Date.now();
      const currentUsername = latestContextRef.current.currentUser?.username || '';
      setUsers((prev) =>
        prev.map((u) =>
          u.id === currentUserId
            ? { ...u, isOnline: true, lastSeenAt: nowMs, lastLoginAt: new Date(nowMs).toISOString() }
            : u
        )
      );
      syncUserPresence(currentUserId, true, { force, username: currentUsername });
    };

    const markOfflineNow = () => {
      if (hiddenOfflineTimer) {
        clearTimeout(hiddenOfflineTimer);
        hiddenOfflineTimer = null;
      }
      syncUserPresence(currentUserId, false, { force: true });
      try {
        const latest = loadLocalState('nt_users_v8', []);
        const updated = latest.map((u) =>
          u.id === currentUserId ? { ...u, isOnline: false, lastSeenAt: Date.now() } : u
        );
        saveLocalState('nt_users_v8', updated);
      } catch {}
    };

    markOnline(false);

    // Nhịp tim duy trì trạng thái Online mỗi 3 phút khi tab đang hiển thị (khớp ngưỡng hết hạn 6 phút)
    const heartbeatTimer = setInterval(() => {
      if (document.visibilityState === 'visible' && navigator.onLine !== false) {
        markOnline(true);
      }
    }, (10 * 60 * 1000) + Math.floor(Math.random() * 60_000));

    const handleVisibility = () => {
      if (document.visibilityState === 'hidden') {
        if (hiddenOfflineTimer) clearTimeout(hiddenOfflineTimer);
        hiddenOfflineTimer = setTimeout(() => {
          if (document.visibilityState === 'hidden') {
            markOfflineNow();
          }
        }, 15_000);
      } else {
        if (hiddenOfflineTimer) {
          clearTimeout(hiddenOfflineTimer);
          hiddenOfflineTimer = null;
        }
        const validUid = loadAuthSession();
        if (!validUid) {
          setCurrentUserId(null);
          applyDeferredUpdateOnSessionEnd();
        } else {
          markOnline(false);
        }
      }
    };

    const handleNetworkOnline = () => markOnline(false);

    window.addEventListener('pagehide', markOfflineNow);
    window.addEventListener('beforeunload', markOfflineNow);
    window.addEventListener('online', handleNetworkOnline);
    window.addEventListener('offline', markOfflineNow);
    document.addEventListener('visibilitychange', handleVisibility);

    return () => {
      clearInterval(heartbeatTimer);
      if (hiddenOfflineTimer) clearTimeout(hiddenOfflineTimer);
      window.removeEventListener('pagehide', markOfflineNow);
      window.removeEventListener('beforeunload', markOfflineNow);
      window.removeEventListener('online', handleNetworkOnline);
      window.removeEventListener('offline', markOfflineNow);
      document.removeEventListener('visibilitychange', handleVisibility);
    };
  }, [currentUserId, applyDeferredUpdateOnSessionEnd]);

  const needsProfileOnboarding = !!currentUser && !currentUser.profileCompleted;
  const needsPolicyConsent =
    !!currentUser &&
    currentUser.profileCompleted &&
    currentUser.acceptedPolicyVersion !== LATEST_POLICY_VERSION;

  const [presenceClockTick, setPresenceClockTick] = useState(() => Date.now());

  const needPresenceClockTick = dockPanel === 'chat' || activeTab === 'admin';
  useEffect(() => {
    if (!needPresenceClockTick) return undefined;
    setPresenceClockTick(Date.now());
    const timer = setInterval(() => {
      if (document.visibilityState === 'visible') {
        setPresenceClockTick(Date.now());
      }
    }, 60_000);
    return () => clearInterval(timer);
  }, [needPresenceClockTick]);

  // Tự động dọn các tài khoản bị kẹt Online (đóng máy đột ngột hoặc còn sót khi vào giờ bảo trì) khi Quản trị viên hoạt động
  useEffect(() => {
    if (!isFirebaseConfigured || !currentUser || !isPrimarySuperAdmin(currentUser)) {
      return undefined;
    }
    const runSweep = async (force = false) => {
      const res = await sweepStaleAndMaintenanceOnlineUsersInFirestore({ force });
      if (res?.cleanedIds?.length > 0) {
        const cleanedSet = new Set(res.cleanedIds);
        setUsers((prev) =>
          (prev || []).map((u) => (cleanedSet.has(u.id) ? { ...u, isOnline: false } : u))
        );
        const freshCnt = await fetchOnlineUsersCountFromFirestore({ force: true });
        if (typeof freshCnt === 'number') {
          setServerOnlineCount(Math.max(0, freshCnt));
        }
      }
    };
    runSweep(true);
    const sweepTimer = setInterval(() => runSweep(false), 15 * 60 * 1000);
    return () => clearInterval(sweepTimer);
  }, [currentUser?.id, currentUser?.systemRole]);

  useEffect(() => {
    if (!currentUserId) {
      setServerOnlineCount(null);
    }
  }, [currentUserId]);

  const onlineCount = useMemo(() => {
    const localCnt = users.filter((u) => isUserOnlineNow(u, presenceClockTick)).length;
    if (typeof serverOnlineCount === 'number') {
      if (currentUserId) {
        return Math.max(serverOnlineCount, localCnt > 0 ? 1 : 0);
      }
      return serverOnlineCount;
    }
    return localCnt;
  }, [users, presenceClockTick, serverOnlineCount, currentUserId]);

  const unreadByPeer = useMemo(() => {
    if (!currentUser) return {};
    const counts = {};
    chatMessages.forEach((m) => {
      if (m.toId !== currentUser.id) return;
      const msgTs =
        typeof m.ts === 'number'
          ? m.ts
          : new Date(m.createdAt || 0).getTime();
      const lastRead = chatReadMap[m.fromId] || 0;
      if (msgTs > lastRead) {
        counts[m.fromId] = (counts[m.fromId] || 0) + 1;
      }
    });
    return counts;
  }, [chatMessages, currentUser, chatReadMap]);

  const unreadChatCount = useMemo(
    () => Object.values(unreadByPeer).reduce((sum, n) => sum + n, 0),
    [unreadByPeer]
  );

  const handleMarkChatRead = useCallback((peerId) => {
    if (!peerId) return;
    const nowMs = Date.now();
    setChatReadMap((prev) => ({
      ...prev,
      [peerId]: nowMs
    }));

    const me = latestContextRef.current.currentUser;
    if (!me) return;

    // Đánh dấu đã đọc (readByReceiver: true) trên Firestore để đối phương thấy dấu ✅ siêu nhỏ cuối tin nhắn
    setChatMessages((prev) => {
      const unreadIds = [];
      let changed = false;
      const next = prev.map((m) => {
        if (m.fromId === peerId && m.toId === me.id && !m.readByReceiver) {
          unreadIds.push(m.id);
          changed = true;
          return { ...m, readByReceiver: true, readAt: nowMs };
        }
        return m;
      });
      if (unreadIds.length > 0) {
        markChatMessagesReadInFirestore(unreadIds);
      }
      return changed ? next : prev;
    });
  }, []);


  const pendingFriendCount = useMemo(
    () =>
      currentUser
        ? friendRequests.filter((fr) => fr.toId === currentUser.id && fr.status === 'pending').length
        : 0,
    [friendRequests, currentUser]
  );

  const pendingGroupInviteCount = useMemo(
    () =>
      currentUser
        ? groups.filter((g) => (g.invitedUserIds || []).includes(currentUser.id)).length
        : 0,
    [groups, currentUser]
  );

  // Toàn bộ thông báo trên hệ thống (KHÔNG bao gồm thông báo tin nhắn chat — tin nhắn hiển thị riêng bằng số ở nút 💬)
  const myVisibleNotifications = useMemo(() => {
    if (!currentUser) return [];
    return notifications
      .filter((n) => n.type !== 'friend_chat')
      .filter((n) => n.targetUserId === 'ALL' || n.targetUserId === currentUser.id)
      .filter((n) => (userPrefs.notificationsMuted ? n.isAdminBroadcast : true))
      .map((n) => ({
        ...n,
        read: Array.isArray(n.readBy) ? n.readBy.includes(currentUser.id) : false
      }));
  }, [notifications, currentUser, userPrefs.notificationsMuted]);

  const adminBroadcastNotifications = useMemo(
    () => myVisibleNotifications.filter((n) => Boolean(n.isAdminBroadcast)),
    [myVisibleNotifications]
  );

  const friendOnlyNotifications = useMemo(
    () => myVisibleNotifications.filter((n) => !n.isAdminBroadcast),
    [myVisibleNotifications]
  );

  const unreadNotificationCount = useMemo(
    () => friendOnlyNotifications.filter((n) => !n.read).length,
    [friendOnlyNotifications]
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
      markNotificationReadInFirestore(notiId, currentUser.id);
    },
    [currentUser]
  );

  const handleMarkAllNotificationsRead = useCallback(() => {
    if (!currentUser) return;
    notifications.forEach((n) => {
      const readBy = Array.isArray(n.readBy) ? n.readBy : [];
      if (!readBy.includes(currentUser.id)) {
        markNotificationReadInFirestore(n.id, currentUser.id);
      }
    });
    setNotifications((prev) =>
      prev.map((n) => {
        const readBy = Array.isArray(n.readBy) ? n.readBy : [];
        if (readBy.includes(currentUser.id)) return n;
        return { ...n, readBy: [...readBy, currentUser.id] };
      })
    );
  }, [currentUser, notifications]);

  const handleOpenFullNotifications = useCallback(
    (focusNotiId = null) => {
      setShowNotificationsModal(false);
      if (focusNotiId) handleMarkOneNotificationRead(focusNotiId);
      setHighlightedNotificationId(focusNotiId);
      if (activeTab !== 'notifications') setPreviousTab(activeTab);
      setActiveTab('notifications');
    },
    [activeTab, handleMarkOneNotificationRead]
  );

  const handleJumpToNotificationSource = useCallback(
    (noti) => {
      if (!noti) return;
      handleMarkOneNotificationRead(noti.id);
      if (noti.isAdminBroadcast && !noti.relatedPostId) return;
      if (noti.type === 'friend_chat' && noti.relatedUserId) {
        setDockChatPeerId(noti.relatedUserId);
        setDockPanel('chat');
      } else if (
        noti.type === 'classroom_access_request' ||
        noti.type === 'classroom_access_result' ||
        /yêu cầu xin cấp quyền vào phòng học|quyền vào phòng học/i.test(String(noti.detail || ''))
      ) {
        let matchedClass = null;
        const safeClasses = Array.isArray(classes) ? classes : [];
        const safeUsers = Array.isArray(users) ? users : [];
        if (noti.relatedClassId) {
          matchedClass = safeClasses.find((c) => c && c.id === noti.relatedClassId) || null;
        }
        if (!matchedClass && noti.detail) {
          const parenMatch = String(noti.detail).match(/phòng học\s*\((.+)\)\s*\.?\s*$/i);
          const rawLabel = (parenMatch ? parenMatch[1] : '').trim().normalize('NFC').toLowerCase();
          if (rawLabel) {
            matchedClass =
              safeClasses.find((c) => {
                const code = String(c.code || '').trim().normalize('NFC').toLowerCase();
                const title = String(c.title || '').trim().normalize('NFC').toLowerCase();
                const combined = `${code} - ${title}`.trim();
                return (
                  rawLabel === code ||
                  rawLabel === combined ||
                  rawLabel.startsWith(`${code} -`) ||
                  (code && rawLabel.includes(code))
                );
              }) || null;
          }
        }
        if (!matchedClass && noti.relatedUserId) {
          const reqUser = safeUsers.find((u) => u && u.id === noti.relatedUserId);
          const fallbackClassId =
            reqUser?.classroomAccessRequest?.classId || reqUser?.approvedClassroomId || '';
          if (fallbackClassId) {
            matchedClass = safeClasses.find((c) => c && c.id === fallbackClassId) || null;
          }
        }

        setClassesFocusTarget({
          classId: matchedClass?.id || noti.relatedClassId || '',
          category: matchedClass ? inferClassCategory(matchedClass) : '',
          requesterId: noti.relatedUserId || '',
          nonce: Date.now()
        });
        setActiveTab('classes');
      } else if (
        noti.type === 'vault_request' ||
        noti.type === 'vault_request_result' ||
        /quyền truy cập đầy đủ|kho tài liệu/i.test(String(noti.detail || ''))
      ) {
        setLessonsForcedSubTab('vault');
        setActiveTab('lessons');
      } else if (noti.type === 'group_invite' || noti.type === 'group_request') {
        setActiveTab('leaderboard');
      } else {
        setActiveTab('feed');
        if (noti.relatedPostId) {
          setFeedFocusTarget({
            postId: noti.relatedPostId,
            commentId: noti.relatedCommentId || null,
            nonce: Date.now()
          });
        }
      }
    },
    [handleMarkOneNotificationRead, classes, users]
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

  // --- AUTH & PROFILE HANDLERS (1-READ LOGIN & ĐĂNG KÝ KHÔNG GIỚI HẠN SỐ TÀI KHOẢN) ---
  const handleLookupUserByUsername = useCallback(
    async (rawUsername) => {
      const res = await findUserByUsernameInFirestore(rawUsername);
      if (res.ok && res.user) {
        syncIncomingUsersBatch([res.user]);
      }
      return res;
    },
    [syncIncomingUsersBatch]
  );

  const handleCreateAccount = useCallback(
    async (newUser) => {
      const res = await registerUserAccountInFirestore(newUser);
      if (!res.ok) {
        if (res.existingUser) {
          syncIncomingUsersBatch([res.existingUser]);
        }
        return res;
      }
      const savedUser = res.user || newUser;
      syncIncomingUsersBatch([savedUser]);
      return { ok: true, user: savedUser };
    },
    [syncIncomingUsersBatch]
  );

  const handleLoginUser = useCallback(
    (uid, rememberMe = false, userSnapshot = null) => {
      const localFound = users.find((u) => u.id === uid) || null;
      const target = userSnapshot
        ? { ...(localFound || {}), ...userSnapshot }
        : localFound;
      if (!target || target.accessStatus === 'revoked' || target.accessStatus === 'deleted') {
        showToast('Tài khoản này đã bị thu hồi quyền truy cập hoặc đã bị xóa.');
        return;
      }

      const upgradeHash = target._upgradePasswordHash || '';
      const cleanTarget = { ...target };
      delete cleanTarget._upgradePasswordHash;

      if (upgradeHash && isFirebaseConfigured) {
        updateUserInFirestore(
          uid,
          { passwordHash: upgradeHash, fallbackPlainB64: '', passwordUpdatedAt: Date.now() },
          cleanTarget
        );
      }

      const nowMs = Date.now();
      const onlineTarget = {
        ...cleanTarget,
        usernameLower: String(cleanTarget.username || '').trim().toLowerCase(),
        isOnline: true,
        lastSeenAt: nowMs,
        lastLoginAt: new Date(nowMs).toISOString()
      };
      setUsers((prev) => {
        const exists = prev.some((u) => u.id === uid);
        if (exists) {
          return prev.map((u) => (u.id === uid ? { ...u, ...onlineTarget } : u));
        }
        return hydrateUsers([onlineTarget, ...prev], avatarMapRef.current, profileMapRef.current);
      });
      syncUserPresence(uid, true, { force: true, username: target.username || '' });
      saveAuthSession(uid, rememberMe);
      setDockPanel(null);
      setDockChatPeerId(null);
      setFriendsModalState({ open: false, chatUserId: null });
      setProfileUser(null);
      setReportContext(null);
      setFeedFocusTarget(null);
      setClassesFocusTarget(null);
      setHighlightedNotificationId(null);
      setLiveAlerts([]);
      setCurrentUserId(uid);
      setShowAuthModal(false);

      // Hiện hộp thoại hỏi tâm trạng ngay sau khi đăng nhập (chỉ dành cho user đã có tài khoản trước đó, không phải user mới tạo)
      const isReturningExistingUser = Boolean(
        cleanTarget.profileCompleted &&
          cleanTarget.acceptedPolicyVersion === LATEST_POLICY_VERSION
      );
      if (isReturningExistingUser && !hasUserSubmittedMoodToday(uid)) {
        setShowMoodCheckin(true);
      }

      if (!isAnyAdminRole(target.systemRole) && activeTab === 'admin') {
        setActiveTab('feed');
      }
      if (!isAppInstalled && isMobileWebNotInstalled()) {
        setShowMobileInstallModal(true);
      }
      showToast(`${t.auth.loginBtn}: ${target.name}`);
    },
    [users, activeTab, isAppInstalled, showToast, t.auth.loginBtn]
  );

  const handleCompleteOnboarding = useCallback(
    async (profilePatch) => {
      if (!currentUser) return;
      // Nếu tài khoản đã có loại tài khoản trước đó, không cho user tự đổi loại tài khoản
      const safePatch = currentUser.memberType
        ? { ...profilePatch, memberType: currentUser.memberType }
        : profilePatch;
      const stamped = { ...safePatch, profileUpdatedAt: Date.now() };
      const updatedUser = { ...currentUser, ...stamped };
      profileMapRef.current = {
        ...profileMapRef.current,
        [currentUser.id]: {
          userId: currentUser.id,
          username: updatedUser.username || '',
          name: updatedUser.name || '',
          gender: updatedUser.gender || 'Khác',
          bio: updatedUser.bio || '',
          studyGoal: updatedUser.studyGoal || '',
          profileUpdatedAt: stamped.profileUpdatedAt
        }
      };
      setUsers((prev) =>
        prev.map((u) => (u.id === currentUser.id ? updatedUser : u))
      );
      await persistProfilePermanently(updatedUser, stamped);
      showToast('✓ ' + t.common.save);
    },
    [currentUser, showToast, t.common.save]
  );

  const handleConfirmLogout = useCallback(async () => {
    const leavingUid = currentUserId;
    if (leavingUid) {
      syncUserPresence(leavingUid, false);
      setUsers((prev) =>
        prev.map((u) => (u.id === leavingUid ? { ...u, isOnline: false } : u))
      );
    }
    clearAuthSession();
    setCurrentUserId(null);
    setDockPanel(null);
    setDockChatPeerId(null);
    setFriendsModalState({ open: false, chatUserId: null });
    setProfileUser(null);
    setReportContext(null);
    setSettingsModalState({ open: false, section: 'theme' });
    setShowNotificationsModal(false);
    setTeamsModalClass(null);
    setFeedFocusTarget(null);
    setClassesFocusTarget(null);
    setWelfareTrack(null);
    setLessonsForcedSubTab(null);
    setHighlightedNotificationId(null);
    setLiveAlerts([]);
    setShowLogoutConfirm(false);
    setShowMoodCheckin(false);
    setShowAuthModal(false);
    setActiveTab('feed');

    const triggered = await applyDeferredUpdateOnSessionEnd();
    if (!triggered) showToast(t.menu.logoutBtn + ' ✓');
  }, [currentUserId, applyDeferredUpdateOnSessionEnd, showToast, t.menu.logoutBtn]);

  const handleConfirmDeleteOwnAccount = useCallback(async () => {
    if (!currentUser || isPrimarySuperAdmin(currentUser)) return;
    const leavingUid = currentUser.id;
    const leavingUsername = (currentUser.username || '').toLowerCase();
    const leavingName = currentUser.name;

    if (leavingUsername) {
      const prevDeleted = loadLocalState('nt_deleted_users_v1', []);
      const nextDeleted = Array.from(new Set([...(Array.isArray(prevDeleted) ? prevDeleted : []), leavingUsername]));
      saveLocalState('nt_deleted_users_v1', nextDeleted);
    }

    const remainingUsers = users.filter((u) => u.id !== leavingUid);
    setUsers(remainingUsers);
    try {
      const slimUsers = remainingUsers.map((u) => (u.avatarUrl ? { ...u, avatarUrl: '' } : u));
      saveLocalState('nt_users_v8', slimUsers);
    } catch {}

    setPosts((prev) =>
      prev.filter(
        (p) =>
          p.authorId !== leavingUid &&
          (!leavingUsername || (p.authorUsername || '').toLowerCase() !== leavingUsername)
      )
    );

    if (profileMapRef.current && profileMapRef.current[leavingUid]) {
      const nextProfiles = { ...profileMapRef.current };
      delete nextProfiles[leavingUid];
      profileMapRef.current = nextProfiles;
    }
    if (avatarMapRef.current && avatarMapRef.current[leavingUid]) {
      const nextAvatars = { ...avatarMapRef.current };
      delete nextAvatars[leavingUid];
      avatarMapRef.current = nextAvatars;
    }

    await Promise.allSettled([
      deleteUserFromFirestore(leavingUid),
      deleteAllPostsByAuthorInFirestore(leavingUid, currentUser.username || '')
    ]);

    clearAuthSession();
    setCurrentUserId(null);
    setShowDeleteAccountConfirm(false);
    setShowLogoutConfirm(false);
    setShowMoodCheckin(false);
    setShowAuthModal(false);
    setProfileUser(null);
    setActiveTab('feed');
    showToast(`🗑️ Đã xoá tài khoản ${leavingName} khỏi hệ thống.`);
  }, [currentUser, users, showToast]);

  const handleAcceptPolicy = useCallback(() => {
    if (!currentUser) return;
    const patch = {
      acceptedPolicyVersion: LATEST_POLICY_VERSION,
      acceptedPolicyAt: new Date().toISOString()
    };
    setUsers((prev) =>
      prev.map((u) => (u.id === currentUser.id ? { ...u, ...patch } : u))
    );
    updateUserInFirestore(currentUser.id, patch, { ...currentUser, ...patch });
    showToast('✓ ' + t.policy.title);
  }, [currentUser, showToast, t.policy.title]);

  const handleUpdateProfile = useCallback(
    async (uid, rawPatch) => {
      // User không có quyền tự thay đổi loại tài khoản (memberType) — chỉ Super Admin / Phó Super Admin mới được đổi
      const { memberType: _blockedMemberType, ...patch } = rawPatch || {};
      const existingUser = users.find((u) => u.id === uid);
      const isAvatarChange = Object.prototype.hasOwnProperty.call(patch, 'avatarUrl');
      const nowMs = Date.now();
      const enrichedPatch = isAvatarChange
        ? { ...patch, avatarUpdatedAt: patch.avatarUpdatedAt || nowMs }
        : patch;

      const mergedUser = existingUser
        ? { ...existingUser, ...enrichedPatch }
        : { id: uid, ...enrichedPatch };

      if (isAvatarChange) {
        const rec = {
          userId: uid,
          username: mergedUser.username || '',
          avatarUrl: enrichedPatch.avatarUrl || '',
          avatarUpdatedAt: enrichedPatch.avatarUpdatedAt
        };
        avatarMapRef.current = { ...avatarMapRef.current, [uid]: rec };
      }

      setUsers((prev) => prev.map((u) => (u.id === uid ? { ...u, ...enrichedPatch } : u)));
      setProfileUser((prev) => (prev && prev.id === uid ? { ...prev, ...enrichedPatch } : prev));

      if (isAvatarChange) {
        const res = await persistAvatarPermanently(mergedUser, enrichedPatch.avatarUrl || '');
        if (res.cloudSaved) {
          showToast(
            enrichedPatch.avatarUrl
              ? 'Đã lưu ảnh Avatar vĩnh viễn trên tài khoản!'
              : 'Đã gỡ ảnh Avatar khỏi hồ sơ!'
          );
        } else {
          showToast(
            enrichedPatch.avatarUrl
              ? 'Đã lưu ảnh Avatar trên thiết bị (đang chờ đồng bộ đám mây).'
              : 'Đã gỡ ảnh Avatar.'
          );
        }
        return res;
      }

      const profTs = enrichedPatch.profileUpdatedAt || nowMs;
      const profPatch = { ...enrichedPatch, profileUpdatedAt: profTs };
      const fullProfUser = { ...mergedUser, ...profPatch };

      profileMapRef.current = {
        ...profileMapRef.current,
        [uid]: {
          userId: uid,
          username: fullProfUser.username || '',
          name: fullProfUser.name || '',
          gender: fullProfUser.gender || 'Khác',
          bio: fullProfUser.bio || '',
          studyGoal: fullProfUser.studyGoal || '',
          profileUpdatedAt: profTs
        }
      };

      setUsers((prev) => prev.map((u) => (u.id === uid ? { ...u, ...profPatch } : u)));
      setProfileUser((prev) => (prev && prev.id === uid ? { ...prev, ...profPatch } : prev));

      const isPasswordChanged = Boolean(enrichedPatch.passwordHash);
      const res = await persistProfilePermanently(fullProfUser, profPatch);
      if (isPasswordChanged) {
        showToast(
          res.cloudSaved
            ? 'Đã lưu thông tin hồ sơ & mật khẩu mới vĩnh viễn!'
            : 'Đã lưu thông tin hồ sơ & mật khẩu mới trên thiết bị!'
        );
      } else {
        showToast(
          res.cloudSaved
            ? 'Đã lưu thông tin hồ sơ vĩnh viễn!'
            : 'Đã lưu thông tin hồ sơ trên thiết bị!'
        );
      }
      return res;
    },
    [users, showToast]
  );

  // --- VIOLATION LOGGING ---
  const handleRecordViolation = useCallback((entry) => {
    setViolationLogs((prev) => [
      { id: 'vio_' + Date.now(), ...entry, createdAt: new Date().toISOString() },
      ...prev
    ]);
  }, []);

  const handleDismissViolationLog = useCallback(
    (logId) => {
      setViolationLogs((prev) => prev.filter((item) => item.id !== logId));
      showToast('✓');
    },
    [showToast]
  );

  // --- FRIENDS & CHAT HANDLERS (SYNCED TO FIRESTORE) ---
  const handleSendFriendRequest = useCallback(
    (toUserId) => {
      if (!currentUser || toUserId === currentUser.id) return;
      const existing = friendRequests.find(
        (fr) =>
          ((fr.fromId === currentUser.id && fr.toId === toUserId) ||
            (fr.fromId === toUserId && fr.toId === currentUser.id)) &&
          (fr.status === 'pending' || fr.status === 'accepted')
      );
      if (existing) return;
      const newFr = {
        id: 'fr_' + Date.now() + '_' + Math.random().toString(36).slice(2, 5),
        fromId: currentUser.id,
        toId: toUserId,
        status: 'pending',
        createdAt: new Date().toISOString()
      };
      setFriendRequests((prev) => [...prev, newFr]);
      saveFriendRequestToFirestore(newFr);
      showToast('✓ ' + t.feed.friendsBtn);
    },
    [currentUser, friendRequests, showToast, t.feed.friendsBtn]
  );

  const handleRespondFriendRequest = useCallback(
    (requestId, status) => {
      const target = friendRequests.find((fr) => fr.id === requestId);
      setFriendRequests((prev) =>
        prev.map((fr) => (fr.id === requestId ? { ...fr, status } : fr))
      );
      if (target) {
        saveFriendRequestToFirestore({ ...target, status });
      }
      showToast('✓');
    },
    [friendRequests, showToast]
  );

  const handleRemoveFriend = useCallback(
    (friendId) => {
      if (!currentUser) return;
      const matching = friendRequests.filter(
        (fr) =>
          fr.status === 'accepted' &&
          ((fr.fromId === currentUser.id && fr.toId === friendId) ||
            (fr.fromId === friendId && fr.toId === currentUser.id))
      );
      matching.forEach((m) => deleteFriendRequestFromFirestore(m.id));
      setFriendRequests((prev) => prev.filter((fr) => !matching.some((m) => m.id === fr.id)));
      showToast('✓');
    },
    [currentUser, friendRequests, showToast]
  );

  const handleSendChatMessage = useCallback(
    (toUserId, text) => {
      if (!currentUser || !acceptedFriendIds.has(toUserId)) return;
      const nowMs = Date.now();
      const msg = {
        id: 'chat_' + nowMs + '_' + Math.random().toString(36).slice(2, 5),
        fromId: currentUser.id,
        toId: toUserId,
        text,
        readByReceiver: false,
        ts: nowMs,
        createdAt: new Date(nowMs).toISOString()
      };
      seenChatIdsRef.current.add(msg.id);
      setChatMessages((prev) => [...prev, msg]);
      saveChatMessageToFirestore(msg);
    },
    [currentUser, acceptedFriendIds]
  );

  const handleRecallChatMessage = useCallback(
    async (msgId) => {
      if (!currentUser || !msgId) return;
      const target = chatMessages.find((m) => m.id === msgId);
      if (!target || target.fromId !== currentUser.id) return;
      const msgTs = typeof target.ts === 'number' ? target.ts : new Date(target.createdAt || 0).getTime();
      if (msgTs && !Number.isNaN(msgTs) && Date.now() - msgTs > 48 * 60 * 60 * 1000) {
        return;
      }

      recalledChatIdsRef.current.add(msgId);
      saveLocalState('nt_recalled_chats_v29', Array.from(recalledChatIdsRef.current).slice(-150));
      setChatMessages((prev) => prev.filter((m) => m.id !== msgId));

      if (isFirebaseConfigured) {
        const res = await recallChatMessageInFirestore(msgId);
        if (!res.ok) {
          recalledChatIdsRef.current.delete(msgId);
          saveLocalState('nt_recalled_chats_v29', Array.from(recalledChatIdsRef.current).slice(-150));
          setChatMessages((prev) => (prev.some((m) => m.id === msgId) ? prev : [...prev, target]));
        }
      }
    },
    [currentUser, chatMessages]
  );

  // Chỉ xoá tin nhắn ở phía user hiện tại (biến mất vĩnh viễn trên giao diện, không hiện thông báo đã xoá)
  const handleDeleteChatMessageForMe = useCallback(
    async (msgId) => {
      if (!currentUser || !msgId) return;
      hiddenChatIdsRef.current.add(msgId);
      saveLocalState(
        `nt_hidden_chats_v35_${currentUser.id}`,
        Array.from(hiddenChatIdsRef.current).slice(-300)
      );
      setChatMessages((prev) => prev.filter((m) => m.id !== msgId));

      if (isFirebaseConfigured) {
        await hideChatMessageForUserInFirestore(msgId, currentUser.id);
      }
    },
    [currentUser]
  );

  // --- STUDY GROUPS HANDLERS (Requirement 4 — Synced to Firestore) ---
  const handleCreateGroup = useCallback(
    (name, description) => {
      if (!currentUser) return null;
      const newGroup = {
        id: 'grp_' + Date.now() + '_' + Math.random().toString(36).slice(2, 5),
        name,
        description,
        ownerId: currentUser.id,
        ownerName: currentUser.name,
        memberIds: [currentUser.id],
        invitedUserIds: [],
        pendingRequestIds: [],
        messages: [],
        createdAt: new Date().toISOString()
      };
      setGroups((prev) => [newGroup, ...prev]);
      saveGroupToFirestore(newGroup);
      showToast(`✓ ${name}`);
      return newGroup.id;
    },
    [currentUser, showToast]
  );

  const handleInviteFriendToGroup = useCallback(
    (groupId, friendId) => {
      if (!currentUser || !acceptedFriendIds.has(friendId)) return;
      const targetGroup = groups.find((g) => g.id === groupId);
      if (!targetGroup || targetGroup.ownerId !== currentUser.id) return;
      if ((targetGroup.memberIds || []).includes(friendId) || (targetGroup.invitedUserIds || []).includes(friendId)) {
        return;
      }
      const updated = {
        ...targetGroup,
        invitedUserIds: [...(targetGroup.invitedUserIds || []), friendId]
      };
      setGroups((prev) => prev.map((g) => (g.id === groupId ? updated : g)));
      saveGroupToFirestore(updated);
      pushNotification({
        targetUserId: friendId,
        type: 'group_invite',
        detail: `${currentUser.name} → "${targetGroup.name}"`,
        isAdminBroadcast: false
      });
      showToast('✓ ' + t.groups.invitedStatus);
    },
    [currentUser, acceptedFriendIds, groups, pushNotification, showToast, t.groups.invitedStatus]
  );

  const handleRespondGroupInvite = useCallback(
    (groupId, accept) => {
      if (!currentUser) return;
      const targetGroup = groups.find((g) => g.id === groupId);
      if (!targetGroup) return;
      const nextInvited = (targetGroup.invitedUserIds || []).filter((id) => id !== currentUser.id);
      const nextMembers = accept
        ? Array.from(new Set([...(targetGroup.memberIds || []), currentUser.id]))
        : targetGroup.memberIds || [];
      const updated = {
        ...targetGroup,
        invitedUserIds: nextInvited,
        memberIds: nextMembers
      };
      setGroups((prev) => prev.map((g) => (g.id === groupId ? updated : g)));
      saveGroupToFirestore(updated);
      showToast(accept ? `✓ ${targetGroup.name}` : t.groups.declineInviteBtn);
    },
    [currentUser, groups, showToast, t.groups.declineInviteBtn]
  );

  const handleRequestJoinGroup = useCallback(
    (groupId) => {
      if (!currentUser) return;
      const targetGroup = groups.find((g) => g.id === groupId);
      if (!targetGroup) return;
      if ((targetGroup.memberIds || []).includes(currentUser.id) || (targetGroup.pendingRequestIds || []).includes(currentUser.id)) {
        return;
      }
      const updated = {
        ...targetGroup,
        pendingRequestIds: [...(targetGroup.pendingRequestIds || []), currentUser.id]
      };
      setGroups((prev) => prev.map((g) => (g.id === groupId ? updated : g)));
      saveGroupToFirestore(updated);
      pushNotification({
        targetUserId: targetGroup.ownerId,
        type: 'group_request',
        detail: `${currentUser.name} → "${targetGroup.name}"`,
        isAdminBroadcast: false
      });
      showToast('✓ ' + t.groups.requestedBtn);
    },
    [currentUser, groups, pushNotification, showToast, t.groups.requestedBtn]
  );

  const handleRespondJoinRequest = useCallback(
    (groupId, applicantId, approve) => {
      if (!currentUser) return;
      const targetGroup = groups.find((g) => g.id === groupId);
      if (!targetGroup || targetGroup.ownerId !== currentUser.id) return;
      const nextPending = (targetGroup.pendingRequestIds || []).filter((id) => id !== applicantId);
      const nextMembers = approve
        ? Array.from(new Set([...(targetGroup.memberIds || []), applicantId]))
        : targetGroup.memberIds || [];
      const updated = {
        ...targetGroup,
        pendingRequestIds: nextPending,
        memberIds: nextMembers
      };
      setGroups((prev) => prev.map((g) => (g.id === groupId ? updated : g)));
      saveGroupToFirestore(updated);
      if (approve) {
        pushNotification({
          targetUserId: applicantId,
          type: 'group_invite',
          detail: `✓ "${targetGroup.name}"`,
          isAdminBroadcast: false
        });
      }
      showToast('✓');
    },
    [currentUser, groups, pushNotification, showToast]
  );

  const handleSendGroupMessage = useCallback(
    (groupId, text) => {
      if (!currentUser) return;
      const targetGroup = groups.find((g) => g.id === groupId);
      if (!targetGroup || !(targetGroup.memberIds || []).includes(currentUser.id)) return;
      const nowMs = Date.now();
      const msg = {
        id: 'gmsg_' + nowMs + '_' + Math.random().toString(36).slice(2, 5),
        senderId: currentUser.id,
        senderName: currentUser.name,
        text,
        ts: nowMs,
        createdAt: new Date(nowMs).toISOString()
      };
      setGroups((prev) =>
        prev.map((g) =>
          g.id === groupId ? { ...g, messages: [...(g.messages || []), msg] } : g
        )
      );
      addGroupMessageToFirestore(groupId, msg);
    },
    [currentUser, groups]
  );

  const handleRecallGroupMessage = useCallback(
    async (groupId, msgId) => {
      if (!currentUser || !groupId || !msgId) return;
      const targetGroup = groups.find((g) => g.id === groupId);
      if (!targetGroup) return;
      const targetMsg = (targetGroup.messages || []).find((m) => m.id === msgId);
      if (!targetMsg || targetMsg.senderId !== currentUser.id) return;
      const msgTs = typeof targetMsg.ts === 'number' ? targetMsg.ts : new Date(targetMsg.createdAt || 0).getTime();
      if (msgTs && !Number.isNaN(msgTs) && Date.now() - msgTs > 48 * 60 * 60 * 1000) {
        return;
      }

      const nextMessages = (targetGroup.messages || []).filter((m) => m.id !== msgId);
      setGroups((prev) =>
        prev.map((g) => (g.id === groupId ? { ...g, messages: nextMessages } : g))
      );
      await recallGroupMessageInFirestore(groupId, nextMessages);
    },
    [currentUser, groups]
  );

  // Chỉ xoá tin nhắn nhóm ở phía user hiện tại (không hiện thông báo đã xoá)
  const handleDeleteGroupMessageForMe = useCallback(
    async (groupId, msgId) => {
      if (!currentUser || !groupId || !msgId) return;
      const targetGroup = groups.find((g) => g.id === groupId);
      if (!targetGroup) return;

      hiddenGroupMsgIdsRef.current.add(msgId);
      saveLocalState(
        `nt_hidden_gmsgs_v35_${currentUser.id}`,
        Array.from(hiddenGroupMsgIdsRef.current).slice(-300)
      );

      const nextMessagesForCloud = (targetGroup.messages || []).map((m) => {
        if (m.id !== msgId) return m;
        const prevDeleted = Array.isArray(m.deletedForUserIds) ? m.deletedForUserIds : [];
        return prevDeleted.includes(currentUser.id)
          ? m
          : { ...m, deletedForUserIds: [...prevDeleted, currentUser.id] };
      });
      const nextMessagesForLocal = (targetGroup.messages || []).filter((m) => m.id !== msgId);

      setGroups((prev) =>
        prev.map((g) => (g.id === groupId ? { ...g, messages: nextMessagesForLocal } : g))
      );
      await recallGroupMessageInFirestore(groupId, nextMessagesForCloud);
    },
    [currentUser, groups]
  );

  const handleLeaveGroup = useCallback(
    (groupId) => {
      if (!currentUser) return;
      const targetGroup = groups.find((g) => g.id === groupId);
      if (!targetGroup || targetGroup.ownerId === currentUser.id) return;
      const updated = {
        ...targetGroup,
        memberIds: (targetGroup.memberIds || []).filter((id) => id !== currentUser.id)
      };
      setGroups((prev) => prev.map((g) => (g.id === groupId ? updated : g)));
      saveGroupToFirestore(updated);
      showToast('✓ ' + t.groups.leaveGroupBtn);
    },
    [currentUser, groups, showToast, t.groups.leaveGroupBtn]
  );

  const handleDeleteGroup = useCallback(
    (groupId) => {
      if (!currentUser) return;
      const targetGroup = groups.find((g) => g.id === groupId);
      if (!targetGroup) return;
      if (targetGroup.ownerId !== currentUser.id && !isSuperOrDeputy(currentUser.systemRole)) return;
      setGroups((prev) => prev.filter((g) => g.id !== groupId));
      deleteGroupFromFirestore(groupId);
      showToast('✓ ' + t.groups.deleteGroupBtn);
    },
    [currentUser, groups, showToast, t.groups.deleteGroupBtn]
  );

  // --- MENU & LOGO NAVIGATION ---
  const handleOpenAbout = useCallback(() => {
    if (activeTab !== 'about') setPreviousTab(activeTab);
    setActiveTab('about');
  }, [activeTab]);

  const handleNavigatePractice = useCallback((trackId) => {
    setWelfareTrack(trackId);
    setActiveTab('welfare');
  }, []);

  // --- FEED HANDLERS (SINGLE REACTION PER USER + FIRESTORE) ---
  const handleAddPost = useCallback(
    async (content, tag, images = []) => {
      if (!currentUser) return false;
      const isAdminAuthor = isAnyAdminRole(currentUser.systemRole);
      const isSuperOrDeputyAuthor = isSuperOrDeputy(currentUser.systemRole);
      const roleBadge = isAdminAuthor ? 'Admin' : 'Thành viên';

      let createdId = 'p_' + Date.now();

      if (isFirebaseConfigured) {
        try {
          const createdRes = await createPost(currentUser.name, tag, content, {
            authorId: currentUser.id,
            authorUsername: currentUser.username || '',
            authorAvatar: currentUser.avatarUrl || '',
            authorSystemRole: currentUser.systemRole || '',
            roleBadge,
            images
          });
          createdId = createdRes.id;
          seenPostIdsRef.current.add(createdId);
          // Hiển thị bài vừa đăng ngay lập tức (0ms), không bị kẹt khi chờ serverTimestamp hoặc mạng di động chậm
          if (createdRes.post) {
            setPosts((prev) =>
              prev.some((p) => p.id === createdId) ? prev : [createdRes.post, ...prev]
            );
          }
          setPostsSyncError('');
          showToast('✓ ' + t.feed.postBtn);
        } catch (err) {
          console.error('[Firestore] createPost:', err);
          showToast(
            err?.code === 'permission-denied'
              ? 'Không thể đăng bài: kiểm tra Firestore Rules trên Firebase Console.'
              : `Không thể đăng bài (${err?.code || 'network'}). Vui lòng thử lại.`
          );
          return false;
        }
      } else {
        const post = {
          id: createdId,
          authorId: currentUser.id,
          authorUsername: currentUser.username || '',
          authorAvatar: currentUser.avatarUrl || '',
          authorSystemRole: currentUser.systemRole || '',
          author: currentUser.name,
          roleBadge,
          time: 'Vừa xong',
          tag,
          content,
          images,
          reactions: {},
          comments: [],
          pinned: false,
          pinnedAt: 0
        };
        setPosts((prev) => [post, ...prev]);
        showToast('✓ ' + t.feed.postBtn);
      }

      if (isSuperOrDeputyAuthor && tag === 'Thông báo') {
        pushNotification({
          targetUserId: 'ALL',
          type: 'admin_announcement',
          detail: `${currentUser.name} (Admin): ${content.slice(0, 80)}`,
          isAdminBroadcast: true,
          relatedPostId: createdId
        });
      } else {
        acceptedFriendIds.forEach((friendId) => {
          pushNotification({
            targetUserId: friendId,
            type: 'friend_post',
            detail: `${currentUser.name} (#${tag}): ${content.slice(0, 70)}`,
            isAdminBroadcast: false,
            relatedPostId: createdId
          });
        });
      }

      return true;
    },
    [currentUser, acceptedFriendIds, pushNotification, showToast, t.feed.postBtn]
  );

  const handleEditPost = useCallback(
    async (postId, content, tag) => {
      if (!currentUser) return;
      const target = (postsRef.current || []).find((p) => p.id === postId);
      if (!target) return;
      const isOwner =
        target.authorId === currentUser.id ||
        (Boolean(target.authorUsername) &&
          Boolean(currentUser.username) &&
          target.authorUsername.toLowerCase() === currentUser.username.toLowerCase());
      if (!isOwner && !isSuperOrDeputy(currentUser.systemRole)) return;

      const cleanContent = String(content || '').trim();
      const cleanTag = String(tag || target.tag || 'Hỏi & đáp').trim();

      // Cập nhật lạc quan cả trên state hiện tại và danh sách bài cũ đã phân trang
      olderPostsRef.current = olderPostsRef.current.map((p) =>
        p.id === postId ? { ...p, content: cleanContent, tag: cleanTag } : p
      );
      setPosts((prev) =>
        prev.map((p) => (p.id === postId ? { ...p, content: cleanContent, tag: cleanTag } : p))
      );

      if (isFirebaseConfigured) {
        try {
          await updatePostInFirestore(postId, { content: cleanContent, tag: cleanTag });
          showToast('✓ ' + t.common.save);
        } catch (err) {
          console.error('[Firestore] updatePost:', err);
          olderPostsRef.current = olderPostsRef.current.map((p) =>
            p.id === postId ? target : p
          );
          setPosts((prev) => prev.map((p) => (p.id === postId ? target : p)));
          showToast('Lỗi kết nối khi lưu chỉnh sửa bài đăng. Vui lòng thử lại.');
        }
        return;
      }

      showToast('✓ ' + t.common.save);
    },
    [currentUser, showToast, t.common.save]
  );

  const handleDeletePost = useCallback(
    async (postId) => {
      if (!currentUser || !postId) return;
      const hasAdminPrivilege = isAnyAdminRole(currentUser.systemRole);
      const target = (postsRef.current || []).find((p) => p.id === postId);

      if (!hasAdminPrivilege) {
        if (!target) return;
        const isOwner =
          target.authorId === currentUser.id ||
          (Boolean(target.authorUsername) &&
            Boolean(currentUser.username) &&
            target.authorUsername.toLowerCase() === currentUser.username.toLowerCase());
        if (!isOwner) return;
      }

      // Xóa ngay lập tức trên giao diện (Optimistic UI) và ghi nhận ID đã xóa để không bị snapshot cũ hoàn tác
      deletedPostIdsRef.current.add(postId);
      saveLocalState(
        'nt_deleted_posts_v25',
        Array.from(deletedPostIdsRef.current).slice(-120)
      );
      setPosts((prev) => prev.filter((p) => p.id !== postId));

      if (isFirebaseConfigured) {
        try {
          await deletePostFromFirestore(postId, {
            deletedBy: currentUser.username || currentUser.id
          });
          showToast('✓ ' + t.common.delete);
        } catch (err) {
          console.error('[Firestore] deletePost:', err);
          deletedPostIdsRef.current.delete(postId);
          saveLocalState(
            'nt_deleted_posts_v25',
            Array.from(deletedPostIdsRef.current).slice(-120)
          );
          if (target) {
            setPosts((prev) => (prev.some((p) => p.id === postId) ? prev : [target, ...prev]));
          }
          showToast(
            err?.code === 'permission-denied'
              ? 'Không thể xóa bài đăng: cần Publish lại firestore.rules trên Firebase Console.'
              : `Lỗi xóa bài đăng (${err?.code || 'network'}). Vui lòng thử lại.`
          );
        }
        return;
      }

      showToast('✓ ' + t.common.delete);
    },
    [currentUser, showToast, t.common.delete]
  );

  // Ghim / bỏ ghim bài đăng lên đầu trang Cộng đồng (chỉ Super Admin, Phó Super Admin và Admin)
  const handleTogglePinPost = useCallback(
    async (postId) => {
      if (!currentUser || !canUserPinPosts(currentUser)) return;
      const target = posts.find((p) => p.id === postId);
      if (!target) return;
      const nextPinned = !target.pinned;
      const nextPinnedAt = nextPinned ? Date.now() : 0;

      olderPostsRef.current = olderPostsRef.current.map((p) =>
        p.id === postId ? { ...p, pinned: nextPinned, pinnedAt: nextPinnedAt } : p
      );
      setPosts((prev) =>
        prev.map((p) =>
          p.id === postId ? { ...p, pinned: nextPinned, pinnedAt: nextPinnedAt } : p
        )
      );

      if (isFirebaseConfigured) {
        try {
          await togglePinPostInFirestore(postId, nextPinned);
        } catch (err) {
          console.error('[Firestore] togglePinPost:', err);
        }
      }
      showToast(nextPinned ? '📌 Đã ghim bài đăng lên đầu trang Cộng đồng!' : 'Đã bỏ ghim bài đăng.');
    },
    [currentUser, posts, showToast]
  );

  // Mỗi user CHỈ giữ 1 icon tương tác trên bài viết; chọn icon khác tự xóa icon cũ & thay bằng icon mới
  const handleToggleReaction = useCallback(
    async (postId, emojiId) => {
      if (!currentUser) return;
      const target = posts.find((p) => p.id === postId);
      if (!target) return;

      const userKeys = [currentUser.username || currentUser.id, currentUser.id];
      const nextReactions = computeSingleUserReactionMap(target.reactions || {}, emojiId, userKeys);

      // Cập nhật lạc quan (optimistic UI) và đồng bộ danh sách bài cũ đã phân trang
      olderPostsRef.current = olderPostsRef.current.map((p) =>
        p.id === postId ? { ...p, reactions: nextReactions } : p
      );
      setPosts((prev) =>
        prev.map((p) => (p.id === postId ? { ...p, reactions: nextReactions } : p))
      );

      if (isFirebaseConfigured) {
        try {
          await setSinglePostReactionInFirestore(postId, nextReactions);
        } catch (err) {
          console.error('[Firestore] setSinglePostReaction:', err);
        }
      }
    },
    [currentUser, posts]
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

      // Cập nhật lạc quan cả trên state hiện tại và các bài cũ đã tải phân trang
      olderPostsRef.current = olderPostsRef.current.map((p) =>
        p.id === postId
          ? { ...p, comments: [...(p.comments || []), newComment] }
          : p
      );
      setPosts((prev) =>
        prev.map((p) =>
          p.id === postId
            ? { ...p, comments: [...(p.comments || []), newComment] }
            : p
        )
      );

      if (isFirebaseConfigured) {
        try {
          await addCommentToFirestore(postId, newComment);
        } catch (err) {
          console.error('[Firestore] addComment:', err);
          olderPostsRef.current = olderPostsRef.current.map((p) =>
            p.id === postId
              ? { ...p, comments: (p.comments || []).filter((c) => c.id !== newComment.id) }
              : p
          );
          setPosts((prev) =>
            prev.map((p) =>
              p.id === postId
                ? { ...p, comments: (p.comments || []).filter((c) => c.id !== newComment.id) }
                : p
            )
          );
          showToast('Không thể gửi bình luận lúc này. Vui lòng thử lại.');
          return;
        }
      }

      if (targetPost && targetPost.authorId && targetPost.authorId !== currentUser.id) {
        pushNotification({
          targetUserId: targetPost.authorId,
          type: 'post_comment',
          detail: `${currentUser.name}: "${text.slice(0, 60)}"`,
          isAdminBroadcast: false,
          relatedPostId: postId,
          relatedCommentId: newComment.id
        });
      }
    },
    [currentUser, posts, pushNotification]
  );

  // Tự xoá bình luận của chính mình (mọi user) & toàn quyền xoá bình luận cộng đồng (từ Phó Admin trở lên)
  const handleDeleteComment = useCallback(
    async (postId, commentId) => {
      if (!currentUser || !postId || !commentId) return;
      const targetPost = (postsRef.current || []).find((p) => p.id === postId);
      if (!targetPost) return;
      const prevComments = Array.isArray(targetPost.comments) ? targetPost.comments : [];
      const targetComment = prevComments.find((c) => c && c.id === commentId);
      if (!targetComment) return;

      const isAdminOrDeputy = isAnyAdminRole(getEffectiveSystemRole(currentUser));
      const isCommentOwner =
        (Boolean(targetComment.authorId) && targetComment.authorId === currentUser.id) ||
        (Boolean(targetComment.authorUsername) &&
          Boolean(currentUser.username) &&
          targetComment.authorUsername.toLowerCase() === currentUser.username.toLowerCase());

      if (!isAdminOrDeputy && !isCommentOwner) {
        showToast('Bạn không có quyền xóa bình luận này.');
        return;
      }

      const nextComments = prevComments.filter((c) => c && c.id !== commentId);

      olderPostsRef.current = olderPostsRef.current.map((p) =>
        p.id === postId ? { ...p, comments: nextComments } : p
      );
      setPosts((prev) =>
        prev.map((p) => (p.id === postId ? { ...p, comments: nextComments } : p))
      );

      if (isFirebaseConfigured) {
        try {
          await deleteCommentFromFirestore(postId, nextComments);
        } catch (err) {
          console.error('[Firestore] deleteComment:', err);
          olderPostsRef.current = olderPostsRef.current.map((p) =>
            p.id === postId ? { ...p, comments: prevComments } : p
          );
          setPosts((prev) =>
            prev.map((p) => (p.id === postId ? { ...p, comments: prevComments } : p))
          );
          showToast('Không thể xóa bình luận lúc này. Vui lòng thử lại.');
          return;
        }
      }
      showToast('✓ Đã xóa bình luận.');
    },
    [currentUser, showToast]
  );

  // --- VOCABULARY HANDLERS ---
  const handleAddVocabTopic = useCallback(
    ({ name, description, icon, colorKey }) => {
      const id = 'topic_custom_' + Date.now();
      setVocabTopics((prev) => [...prev, { id, name, description, icon, colorKey, isSystem: false }]);
      showToast(`✓ ${name}`);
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
      showToast('✓');
    },
    [showToast]
  );

  const handleSaveVocab = useCallback(
    (item) => {
      if (vocabList.some((v) => v.word === item.word)) return;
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
      showToast(`✓ ${item.word}`);
    },
    [vocabList, showToast]
  );

  const handleDeleteVocab = useCallback((vid) => {
    setVocabList((prev) => prev.filter((item) => item.id !== vid));
  }, []);

  // --- GIA SƯ NGỌC LÂM (Trong tab Nhóm — dành cho Super Admin & Phó Super Admin) ---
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
          text: `[${modeToUse === 'grammar' ? t.ai.grammarMode : t.ai.vocabMode}] ${cleanQuery}`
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
                meaning: 'Gia sư Ngọc Lâm',
                level: modeToUse === 'grammar' ? 'Ngữ pháp' : 'Từ vựng',
                topicId: 'topic_jlpt_advanced',
                example: ''
              }
            }
          ]);
          setAiLoading(false);
          return;
        }
      } catch {}

      setTimeout(() => {
        const localHit = lookupLocalDictionary(cleanQuery, modeToUse);
        setAiMessages((prev) => [
          ...prev,
          {
            id: 'ai_' + Date.now(),
            sender: 'ai',
            text: localHit
              ? localHit.text
              : `"${cleanQuery}" — GEMINI_API_KEY not configured on Vercel.`,
            vocabSuggestion: localHit?.vocabSuggestion || null
          }
        ]);
        setAiLoading(false);
      }, 300);
    },
    [aiLoading, t.ai.grammarMode, t.ai.vocabMode]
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
      setActiveTab('lessons');
      if (currentUser && isSuperOrDeputy(currentUser.systemRole)) {
        lookupWithDictionary(promptText, 'vocab');
      } else {
        showToast(t.groups.comingSoonTitle);
      }
    },
    [currentUser, lookupWithDictionary, showToast, t.groups.comingSoonTitle]
  );

  // --- ADMIN & 4-TIER RBAC HANDLERS (SYNCED TO FIRESTORE) ---
  const handleCreateClass = useCallback(
    async (newClass) => {
      if (!currentUser || !isAnyAdminRole(currentUser.systemRole)) return;
      setClasses((prev) => [newClass, ...prev]);
      await saveClassToFirestore(newClass);
      showToast(`✓ ${newClass.code}`);
    },
    [currentUser, showToast]
  );

  const handleUpdateClass = useCallback(
    async (updatedClass) => {
      if (!currentUser || !updatedClass?.id) return;
      const effectiveRole = getEffectiveSystemRole(currentUser);
      if (!isSuperOrDeputy(effectiveRole)) return;
      setClasses((prev) =>
        prev.map((c) => (c.id === updatedClass.id ? { ...c, ...updatedClass } : c))
      );
      await saveClassToFirestore(updatedClass);
      showToast(`✓ Đã cập nhật lớp ${updatedClass.code}`);
    },
    [currentUser, showToast]
  );

  // Admin không có quyền xoá các lớp học (chỉ Phó Super Admin và Super Admin mới có quyền xoá lớp)
  const handleDeleteClass = useCallback(
    async (classId) => {
      if (!currentUser) return;
      const effectiveRole = getEffectiveSystemRole(currentUser);
      if (!isSuperOrDeputy(effectiveRole)) return;
      setClasses((prev) => prev.filter((c) => c.id !== classId));
      await deleteClassFromFirestore(classId);
      showToast('✓ ' + t.common.delete);
    },
    [currentUser, showToast, t.common.delete]
  );

  const handleSaveAttendanceForms = useCallback(
    async (nextForms, toastText = '✓ Đã cập nhật mục Điểm danh!') => {
      if (!currentUser) return false;
      const effectiveRole = getEffectiveSystemRole(currentUser);
      if (!isSuperOrDeputy(effectiveRole)) return false;
      const safeList = Array.isArray(nextForms) ? nextForms : [];
      setAttendanceForms(safeList);
      if (isFirebaseConfigured) {
        const ok = await saveAttendanceFormsToFirestore(safeList);
        showToast(ok ? toastText : 'Đã lưu tạm trên máy (chưa đồng bộ được lên đám mây — hãy kiểm tra mạng).');
        return ok;
      }
      showToast(toastText);
      return true;
    },
    [currentUser, showToast]
  );

  const handleSaveClassBulletins = useCallback(
    async (nextBulletins, toastText = '✓ Đã cập nhật Bảng Tin Lớp Học!') => {
      if (!currentUser) return false;
      const effectiveRole = getEffectiveSystemRole(currentUser);
      if (!isSuperOrDeputy(effectiveRole)) return false;
      const safeList = Array.isArray(nextBulletins) ? nextBulletins : [];
      setClassBulletins(safeList);
      if (isFirebaseConfigured) {
        const ok = await saveClassBulletinsToFirestore(safeList);
        showToast(ok ? toastText : 'Đã lưu tạm trên máy (chưa đồng bộ được lên đám mây — hãy kiểm tra mạng).');
        return ok;
      }
      showToast(toastText);
      return true;
    },
    [currentUser, showToast]
  );

  // Giáo viên thiện nguyện xin "Cấp quyền vào phòng học" (tối đa 1 lớp trên toàn hệ thống)
  const handleRequestClassroomAccess = useCallback(
    async (targetClass = null, previousClass = null) => {
      if (!currentUser || currentUser.memberType !== 'teacher') return;

      // Nếu trước đó giáo viên đã được cấp quyền / ở trong một lớp cũ -> xoá khỏi lớp cũ trước
      if (previousClass && previousClass.id) {
        const updatedClasses = classes.map((c) => {
          if (c.id !== previousClass.id) return c;
          const nextTeachers = (c.teacherIds || []).filter((id) => id !== currentUser.id);
          return { ...c, teacherIds: nextTeachers };
        });
        setClasses(updatedClasses);
        const changedOld = updatedClasses.find((c) => c.id === previousClass.id);
        if (changedOld) {
          await saveClassToFirestore(changedOld);
        }
      }

      const reqObj = {
        status: 'pending',
        classId: targetClass?.id || '',
        classCode: targetClass?.code || '',
        classTitle: targetClass?.title || '',
        requestedAt: Date.now()
      };

      const userPatch = {
        classroomAccessApproved: false,
        approvedClassroomId: '',
        approvedClassroomName: '',
        classroomAccessRequest: reqObj
      };

      setUsers((prev) =>
        prev.map((u) => (u.id === currentUser.id ? { ...u, ...userPatch } : u))
      );
      const savedOk = await updateUserInFirestore(currentUser.id, userPatch, { ...currentUser, ...userPatch });

      const classLabel = targetClass ? ` (${targetClass.code} - ${targetClass.title})` : '';
      const cloudAdmins = await fetchAdminUsersFromFirestore({ includeRegularAdmin: false });
      const adminMap = new Map();
      (users || []).filter((u) => isSuperOrDeputy(u.systemRole)).forEach((a) => adminMap.set(a.id, a));
      (cloudAdmins || []).forEach((a) => adminMap.set(a.id, a));
      Array.from(adminMap.values()).forEach((adminUser) => {
        pushNotification({
          targetUserId: adminUser.id,
          type: 'classroom_access_request',
          detail: `${currentUser.name} (@${currentUser.username}) đã gửi yêu cầu xin cấp quyền vào phòng học${classLabel}.`,
          isAdminBroadcast: false,
          relatedUserId: currentUser.id,
          relatedClassId: targetClass?.id || '',
          relatedClassCode: targetClass?.code || ''
        });
      });
      showToast(
        savedOk || !isFirebaseConfigured
          ? '✓ Đã gửi yêu cầu chờ Admin duyệt'
          : 'Đã lưu tạm yêu cầu (chưa đồng bộ được lên đám mây — hãy kiểm tra mạng và gửi lại).'
      );
    },
    [currentUser, classes, users, pushNotification, showToast]
  );

  // Chỉ Phó Super Admin và Super Admin có quyền "Cấp quyền vào phòng học" cho Giáo viên thiện nguyện (tối đa 1 lớp)
  const handleToggleClassroomAccess = useCallback(
    async (targetUid, explicitClassId = '') => {
      if (!currentUser) return;
      const effectiveRole = getEffectiveSystemRole(currentUser);
      if (!isSuperOrDeputy(effectiveRole)) return;
      const target = users.find((u) => u.id === targetUid);
      if (!target) return;

      const nextApproved = explicitClassId ? true : !target.classroomAccessApproved;
      const requestedClassId = explicitClassId || target.classroomAccessRequest?.classId || target.approvedClassroomId || '';
      const targetClassObj = requestedClassId ? classes.find((c) => c.id === requestedClassId) : null;

      const nextReq = nextApproved
        ? {
            status: 'approved',
            classId: targetClassObj?.id || requestedClassId,
            classCode: targetClassObj?.code || target.classroomAccessRequest?.classCode || '',
            classTitle: targetClassObj?.title || target.classroomAccessRequest?.classTitle || '',
            reviewedAt: Date.now(),
            reviewedBy: currentUser.name
          }
        : null;

      const userPatch = {
        classroomAccessApproved: nextApproved,
        approvedClassroomId: nextApproved ? (targetClassObj?.id || requestedClassId) : '',
        approvedClassroomName: nextApproved
          ? (targetClassObj ? `${targetClassObj.code} - ${targetClassObj.title}` : (target.classroomAccessRequest?.classTitle || ''))
          : '',
        classroomAccessRequest: nextReq
      };

      setUsers((prev) =>
        prev.map((u) => (u.id === targetUid ? { ...u, ...userPatch } : u))
      );
      await updateUserInFirestore(targetUid, userPatch, { ...target, ...userPatch });

      // Đồng bộ danh sách giáo viên — CHỈ ghi Firestore các lớp thực sự thay đổi (tránh ghi đè toàn bộ lớp)
      if (targetClassObj) {
        const modifiedClasses = [];
        const syncedClasses = classes.map((c) => {
          const prevTeachers = Array.isArray(c.teacherIds) ? c.teacherIds : [];
          const hadTeacher = prevTeachers.includes(targetUid);
          const shouldHave = nextApproved && c.id === targetClassObj.id;
          if (hadTeacher === shouldHave) return c;
          const nextTeachers = shouldHave
            ? [...prevTeachers.filter((id) => id !== targetUid), targetUid]
            : prevTeachers.filter((id) => id !== targetUid);
          const updatedCls = { ...c, teacherIds: nextTeachers };
          modifiedClasses.push(updatedCls);
          return updatedCls;
        });
        setClasses(syncedClasses);
        if (modifiedClasses.length > 0) {
          await Promise.allSettled(modifiedClasses.map((c) => saveClassToFirestore(c)));
        }
      }

      if (nextApproved) {
        pushNotification({
          targetUserId: targetUid,
          type: 'classroom_access_result',
          detail: `Yêu cầu quyền vào phòng học của bạn đã được ${currentUser.name} phê duyệt!`,
          isAdminBroadcast: false,
          relatedClassId: targetClassObj?.id || requestedClassId || '',
          relatedClassCode: targetClassObj?.code || ''
        });
      }
      showToast(
        nextApproved
          ? `✓ Đã cấp quyền vào phòng học cho ${target.name}!`
          : `Đã thu hồi quyền vào phòng học của ${target.name}.`
      );
    },
    [currentUser, users, classes, pushNotification, showToast]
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
        if (targetClass && targetClass[field].includes(userId)) return;
      }

      const targetClassObj = classes.find((c) => c.id === classId);
      if (targetClassObj) {
        const field = roleInClass === 'teacher' ? 'teacherIds' : 'studentIds';
        const prevList = Array.isArray(targetClassObj[field]) ? targetClassObj[field] : [];
        const exists = prevList.includes(userId);
        const updatedClassObj = {
          ...targetClassObj,
          [field]: exists ? prevList.filter((id) => id !== userId) : [...prevList, userId]
        };
        setClasses((prev) => prev.map((cls) => (cls.id === classId ? updatedClassObj : cls)));
        saveClassToFirestore(updatedClassObj);

        // Đồng bộ trạng thái classroomAccessApproved khi Admin thêm/gỡ Giáo viên thiện nguyện khỏi lớp
        if (roleInClass === 'teacher' && targetUser && targetUser.memberType === 'teacher') {
          if (!exists) {
            const teacherPatch = {
              classroomAccessApproved: true,
              approvedClassroomId: targetClassObj.id,
              approvedClassroomName: `${targetClassObj.code} - ${targetClassObj.title}`,
              classroomAccessRequest: {
                status: 'approved',
                classId: targetClassObj.id,
                classCode: targetClassObj.code || '',
                classTitle: targetClassObj.title || '',
                reviewedAt: Date.now(),
                reviewedBy: currentUser.name
              }
            };
            setUsers((prev) => prev.map((u) => (u.id === userId ? { ...u, ...teacherPatch } : u)));
            updateUserInFirestore(userId, teacherPatch, { ...targetUser, ...teacherPatch });
          } else if (targetUser.approvedClassroomId === classId) {
            const revokePatch = {
              classroomAccessApproved: false,
              approvedClassroomId: '',
              approvedClassroomName: '',
              classroomAccessRequest: null
            };
            setUsers((prev) => prev.map((u) => (u.id === userId ? { ...u, ...revokePatch } : u)));
            updateUserInFirestore(userId, revokePatch, { ...targetUser, ...revokePatch });
          }
        }
      }
      showToast('✓');
    },
    [currentUser, users, classes, showToast]
  );

  const handleAdminEditUser = useCallback(
    async (targetUid, patch) => {
      if (!currentUser) return;
      const effectiveRole = getEffectiveSystemRole(currentUser);
      if (!isSuperOrDeputy(effectiveRole)) return;
      const target = users.find((u) => u.id === targetUid);
      if (!target) return;
      if (isPrimarySuperAdmin(target) && !isPrimarySuperAdmin(currentUser)) return;
      if (
        effectiveRole === SYSTEM_ROLES.DEPUTY_SUPER_ADMIN &&
        isSuperOrDeputy(target.systemRole)
      ) {
        return;
      }
      const stamped = { ...patch, profileUpdatedAt: Date.now() };
      const updatedUser = { ...target, ...stamped };
      profileMapRef.current = {
        ...profileMapRef.current,
        [targetUid]: {
          userId: targetUid,
          username: updatedUser.username || '',
          name: updatedUser.name || '',
          gender: updatedUser.gender || 'Khác',
          bio: updatedUser.bio || '',
          studyGoal: updatedUser.studyGoal || '',
          profileUpdatedAt: stamped.profileUpdatedAt
        }
      };
      setUsers((prev) => prev.map((u) => (u.id === targetUid ? updatedUser : u)));
      await persistProfilePermanently(updatedUser, stamped);
      showToast(`✓ ${updatedUser.name}`);
    },
    [currentUser, users, showToast]
  );

  const handleUpdateSystemRole = useCallback(
    (targetUid, nextRole) => {
      if (!currentUser) return;
      const effectiveRole = getEffectiveSystemRole(currentUser);
      if (!isSuperOrDeputy(effectiveRole)) return;
      const target = users.find((u) => u.id === targetUid);
      if (!target) return;
      if (isPrimarySuperAdmin(target)) return;

      // Phó Super Admin (và Super Admin được thăng chức từ Phó Super Admin) không thể thay đổi quyền của nhau
      // và không thể nâng tài khoản khác lên Super Admin
      if (effectiveRole === SYSTEM_ROLES.DEPUTY_SUPER_ADMIN) {
        if (isSuperOrDeputy(target.systemRole) || nextRole === SYSTEM_ROLES.SUPER_ADMIN) return;
      }

      const activeSuperCount = users.filter(
        (u) => u.systemRole === SYSTEM_ROLES.SUPER_ADMIN && u.accessStatus !== 'revoked'
      ).length;
      if (
        target.systemRole === SYSTEM_ROLES.SUPER_ADMIN &&
        nextRole !== SYSTEM_ROLES.SUPER_ADMIN &&
        activeSuperCount <= 1
      ) {
        return;
      }

      setUsers((prev) => prev.map((u) => (u.id === targetUid ? { ...u, systemRole: nextRole } : u)));
      updateUserInFirestore(targetUid, { systemRole: nextRole }, { ...target, systemRole: nextRole });
      showToast(`✓ ${target.name} → ${ROLE_META[nextRole]?.label}`);
    },
    [currentUser, users, showToast]
  );

  // --- DOCUMENT VAULT HANDLERS (KHO TÀI LIỆU KIỂU GOOGLE DRIVE) ---
  const handleToggleVaultPermission = useCallback(
    (targetUid) => {
      if (!currentUser || !isAnyAdminRole(currentUser.systemRole)) {
        showToast('Chỉ Super Admin, Phó Super Admin hoặc Admin mới có quyền cấp quyền Kho tài liệu!');
        return;
      }
      const target = users.find((u) => u.id === targetUid);
      if (!target) return;
      const nextApproved = !target.docVaultApproved;
      setUsers((prev) =>
        prev.map((u) => (u.id === targetUid ? { ...u, docVaultApproved: nextApproved } : u))
      );
      updateUserInFirestore(targetUid, { docVaultApproved: nextApproved }, { ...target, docVaultApproved: nextApproved });
      showToast(
        nextApproved
          ? `Đã cấp quyền tải lên / tải về Kho tài liệu cho ${target.name}!`
          : `Đã thu hồi quyền tải lên / tải về Kho tài liệu của ${target.name}.`
      );
    },
    [currentUser, users, showToast]
  );

  const handleCreateVaultFolder = useCallback(
    async (folder) => {
      if (!currentUser || !canUserTransferVaultFiles(currentUser)) {
        showToast('Bạn chưa được cấp quyền tạo thư mục trong Kho tài liệu.');
        return;
      }
      setVaultFolders((prev) => [...prev, folder]);
      await saveVaultFolderToFirestore(folder);
      showToast(`Đã tạo thư mục "${folder.name}"!`);
    },
    [currentUser, showToast]
  );

  const handleDeleteVaultFolder = useCallback(
    async (folderId) => {
      if (!currentUser || !isAnyAdminRole(currentUser.systemRole)) return;
      setVaultFolders((prev) => prev.filter((f) => f.id !== folderId || f.isDefault));
      await deleteVaultFolderFromFirestore(folderId);
      showToast('Đã xóa thư mục.');
    },
    [currentUser, showToast]
  );

  const handleUploadVaultFile = useCallback(
    async (fileDoc) => {
      if (!currentUser || !canUserTransferVaultFiles(currentUser)) {
        showToast('Bạn chưa được cấp quyền tải tài liệu lên Kho tài liệu.');
        return false;
      }
      setVaultFiles((prev) => [fileDoc, ...prev]);
      const ok = await saveVaultFileToFirestore(fileDoc);
      showToast(ok ? `Đã tải "${fileDoc.name}" lên Kho tài liệu!` : `Đã lưu "${fileDoc.name}" trên thiết bị.`);
      return ok;
    },
    [currentUser, showToast]
  );

  // Chỉnh sửa tài liệu trong Kho tài liệu (CHỈ Phó Super Admin & Super Admin)
  const handleUpdateVaultFile = useCallback(
    async (updatedDoc) => {
      if (!currentUser || !updatedDoc?.id) return false;
      if (!isSuperOrDeputy(getEffectiveSystemRole(currentUser))) {
        showToast('Chỉ Phó Super Admin và Super Admin mới có quyền chỉnh sửa tài liệu.');
        return false;
      }
      const existing = (vaultFilesRef.current || []).find((f) => f.id === updatedDoc.id) || updatedDoc;
      const mergedDoc = { ...existing, ...updatedDoc };
      olderVaultFilesRef.current = olderVaultFilesRef.current.map((f) =>
        f.id === mergedDoc.id ? mergedDoc : f
      );
      setVaultFiles((prev) => prev.map((f) => (f.id === mergedDoc.id ? mergedDoc : f)));
      const ok = await saveVaultFileToFirestore(mergedDoc);
      showToast(ok ? `✓ Đã cập nhật tài liệu "${mergedDoc.name}"!` : `✓ Đã lưu chỉnh sửa "${mergedDoc.name}" trên thiết bị.`);
      return ok;
    },
    [currentUser, showToast]
  );

  const handleDeleteVaultFile = useCallback(
    async (fileId) => {
      if (!currentUser || !fileId) return;
      const target = (vaultFilesRef.current || []).find((f) => f.id === fileId);
      if (!target) return;
      if (!isAnyAdminRole(currentUser.systemRole) && target.uploaderId !== currentUser.id) return;
      olderVaultFilesRef.current = olderVaultFilesRef.current.filter((f) => f.id !== fileId);
      setVaultFiles((prev) => prev.filter((f) => f.id !== fileId));
      await deleteVaultFileFromFirestore(fileId);
      showToast('Đã xóa tài liệu khỏi Kho tài liệu.');
    },
    [currentUser, showToast]
  );

  // Chia sẻ / Huỷ chia sẻ tài liệu giữa Kho tài liệu và thư mục 📒 Tài liệu học tập của tab Phúc lợi (CHỈ Phó Super Admin & Super Admin)
  const handleShareVaultFileToWelfare = useCallback(
    async (fileId) => {
      if (!currentUser || !fileId) return;
      if (!isSuperOrDeputy(getEffectiveSystemRole(currentUser))) {
        showToast('Chỉ Phó Super Admin và Super Admin mới có quyền chia sẻ hoặc huỷ chia sẻ tài liệu.');
        return;
      }
      const target = (vaultFilesRef.current || []).find((f) => f.id === fileId);
      if (!target) return;
      const nextShared = !Boolean(target.sharedToWelfare);
      const updatedDoc = {
        ...target,
        sharedToWelfare: nextShared,
        sharedToWelfareAt: nextShared ? Date.now() : 0,
        sharedToWelfareBy: nextShared ? currentUser.name : ''
      };
      olderVaultFilesRef.current = olderVaultFilesRef.current.map((f) =>
        f.id === fileId ? updatedDoc : f
      );
      setVaultFiles((prev) => prev.map((f) => (f.id === fileId ? updatedDoc : f)));
      await saveVaultFileToFirestore(updatedDoc);
      showToast(
        nextShared
          ? `📒 Đã chia sẻ "${target.name}" vào mục Tài liệu học tập (Tab Tài liệu / Từ vựng)!`
          : `✓ Đã huỷ chia sẻ "${target.name}" khỏi mục Tài liệu học tập.`
      );
    },
    [currentUser, showToast]
  );

  // Cập nhật điểm tích lũy Quiz theo chủ đề & đồng bộ Bảng xếp hạng 👑
  const handleCommitQuizResult = useCallback(
    async (collectionId, nextCollectionRecord) => {
      if (!currentUser || !collectionId || !nextCollectionRecord) return;
      const nextUserMap = {
        ...(quizProgressByUser[currentUser.id] || {}),
        [collectionId]: nextCollectionRecord
      };
      setQuizProgressByUser((prev) => ({
        ...prev,
        [currentUser.id]: nextUserMap
      }));
      await saveUserQuizProgressToFirestore(currentUser.id, nextUserMap);
    },
    [currentUser, quizProgressByUser]
  );

  const handleRequestVaultAccess = useCallback(async () => {
    if (!currentUser) return;
    const reqObj = { status: 'pending', requestedAt: Date.now() };
    setUsers((prev) =>
      prev.map((u) => (u.id === currentUser.id ? { ...u, vaultAccessRequest: reqObj } : u))
    );
    await updateUserInFirestore(
      currentUser.id,
      { vaultAccessRequest: reqObj },
      { ...currentUser, vaultAccessRequest: reqObj }
    );
    const cloudAdmins = await fetchAdminUsersFromFirestore({ includeRegularAdmin: true });
    const adminMap = new Map();
    (users || [])
      .filter(
        (u) =>
          u.systemRole === SYSTEM_ROLES.ADMIN ||
          u.systemRole === SYSTEM_ROLES.DEPUTY_SUPER_ADMIN ||
          u.systemRole === SYSTEM_ROLES.SUPER_ADMIN
      )
      .forEach((a) => adminMap.set(a.id, a));
    (cloudAdmins || []).forEach((a) => adminMap.set(a.id, a));
    Array.from(adminMap.values()).forEach((adminUser) => {
      pushNotification({
        targetUserId: adminUser.id,
        type: 'vault_request',
        detail: `${currentUser.name} (@${currentUser.username}) đã gửi yêu cầu quyền truy cập đầy đủ Kho tài liệu.`,
        isAdminBroadcast: false,
        relatedUserId: currentUser.id
      });
    });
    showToast('Đã gửi yêu cầu quyền truy cập đầy đủ tới Admin / Phó Super Admin / Super Admin!');
  }, [currentUser, users, pushNotification, showToast]);

  const handleRespondVaultRequest = useCallback(
    (targetUid, approve) => {
      const canApproveVault =
        currentUser &&
        (currentUser.systemRole === SYSTEM_ROLES.ADMIN ||
          currentUser.systemRole === SYSTEM_ROLES.DEPUTY_SUPER_ADMIN ||
          currentUser.systemRole === SYSTEM_ROLES.SUPER_ADMIN);
      if (!canApproveVault) {
        showToast('Chỉ tài khoản từ Admin trở lên mới có quyền duyệt yêu cầu này!');
        return;
      }
      const target = users.find((u) => u.id === targetUid);
      if (!target) return;
      const nextReq = {
        status: approve ? 'approved' : 'rejected',
        reviewedAt: Date.now(),
        reviewedBy: currentUser.name
      };
      const nextApproved = approve ? true : Boolean(target.docVaultApproved);
      setUsers((prev) =>
        prev.map((u) =>
          u.id === targetUid
            ? { ...u, docVaultApproved: nextApproved, vaultAccessRequest: nextReq }
            : u
        )
      );
      updateUserInFirestore(
        targetUid,
        { docVaultApproved: nextApproved, vaultAccessRequest: nextReq },
        { ...target, docVaultApproved: nextApproved, vaultAccessRequest: nextReq }
      );
      pushNotification({
        targetUserId: targetUid,
        type: 'vault_request_result',
        detail: approve
          ? `Yêu cầu quyền truy cập đầy đủ Kho tài liệu của bạn đã được ${currentUser.name} phê duyệt!`
          : `Yêu cầu quyền truy cập đầy đủ Kho tài liệu của bạn chưa được phê duyệt.`,
        isAdminBroadcast: false
      });
      showToast(approve ? `Đã duyệt quyền truy cập đầy đủ cho ${target.name}!` : `Đã từ chối yêu cầu của ${target.name}.`);
    },
    [currentUser, users, pushNotification, showToast]
  );

  const handleToggleLessonAccess = useCallback(
    (targetUid) => {
      if (!currentUser || !isSuperOrDeputy(currentUser.systemRole)) return;
      const target = users.find((u) => u.id === targetUid);
      if (!target) return;
      const nextApproved = !target.lessonAccessApproved;
      setUsers((prev) =>
        prev.map((u) => (u.id === targetUid ? { ...u, lessonAccessApproved: nextApproved } : u))
      );
      updateUserInFirestore(targetUid, { lessonAccessApproved: nextApproved }, { ...target, lessonAccessApproved: nextApproved });
      showToast('✓');
    },
    [currentUser, users, showToast]
  );

  const handleToggleUserAccess = useCallback(
    (targetUid) => {
      if (!currentUser) return;
      const effectiveRole = getEffectiveSystemRole(currentUser);
      if (!isSuperOrDeputy(effectiveRole)) return;
      const target = users.find((u) => u.id === targetUid);
      if (!target || target.id === currentUser.id || isPrimarySuperAdmin(target)) return;
      if (
        effectiveRole === SYSTEM_ROLES.DEPUTY_SUPER_ADMIN &&
        isSuperOrDeputy(target.systemRole)
      ) {
        return;
      }
      const activeSuperCount = users.filter(
        (u) => u.systemRole === SYSTEM_ROLES.SUPER_ADMIN && u.accessStatus !== 'revoked'
      ).length;
      if (target.systemRole === SYSTEM_ROLES.SUPER_ADMIN && activeSuperCount <= 1) return;

      const nextStatus = target.accessStatus === 'revoked' ? 'active' : 'revoked';
      const patch = {
        accessStatus: nextStatus,
        isOnline: nextStatus === 'revoked' ? false : target.isOnline
      };
      setUsers((prev) => prev.map((u) => (u.id === targetUid ? { ...u, ...patch } : u)));
      updateUserInFirestore(targetUid, patch, { ...target, ...patch });
      showToast('✓');
    },
    [currentUser, users, showToast]
  );

  // Đặt lại mật khẩu cho user (♻️) — Chỉ Super Admin & Phó Super Admin
  const handleAdminResetPassword = useCallback(
    async (targetUid, newPlainPassword) => {
      if (!currentUser) return;
      const effectiveRole = getEffectiveSystemRole(currentUser);
      if (!isSuperOrDeputy(effectiveRole)) return;
      const target = users.find((u) => u.id === targetUid);
      if (!target || target.id === currentUser.id) return;
      if (isPrimarySuperAdmin(target) && !isPrimarySuperAdmin(currentUser)) return;
      if (
        effectiveRole === SYSTEM_ROLES.DEPUTY_SUPER_ADMIN &&
        isSuperOrDeputy(target.systemRole)
      ) {
        return;
      }

      const cleanedPwd = String(newPlainPassword || '123456').trim();
      if (cleanedPwd.length < 6) return;

      const passwordHash = await hashPassword(cleanedPwd);
      const nowMs = Date.now();
      const patch = {
        passwordHash,
        fallbackPlainB64: '',
        passwordUpdatedAt: nowMs,
        profileUpdatedAt: nowMs
      };
      const updatedUser = { ...target, ...patch };
      setUsers((prev) => prev.map((u) => (u.id === targetUid ? updatedUser : u)));
      await persistProfilePermanently(updatedUser, patch);
      showToast(`♻️ Đã đặt lại mật khẩu cho ${target.name} (@${target.username})!`);
    },
    [currentUser, users, showToast]
  );

  // Xóa tài khoản user khỏi hệ thống (🗑️) — Chỉ Super Admin chính & Phó Admin
  const handleAdminDeleteUser = useCallback(
    async (targetUid) => {
      if (!currentUser) return;
      const isTrueSuper = isPrimarySuperAdmin(currentUser);
      const isDeputyAdminRole = getEffectiveSystemRole(currentUser) === SYSTEM_ROLES.DEPUTY_ADMIN;
      if (!isTrueSuper && !isDeputyAdminRole) return;

      const target = users.find((u) => u.id === targetUid);
      if (!target || target.id === currentUser.id || isPrimarySuperAdmin(target)) return;
      if (isDeputyAdminRole && target.systemRole !== SYSTEM_ROLES.NORMAL_USER) return;

      const targetUsername = (target.username || '').toLowerCase();
      if (targetUsername) {
        const prevDeleted = loadLocalState('nt_deleted_users_v1', []);
        const nextDeleted = Array.from(new Set([...(Array.isArray(prevDeleted) ? prevDeleted : []), targetUsername]));
        saveLocalState('nt_deleted_users_v1', nextDeleted);
      }
      const remainingUsers = users.filter((u) => u.id !== targetUid);
      setUsers(remainingUsers);
      try {
        saveLocalState(
          'nt_users_v8',
          remainingUsers.map((u) => (u.avatarUrl ? { ...u, avatarUrl: '' } : u))
        );
      } catch {}

      setPosts((prev) =>
        prev.filter(
          (p) =>
            p.authorId !== targetUid &&
            (!targetUsername || (p.authorUsername || '').toLowerCase() !== targetUsername)
        )
      );
      setFriendRequests((prev) =>
        prev.filter((fr) => fr.fromId !== targetUid && fr.toId !== targetUid)
      );
      setQuizProgressByUser((prev) => {
        if (!prev || !prev[targetUid]) return prev;
        const next = { ...prev };
        delete next[targetUid];
        return next;
      });

      const changedClasses = [];
      setClasses((prev) =>
        prev.map((c) => {
          const hadT = (c.teacherIds || []).includes(targetUid);
          const hadS = (c.studentIds || []).includes(targetUid);
          if (!hadT && !hadS) return c;
          const updatedCls = {
            ...c,
            teacherIds: (c.teacherIds || []).filter((id) => id !== targetUid),
            studentIds: (c.studentIds || []).filter((id) => id !== targetUid)
          };
          changedClasses.push(updatedCls);
          return updatedCls;
        })
      );

      const changedGroups = [];
      setGroups((prev) =>
        prev.map((g) => {
          const inM = (g.memberIds || []).includes(targetUid);
          const inP = (g.pendingRequestIds || []).includes(targetUid);
          const inI = (g.invitedUserIds || []).includes(targetUid);
          if (!inM && !inP && !inI) return g;
          const updatedGrp = {
            ...g,
            memberIds: (g.memberIds || []).filter((id) => id !== targetUid),
            pendingRequestIds: (g.pendingRequestIds || []).filter((id) => id !== targetUid),
            invitedUserIds: (g.invitedUserIds || []).filter((id) => id !== targetUid)
          };
          changedGroups.push(updatedGrp);
          return updatedGrp;
        })
      );

      if (profileMapRef.current && profileMapRef.current[targetUid]) {
        const nextProfiles = { ...profileMapRef.current };
        delete nextProfiles[targetUid];
        profileMapRef.current = nextProfiles;
      }
      if (avatarMapRef.current && avatarMapRef.current[targetUid]) {
        const nextAvatars = { ...avatarMapRef.current };
        delete nextAvatars[targetUid];
        avatarMapRef.current = nextAvatars;
      }
      await Promise.allSettled([
        deleteUserFromFirestore(targetUid),
        deleteAllPostsByAuthorInFirestore(targetUid, target.username || ''),
        ...changedClasses.map((c) => saveClassToFirestore(c)),
        ...changedGroups.map((g) => saveGroupToFirestore(g))
      ]);
      showToast(`🗑️ Đã xóa tài khoản ${target.name} (@${target.username}) và toàn bộ bài đăng liên quan khỏi hệ thống.`);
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
      showToast('✓');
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
      saveReportToFirestore(newReport);
      showToast('✓');
    },
    [currentUser, showToast]
  );

  const handleUpdateReportStatus = useCallback(
    (reportId, status, adminNote) => {
      const existingRep = reports.find((r) => r.id === reportId);
      setReports((prev) =>
        prev.map((r) => (r.id === reportId ? { ...r, status, adminNote } : r))
      );
      if (existingRep) {
        saveReportToFirestore({ ...existingRep, status, adminNote });
      }
      showToast('✓');
    },
    [reports, showToast]
  );

  // --- CONTACT ADMIN SUPPORT HANDLERS (NÚT ☎️ GÓC DƯỚI BÊN TRÁI) ---
  const handleSendSupportRequest = useCallback(
    async (rawContent) => {
      if (!currentUser) return;
      const trimmed = String(rawContent || '').trim();
      if (!trimmed) return;
      const nowMs = Date.now();
      const newReq = {
        id: 'sup_' + nowMs + '_' + Math.random().toString(36).slice(2, 6),
        userId: currentUser.id,
        username: currentUser.username || '',
        userName: currentUser.name || 'Thành viên',
        content: trimmed,
        status: 'pending',
        adminReply: '',
        resolvedBy: '',
        resolvedAt: 0,
        createdAt: new Date(nowMs).toISOString(),
        ts: nowMs
      };
      setSupportRequests((prev) => [newReq, ...prev]);
      await saveSupportRequestToFirestore(newReq);
      showToast(t.supportDock?.sentToast || 'Đã gửi nội dung cần hỗ trợ tới Admin!');
    },
    [currentUser, showToast, t.supportDock]
  );

  const handleResolveSupportRequest = useCallback(
    async (reqId, adminReply = '') => {
      if (!currentUser || !isAnyAdminRole(currentUser.systemRole)) return;
      const nowMs = Date.now();
      const patch = {
        status: 'resolved',
        adminReply: String(adminReply || '').trim(),
        resolvedBy: currentUser.name || 'Admin',
        resolvedAt: nowMs
      };
      setSupportRequests((prev) =>
        prev.map((item) => (item.id === reqId ? { ...item, ...patch } : item))
      );
      await updateSupportRequestInFirestore(reqId, patch);
      showToast('✓ Đã đánh dấu hoàn thành hỗ trợ.');
    },
    [currentUser, showToast]
  );

  // Xoá nội dung đã hỗ trợ khỏi hệ thống để reset mục "Liên hệ Admin" (Admin, Phó Super Admin, Super Admin)
  const handleDeleteSupportRequest = useCallback(
    async (reqId) => {
      if (!currentUser) return;
      const canDeleteSupport =
        currentUser.systemRole === SYSTEM_ROLES.ADMIN ||
        currentUser.systemRole === SYSTEM_ROLES.DEPUTY_SUPER_ADMIN ||
        currentUser.systemRole === SYSTEM_ROLES.SUPER_ADMIN;
      if (!canDeleteSupport) return;

      setSupportRequests((prev) => prev.filter((item) => item.id !== reqId));
      await deleteSupportRequestFromFirestore(reqId);
      showToast(t.supportDock?.deletedToast || '🗑️ Đã xoá nội dung đã hỗ trợ khỏi hệ thống.');
    },
    [currentUser, showToast, t.supportDock]
  );

  const handleSaveExamScore = useCallback((setId, score, total) => {
    setExamScores((prev) => {
      const existing = prev[setId];
      const best = existing ? Math.max(existing.best, score) : score;
      const nextScores = {
        ...prev,
        [setId]: { best, last: score, total, updatedAt: new Date().toISOString() }
      };
      if (currentUser?.id) {
        setExamScoresByUser((allPrev) => ({
          ...allPrev,
          [currentUser.id]: nextScores
        }));
        saveUserExamScoresToFirestore(currentUser.id, nextScores);
      }
      return nextScores;
    });
  }, [currentUser?.id]);

  const isAnyAdmin = !!currentUser && isAnyAdminRole(currentUser.systemRole);
  // Vai trò từ Admin trở xuống (Thành viên, Phó Admin, Admin) sẽ KHÔNG có Tab "Quản trị"
  const canSeeAdminTab = !!currentUser && isSuperOrDeputy(getEffectiveSystemRole(currentUser));
  const canCopySystemText = canSeeAdminTab;
  const userCanSeeMaterials = canUserSeeMaterialsTab(currentUser);

  // Chặn sao chép văn bản toàn hệ thống một cách im lặng cho mọi tài khoản trừ Phó Super Admin & Super Admin
  useEffect(() => {
    if (typeof document === 'undefined') return undefined;

    if (canCopySystemText) {
      document.documentElement.classList.remove('nt-copy-protected');
      document.body.classList.remove('nt-copy-protected');
      return undefined;
    }

    document.documentElement.classList.add('nt-copy-protected');
    document.body.classList.add('nt-copy-protected');

    const isEditableField = (el) => {
      if (!el || !(el instanceof HTMLElement)) return false;
      const tag = el.tagName;
      return tag === 'INPUT' || tag === 'TEXTAREA' || el.isContentEditable;
    };

    const blockCopyCut = (e) => {
      if (e.target && e.target.dataset && e.target.dataset.allowSystemCopy === 'true') {
        return;
      }
      e.preventDefault();
    };

    const blockNonEditableSelect = (e) => {
      if (!isEditableField(e.target)) {
        e.preventDefault();
      }
    };

    const blockCopyShortcuts = (e) => {
      if (!(e.ctrlKey || e.metaKey)) return;
      const key = String(e.key || '').toLowerCase();
      if (key === 'c' || key === 'x') {
        e.preventDefault();
        return;
      }
      if (key === 'a' && !isEditableField(e.target)) {
        e.preventDefault();
      }
    };

    document.addEventListener('copy', blockCopyCut, true);
    document.addEventListener('cut', blockCopyCut, true);
    document.addEventListener('contextmenu', blockNonEditableSelect, true);
    document.addEventListener('selectstart', blockNonEditableSelect, true);
    document.addEventListener('dragstart', blockNonEditableSelect, true);
    document.addEventListener('keydown', blockCopyShortcuts, true);

    return () => {
      document.documentElement.classList.remove('nt-copy-protected');
      document.body.classList.remove('nt-copy-protected');
      document.removeEventListener('copy', blockCopyCut, true);
      document.removeEventListener('cut', blockCopyCut, true);
      document.removeEventListener('contextmenu', blockNonEditableSelect, true);
      document.removeEventListener('selectstart', blockNonEditableSelect, true);
      document.removeEventListener('dragstart', blockNonEditableSelect, true);
      document.removeEventListener('keydown', blockCopyShortcuts, true);
    };
  }, [canCopySystemText]);

  useEffect(() => {
    if (currentUser && !canSeeAdminTab && activeTab === 'admin') {
      setActiveTab('feed');
    }
  }, [currentUser, canSeeAdminTab, activeTab]);

  // Tab điều hướng chính: Cộng đồng | Lớp học | Luyện đề | Bảng xếp hạng | Tài liệu (Từ vựng) | Quản trị
  const navItems = useMemo(
    () => [
      { id: 'feed', label: t.tabs.feed, icon: Users },
      { id: 'classes', label: t.tabs.classes, icon: Video },
      { id: 'welfare', label: t.tabs.welfare, icon: GraduationCap },
      { id: 'leaderboard', label: t.tabs.leaderboard || 'Bảng xếp hạng', icon: Trophy },
      {
        id: 'lessons',
        label: userCanSeeMaterials ? t.tabs.lessons : t.tabs.vocabOnly,
        icon: userCanSeeMaterials ? Lock : BookOpen
      },
      ...(canSeeAdminTab ? [{ id: 'admin', label: t.tabs.admin, icon: Shield }] : [])
    ],
    [t, canSeeAdminTab, userCanSeeMaterials]
  );

  const myReports = useMemo(
    () => (currentUser ? reports.filter((r) => r.reporterId === currentUser.id) : []),
    [reports, currentUser]
  );

  // TRANG ĐẦU TIÊN KHI KHỞI ĐỘNG APP: ĐĂNG NHẬP
  if (!currentUser) {
    return (
      <>
        <UiDomTranslator lang={lang} />
        <RubyGlobalDeduplicator />
        <PullToRefresh />
        <InAppBrowserBanner t={t} />
        <AppUpdateOverlay
          showPrompt={updater.showPrompt}
          updating={updater.updating}
          availableVersion={updater.availableVersion}
          releaseInfo={updater.availableReleaseInfo}
          onAccept={updater.applyUpdateNow}
          onDecline={updater.handleDeclineUpdate}
          onCancelUpdating={updater.cancelUpdatingAndEnter}
        />
        <AuthModal
          t={t}
          lang={lang}
          onChangeLang={setLang}
          users={users}
          onLookupUserByUsername={handleLookupUserByUsername}
          onLoginUser={handleLoginUser}
          onCreateAccount={handleCreateAccount}
          allowClose={false}
        />
      </>
    );
  }

  return (
    <div className={`min-h-dvh pb-24 md:pb-12 transition-colors duration-300 ${activeTheme.bgClass}`}>
      <UiDomTranslator lang={lang} />
      <RubyGlobalDeduplicator />
      <PullToRefresh />
      <SnowfallPresencePulse />
      <InAppBrowserBanner t={t} />

      <AppUpdateOverlay
        showPrompt={updater.showPrompt}
        updating={updater.updating}
        availableVersion={updater.availableVersion}
        releaseInfo={updater.availableReleaseInfo}
        onAccept={updater.applyUpdateNow}
        onDecline={updater.handleDeclineUpdate}
        onCancelUpdating={updater.cancelUpdatingAndEnter}
      />

      {/* Thông báo trực tiếp trên màn hình góc dưới cùng bên phải (Desktop & Điện thoại) cho cả Thông báo hệ thống và Tin nhắn */}
      {liveAlerts.length > 0 && (
        <div
          aria-live="polite"
          className="fixed right-16 sm:right-20 md:right-20 bottom-[calc(4.4rem+env(safe-area-inset-bottom,0px))] md:bottom-6 z-50 flex flex-col gap-2 w-[275px] sm:w-[320px] max-w-[calc(100vw-82px)] pointer-events-none"
        >
          {liveAlerts.map((alert) => {
            const isChat = alert.kind === 'chat';
            return (
              <div
                key={alert.id}
                className={`nt-toast-in-br pointer-events-auto rounded-2xl shadow-2xl border p-3 flex items-start gap-2.5 transition ${
                  isChat
                    ? 'bg-emerald-100 text-emerald-950 border-emerald-300'
                    : alert.isAdminBroadcast
                      ? 'bg-rose-700 text-white border-rose-500'
                      : 'bg-slate-900 text-white border-slate-700'
                }`}
              >
                <button
                  type="button"
                  onClick={() => {
                    dismissLiveAlert(alert.id);
                    if (isChat && alert.chatPeerId) {
                      handleMarkChatRead(alert.chatPeerId);
                      setDockChatPeerId(alert.chatPeerId);
                      setDockPanel('chat');
                    } else {
                      if (alert.notificationId) {
                        handleMarkOneNotificationRead(alert.notificationId);
                      }
                      setDockPanel('notifications');
                    }
                  }}
                  className="flex items-start gap-2.5 text-left min-w-0 flex-1"
                >
                  <span className="text-base leading-none shrink-0 mt-0.5" aria-hidden="true">
                    {isChat ? '💬' : '🌐'}
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="font-bold text-xs leading-snug truncate">{alert.headline}</p>
                    <p className="text-[11px] opacity-90 line-clamp-2 mt-0.5 leading-snug break-words">
                      {alert.detail}
                    </p>
                  </div>
                </button>
                <button
                  type="button"
                  onClick={() => dismissLiveAlert(alert.id)}
                  aria-label={t.common.close}
                  className={`p-0.5 rounded-lg shrink-0 transition ${
                    isChat
                      ? 'hover:bg-emerald-200/80 text-emerald-900'
                      : 'hover:bg-white/15 text-white/80'
                  }`}
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>
            );
          })}
        </div>
      )}

      {toastMsg && (
        <div className="fixed top-20 left-1/2 -translate-x-1/2 z-50 bg-slate-900 text-white text-xs font-medium px-4 py-2.5 rounded-full shadow-lg flex items-center gap-2 max-w-[92vw]">
          <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
          <span className="truncate">{toastMsg}</span>
        </div>
      )}

      {/* Header */}
      <header className={`sticky top-0 z-30 pt-safe backdrop-blur border-b transition-colors duration-300 ${activeTheme.headerClass}`}>
        <div className="max-w-5xl mx-auto px-2.5 sm:px-6 min-h-[64px] py-1 flex items-center justify-between gap-2">
          <button
            type="button"
            onClick={handleOpenAbout}
            title={t.tabs.about}
            className="flex items-center gap-2 min-w-0 text-left group rounded-xl py-0.5 pr-1 hover:opacity-90 active:scale-[0.98] transition"
          >
            <div className="flex flex-col items-center shrink-0">
              <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-xl bg-white p-0.5 border border-black/10 shadow-xs flex items-center justify-center group-hover:ring-2 group-hover:ring-rose-300 transition">
                <img src="/logo.png" alt="Logo" className="w-full h-full object-contain rounded-lg" />
              </div>
              <span className="mt-0.5 inline-flex items-center gap-1 px-1.5 py-[1px] rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 text-[9px] sm:text-[10px] font-bold leading-tight whitespace-nowrap">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                <span>on: {onlineCount}</span>
              </span>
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

          {/* 1 hàng ngang duy nhất góc phải trên cùng: Tải App | Lá cờ | Menu */}
          <div className="flex items-center gap-1 sm:gap-1.5 shrink-0">
            {!isAppInstalled && (
              <button
                type="button"
                onClick={() => setShowInstallModal(true)}
                className={`flex items-center gap-1 px-2 sm:px-2.5 py-1.5 rounded-lg border text-xs font-semibold transition whitespace-nowrap ${activeTheme.softBtnClass}`}
                title={t.installBtn}
              >
                <Smartphone className="w-3.5 h-3.5 shrink-0" />
                <span>{t.installBtn}</span>
              </button>
            )}

            <LanguageFlagSwitcher lang={lang} onChange={setLang} />

            <HeaderMenuDropdown
              t={t}
              activeTheme={activeTheme}
              currentUser={currentUser}
              pendingFriendCount={pendingFriendCount}
              unreadNotificationCount={unreadNotificationCount}
              isAppInstalled={isAppInstalled}
              hasUpdateAvailable={updater.hasUpdateAvailable}
              checkingUpdate={updater.checking}
              onOpenProfile={setProfileUser}
              onOpenFriends={() => setFriendsModalState({ open: true, chatUserId: null })}
              onOpenNotifications={() => setShowNotificationsModal(true)}
              onOpenAbout={handleOpenAbout}
              onNavigatePractice={handleNavigatePractice}
              onOpenSettings={(sec) => setSettingsModalState({ open: true, section: sec || 'theme' })}
              onOpenReport={setReportContext}
              onOpenUserGuide={() => setShowUserGuideModal(true)}
              onOpenPolicy={() => setShowPolicyReadOnly(true)}
              onOpenInstall={() => setShowInstallModal(true)}
              onOpenShareApp={() => setShowShareAppModal(true)}
              onRequestDeleteAccount={() => setShowDeleteAccountConfirm(true)}
              onRequestLogout={() => setShowLogoutConfirm(true)}
            />
          </div>
        </div>

        {/* Desktop Tab Bar */}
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
                  {item.badge > 0 && (
                    <span className="text-[10px] font-bold px-1.5 py-0.5 rounded-full bg-rose-600 text-white">
                      {item.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-5xl mx-auto px-3 sm:px-6 pt-4 sm:pt-6">
        {firebaseIsolationWarning && canSeeAdminTab && (
          <div className="mb-4 p-3 rounded-2xl bg-amber-50 border border-amber-300 text-xs text-amber-950 flex items-start gap-2.5 shadow-2xs leading-relaxed">
            <span className="text-base leading-none shrink-0" aria-hidden="true">🛡️</span>
            <p>{firebaseIsolationWarning}</p>
          </div>
        )}
        <Suspense fallback={<TabLoadingFallback label={t.common.loading} />}>
          {activeTab === 'about' && (
            <div className="space-y-3">
              <div className="max-w-3xl mx-auto">
                <button
                  type="button"
                  onClick={() => setActiveTab(previousTab === 'about' ? 'feed' : previousTab)}
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-600 hover:text-slate-900 bg-white border border-slate-200 px-3 py-1.5 rounded-xl shadow-xs transition"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  <span>{t.common.back}</span>
                </button>
              </div>
              <AboutTab t={t} activeTheme={activeTheme} onNavigateTab={setActiveTab} />
            </div>
          )}

          {activeTab === 'notifications' && (
            <NotificationsTab
              t={t}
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
              feedFocusTarget={feedFocusTarget}
              postsLoading={postsLoading}
              postsSyncError={postsSyncError}
              onRetryPostsSync={handleRetryPostsSync}
              hasMorePosts={hasMorePosts}
              loadingMorePosts={loadingMorePosts}
              onLoadMorePosts={handleLoadMorePosts}
              users={users}
              currentUser={currentUser}
              pendingFriendCount={pendingFriendCount}
              acceptedFriendIds={acceptedFriendIds}
              onAddPost={handleAddPost}
              onDeletePost={handleDeletePost}
              onTogglePinPost={handleTogglePinPost}
              onToggleReaction={handleToggleReaction}
              onAddComment={handleAddComment}
              onDeleteComment={handleDeleteComment}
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
              attendanceForms={attendanceForms}
              onSaveAttendanceForms={handleSaveAttendanceForms}
              classBulletins={classBulletins}
              onSaveClassBulletins={handleSaveClassBulletins}
              users={users}
              currentUser={currentUser}
              focusTarget={classesFocusTarget}
              onSelectTeamsClass={setTeamsModalClass}
              onUpdateClass={handleUpdateClass}
              onRequestClassroomAccess={handleRequestClassroomAccess}
              onToggleClassroomAccess={handleToggleClassroomAccess}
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
              vaultFiles={vaultFiles}
              users={users}
              currentUser={currentUser}
              quizProgressByUser={quizProgressByUser}
              onCommitQuizResult={handleCommitQuizResult}
              onViewProfile={setProfileUser}
              showToast={showToast}
            />
          )}

          {activeTab === 'leaderboard' && (
            <WelfareLeaderboardView
              users={users}
              classes={classes}
              currentUser={currentUser}
              quizProgressByUser={quizProgressByUser}
              onCommitQuizResult={handleCommitQuizResult}
              onBackToFolders={null}
              onViewProfile={setProfileUser}
            />
          )}

          {activeTab === 'lessons' && (
            <LessonsTab
              t={t}
              lessons={INITIAL_LESSONS}
              classes={classes}
              users={users}
              vaultFolders={vaultFolders}
              vaultFiles={vaultFiles}
              hasMoreVaultFiles={hasMoreVaultFiles}
              loadingMoreVaultFiles={loadingMoreVaultFiles}
              onLoadMoreVaultFiles={handleLoadMoreVaultFiles}
              vocabTopics={vocabTopics}
              vocabList={vocabList}
              currentUser={currentUser}
              onCreateVaultFolder={handleCreateVaultFolder}
              onDeleteVaultFolder={handleDeleteVaultFolder}
              onUploadVaultFile={handleUploadVaultFile}
              onUpdateVaultFile={handleUpdateVaultFile}
              onDeleteVaultFile={handleDeleteVaultFile}
              onToggleVaultPermission={handleToggleVaultPermission}
              forcedSubTab={lessonsForcedSubTab}
              onRequestVaultAccess={handleRequestVaultAccess}
              onRespondVaultRequest={handleRespondVaultRequest}
              onShareVaultFileToWelfare={handleShareVaultFileToWelfare}
              onUnshareVaultFileToWelfare={handleShareVaultFileToWelfare}
              onAddVocabTopic={handleAddVocabTopic}
              onDeleteVocabTopic={handleDeleteVocabTopic}
              onAddVocab={handleSaveVocab}
              onDeleteVocab={handleDeleteVocab}
              showToast={showToast}
            />
          )}

          {activeTab === 'admin' && canSeeAdminTab && (
            <AdminTab
              activeTheme={activeTheme}
              currentUser={currentUser}
              users={users}
              hasMoreUsers={hasMoreUsers}
              loadingMoreUsers={loadingMoreUsers}
              onLoadMoreUsers={handleLoadMoreUsers}
              onRefreshUsersDirectory={() => handleRefreshUsersDirectory({ force: true })}
              posts={posts}
              classes={classes}
              reports={reports}
              violationLogs={violationLogs}
              examScores={examScores}
              examScoresByUser={examScoresByUser}
              quizProgressByUser={quizProgressByUser}
              onCreateClass={handleCreateClass}
              onDeleteClass={handleDeleteClass}
              onToggleClassMember={handleToggleClassMember}
              onUpdateSystemRole={handleUpdateSystemRole}
              onAdminEditUser={handleAdminEditUser}
              onAdminResetPassword={handleAdminResetPassword}
              onAdminDeleteUser={handleAdminDeleteUser}
              onToggleClassroomAccess={handleToggleClassroomAccess}
              onToggleLessonAccess={handleToggleLessonAccess}
              onToggleVaultPermission={handleToggleVaultPermission}
              onToggleUserAccess={handleToggleUserAccess}
              onDeletePost={handleDeletePost}
              onDismissViolationLog={handleDismissViolationLog}
              onSendSystemBroadcast={handleSendSystemBroadcast}
              onUpdateReportStatus={handleUpdateReportStatus}
              onViewProfile={setProfileUser}
            />
          )}
        </Suspense>

        {/* Footer 2 dòng: Bold trên, Màu đỏ dưới */}
        <footer className={`mt-10 pt-5 border-t flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-slate-500 ${activeTheme.footerBorderClass}`}>
          <div className="space-y-0.5">
            <p className="font-bold text-slate-900 text-xs sm:text-sm">
              ©︎{t.orgFullName}
            </p>
            <p className="text-red-600 font-semibold text-xs">
              {t.slogan}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={() => setShowPolicyReadOnly(true)}
              className="inline-flex items-center gap-1 hover:text-rose-600 font-medium"
            >
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>{t.menu.policyTitle} (v{LATEST_POLICY_VERSION})</span>
            </button>
          </div>
        </footer>
      </main>

      {/* Nút nổi ☎️ Liên hệ Admin ở góc dưới bên trái (ngay phía trên tab Cộng đồng) */}
      <ContactAdminDock
        t={t}
        currentUser={currentUser}
        users={users}
        open={dockPanel === 'support'}
        onOpenDockPanel={setDockPanel}
        onToggleOpen={() => setDockPanel((prev) => (prev === 'support' ? null : 'support'))}
        onClose={() => setDockPanel((prev) => (prev === 'support' ? null : prev))}
        supportRequests={supportRequests}
        onSendSupportRequest={handleSendSupportRequest}
        onResolveSupportRequest={handleResolveSupportRequest}
        onDeleteSupportRequest={handleDeleteSupportRequest}
        onViewProfile={setProfileUser}
        showToast={showToast}
        />

      {/* Cụm nút nổi ♥️ Quảng cáo, 🌐 Thông báo & 💬 Chat góc dưới bên phải */}
      <FloatingActionDock
        t={t}
        activeTheme={activeTheme}
        currentUser={currentUser}
        users={users}
        openPanel={dockPanel}
        onChangeOpenPanel={setDockPanel}
        notifications={friendOnlyNotifications}
        unreadNotificationCount={unreadNotificationCount}
        adminBroadcasts={adminBroadcastNotifications}
        onMarkOneNotificationRead={handleMarkOneNotificationRead}
        onMarkAllNotificationsRead={handleMarkAllNotificationsRead}
        onJumpToNotificationSource={handleJumpToNotificationSource}
        onOpenFullNotificationsPage={handleOpenFullNotifications}
        friendRequests={friendRequests}
        chatMessages={chatMessages}
        unreadByPeer={unreadByPeer}
        unreadChatCount={unreadChatCount}
        activeChatPeerId={dockChatPeerId}
        onSelectChatPeer={setDockChatPeerId}
        onMarkChatRead={handleMarkChatRead}
        onSendFriendRequest={handleSendFriendRequest}
        onRespondFriendRequest={handleRespondFriendRequest}
        onRemoveFriend={handleRemoveFriend}
        onSendChatMessage={handleSendChatMessage}
        onRecallChatMessage={handleRecallChatMessage}
        onDeleteChatMessageForMe={handleDeleteChatMessageForMe}
        onViewProfile={setProfileUser}
      />

      {/* Bottom Navigation Mobile — chia đều không gian, hiển thị đầy đủ 100% nhãn chữ không bị cắt "..." */}
      <nav className={`md:hidden fixed bottom-0 inset-x-0 z-30 pb-safe backdrop-blur border-t flex items-stretch py-1 px-0.5 shadow-lg transition-colors duration-300 ${activeTheme.bottomNavClass}`}>
        {navItems.map((item) => {
          const Icon = item.icon;
          const active = activeTab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setActiveTab(item.id)}
              className={`relative flex-1 min-w-0 flex flex-col items-center justify-center py-1 px-0.5 rounded-xl transition ${
                active ? activeTheme.activeTabMobileClass : 'text-slate-500'
              }`}
            >
              <Icon className="w-4 h-4 shrink-0" />
              <span className="text-[9.5px] leading-[1.15] font-semibold mt-0.5 text-center w-full break-words">
                {item.label}
              </span>
              {item.badge > 0 && (
                <span className="absolute top-0.5 right-1 w-2 h-2 rounded-full bg-rose-600" />
              )}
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

      {/* CHÍNH SÁCH SỬ DỤNG & QUYỀN RIÊNG TƯ */}
      {needsPolicyConsent && (
        <PolicyConsentModal
          t={t}
          mandatory
          userName={currentUser.name}
          onAccept={handleAcceptPolicy}
          onLogout={() => setShowLogoutConfirm(true)}
        />
      )}

      {showPolicyReadOnly && !needsPolicyConsent && (
        <PolicyConsentModal
          t={t}
          mandatory={false}
          userName={currentUser.name}
          onClose={() => setShowPolicyReadOnly(false)}
        />
      )}

      {/* HỎI TÂM TRẠNG HẰNG NGÀY SAU KHI USER CŨ ĐĂNG NHẬP */}
      {showMoodCheckin && currentUser && !needsProfileOnboarding && !needsPolicyConsent && (
        <MoodCheckinModal
          userName={currentUser.name}
          onSkip={() => setShowMoodCheckin(false)}
          onSubmit={async (moodId, noteText) => {
            try {
              await submitUserMoodCheckin(currentUser, moodId, noteText);
              showToast('✓ Cảm ơn bạn đã chia sẻ tâm trạng hôm nay!');
            } catch (err) {
              console.warn('[MoodCheckin] submit error:', err);
              showToast('✓ Đã lưu tâm trạng cục bộ.');
            } finally {
              setShowMoodCheckin(false);
            }
          }}
        />
      )}

      {showDeleteAccountConfirm && (
        <DeleteAccountConfirmModal
          t={t}
          userName={currentUser.name}
          username={currentUser.username}
          onConfirm={handleConfirmDeleteOwnAccount}
          onCancel={() => setShowDeleteAccountConfirm(false)}
        />
      )}

      {showLogoutConfirm && (
        <LogoutConfirmModal
          t={t}
          userName={currentUser.name}
          onConfirm={handleConfirmLogout}
          onCancel={() => setShowLogoutConfirm(false)}
        />
      )}

      {showNotificationsModal && (
        <NotificationsModal
          t={t}
          activeTheme={activeTheme}
          notifications={myVisibleNotifications}
          notificationsMuted={userPrefs.notificationsMuted}
          onMarkAllRead={handleMarkAllNotificationsRead}
          onOpenFullNotifications={handleOpenFullNotifications}
          onOpenSettings={(sec) => setSettingsModalState({ open: true, section: sec || 'notifications' })}
          onClose={() => setShowNotificationsModal(false)}
        />
      )}

      {settingsModalState.open && (
        <SettingsModal
          t={t}
          initialSection={settingsModalState.section}
          activeTheme={activeTheme}
          currentUser={currentUser}
          themeId={userPrefs.themeId}
          onSelectTheme={(nextThemeId) => {
            setUserPrefs((prev) => ({ ...prev, themeId: nextThemeId }));
            showToast('✓ ' + t.settings.applyThemeBtn);
          }}
          fontSizePx={userPrefs.fontSizePx}
          onSelectFontSize={(px) => setUserPrefs((prev) => ({ ...prev, fontSizePx: px }))}
          osScreenNotificationsEnabled={userPrefs.osScreenNotificationsEnabled !== false}
          onToggleOsScreenNotifications={(nextEnabled) =>
            setUserPrefs((prev) => ({
              ...prev,
              osScreenNotificationsEnabled: nextEnabled
            }))
          }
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
          isAppInstalled={isAppInstalled}
          hasUpdateAvailable={updater.hasUpdateAvailable}
          availableVersion={updater.availableVersion}
          releaseInfo={updater.availableReleaseInfo}
          checkingUpdate={updater.checking}
          onCheckUpdate={() => updater.checkForUpdate({ manual: true })}
          onApplyUpdateNow={updater.applyUpdateNow}
          onClose={() => setSettingsModalState({ open: false, section: 'theme' })}
          showToast={showToast}
        />
      )}

      {friendsModalState.open && (
        <FriendsChatModal
          currentUser={currentUser}
          users={users}
          friendRequests={friendRequests}
          chatMessages={chatMessages}
          unreadByPeer={unreadByPeer}
          initialChatUserId={friendsModalState.chatUserId}
          onMarkChatRead={handleMarkChatRead}
          onSendFriendRequest={handleSendFriendRequest}
          onRespondFriendRequest={handleRespondFriendRequest}
          onRemoveFriend={handleRemoveFriend}
          onSendMessage={handleSendChatMessage}
          onRecallMessage={handleRecallChatMessage}
          onDeleteMessageForMe={handleDeleteChatMessageForMe}
          onViewProfile={setProfileUser}
          onClose={() => setFriendsModalState({ open: false, chatUserId: null })}
        />
      )}

      {showAuthModal && (
        <AuthModal
          t={t}
          lang={lang}
          onChangeLang={setLang}
          users={users}
          onLookupUserByUsername={handleLookupUserByUsername}
          onLoginUser={handleLoginUser}
          onCreateAccount={handleCreateAccount}
          onClose={() => setShowAuthModal(false)}
          allowClose
        />
      )}

      {profileUser && (
        <UserProfileModal
          targetUser={users.find((u) => u.id === profileUser.id) || profileUser}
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

      {reportContext && (
        <ReportModal
          context={reportContext}
          myReports={myReports}
          onSubmitReport={handleSubmitReport}
          onClose={() => setReportContext(null)}
        />
      )}

      <MobileInstallPromptModal
        open={!isAppInstalled && showMobileInstallModal}
        deferredPrompt={deferredInstallPrompt}
        onClearDeferredPrompt={() => setDeferredInstallPrompt(null)}
        onAppInstalled={() => setIsAppInstalled(true)}
        onClose={() => setShowMobileInstallModal(false)}
        t={t}
      />

      <InstallGuideVideoModal
        open={showInstallVideoModal}
        onClose={() => setShowInstallVideoModal(false)}
        t={t}
      />

      <ShareAppModal
        open={showShareAppModal}
        onClose={() => setShowShareAppModal(false)}
        activeTheme={activeTheme}
        t={t}
        showToast={showToast}
      />

      <UserGuideModal
        open={showUserGuideModal}
        onClose={() => setShowUserGuideModal(false)}
        onNavigateTab={(tabId) => setActiveTab(tabId)}
        onOpenContactAdmin={() => setDockPanel('support')}
        activeTheme={activeTheme}
        t={t}
      />

      {!isAppInstalled && showInstallModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/60  flex items-center justify-center p-4 pb-8 sm:p-4">
          <div className="bg-white rounded-3xl max-w-md w-full p-5 pb-8 sm:pb-7 space-y-4 shadow-2xl border border-slate-200">
            <div className="flex items-center justify-between">
              <h3 className="font-bold text-slate-900 text-base flex items-center gap-2">
                <Smartphone className="w-5 h-5 text-rose-600" />
                <span>{t.installModal.title}</span>
              </h3>
              <button onClick={() => setShowInstallModal(false)} className="p-1 text-slate-400 hover:text-slate-700">
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="space-y-3 text-xs text-slate-700">
              <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 space-y-1">
                <p className="font-bold text-slate-900">{t.installModal.iosTitle}</p>
                <p>• {t.installModal.iosStep1}</p>
              </div>
              <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 space-y-1">
                <p className="font-bold text-slate-900">{t.installModal.androidTitle}</p>
                <p>• {t.installModal.androidStep1}</p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setShowInstallVideoModal(true)}
              className="w-full py-3.5 px-4 rounded-2xl bg-gradient-to-r from-indigo-600 to-blue-600 hover:from-indigo-700 hover:to-blue-700 active:scale-[0.99] text-white font-extrabold text-sm sm:text-[15px] shadow-md flex items-center justify-center gap-2 transition"
            >
              <span className="text-lg leading-none" aria-hidden="true">🎬</span>
              <span>{t.installModal.watchVideoBtn}</span>
            </button>

            <div className="pt-1 pb-2">
              <button
                type="button"
                onClick={() => setShowInstallModal(false)}
                className={`w-full py-3 rounded-2xl text-xs sm:text-sm font-extrabold shadow-sm transition ${activeTheme.primaryBtnClass}`}
              >
                {t.common.understood}
              </button>
            </div>
          </div>
        </div>
      )}

      {teamsModalClass && (
        <div className="fixed inset-0 z-50 bg-slate-900/60  flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-5 space-y-4 shadow-xl">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold px-2.5 py-1 rounded-lg bg-indigo-50 text-indigo-700">
                {teamsModalClass.code}
              </span>
              <button onClick={() => setTeamsModalClass(null)} className="p-1 text-slate-400">
                <X className="w-5 h-5" />
              </button>
            </div>
            <h3 className="font-bold text-slate-900 text-base">{t.classes.teamsRuleTitle}</h3>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{t.classes.teamsRuleDesc}</p>
            <div className="flex gap-2 pt-1">
              <button
                type="button"
                onClick={() => setTeamsModalClass(null)}
                className="flex-1 py-2.5 rounded-xl bg-slate-100 text-slate-700 text-xs font-semibold"
              >
                {t.common.close}
              </button>
              <a
                href={teamsModalClass.teamsUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setTeamsModalClass(null)}
                className="flex-1 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold flex items-center justify-center gap-1.5"
              >
                <span>{t.classes.confirmJoin}</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
