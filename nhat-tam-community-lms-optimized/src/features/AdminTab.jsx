import React, { useState, useMemo, useEffect } from 'react';
import {
  Shield, Users, Flag, Plus, UserCheck, UserMinus,
  CheckCircle2, AlertTriangle, Ban, RotateCcw,
  BookOpen, Edit3, Trash2, Bell, Send, ShieldAlert,
  ChevronDown, ChevronUp, X, GraduationCap, Folder, Video, Download, FileSpreadsheet, ArrowLeft, Search
} from 'lucide-react';
import {
  CLASS_CATEGORIES, GENDER_OPTIONS, MEMBER_TYPE_BADGE_CLASS, MEMBER_TYPE_LABELS,
  REPORT_CATEGORIES, REPORT_STATUS_META, ROLE_META,
  SYSTEM_ROLES, getEffectiveSystemRole, inferClassCategory, isAnyAdminRole, isPrimarySuperAdmin, isSuperOrDeputy
} from '../lib/constants';
import { isUserOnlineNow } from '../lib/realtimeSyncService';
import { computeUserStarBadge, getUserAdRecord, subscribeStarBadgeRecords } from '../lib/starBadgeService';
import {
  DEFAULT_RETENTION_DAYS,
  downloadFirestoreArchiveJson,
  formatKbLabel,
  purgeScannedOldFirestoreData,
  scanOldNotificationsAndChats
} from '../lib/firestoreCleanupService';
import { buildAccountMasterRecords, downloadAccountsExcelWorkbook } from '../lib/excelExport';
import {
  MOOD_OPTIONS,
  deleteMoodHealthLog,
  getCachedMoodHealthLogs,
  getMoodOptionById,
  subscribeMoodHealthLogs
} from '../lib/moodHealthService';

function formatAccountCreatedAt(createdAt) {
  if (!createdAt) return '';
  let d = null;
  if (typeof createdAt?.toDate === 'function') {
    d = createdAt.toDate();
  } else if (createdAt instanceof Date) {
    d = createdAt;
  } else if (typeof createdAt === 'string' || typeof createdAt === 'number') {
    d = new Date(createdAt);
  }
  if (!d || Number.isNaN(d.getTime())) return '';
  const pad = (n) => String(n).padStart(2, '0');
  return `${pad(d.getDate())}/${pad(d.getMonth() + 1)}/${d.getFullYear()} ${pad(d.getHours())}:${pad(d.getMinutes())}`;
}

function getAccountCreatedTimestamp(createdAt) {
  if (!createdAt) return 0;
  if (typeof createdAt?.toDate === 'function') {
    const t = createdAt.toDate().getTime();
    return Number.isNaN(t) ? 0 : t;
  }
  const t = new Date(createdAt).getTime();
  return Number.isNaN(t) ? 0 : t;
}

export function AdminTab({
  activeTheme,
  currentUser,
  users,
  posts,
  classes,
  reports,
  violationLogs = [],
  examScores = {},
  quizProgressByUser = {},
  onCreateClass,
  onDeleteClass,
  onToggleClassMember,
  onUpdateSystemRole,
  onAdminEditUser,
  onAdminResetPassword,
  onAdminDeleteUser,
  onToggleClassroomAccess,
  onToggleLessonAccess,
  onToggleVaultPermission,
  onToggleUserAccess,
  onDeletePost,
  onDismissViolationLog,
  onSendSystemBroadcast,
  onUpdateReportStatus,
  onViewProfile
}) {
  const isTrueSuperAdmin = isPrimarySuperAdmin(currentUser);
  const effectiveViewerRole = getEffectiveSystemRole(currentUser);
  const isDeputySuperAdmin = effectiveViewerRole === SYSTEM_ROLES.DEPUTY_SUPER_ADMIN;
  const isRegularAdmin = effectiveViewerRole === SYSTEM_ROLES.ADMIN;
  const isDeputyAdmin = effectiveViewerRole === SYSTEM_ROLES.DEPUTY_ADMIN;
  const canManageAccounts = isTrueSuperAdmin || isDeputySuperAdmin;

  // Điều hướng 4 phân khu chính trong tab Quản trị
  const [section, setSection] = useState(canManageAccounts ? 'users' : 'classes'); // 'users' | 'classes' | 'violations' | 'reports'

  // Bộ lọc & tìm kiếm User trên 5 cột
  const [accountQuery, setAccountQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('all'); // 'all' | 'online' | 'offline'
  const [createdSort, setCreatedSort] = useState('default'); // 'default' | 'newest' | 'oldest'
  const [focusedColumn, setFocusedColumn] = useState('all'); // 'all' | 'member' | 'admin' | 'super' | 'reported' | 'violated'
  const [expandedUserKey, setExpandedUserKey] = useState(null);
  const [editingUserId, setEditingUserId] = useState(null);
  const [editUserForm, setEditUserForm] = useState({
    name: '',
    gender: 'Khác',
    memberType: 'student',
    bio: '',
    studyGoal: ''
  });

  // Quản lý lớp học (8 mục con: N5, N4, N3, N2, N1, 介護, tiếng Anh, tiếng Trung)
  const [activeClassCategory, setActiveClassCategory] = useState('N5');
  const [showNewClass, setShowNewClass] = useState(false);
  const [classMemberSearch, setClassMemberSearch] = useState({});
  const [confirmDeleteClassId, setConfirmDeleteClassId] = useState(null);
  const [classForm, setClassForm] = useState({
    category: 'N5',
    code: '',
    title: '',
    avatarUrl: '',
    scheduleGroup: 'mon_wed_fri',
    teamsUrl: 'https://teams.microsoft.com/',
    note: ''
  });
  const [pendingCreateClass, setPendingCreateClass] = useState(null);
  // Thư mục mới "Danh sách tài khoản" bên trong mục "Quản lý lớp học"
  const [showAccountListFolder, setShowAccountListFolder] = useState(false);
  const [accountFolderFilter, setAccountFolderFilter] = useState('all'); // 'all' | 'assigned' | 'unassigned' | 'unassigned_students' | 'teachers'
  const [accountFolderQuery, setAccountFolderQuery] = useState('');
  const [quickAssignClassByUser, setQuickAssignClassByUser] = useState({});
  const [quickUnassignClassByUser, setQuickUnassignClassByUser] = useState({});
  // Hộp thoại xác nhận khi bấm Thêm GV / Xóa GV / Thêm HV / Xóa HV hoặc Xếp lớp / Huỷ xếp lớp
  const [pendingClassMemberAction, setPendingClassMemberAction] = useState(null);

  // Công cụ nén & lưu trữ / dọn dẹp dữ liệu Firestore cũ quá 90 ngày
  const [cleanupScanning, setCleanupScanning] = useState(false);
  const [cleanupScanResult, setCleanupScanResult] = useState(null);
  const [cleanupPurging, setCleanupPurging] = useState(false);
  const [cleanupProgress, setCleanupProgress] = useState(null);
  const [cleanupDoneResult, setCleanupDoneResult] = useState(null);
  const [cleanupError, setCleanupError] = useState('');
  const [confirmPurgeModalOpen, setConfirmPurgeModalOpen] = useState(false);

  // Theo dõi Huy hiệu ⭐ & lượt xem quảng cáo của từng user
  const [starBadgeMap, setStarBadgeMap] = useState({});
  const [starFilterQuery, setStarFilterQuery] = useState('');
  const [starLevelFilter, setStarLevelFilter] = useState('all');
  const [moodHealthLogs, setMoodHealthLogs] = useState(() => getCachedMoodHealthLogs());
  const [healthMoodFilter, setHealthMoodFilter] = useState('all');
  const [healthSearch, setHealthSearch] = useState('');

  useEffect(() => {
    if (section !== 'health') return undefined;
    return subscribeMoodHealthLogs(setMoodHealthLogs);
  }, [section]);

  React.useEffect(() => {
    if (section !== 'stars') return undefined;
    return subscribeStarBadgeRecords(setStarBadgeMap, { includeAll: true });
  }, [section]);

  // Phát thông báo & xử lý báo cáo
  const [broadcastText, setBroadcastText] = useState('');
  const [adminNotes, setAdminNotes] = useState({});

  // Hộp thoại xác nhận trước khi thay đổi Tài khoản / Vai trò, Đặt lại mật khẩu (♻️) hoặc Xóa tài khoản (🗑️)
  const [pendingRoleChange, setPendingRoleChange] = useState(null);
  const [pendingPasswordReset, setPendingPasswordReset] = useState(null);
  const [resetNewPassword, setResetNewPassword] = useState('123456');
  const [pendingDeleteUser, setPendingDeleteUser] = useState(null);
  // Hộp thoại xác nhận trước khi bấm "Cấp Giáo án", "Cấp quyền Kho tài liệu", "Khóa quyền truy cập"
  const [pendingUserAction, setPendingUserAction] = useState(null);

  const openUserActionConfirm = (targetUser, actionType) => {
    if (!targetUser) return;
    if (actionType === 'classroom') {
      const currentlyApproved = Boolean(targetUser.classroomAccessApproved);
      setPendingUserAction({
        user: targetUser,
        actionType: 'classroom',
        title: currentlyApproved
          ? 'Xác nhận thu hồi quyền vào phòng học'
          : 'Xác nhận cấp quyền vào phòng học',
        desc: currentlyApproved
          ? 'Bạn có chắc chắn muốn thu hồi quyền vào phòng học của Giáo viên thiện nguyện này không?'
          : 'Bạn có chắc chắn muốn cấp quyền vào phòng học cho Giáo viên thiện nguyện này không?',
        confirmLabel: currentlyApproved ? 'Xác nhận thu hồi' : 'Xác nhận cấp quyền',
        btnClass: 'bg-rose-600 hover:bg-rose-700 text-white'
      });
    } else if (actionType === 'lesson') {
      const currentlyApproved = Boolean(targetUser.lessonAccessApproved);
      setPendingUserAction({
        user: targetUser,
        actionType: 'lesson',
        title: currentlyApproved ? 'Xác nhận thu hồi quyền xem giáo án' : 'Xác nhận cấp quyền xem giáo án',
        desc: currentlyApproved
          ? 'Bạn có chắc chắn muốn thu hồi quyền xem giáo án của tài khoản này không?'
          : 'Bạn có chắc chắn muốn cấp quyền xem giáo án cho tài khoản này không?',
        confirmLabel: currentlyApproved ? 'Xác nhận thu hồi' : 'Xác nhận cấp quyền',
        btnClass: 'bg-indigo-600 hover:bg-indigo-700 text-white'
      });
    } else if (actionType === 'vault') {
      const currentlyApproved = Boolean(targetUser.docVaultApproved);
      setPendingUserAction({
        user: targetUser,
        actionType: 'vault',
        title: currentlyApproved
          ? 'Xác nhận thu hồi quyền Kho tài liệu'
          : 'Xác nhận cấp quyền Kho tài liệu',
        desc: currentlyApproved
          ? 'Bạn có chắc chắn muốn thu hồi quyền truy cập Kho tài liệu của tài khoản này không?'
          : 'Bạn có chắc chắn muốn cấp quyền truy cập Kho tài liệu cho tài khoản này không?',
        confirmLabel: currentlyApproved ? 'Xác nhận thu hồi' : 'Xác nhận cấp quyền',
        btnClass: 'bg-emerald-600 hover:bg-emerald-700 text-white'
      });
    } else if (actionType === 'access') {
      const isRevoked = targetUser.accessStatus === 'revoked';
      setPendingUserAction({
        user: targetUser,
        actionType: 'access',
        title: isRevoked ? 'Xác nhận mở khóa tài khoản' : 'Xác nhận khóa quyền truy cập',
        desc: isRevoked
          ? 'Bạn có chắc chắn muốn mở khóa quyền truy cập hệ thống cho tài khoản này không?'
          : 'Bạn có chắc chắn muốn khóa quyền truy cập hệ thống của tài khoản này không?',
        confirmLabel: isRevoked ? 'Xác nhận mở khóa' : 'Xác nhận khóa',
        btnClass: isRevoked
          ? 'bg-emerald-600 hover:bg-emerald-700 text-white'
          : 'bg-rose-600 hover:bg-rose-700 text-white'
      });
    }
  };

  const handleConfirmPendingUserAction = () => {
    if (!pendingUserAction) return;
    const { user, actionType } = pendingUserAction;
    if (actionType === 'classroom' && onToggleClassroomAccess) {
      onToggleClassroomAccess(user.id);
    } else if (actionType === 'lesson' && onToggleLessonAccess) {
      onToggleLessonAccess(user.id);
    } else if (actionType === 'vault' && onToggleVaultPermission) {
      onToggleVaultPermission(user.id);
    } else if (actionType === 'access' && onToggleUserAccess) {
      onToggleUserAccess(user.id);
    }
    setPendingUserAction(null);
  };

  const handleConfirmPendingRoleChange = () => {
    if (!pendingRoleChange) return;
    const { user, field, newValue } = pendingRoleChange;
    if (field === 'memberType') {
      onAdminEditUser(user.id, {
        memberType: newValue,
        profileCompleted: true
      });
    } else if (field === 'systemRole') {
      onUpdateSystemRole(user.id, newValue);
    }
    setPendingRoleChange(null);
  };

  const handleConfirmPasswordReset = async (e) => {
    e.preventDefault();
    if (!pendingPasswordReset || !onAdminResetPassword) return;
    const cleanedPwd = resetNewPassword.trim() || '123456';
    if (cleanedPwd.length < 6) return;
    await onAdminResetPassword(pendingPasswordReset.id, cleanedPwd);
    setPendingPasswordReset(null);
    setResetNewPassword('123456');
  };

  const handleConfirmDeleteUser = async () => {
    if (!pendingDeleteUser || !onAdminDeleteUser) return;
    await onAdminDeleteUser(pendingDeleteUser.id);
    setPendingDeleteUser(null);
  };

  // --- PHÂN TÍCH TÀI KHOẢN BỊ BÁO CÁO & TÀI KHOẢN VI PHẠM ---
  const reportedUserIds = useMemo(() => {
    const ids = new Set();
    reports.forEach((rep) => {
      if (rep.targetType === 'user' && rep.targetId) {
        ids.add(rep.targetId);
      } else if (rep.targetType === 'post' && rep.targetId) {
        const matchedPost = posts.find((p) => p.id === rep.targetId);
        if (matchedPost?.authorId) ids.add(matchedPost.authorId);
      }
    });
    return ids;
  }, [reports, posts]);

  const violatedUserIds = useMemo(() => {
    const ids = new Set();
    users.forEach((u) => {
      if (u.accessStatus === 'revoked') ids.add(u.id);
    });
    violationLogs.forEach((log) => {
      if (log.userId) ids.add(log.userId);
    });
    reports.forEach((rep) => {
      if (rep.category === 'violation_report' && rep.status === 'resolved') {
        if (rep.targetType === 'user' && rep.targetId) ids.add(rep.targetId);
        if (rep.targetType === 'post' && rep.targetId) {
          const matchedPost = posts.find((p) => p.id === rep.targetId);
          if (matchedPost?.authorId) ids.add(matchedPost.authorId);
        }
      }
    });
    return ids;
  }, [users, violationLogs, reports, posts]);

  const visibleReports = useMemo(
    () => reports.filter((r) => (canManageAccounts ? true : r.group === 'technical_content')),
    [reports, canManageAccounts]
  );

  const reportedViolationPosts = useMemo(
    () =>
      reports
        .filter((r) => r.targetType === 'post' && r.category === 'violation_report')
        .map((rep) => ({
          report: rep,
          post: posts.find((p) => p.id === rep.targetId) || null
        })),
    [reports, posts]
  );

  const totalViolationsCount = reportedViolationPosts.length + violationLogs.length;
  const totalRegisteredUsers = users.length;
  const onlineUsersCount = users.filter((u) => isUserOnlineNow(u)).length;
  const offlineUsersCount = users.filter((u) => !isUserOnlineNow(u)).length;

  // Lọc chung theo tìm kiếm 🔍 (bao gồm cả thời gian tạo tài khoản) + Online/Offline + Sắp xếp
  const matchedUsers = useMemo(() => {
    const q = accountQuery.trim().toLowerCase();
    return users
      .filter((u) => {
        if (statusFilter === 'online') return isUserOnlineNow(u);
        if (statusFilter === 'offline') return !isUserOnlineNow(u);
        return true;
      })
      .filter((u) => {
        if (!q) return true;
        const roleLabel = (ROLE_META[u.systemRole]?.label || '').toLowerCase();
        const memberLabel = (MEMBER_TYPE_LABELS[u.memberType] || '').toLowerCase();
        const createdLabel = canManageAccounts ? formatAccountCreatedAt(u.createdAt).toLowerCase() : '';
        return (
          (u.name || '').toLowerCase().includes(q) ||
          (u.username || '').toLowerCase().includes(q) ||
          (u.gender || '').toLowerCase().includes(q) ||
          (u.studyGoal || '').toLowerCase().includes(q) ||
          (u.bio || '').toLowerCase().includes(q) ||
          roleLabel.includes(q) ||
          memberLabel.includes(q) ||
          (createdLabel && createdLabel.includes(q))
        );
      })
      .sort((a, b) => {
        if (canManageAccounts && createdSort === 'newest') {
          return getAccountCreatedTimestamp(b.createdAt) - getAccountCreatedTimestamp(a.createdAt);
        }
        if (canManageAccounts && createdSort === 'oldest') {
          return getAccountCreatedTimestamp(a.createdAt) - getAccountCreatedTimestamp(b.createdAt);
        }
        return Number(isUserOnlineNow(b)) - Number(isUserOnlineNow(a));
      });
  }, [users, statusFilter, accountQuery, canManageAccounts, createdSort]);

  // 7 CỘT CHÍNH QUẢN LÝ USER
  const userColumns = useMemo(
    () => [
      {
        id: 'member',
        title: 'Thành viên',
        subtitle: 'Thành viên - Thành viên',
        headerClass: 'bg-slate-100 border-slate-200 text-slate-900',
        countBadge: 'bg-slate-800 text-white',
        borderClass: 'border-slate-200',
        items: matchedUsers.filter(
          (u) =>
            u.systemRole === SYSTEM_ROLES.NORMAL_USER &&
            (!u.memberType || u.memberType === 'member')
        )
      },
      {
        id: 'student',
        title: 'Học viên',
        subtitle: 'Thành viên - Học viên',
        headerClass: 'bg-amber-50 border-amber-200 text-amber-950',
        countBadge: 'bg-amber-600 text-white',
        borderClass: 'border-amber-200',
        items: matchedUsers.filter(
          (u) => u.systemRole === SYSTEM_ROLES.NORMAL_USER && u.memberType === 'student'
        )
      },
      {
        id: 'volunteer_teacher',
        title: 'Giáo viên thiện nguyện',
        subtitle: 'Thành viên - Giáo viên thiện nguyện',
        headerClass: 'bg-emerald-50 border-emerald-200 text-emerald-950',
        countBadge: 'bg-emerald-600 text-white',
        borderClass: 'border-emerald-200',
        items: matchedUsers.filter(
          (u) => u.systemRole === SYSTEM_ROLES.NORMAL_USER && u.memberType === 'teacher'
        )
      },
      {
        id: 'admin',
        title: 'Phó / Admin',
        subtitle: 'Quản lý cộng đồng & lớp học',
        headerClass: 'bg-indigo-50 border-indigo-200 text-indigo-950',
        countBadge: 'bg-indigo-600 text-white',
        borderClass: 'border-indigo-200',
        items: matchedUsers.filter(
          (u) => u.systemRole === SYSTEM_ROLES.ADMIN || u.systemRole === SYSTEM_ROLES.DEPUTY_ADMIN
        )
      },
      {
        id: 'super',
        title: 'Phó / Super Admin',
        subtitle: 'Ban quản trị cấp cao',
        headerClass: 'bg-purple-50 border-purple-200 text-purple-950',
        countBadge: 'bg-purple-600 text-white',
        borderClass: 'border-purple-200',
        items: matchedUsers.filter((u) => isSuperOrDeputy(u.systemRole))
      },
      {
        id: 'reported',
        title: 'Tài khoản bị báo cáo',
        subtitle: 'Đang có phản ánh từ cộng đồng',
        headerClass: 'bg-amber-50 border-amber-200 text-amber-950',
        countBadge: 'bg-amber-600 text-white',
        borderClass: 'border-amber-200',
        items: matchedUsers.filter((u) => reportedUserIds.has(u.id))
      },
      {
        id: 'violated',
        title: 'Tài khoản vi phạm',
        subtitle: 'Vi phạm quy định hoặc bị khóa',
        headerClass: 'bg-rose-50 border-rose-200 text-rose-950',
        countBadge: 'bg-rose-600 text-white',
        borderClass: 'border-rose-200',
        items: matchedUsers.filter((u) => violatedUserIds.has(u.id))
      }
    ],
    [matchedUsers, reportedUserIds, violatedUserIds]
  );

  // Tổng hợp dữ liệu toàn bộ tài khoản liên kết với lớp học, quyền hạn, bài đăng và điểm Quiz cho thư mục "Danh sách tài khoản"
  const masterAccountRecords = useMemo(
    () =>
      buildAccountMasterRecords({
        users,
        classes,
        posts,
        examScores,
        quizProgressByUser,
        currentUserId: currentUser.id
      }),
    [users, classes, posts, examScores, quizProgressByUser, currentUser.id]
  );

  const assignedAccountRecords = useMemo(
    () => masterAccountRecords.filter((r) => r.isAssigned),
    [masterAccountRecords]
  );

  const unassignedAccountRecords = useMemo(
    () => masterAccountRecords.filter((r) => !r.isAssigned),
    [masterAccountRecords]
  );

  const filteredFolderAccountRecords = useMemo(() => {
    const q = accountFolderQuery.trim().toLowerCase();
    return masterAccountRecords
      .filter((r) => {
        if (accountFolderFilter === 'assigned') return r.isAssigned;
        if (accountFolderFilter === 'unassigned') return !r.isAssigned;
        if (accountFolderFilter === 'unassigned_students') {
          return !r.isAssigned && r.user.memberType === 'student';
        }
        if (accountFolderFilter === 'teachers') {
          return r.user.memberType === 'teacher';
        }
        return true;
      })
      .filter((r) => {
        if (!q) return true;
        return (
          (r.user.name || '').toLowerCase().includes(q) ||
          (r.user.username || '').toLowerCase().includes(q) ||
          r.memberTypeLabel.toLowerCase().includes(q) ||
          r.systemRoleLabel.toLowerCase().includes(q) ||
          r.classNamesSummary.toLowerCase().includes(q) ||
          r.assignmentStatusLabel.toLowerCase().includes(q)
        );
      });
  }, [masterAccountRecords, accountFolderFilter, accountFolderQuery]);

  // Lớp học theo 8 danh mục con
  const classesByCategory = useMemo(() => {
    const map = {};
    CLASS_CATEGORIES.forEach((cat) => { map[cat.id] = []; });
    classes.forEach((cls) => {
      const catId = inferClassCategory(cls);
      if (!map[catId]) map[catId] = [];
      map[catId].push(cls);
    });
    return map;
  }, [classes]);

  const activeCategoryClasses = classesByCategory[activeClassCategory] || [];
  const activeCategoryMeta =
    CLASS_CATEGORIES.find((c) => c.id === activeClassCategory) || CLASS_CATEGORIES[0];

  const startEditUser = (u) => {
    setEditingUserId(u.id);
    setEditUserForm({
      name: u.name || '',
      gender: u.gender || 'Khác',
      memberType: u.memberType || 'student',
      bio: u.bio || '',
      studyGoal: u.studyGoal || ''
    });
  };

  const handleSaveUserEdit = (e) => {
    e.preventDefault();
    if (!editingUserId || !editUserForm.name.trim()) return;
    onAdminEditUser(editingUserId, {
      name: editUserForm.name.trim(),
      gender: editUserForm.gender,
      memberType: editUserForm.memberType,
      bio: editUserForm.bio.trim(),
      studyGoal: editUserForm.studyGoal.trim(),
      profileCompleted: true
    });
    setEditingUserId(null);
  };

  const handleBroadcastSubmit = (e) => {
    e.preventDefault();
    if (!broadcastText.trim()) return;
    onSendSystemBroadcast(broadcastText.trim());
    setBroadcastText('');
  };

  const handleOpenCreateClassForCategory = (catId) => {
    setClassForm((prev) => ({ ...prev, category: catId }));
    setShowNewClass(true);
  };

  const handleClassAvatarPick = (e) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file || !file.type.startsWith('image/')) return;
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        const size = 180;
        const canvas = document.createElement('canvas');
        canvas.width = size;
        canvas.height = size;
        const ctx = canvas.getContext('2d');
        const minSide = Math.min(img.width, img.height);
        const sx = (img.width - minSide) / 2;
        const sy = (img.height - minSide) / 2;
        ctx.drawImage(img, sx, sy, minSide, minSide, 0, 0, size, size);
        const compactDataUrl = canvas.toDataURL('image/jpeg', 0.78);
        setClassForm((prev) => ({ ...prev, avatarUrl: compactDataUrl }));
      };
      img.src = reader.result;
    };
    reader.readAsDataURL(file);
  };

  const handleAddClass = (e) => {
    e.preventDefault();
    if (!classForm.code.trim() || !classForm.title.trim()) return;
    const scheduleLabel =
      classForm.scheduleGroup === 'tue_thu_sat'
        ? 'Thứ 3, Thứ 5, Thứ 7 • 21:00 ~ 22:30 (Giờ Nhật Bản)'
        : 'Thứ 2, Thứ 4, Thứ 6 • 21:00 ~ 22:30 (Giờ Nhật Bản)';
    setPendingCreateClass({
      id: 'cl_' + Date.now(),
      category: classForm.category || activeClassCategory,
      code: classForm.code.trim(),
      title: classForm.title.trim(),
      avatarUrl: classForm.avatarUrl || '',
      scheduleGroup: classForm.scheduleGroup,
      schedule: scheduleLabel,
      teamsUrl: classForm.teamsUrl.trim() || 'https://teams.microsoft.com/',
      note: classForm.note.trim(),
      teacherIds: [],
      studentIds: []
    });
  };

  const handleConfirmCreateClass = () => {
    if (!pendingCreateClass) return;
    onCreateClass(pendingCreateClass);
    const chosenCat = pendingCreateClass.category || activeClassCategory;
    setActiveClassCategory(chosenCat);
    setClassForm({
      category: chosenCat,
      code: '',
      title: '',
      avatarUrl: '',
      scheduleGroup: 'mon_wed_fri',
      teamsUrl: 'https://teams.microsoft.com/',
      note: ''
    });
    setPendingCreateClass(null);
    setShowNewClass(false);
  };

  const superAdminCount = useMemo(
    () =>
      users.filter(
        (x) => x.systemRole === SYSTEM_ROLES.SUPER_ADMIN && x.accessStatus !== 'revoked'
      ).length,
    [users]
  );

  // Thẻ User gọn gàng cho từng cột (nhấn để mở bảng phân quyền & chỉnh sửa chi tiết)
  const renderUserCard = (u, colId) => {
    const cardKey = `${colId}_${u.id}`;
    const isExpanded = expandedUserKey === cardKey;
    const meta = ROLE_META[u.systemRole] || ROLE_META.normal_user;
    const isTargetPrimarySuper = isPrimarySuperAdmin(u);
    const isTargetSuper = u.systemRole === SYSTEM_ROLES.SUPER_ADMIN;
    const isTargetSuperOrDeputy = isSuperOrDeputy(u.systemRole);
    const isSelf = u.id === currentUser.id;
    const isRevoked = u.accessStatus === 'revoked';
    const isOnlineNow = isUserOnlineNow(u);
    const isLastActiveSuper = isTargetSuper && superAdminCount <= 1;

    const lockedForViewer =
      isTargetPrimarySuper ||
      isLastActiveSuper ||
      isSelf ||
      (isDeputySuperAdmin && isTargetSuperOrDeputy);
    const canEditTarget =
      !isTargetPrimarySuper && !(isDeputySuperAdmin && isTargetSuperOrDeputy);
    const canRevokeThisUser =
      !isSelf &&
      !isTargetPrimarySuper &&
      !isLastActiveSuper &&
      !(isDeputySuperAdmin && isTargetSuperOrDeputy);
    const canResetPassword =
      (isTrueSuperAdmin || isDeputySuperAdmin) &&
      !isSelf &&
      !isTargetPrimarySuper &&
      !(isDeputySuperAdmin && isTargetSuperOrDeputy);
    const canDeleteAccount =
      (isTrueSuperAdmin && !isSelf && !isTargetPrimarySuper && !isLastActiveSuper) ||
      (isDeputyAdmin && !isSelf && u.systemRole === SYSTEM_ROLES.NORMAL_USER);
    const isVolunteerTeacher =
      u.systemRole === SYSTEM_ROLES.NORMAL_USER && u.memberType === 'teacher';

    return (
      <div
        key={cardKey}
        className={`rounded-xl border p-3 bg-white shadow-xs transition space-y-2.5 ${
          isRevoked ? 'border-rose-300 bg-rose-50/40' : 'border-slate-200 hover:border-slate-300'
        }`}
      >
        {/* Thông tin tóm tắt gọn gàng */}
        <div className="flex items-start justify-between gap-2">
          <div className="flex items-start gap-2 min-w-0">
            <div className="relative shrink-0 mt-0.5">
              {u.avatarUrl ? (
                <img
                  src={u.avatarUrl}
                  alt={u.name}
                  className="w-8 h-8 rounded-lg object-cover border border-slate-200"
                />
              ) : (
                <div className="w-8 h-8 rounded-lg bg-slate-100 text-slate-700 font-bold text-xs flex items-center justify-center">
                  {(u.name || 'U').slice(0, 1).toUpperCase()}
                </div>
              )}
              <span
                className={`absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 rounded-full ring-2 ring-white ${
                  isOnlineNow ? 'bg-emerald-500' : 'bg-slate-300'
                }`}
                title={isOnlineNow ? 'Online' : 'Offline'}
              />
            </div>

            <div className="min-w-0">
              <button
                type="button"
                onClick={() => onViewProfile(u)}
                className="font-bold text-xs text-slate-900 hover:text-rose-600 hover:underline text-left block truncate max-w-[160px]"
              >
                {u.name}
              </button>
              <p className="text-[10px] text-slate-500 truncate">
                @{u.username} • {u.gender || 'Khác'}
                {u.deviceOs ? ` • ${u.deviceOs}` : ''}
              </p>
              {canManageAccounts && formatAccountCreatedAt(u.createdAt) && (
                <p
                  title="Thời gian tạo tài khoản"
                  className="text-[10px] font-medium text-indigo-700/90 mt-0.5 truncate"
                >
                  🕒 Tạo TK: {formatAccountCreatedAt(u.createdAt)}
                </p>
              )}
            </div>
          </div>

          <button
            type="button"
            onClick={() => setExpandedUserKey(isExpanded ? null : cardKey)}
            aria-label="Mở tùy chọn quản lý"
            className="shrink-0 p-1 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-600"
          >
            {isExpanded ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
          </button>
        </div>

        {/* Huy hiệu trạng thái */}
        <div className="flex flex-wrap gap-1">
          <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${meta.badgeClass}`}>
            {meta.label}
          </span>
          {u.memberType && (
            <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${MEMBER_TYPE_BADGE_CLASS[u.memberType] || 'bg-emerald-50 text-emerald-700'}`}>
              {MEMBER_TYPE_LABELS[u.memberType] || 'Thành viên'}
            </span>
          )}
          {isVolunteerTeacher &&
            !u.classroomAccessApproved &&
            u.classroomAccessRequest?.status === 'pending' && (
              <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-amber-500 text-white">
                Xin quyền: {u.classroomAccessRequest.classCode || 'Phòng học'}
              </span>
            )}
          {isRevoked && (
            <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-rose-600 text-white">
              Đã khóa
            </span>
          )}
        </div>

        {/* Khu vực thao tác mở rộng: đổi Tài khoản, Vai trò, Sửa, Đặt lại mật khẩu ♻️, Xóa tài khoản 🗑️ */}
        {isExpanded && (
          <div className="pt-2.5 border-t border-slate-100 space-y-2 text-[11px]">
            {canEditTarget && (
              <div>
                <label className="block text-[10px] font-bold text-slate-500 mb-1">
                  Tài khoản
                </label>
                <select
                  value={u.memberType || 'member'}
                  onChange={(e) => {
                    const nextVal = e.target.value;
                    if (nextVal !== (u.memberType || 'member')) {
                      setPendingRoleChange({
                        user: u,
                        field: 'memberType',
                        fieldLabel: 'Tài khoản',
                        oldLabel: MEMBER_TYPE_LABELS[u.memberType || 'member'] || 'Thành viên',
                        newLabel: MEMBER_TYPE_LABELS[nextVal] || nextVal,
                        newValue: nextVal
                      });
                    }
                  }}
                  className="w-full font-semibold bg-emerald-50 border border-emerald-200 rounded-lg px-2 py-1.5 text-emerald-900"
                >
                  <option value="member">Thành viên</option>
                  <option value="student">Học viên</option>
                  <option value="teacher">Giáo viên thiện nguyện</option>
                </select>
              </div>
            )}

            <div>
              <label className="block text-[10px] font-bold text-slate-500 mb-1">
                Vai trò
              </label>
              <select
                value={u.systemRole}
                disabled={lockedForViewer}
                onChange={(e) => {
                  const nextRole = e.target.value;
                  if (nextRole !== u.systemRole) {
                    setPendingRoleChange({
                      user: u,
                      field: 'systemRole',
                      fieldLabel: 'Vai trò',
                      oldLabel: ROLE_META[u.systemRole]?.label || u.systemRole,
                      newLabel: ROLE_META[nextRole]?.label || nextRole,
                      newValue: nextRole
                    });
                  }
                }}
                className="w-full font-semibold bg-slate-100 border border-slate-200 rounded-lg px-2 py-1.5 text-slate-800 disabled:opacity-55"
              >
                <option value={SYSTEM_ROLES.NORMAL_USER}>Thành viên</option>
                <option value={SYSTEM_ROLES.DEPUTY_ADMIN}>Phó Admin</option>
                <option value={SYSTEM_ROLES.ADMIN}>Admin</option>
                <option value={SYSTEM_ROLES.DEPUTY_SUPER_ADMIN}>Phó Super Admin</option>
                {(isTrueSuperAdmin || isTargetSuper) && (
                  <option value={SYSTEM_ROLES.SUPER_ADMIN}>Super Admin</option>
                )}
              </select>
            </div>

            <div className="flex flex-wrap gap-1.5 pt-0.5">
              {canEditTarget && (
                <button
                  type="button"
                  onClick={() =>
                    editingUserId === u.id ? setEditingUserId(null) : startEditUser(u)
                  }
                  className="flex-1 inline-flex items-center justify-center gap-1 px-2 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold"
                >
                  <Edit3 className="w-3 h-3" />
                  <span>Sửa</span>
                </button>
              )}

              {canResetPassword && (
                <button
                  type="button"
                  onClick={() => {
                    setResetNewPassword('123456');
                    setPendingPasswordReset(u);
                  }}
                  title="Đặt lại mật khẩu cho người dùng"
                  className="flex-1 inline-flex items-center justify-center gap-1 px-2 py-1.5 rounded-lg bg-amber-100 hover:bg-amber-200 text-amber-900 font-bold transition"
                >
                  <span aria-hidden="true">♻️</span>
                  <span>Đặt lại MK</span>
                </button>
              )}

              {canDeleteAccount && (
                <button
                  type="button"
                  onClick={() => setPendingDeleteUser(u)}
                  title="Xóa tài khoản user khỏi hệ thống"
                  className="w-full inline-flex items-center justify-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-red-800 hover:bg-red-900 text-white font-extrabold transition shadow-2xs"
                >
                  <span aria-hidden="true">🗑️</span>
                  <span>Xóa tài khoản</span>
                </button>
              )}

              {isVolunteerTeacher && !isRevoked && (
                <>
                  {canManageAccounts && onToggleClassroomAccess && (
                    <button
                      type="button"
                      onClick={() => openUserActionConfirm(u, 'classroom')}
                      className={`w-full inline-flex items-center justify-center gap-1 px-2 py-1.5 rounded-lg font-bold transition ${
                        u.classroomAccessApproved
                          ? 'bg-rose-100 text-rose-800 hover:bg-rose-200'
                          : 'bg-rose-600 text-white hover:bg-rose-700'
                      }`}
                    >
                      <Video className="w-3 h-3" />
                      <span>
                        {u.classroomAccessApproved
                          ? 'Đã cấp quyền vào phòng học'
                          : 'Cấp quyền vào phòng học'}
                      </span>
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => openUserActionConfirm(u, 'lesson')}
                    className={`flex-1 inline-flex items-center justify-center gap-1 px-2 py-1.5 rounded-lg font-bold transition ${
                      u.lessonAccessApproved
                        ? 'bg-indigo-100 text-indigo-800 hover:bg-indigo-200'
                        : 'bg-slate-100 text-slate-700 hover:bg-indigo-50'
                    }`}
                  >
                    <BookOpen className="w-3 h-3" />
                    <span>{u.lessonAccessApproved ? 'Đã cấp quyền xem giáo án' : 'Cấp quyền xem giáo án'}</span>
                  </button>
                  {onToggleVaultPermission && (
                    <button
                      type="button"
                      onClick={() => openUserActionConfirm(u, 'vault')}
                      className={`w-full inline-flex items-center justify-center gap-1 px-2 py-1.5 rounded-lg font-bold transition ${
                        u.docVaultApproved
                          ? 'bg-emerald-100 text-emerald-800 hover:bg-emerald-200'
                          : 'bg-slate-100 text-slate-700 hover:bg-emerald-50'
                      }`}
                    >
                      <Folder className="w-3 h-3" />
                      <span>{u.docVaultApproved ? 'Đã cấp quyền Kho tài liệu' : 'Cấp quyền Kho tài liệu'}</span>
                    </button>
                  )}
                </>
              )}

              {canRevokeThisUser && (
                <button
                  type="button"
                  onClick={() => openUserActionConfirm(u, 'access')}
                  className={`w-full inline-flex items-center justify-center gap-1 px-2 py-1.5 rounded-lg font-bold transition ${
                    isRevoked
                      ? 'bg-emerald-100 text-emerald-800 hover:bg-emerald-200'
                      : 'bg-rose-100 text-rose-700 hover:bg-rose-200'
                  }`}
                >
                  {isRevoked ? (
                    <>
                      <RotateCcw className="w-3 h-3" />
                      <span>Mở khóa tài khoản</span>
                    </>
                  ) : (
                    <>
                      <Ban className="w-3 h-3" />
                      <span>Khóa quyền truy cập</span>
                    </>
                  )}
                </button>
              )}
            </div>

            {/* Form sửa hồ sơ trực tiếp */}
            {editingUserId === u.id && (
              <form
                onSubmit={handleSaveUserEdit}
                className="p-2.5 rounded-xl bg-slate-50 border border-slate-200 space-y-2 mt-1"
              >
                <input
                  type="text"
                  required
                  value={editUserForm.name}
                  onChange={(e) => setEditUserForm({ ...editUserForm, name: e.target.value })}
                  placeholder="Họ và tên"
                  className="w-full px-2.5 py-1.5 rounded-lg border border-slate-300 bg-white"
                />
                <select
                  value={editUserForm.gender}
                  onChange={(e) => setEditUserForm({ ...editUserForm, gender: e.target.value })}
                  className="w-full px-2.5 py-1.5 rounded-lg border border-slate-300 bg-white"
                >
                  {GENDER_OPTIONS.map((g) => (
                    <option key={g} value={g}>{g}</option>
                  ))}
                </select>
                <input
                  type="text"
                  value={editUserForm.studyGoal}
                  onChange={(e) => setEditUserForm({ ...editUserForm, studyGoal: e.target.value })}
                  placeholder="Mục tiêu học tập"
                  className="w-full px-2.5 py-1.5 rounded-lg border border-slate-300 bg-white"
                />
                <textarea
                  rows={2}
                  maxLength={500}
                  value={editUserForm.bio}
                  onChange={(e) => setEditUserForm({ ...editUserForm, bio: e.target.value })}
                  placeholder="Giới thiệu bản thân"
                  className="w-full px-2.5 py-1.5 rounded-lg border border-slate-300 bg-white"
                />
                <div className="flex gap-1.5">
                  <button
                    type="button"
                    onClick={() => setEditingUserId(null)}
                    className="flex-1 py-1.5 rounded-lg bg-slate-200 text-slate-700 font-semibold"
                  >
                    Hủy
                  </button>
                  <button
                    type="submit"
                    className="flex-1 py-1.5 rounded-lg bg-rose-600 text-white font-bold"
                  >
                    Lưu
                  </button>
                </div>
              </form>
            )}
          </div>
        )}
      </div>
    );
  };

  const columnsToRender =
    focusedColumn === 'all'
      ? userColumns
      : userColumns.filter((col) => col.id === focusedColumn);

  if (!isTrueSuperAdmin && !isDeputySuperAdmin) {
    return null;
  }

  return (
    <div className="max-w-7xl mx-auto space-y-4">
      {/* TẦNG 1: TỔNG QUAN BẢNG ĐIỀU KHIỂN QUẢN TRỊ */}
      <div className={`rounded-2xl p-4 sm:p-5 space-y-4 shadow-md ${activeTheme?.adminHeaderClass || 'bg-slate-900 text-white'}`}>
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <h2 className="font-bold text-base sm:text-lg flex items-center gap-2">
              <Shield className="w-5 h-5 text-rose-300" />
              <span>Bảng Điều Khiển Quản Trị</span>
            </h2>
            <p className="text-xs opacity-85 mt-0.5">
              Quyền hiện tại: <strong>{ROLE_META[currentUser.systemRole]?.label}</strong>
            </p>
          </div>
          <div className="flex items-center gap-2 text-xs">
            <span className="px-2.5 py-1 rounded-lg bg-white/15 font-bold">
              Tổng: {totalRegisteredUsers} user
            </span>
            <span className="px-2.5 py-1 rounded-lg bg-emerald-500/25 text-emerald-200 font-bold">
              Online: {onlineUsersCount}
            </span>
            <span className="px-2.5 py-1 rounded-lg bg-white/10 text-slate-200 font-semibold">
              Offline: {offlineUsersCount}
            </span>
          </div>
        </div>

        {/* Thanh phát thông báo hệ thống */}
        <form
          onSubmit={handleBroadcastSubmit}
          className="p-2.5 rounded-xl bg-white/10 border border-white/15 flex flex-col sm:flex-row gap-2"
        >
          <div className="flex items-center gap-2 flex-1 px-1">
            <Bell className="w-4 h-4 text-amber-300 shrink-0" />
            <input
              type="text"
              value={broadcastText}
              onChange={(e) => setBroadcastText(e.target.value)}
              placeholder="Phát thông báo hệ thống đến tất cả thành viên..."
              className="flex-1 bg-transparent text-xs sm:text-sm text-white placeholder:text-white/60 focus:outline-none"
            />
          </div>
          <button
            type="submit"
            disabled={!broadcastText.trim()}
            className="shrink-0 inline-flex items-center justify-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-amber-400 hover:bg-amber-300 disabled:opacity-40 text-slate-950 text-xs font-bold transition"
          >
            <Send className="w-3.5 h-3.5" />
            <span>Phát thông báo</span>
          </button>
        </form>
      </div>

      {/* TẦNG 2: THANH ĐIỀU HƯỚNG CÁC PHÂN KHU QUẢN TRỊ */}
      <div className="bg-white/95 rounded-2xl p-2 border border-slate-200 shadow-xs grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-1.5">
        <button
          type="button"
          onClick={() => setSection('users')}
          className={`px-3 py-2.5 rounded-xl text-xs font-bold inline-flex items-center justify-center gap-1.5 transition ${
            section === 'users'
              ? 'bg-slate-900 text-white shadow-xs'
              : 'text-slate-600 hover:bg-slate-100'
          }`}
        >
          <Shield className="w-4 h-4 shrink-0" />
          <span className="truncate">Quản lý User ({totalRegisteredUsers})</span>
        </button>

        <button
          type="button"
          onClick={() => setSection('classes')}
          className={`px-3 py-2.5 rounded-xl text-xs font-bold inline-flex items-center justify-center gap-1.5 transition ${
            section === 'classes'
              ? 'bg-indigo-600 text-white shadow-xs'
              : 'text-slate-600 hover:bg-slate-100'
          }`}
        >
          <GraduationCap className="w-4 h-4 shrink-0" />
          <span className="truncate">Quản lý lớp học ({classes.length})</span>
        </button>

        {canManageAccounts && (
          <button
            type="button"
            onClick={() => setSection('violations')}
            className={`px-3 py-2.5 rounded-xl text-xs font-bold inline-flex items-center justify-center gap-1.5 transition ${
              section === 'violations'
                ? 'bg-rose-600 text-white shadow-xs'
                : 'text-slate-600 hover:bg-slate-100'
            }`}
          >
            <ShieldAlert className="w-4 h-4 shrink-0" />
            <span className="truncate">Vi phạm ({totalViolationsCount})</span>
          </button>
        )}

        <button
          type="button"
          onClick={() => setSection('reports')}
          className={`px-3 py-2.5 rounded-xl text-xs font-bold inline-flex items-center justify-center gap-1.5 transition ${
            section === 'reports'
              ? 'bg-amber-600 text-white shadow-xs'
              : 'text-slate-600 hover:bg-slate-100'
          }`}
        >
          <Flag className="w-4 h-4 shrink-0" />
          <span className="truncate">
            Báo cáo ({visibleReports.filter((r) => r.status === 'pending').length})
          </span>
        </button>

        <button
          type="button"
          onClick={() => setSection('stars')}
          className={`px-3 py-2.5 rounded-xl text-xs font-bold inline-flex items-center justify-center gap-1.5 transition ${
            section === 'stars'
              ? 'bg-amber-500 text-slate-950 shadow-xs'
              : 'text-slate-700 hover:bg-amber-50'
          }`}
        >
          <span className="text-sm leading-none">⭐</span>
          <span className="truncate">Huy hiệu ⭐</span>
        </button>

        <button
          type="button"
          onClick={() => setSection('health')}
          className={`px-3 py-2.5 rounded-xl text-xs font-bold inline-flex items-center justify-center gap-1.5 transition ${
            section === 'health'
              ? 'bg-rose-600 text-white shadow-xs'
              : 'text-slate-700 hover:bg-rose-50'
          }`}
        >
          <span className="text-sm leading-none">💚</span>
          <span className="truncate">Sức khỏe ({moodHealthLogs.length})</span>
        </button>

        {canManageAccounts && (
          <button
            type="button"
            onClick={() => setSection('cleanup')}
            className={`px-3 py-2.5 rounded-xl text-xs font-bold inline-flex items-center justify-center gap-1.5 transition ${
              section === 'cleanup'
                ? 'bg-emerald-700 text-white shadow-xs'
                : 'text-slate-700 hover:bg-emerald-50'
            }`}
          >
            <span className="text-sm leading-none">🗄️</span>
            <span className="truncate">Lưu trữ 90 ngày</span>
          </button>
        )}
      </div>

      {/* =====================================================================
          MỤC 1: QUẢN LÝ USER CHIA 5 CỘT CHÍNH + THANH TÌM KIẾM 🔍
         ===================================================================== */}
      {section === 'users' && (
        <div className="space-y-4">
          {!canManageAccounts ? (
            <div className="space-y-4">
              {/* Khu vực dành riêng cho Phó Admin: Xóa tài khoản user bằng nút 🗑️ màu đỏ đậm */}
              {isDeputyAdmin && (
                <div className="bg-white/95 rounded-2xl p-5 border border-slate-200 space-y-3">
                  <div className="flex items-center gap-2">
                    <span className="text-lg" aria-hidden="true">🗑️</span>
                    <div>
                      <h3 className="font-bold text-slate-900 text-sm">
                        Quản lý & Xóa tài khoản Thành viên (Phó Admin)
                      </h3>
                      <p className="text-xs text-slate-500">
                        Phó Admin có quyền xóa tài khoản Thành viên vi phạm khỏi hệ thống (hiển thị hộp thoại xác nhận trước khi xóa).
                      </p>
                    </div>
                  </div>
                  <div className="divide-y divide-slate-100 max-h-80 overflow-y-auto">
                    {users
                      .filter((u) => u.id !== currentUser.id && u.systemRole === SYSTEM_ROLES.NORMAL_USER)
                      .map((u) => (
                        <div key={u.id} className="py-2.5 flex items-center justify-between gap-2 text-xs">
                          <div className="min-w-0">
                            <p className="font-bold text-slate-900 truncate">{u.name}</p>
                            <p className="text-[11px] text-slate-500">
                              @{u.username} • {MEMBER_TYPE_LABELS[u.memberType || 'member'] || 'Thành viên'}
                            </p>
                          </div>
                          <button
                            type="button"
                            onClick={() => setPendingDeleteUser(u)}
                            className="shrink-0 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-red-800 hover:bg-red-900 text-white font-extrabold transition"
                          >
                            <span aria-hidden="true">🗑️</span>
                            <span>Xóa tài khoản</span>
                          </button>
                        </div>
                      ))}
                  </div>
                </div>
              )}

              {/* Khu vực dành cho Admin: Cấp quyền Kho tài liệu */}
              {isRegularAdmin && (
                <div className="bg-white/95 rounded-2xl p-5 border border-slate-200 space-y-3">
                  <div className="flex items-center gap-2">
                    <Folder className="w-5 h-5 text-indigo-600" />
                    <div>
                      <h3 className="font-bold text-slate-900 text-sm">
                        Cấp quyền tải lên / tải xuống Kho tài liệu (Admin)
                      </h3>
                      <p className="text-xs text-slate-500">
                        Admin có thể cấp hoặc thu hồi quyền tải lên và tải về trong Kho tài liệu đối với Giáo viên thiện nguyện.
                      </p>
                    </div>
                  </div>
                  <div className="divide-y divide-slate-100">
                    {users
                      .filter((u) => u.accessStatus !== 'revoked' && u.systemRole === SYSTEM_ROLES.NORMAL_USER && u.memberType === 'teacher')
                      .map((u) => (
                        <div key={u.id} className="py-2.5 flex items-center justify-between gap-2 text-xs">
                          <div className="min-w-0">
                            <p className="font-bold text-slate-900 truncate">{u.name}</p>
                            <p className="text-[11px] text-slate-500">@{u.username} • Giáo viên thiện nguyện</p>
                          </div>
                          {onToggleVaultPermission && (
                            <button
                              type="button"
                              onClick={() => openUserActionConfirm(u, 'vault')}
                              className={`shrink-0 inline-flex items-center gap-1 px-3 py-1.5 rounded-xl font-bold transition ${
                                u.docVaultApproved
                                  ? 'bg-emerald-100 text-emerald-800 hover:bg-emerald-200'
                                  : 'bg-indigo-600 text-white hover:bg-indigo-700'
                              }`}
                            >
                              <Folder className="w-3.5 h-3.5" />
                              <span>{u.docVaultApproved ? 'Đã cấp quyền' : 'Cấp quyền Kho tài liệu'}</span>
                            </button>
                          )}
                        </div>
                      ))}
                  </div>
                </div>
              )}

              {/* Khu vực quản lý tất cả bài đăng trên trang Cộng đồng (Dành cho Phó Admin & Admin) */}
              <div className="bg-white/95 rounded-2xl p-5 border border-slate-200 space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <div>
                    <h3 className="font-bold text-slate-900 text-sm">
                      Quản lý bài đăng trên trang Cộng đồng ({posts.length})
                    </h3>
                    <p className="text-xs text-slate-500">
                      Phó Admin và Admin có toàn quyền kiểm tra và xóa bất kỳ bài đăng nào trên trang Cộng đồng.
                    </p>
                  </div>
                </div>
                <div className="divide-y divide-slate-100 max-h-96 overflow-y-auto">
                  {posts.length === 0 ? (
                    <p className="py-6 text-center text-xs text-slate-400">Chưa có bài đăng nào.</p>
                  ) : (
                    posts.map((p) => (
                      <div key={p.id} className="py-2.5 flex items-start justify-between gap-3 text-xs">
                        <div className="min-w-0 flex-1">
                          <p className="font-bold text-slate-900">
                            {p.author} <span className="text-slate-400 font-normal">• #{p.tag} • {p.time}</span>
                          </p>
                          <p className="text-slate-700 line-clamp-2 mt-0.5 break-words">{p.content}</p>
                        </div>
                        <button
                          type="button"
                          onClick={() => onDeletePost(p.id)}
                          className="shrink-0 inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-rose-50 hover:bg-rose-100 text-rose-700 font-bold"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                          <span>Xóa bài</span>
                        </button>
                      </div>
                    ))
                  )}
                </div>
              </div>
            </div>
          ) : (
            <>
              {/* Thanh tìm kiếm 🔍 nổi bật + Lọc Online/Offline + Chọn nhanh 5 cột */}
              <div className="bg-white/95 rounded-2xl p-3.5 sm:p-4 border border-slate-200 shadow-xs space-y-3">
                <div className="flex flex-col sm:flex-row gap-2.5">
                  {/* Ô tìm kiếm thông tin người dùng hiển thị bằng 🔍 */}
                  <div className="relative flex-1">
                    <span
                      aria-hidden="true"
                      className="absolute left-3 top-1/2 -translate-y-1/2 text-sm select-none"
                    >
                      🔍
                    </span>
                    <input
                      type="text"
                      value={accountQuery}
                      onChange={(e) => setAccountQuery(e.target.value)}
                      placeholder="Tìm kiếm người dùng (Họ tên, ID, vai trò, ngày tạo TK...)"
                      className="w-full pl-9 pr-8 py-2.5 rounded-xl bg-slate-50 border border-slate-300 text-xs sm:text-sm focus:bg-white focus:ring-2 focus:ring-rose-500 focus:outline-none"
                    />
                    {accountQuery && (
                      <button
                        type="button"
                        onClick={() => setAccountQuery('')}
                        aria-label="Xóa từ khóa tìm kiếm"
                        className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-slate-400 hover:text-slate-700"
                      >
                        <X className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>

                  {/* Bộ lọc Online / Offline */}
                  <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-xl shrink-0 self-start sm:self-auto text-xs font-bold">
                    {[
                      { id: 'all', label: `Tất cả (${totalRegisteredUsers})` },
                      { id: 'online', label: `Online (${onlineUsersCount})` },
                      { id: 'offline', label: `Offline (${offlineUsersCount})` }
                    ].map((f) => (
                      <button
                        key={f.id}
                        type="button"
                        onClick={() => setStatusFilter(f.id)}
                        className={`px-2.5 py-1.5 rounded-lg transition whitespace-nowrap ${
                          statusFilter === f.id
                            ? 'bg-white text-slate-900 shadow-xs'
                            : 'text-slate-600 hover:text-slate-900'
                        }`}
                      >
                        {f.label}
                      </button>
                    ))}
                  </div>

                  {canManageAccounts && (
                    <select
                      value={createdSort}
                      onChange={(e) => setCreatedSort(e.target.value)}
                      aria-label="Sắp xếp theo thời gian tạo tài khoản"
                      className="px-2.5 py-1.5 rounded-xl bg-indigo-50 border border-indigo-200 text-indigo-900 text-xs font-bold shrink-0"
                    >
                      <option value="default">Sắp xếp: Online</option>
                      <option value="newest">🕒 Tạo TK: Mới nhất</option>
                      <option value="oldest">🕒 Tạo TK: Sớm nhất</option>
                    </select>
                  )}
                </div>

                {/* Bộ chọn hiển thị cả 7 cột hoặc phóng to 1 cột cụ thể */}
                <div className="flex items-center gap-1.5 overflow-x-auto pb-0.5 text-xs">
                  <button
                    type="button"
                    onClick={() => setFocusedColumn('all')}
                    className={`shrink-0 px-3 py-1.5 rounded-full font-bold border transition ${
                      focusedColumn === 'all'
                        ? 'bg-slate-900 text-white border-slate-900'
                        : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
                    }`}
                  >
                    Xem đủ 7 cột
                  </button>
                  {userColumns.map((col) => {
                    const active = focusedColumn === col.id;
                    return (
                      <button
                        key={col.id}
                        type="button"
                        onClick={() => setFocusedColumn(active ? 'all' : col.id)}
                        className={`shrink-0 px-3 py-1.5 rounded-full font-bold border inline-flex items-center gap-1.5 transition ${
                          active
                            ? 'bg-rose-600 text-white border-rose-600'
                            : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                        }`}
                      >
                        <span>{col.title}</span>
                        <span className={`text-[10px] px-1.5 py-0.5 rounded-full ${active ? 'bg-white/25 text-white' : col.countBadge}`}>
                          {col.items.length}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* LƯỚI 7 CỘT CHÍNH (Desktop rộng hiển thị 7 cột song song, Mobile/Tablet vuốt ngang hoặc bấm lọc 1 cột) */}
              <div
                className={
                  focusedColumn === 'all'
                    ? 'flex 2xl:grid 2xl:grid-cols-7 gap-3 overflow-x-auto pb-2 snap-x'
                    : 'grid grid-cols-1 max-w-2xl mx-auto gap-3'
                }
              >
                {columnsToRender.map((col) => (
                  <div
                    key={col.id}
                    className={`rounded-2xl border bg-slate-50/70 flex flex-col overflow-hidden shrink-0 snap-start ${
                      focusedColumn === 'all' ? 'w-[260px] sm:w-[275px] 2xl:w-auto' : 'w-full'
                    } ${col.borderClass}`}
                  >
                    {/* Tiêu đề cột */}
                    <div className={`px-3.5 py-3 border-b ${col.headerClass}`}>
                      <div className="flex items-center justify-between gap-2">
                        <h3 className="font-extrabold text-xs sm:text-sm truncate">{col.title}</h3>
                        <span className={`text-[11px] font-extrabold px-2 py-0.5 rounded-full shrink-0 ${col.countBadge}`}>
                          {col.items.length}
                        </span>
                      </div>
                      <p className="text-[10px] opacity-75 mt-0.5 truncate">{col.subtitle}</p>
                    </div>

                    {/* Danh sách user trong cột */}
                    <div className="p-2.5 space-y-2.5 flex-1 max-h-[62dvh] overflow-y-auto">
                      {col.items.length === 0 ? (
                        <div className="py-8 text-center text-[11px] text-slate-400">
                          {accountQuery ? 'Không có kết quả khớp 🔍' : 'Trống'}
                        </div>
                      ) : (
                        col.items.map((u) => renderUserCard(u, col.id))
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </>
          )}
        </div>
      )}

      {/* =====================================================================
          MỤC 2: QUẢN LÝ LỚP HỌC (THƯ MỤC "DANH SÁCH TÀI KHOẢN" + 8 MỤC CON LỚP HỌC)
         ===================================================================== */}
      {section === 'classes' && (
        <div className="space-y-4">
          {/* Thư mục mới "Danh sách tài khoản" + Thanh chọn 8 mục con Lớp học */}
          <div className="bg-white/95 rounded-2xl p-3.5 sm:p-4 border border-slate-200 shadow-xs space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h3 className="font-extrabold text-slate-900 text-sm sm:text-base flex items-center gap-2">
                  <GraduationCap className="w-5 h-5 text-indigo-600" />
                  <span>Quản lý lớp học theo cấp độ & chuyên ngành</span>
                </h3>
                <p className="text-xs text-slate-500 mt-0.5">
                  Mở thư mục <strong>Danh sách tài khoản</strong> (file Excel tổng hợp) hoặc chọn 1 trong 8 nhóm lớp bên dưới.
                </p>
              </div>
              {!showAccountListFolder && (
                <button
                  type="button"
                  onClick={() => handleOpenCreateClassForCategory(activeClassCategory)}
                  className="shrink-0 inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold shadow-xs transition"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Tạo {activeCategoryMeta.label}</span>
                </button>
              )}
            </div>

            {/* THƯ MỤC MỚI: "Danh sách tài khoản" */}
            <button
              type="button"
              onClick={() => {
                setShowAccountListFolder((prev) => !prev);
                setShowNewClass(false);
              }}
              className={`w-full p-3.5 rounded-2xl border-2 text-left transition flex items-center justify-between gap-3 ${
                showAccountListFolder
                  ? 'border-emerald-600 bg-emerald-50/80 shadow-xs'
                  : 'border-emerald-200 bg-gradient-to-r from-emerald-50/60 to-teal-50/40 hover:border-emerald-400'
              }`}
            >
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-11 h-11 rounded-xl bg-emerald-600 text-white flex items-center justify-center shrink-0 shadow-2xs">
                  <Folder className="w-5 h-5" />
                </div>
                <div className="min-w-0">
                  <p className="font-extrabold text-slate-900 text-xs sm:text-sm flex items-center gap-1.5 flex-wrap">
                    <span>📁 Danh sách tài khoản</span>
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 border border-emerald-200">
                      File Excel (.xlsx)
                    </span>
                  </p>
                  <p className="text-[11px] text-slate-600 mt-0.5 truncate">
                    Tổng hợp {masterAccountRecords.length} tài khoản • Đã xếp lớp: <strong>{assignedAccountRecords.length}</strong> • Chưa xếp lớp: <strong>{unassignedAccountRecords.length}</strong>
                  </p>
                </div>
              </div>
              <span className="shrink-0 text-xs font-bold px-3 py-1.5 rounded-xl bg-white border border-emerald-200 text-emerald-800">
                {showAccountListFolder ? 'Đang mở' : 'Mở thư mục'}
              </span>
            </button>

            {/* Lưới 8 mục con */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {CLASS_CATEGORIES.map((cat) => {
                const count = (classesByCategory[cat.id] || []).length;
                const active = !showAccountListFolder && activeClassCategory === cat.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => {
                      setShowAccountListFolder(false);
                      setActiveClassCategory(cat.id);
                      setShowNewClass(false);
                    }}
                    className={`p-2.5 rounded-xl border-2 text-left transition flex items-center justify-between gap-2 ${
                      active
                        ? 'border-indigo-600 bg-indigo-50/70 shadow-xs'
                        : 'border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50'
                    }`}
                  >
                    <span className={`font-bold text-xs sm:text-sm truncate ${active ? 'text-indigo-900' : 'text-slate-800'}`}>
                      {cat.label}
                    </span>
                    <span
                      className={`text-[10px] font-extrabold px-2 py-0.5 rounded-full shrink-0 border ${
                        active ? 'bg-indigo-600 text-white border-indigo-600' : cat.badgeClass
                      }`}
                    >
                      {count}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* GIAO DIỆN BÊN TRONG THƯ MỤC "DANH SÁCH TÀI KHOẢN" */}
          {showAccountListFolder ? (
            <div className="bg-white/95 rounded-2xl p-4 sm:p-5 border-2 border-emerald-200 shadow-xs space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-100">
                <button
                  type="button"
                  onClick={() => setShowAccountListFolder(false)}
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-700 hover:text-slate-900 bg-slate-100 hover:bg-slate-200 px-3 py-1.5 rounded-xl transition"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  <span>Quay lại các nhóm lớp học</span>
                </button>

                <span className="text-xs font-bold text-emerald-800 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200">
                  📁 Quản lý lớp học / Danh sách tài khoản
                </span>
              </div>

              {/* Thẻ File Excel tổng hợp tất cả tài khoản user trên hệ thống */}
              <div className="p-4 rounded-2xl bg-gradient-to-r from-emerald-50 via-teal-50/70 to-white border border-emerald-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="flex items-start gap-3 min-w-0">
                  <div className="w-12 h-12 rounded-2xl bg-emerald-600 text-white flex items-center justify-center shrink-0 shadow-xs">
                    <FileSpreadsheet className="w-6 h-6" />
                  </div>
                  <div className="min-w-0">
                    <h4 className="font-extrabold text-slate-900 text-sm sm:text-base break-words">
                      Danh_sach_tai_khoan_Nhat_Tam.xlsx
                    </h4>
                    <p className="text-xs text-slate-600 mt-0.5 leading-relaxed">
                      File Excel gồm 4 trang tính: <strong>Tổng hợp tất cả tài khoản ({masterAccountRecords.length})</strong>,{' '}
                      <strong>Đã xếp lớp ({assignedAccountRecords.length})</strong>,{' '}
                      <strong>Chưa xếp lớp ({unassignedAccountRecords.length})</strong> và <strong>Thống kê tổng quan</strong> (liên kết lớp học, quyền hạn, bài đăng & điểm Quiz).
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() =>
                    downloadAccountsExcelWorkbook({
                      users,
                      classes,
                      posts,
                      examScores,
                      quizProgressByUser,
                      currentUserId: currentUser.id
                    })
                  }
                  className="shrink-0 inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs sm:text-sm font-extrabold shadow-sm transition"
                >
                  <Download className="w-4 h-4" />
                  <span>Tải file Excel (.xlsx)</span>
                </button>
              </div>

              {/* Thanh lọc & tìm kiếm trực tiếp trong thư mục Danh sách tài khoản */}
              <div className="space-y-2.5">
                <div className="flex flex-wrap gap-1.5 text-xs font-bold">
                  {[
                    { id: 'all', label: `Tất cả (${masterAccountRecords.length})` },
                    { id: 'assigned', label: `Đã xếp lớp (${assignedAccountRecords.length})` },
                    { id: 'unassigned', label: `Chưa xếp lớp (${unassignedAccountRecords.length})` },
                    {
                      id: 'unassigned_students',
                      label: `Học viên chưa xếp lớp (${unassignedAccountRecords.filter((r) => r.user.memberType === 'student').length})`
                    },
                    {
                      id: 'teachers',
                      label: `Giáo viên thiện nguyện (${masterAccountRecords.filter((r) => r.user.memberType === 'teacher').length})`
                    }
                  ].map((tabItem) => (
                    <button
                      key={tabItem.id}
                      type="button"
                      onClick={() => setAccountFolderFilter(tabItem.id)}
                      className={`px-3 py-1.5 rounded-full border transition ${
                        accountFolderFilter === tabItem.id
                          ? 'bg-slate-900 text-white border-slate-900'
                          : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                      }`}
                    >
                      {tabItem.label}
                    </button>
                  ))}
                </div>

                <div className="relative">
                  <span aria-hidden="true" className="absolute left-3 top-1/2 -translate-y-1/2 text-xs select-none">
                    🔍
                  </span>
                  <input
                    type="text"
                    value={accountFolderQuery}
                    onChange={(e) => setAccountFolderQuery(e.target.value)}
                    placeholder="Tìm kiếm tài khoản theo họ tên, ID, lớp học, trạng thái đã/chưa xếp lớp..."
                    className="w-full pl-8 pr-3 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs sm:text-sm focus:bg-white focus:ring-2 focus:ring-emerald-500 focus:outline-none"
                  />
                </div>
              </div>

              {/* Bảng danh sách tài khoản chi tiết + liên kết xếp lớp nhanh */}
              <div className="divide-y divide-slate-100 max-h-[58dvh] overflow-y-auto border border-slate-200 rounded-2xl">
                {filteredFolderAccountRecords.length === 0 ? (
                  <div className="py-10 text-center text-xs text-slate-500">
                    Không có tài khoản nào khớp bộ lọc hiện tại.
                  </div>
                ) : (
                  filteredFolderAccountRecords.map((rec, idx) => {
                    const u = rec.user;
                    const canQuickAssign =
                      u.accessStatus !== 'revoked' &&
                      (u.memberType === 'student' ||
                        u.memberType === 'teacher' ||
                        isAnyAdminRole(u.systemRole));
                    const assignRole = u.memberType === 'student' ? 'student' : 'teacher';
                    const availableClassesForUser = classes.filter((c) => {
                      const field = assignRole === 'student' ? 'studentIds' : 'teacherIds';
                      return !(c[field] || []).includes(u.id);
                    });
                    const chosenClassId =
                      quickAssignClassByUser[u.id] || availableClassesForUser[0]?.id || '';

                    return (
                      <div
                        key={u.id}
                        className="p-3.5 bg-white hover:bg-slate-50/70 flex flex-col lg:flex-row lg:items-center justify-between gap-3 text-xs"
                      >
                        <div className="space-y-1 min-w-0 flex-1">
                          <div className="flex items-center gap-2 flex-wrap">
                            <span className="text-[11px] font-bold text-slate-400">#{idx + 1}</span>
                            <button
                              type="button"
                              onClick={() => onViewProfile(u)}
                              className="font-extrabold text-sm text-slate-900 hover:text-rose-600 hover:underline text-left"
                            >
                              {u.name}
                            </button>
                            <span className="text-[11px] font-semibold text-slate-500">
                              @{u.username}
                            </span>
                            <span
                              className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                                MEMBER_TYPE_BADGE_CLASS[u.memberType || 'member'] || 'bg-slate-100 text-slate-700'
                              }`}
                            >
                              {rec.memberTypeLabel}
                            </span>
                            <span
                              className={`text-[10px] font-extrabold px-2 py-0.5 rounded-full ${
                                rec.isAssigned
                                  ? 'bg-emerald-100 text-emerald-800 border border-emerald-200'
                                  : 'bg-amber-100 text-amber-900 border border-amber-200'
                              }`}
                            >
                              {rec.assignmentStatusLabel}
                            </span>
                          </div>

                          <p className="text-[11px] text-slate-600">
                            <strong>Lớp tham gia:</strong> {rec.classNamesSummary}
                            {rec.isAssigned && ` (${rec.classRoleLabel})`}
                          </p>

                          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] text-slate-500">
                            <span>Vai trò: <strong>{rec.systemRoleLabel}</strong></span>
                            <span>• Phòng học: <strong>{rec.classroomPermLabel}</strong></span>
                            <span>• Bài đăng: <strong>{rec.userPostsCount}</strong></span>
                            <span>• Điểm Quiz: <strong>{rec.totalQuizScore}</strong></span>
                            <span>• Tạo TK: <strong>{rec.createdAtLabel}</strong></span>
                          </div>
                        </div>

                        {/* Liên kết trực tiếp chức năng Xếp lớp & Huỷ xếp lớp (đều có xác nhận lại) */}
                        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-1.5 shrink-0">
                          {canQuickAssign && availableClassesForUser.length > 0 && (
                            <div className="flex items-center gap-1.5">
                              <select
                                value={chosenClassId}
                                onChange={(e) =>
                                  setQuickAssignClassByUser((prev) => ({
                                    ...prev,
                                    [u.id]: e.target.value
                                  }))
                                }
                                className="px-2.5 py-1.5 rounded-xl border border-slate-300 bg-white text-xs font-semibold text-slate-800 max-w-[165px]"
                              >
                                {availableClassesForUser.map((c) => (
                                  <option key={c.id} value={c.id}>
                                    {c.code} - {c.title}
                                  </option>
                                ))}
                              </select>
                              <button
                                type="button"
                                onClick={() => {
                                  const targetClsObj = classes.find((c) => c.id === chosenClassId);
                                  if (!targetClsObj) return;
                                  setPendingClassMemberAction({
                                    title: 'Xác nhận xếp lớp cho tài khoản',
                                    desc: `Bạn có chắc chắn muốn xếp "${u.name}" (@${u.username}) vào lớp "${targetClsObj.code} - ${targetClsObj.title}" không?`,
                                    confirmLabel: 'Xác nhận xếp lớp',
                                    btnClass: 'bg-indigo-600 hover:bg-indigo-700 text-white',
                                    classId: targetClsObj.id,
                                    userId: u.id,
                                    roleInClass: assignRole
                                  });
                                }}
                                className="px-3 py-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold whitespace-nowrap transition"
                              >
                                + Xếp lớp
                              </button>
                            </div>
                          )}

                          {rec.joinedClasses.length > 0 && (() => {
                            const selectedUnassignId =
                              quickUnassignClassByUser[u.id] &&
                              rec.joinedClasses.some((jc) => jc.id === quickUnassignClassByUser[u.id])
                                ? quickUnassignClassByUser[u.id]
                                : rec.joinedClasses[0].id;
                            const targetUnassignCls =
                              rec.joinedClasses.find((jc) => jc.id === selectedUnassignId) ||
                              rec.joinedClasses[0];
                            const roleInTargetCls = (targetUnassignCls.teacherIds || []).includes(u.id)
                              ? 'teacher'
                              : 'student';

                            return (
                              <div className="flex items-center gap-1.5">
                                {rec.joinedClasses.length > 1 && (
                                  <select
                                    value={selectedUnassignId}
                                    onChange={(e) =>
                                      setQuickUnassignClassByUser((prev) => ({
                                        ...prev,
                                        [u.id]: e.target.value
                                      }))
                                    }
                                    className="px-2 py-1.5 rounded-xl border border-rose-200 bg-rose-50/50 text-xs font-semibold text-rose-900 max-w-[145px]"
                                  >
                                    {rec.joinedClasses.map((jc) => (
                                      <option key={jc.id} value={jc.id}>
                                        {jc.code}
                                      </option>
                                    ))}
                                  </select>
                                )}
                                <button
                                  type="button"
                                  onClick={() =>
                                    setPendingClassMemberAction({
                                      title: 'Xác nhận huỷ xếp lớp',
                                      desc: `Bạn có chắc chắn muốn xoá "${u.name}" (@${u.username}) khỏi lớp "${targetUnassignCls.code} - ${targetUnassignCls.title}" không?`,
                                      confirmLabel: 'Xác nhận huỷ xếp lớp',
                                      btnClass: 'bg-rose-600 hover:bg-rose-700 text-white',
                                      classId: targetUnassignCls.id,
                                      userId: u.id,
                                      roleInClass: roleInTargetCls
                                    })
                                  }
                                  className="px-3 py-1.5 rounded-xl bg-rose-100 hover:bg-rose-200 text-rose-800 border border-rose-200 text-xs font-bold whitespace-nowrap transition"
                                >
                                  Huỷ xếp lớp
                                </button>
                              </div>
                            );
                          })()}
                        </div>
                      </div>
                    );
                  })
                )}
              </div>
            </div>
          ) : (
            <>

          {/* Form Tạo lớp học mới */}
          {showNewClass && (
            <form
              onSubmit={handleAddClass}
              className="bg-white/95 rounded-2xl p-4 sm:p-5 border-2 border-indigo-200 shadow-sm grid grid-cols-1 sm:grid-cols-2 gap-3"
            >
              <div className="sm:col-span-2 flex items-center justify-between">
                <h4 className="font-bold text-indigo-950 text-sm">
                  Tạo lớp mới trong mục {CLASS_CATEGORIES.find((c) => c.id === classForm.category)?.label}
                </h4>
                <button
                  type="button"
                  onClick={() => setShowNewClass(false)}
                  className="p-1 text-slate-400 hover:text-slate-700"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <select
                value={classForm.category}
                onChange={(e) => setClassForm({ ...classForm, category: e.target.value })}
                className="px-3 py-2 rounded-xl border border-slate-300 text-xs bg-white font-semibold"
              >
                {CLASS_CATEGORIES.map((cat) => (
                  <option key={cat.id} value={cat.id}>
                    Danh mục: {cat.label}
                  </option>
                ))}
              </select>

              <input
                type="text"
                required
                value={classForm.code}
                onChange={(e) => setClassForm({ ...classForm, code: e.target.value })}
                placeholder={`Mã lớp (VD: ${classForm.category}A - Khóa 21) *`}
                className="px-3 py-2 rounded-xl border border-slate-300 text-xs"
              />

              <input
                type="text"
                required
                value={classForm.title}
                onChange={(e) => setClassForm({ ...classForm, title: e.target.value })}
                placeholder="Tên lớp học *"
                className="px-3 py-2 rounded-xl border border-slate-300 text-xs"
              />

              <select
                value={classForm.scheduleGroup}
                onChange={(e) => setClassForm({ ...classForm, scheduleGroup: e.target.value })}
                className="px-3 py-2 rounded-xl border border-slate-300 text-xs bg-white"
              >
                <option value="mon_wed_fri">Thứ 2, Thứ 4, Thứ 6 • 21:00 ~ 22:30 (Giờ Nhật)</option>
                <option value="tue_thu_sat">Thứ 3, Thứ 5, Thứ 7 • 21:00 ~ 22:30 (Giờ Nhật)</option>
              </select>

              <input
                type="url"
                value={classForm.teamsUrl}
                onChange={(e) => setClassForm({ ...classForm, teamsUrl: e.target.value })}
                placeholder="Link phòng học"
                className="px-3 py-2 rounded-xl border border-slate-300 text-xs"
              />

              <input
                type="text"
                value={classForm.note}
                onChange={(e) => setClassForm({ ...classForm, note: e.target.value })}
                placeholder="Ghi chú nội quy lớp"
                className="px-3 py-2 rounded-xl border border-slate-300 text-xs"
              />

              <div className="sm:col-span-2 p-3 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-between gap-3">
                <div className="flex items-center gap-3 min-w-0">
                  {classForm.avatarUrl ? (
                    <img
                      src={classForm.avatarUrl}
                      alt="Ảnh đại diện lớp"
                      className="w-11 h-11 rounded-xl object-cover border border-indigo-200 shrink-0"
                    />
                  ) : (
                    <div className="w-11 h-11 rounded-xl bg-indigo-100 text-indigo-700 font-bold text-xs flex items-center justify-center shrink-0">
                      Ảnh lớp
                    </div>
                  )}
                  <div className="min-w-0">
                    <p className="font-bold text-xs text-slate-800">Ảnh đại diện của lớp</p>
                    <p className="text-[11px] text-slate-500 truncate">
                      Kích cỡ nhỏ gọn giúp học viên dễ nhận diện và tìm thấy lớp
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-1.5 shrink-0">
                  <label className="cursor-pointer inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white hover:bg-indigo-50 border border-indigo-200 text-indigo-700 text-xs font-bold transition">
                    <span>📷 Tải ảnh</span>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleClassAvatarPick}
                      className="hidden"
                    />
                  </label>
                  {classForm.avatarUrl && (
                    <button
                      type="button"
                      onClick={() => setClassForm((prev) => ({ ...prev, avatarUrl: '' }))}
                      className="px-2 py-1.5 rounded-xl bg-slate-200 hover:bg-slate-300 text-slate-700 text-xs font-semibold"
                    >
                      Xóa
                    </button>
                  )}
                </div>
              </div>

              <button
                type="submit"
                className="sm:col-span-2 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold"
              >
                Lưu & Tạo lớp học
              </button>
            </form>
          )}

          {/* Danh sách lớp trong mục con đang chọn */}
          {activeCategoryClasses.length === 0 ? (
            <div className="bg-white/95 rounded-2xl p-8 border border-slate-200 text-center space-y-2.5">
              <p className="font-bold text-sm text-slate-800">
                Chưa có lớp nào trong mục {activeCategoryMeta.label}
              </p>
              <p className="text-xs text-slate-500">
                Nhấn nút bên dưới để tạo lớp học mới và phân công Giáo viên, Học viên.
              </p>
              <button
                type="button"
                onClick={() => handleOpenCreateClassForCategory(activeClassCategory)}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Tạo {activeCategoryMeta.label} đầu tiên</span>
              </button>
            </div>
          ) : (
            activeCategoryClasses.map((cls) => {
              const memberQ = (classMemberSearch[cls.id] || '').trim().toLowerCase();
              const activeMemberPool = users
                .filter((u) => u.accessStatus !== 'revoked')
                .filter((u) => {
                  if (!memberQ) return true;
                  return (
                    (u.name || '').toLowerCase().includes(memberQ) ||
                    (u.username || '').toLowerCase().includes(memberQ)
                  );
                });

              return (
                <div key={cls.id} className="bg-white/95 rounded-2xl p-4 sm:p-5 border border-slate-200 shadow-xs space-y-3.5">
                  <div className="flex flex-wrap items-start justify-between gap-2 pb-2.5 border-b border-slate-100">
                    <div className="flex items-start gap-3 min-w-0">
                      {cls.avatarUrl ? (
                        <img
                          src={cls.avatarUrl}
                          alt={cls.title}
                          className="w-11 h-11 rounded-xl object-cover border border-indigo-200 shrink-0"
                        />
                      ) : (
                        <div className="w-11 h-11 rounded-xl bg-indigo-50 border border-indigo-100 text-indigo-700 font-extrabold text-xs flex items-center justify-center shrink-0">
                          {(cls.code || 'NT').slice(0, 4)}
                        </div>
                      )}
                      <div className="min-w-0">
                        <div className="flex items-center gap-1.5 flex-wrap">
                          <span className={`text-[11px] font-bold px-2 py-0.5 rounded-md border ${activeCategoryMeta.badgeClass}`}>
                            {activeCategoryMeta.label}
                          </span>
                          <span className="text-xs font-bold px-2 py-0.5 rounded-md bg-indigo-50 text-indigo-700">
                            {cls.code}
                          </span>
                          <span className="font-bold text-slate-900 text-sm">{cls.title}</span>
                        </div>
                        <p className="text-xs text-slate-500 mt-1">
                          {cls.schedule} • <strong>{cls.teacherIds.length} GV</strong> • <strong>{cls.studentIds.length} HV</strong>
                        </p>
                      </div>
                    </div>

                    {canManageAccounts && onDeleteClass && (
                      confirmDeleteClassId === cls.id ? (
                        <div className="inline-flex items-center gap-1.5 bg-rose-50 border border-rose-200 rounded-lg px-2.5 py-1 text-xs">
                          <button
                            type="button"
                            onClick={() => {
                              onDeleteClass(cls.id);
                              setConfirmDeleteClassId(null);
                            }}
                            className="font-bold text-rose-700"
                          >
                            Xóa lớp
                          </button>
                          <span className="text-slate-300">|</span>
                          <button
                            type="button"
                            onClick={() => setConfirmDeleteClassId(null)}
                            className="text-slate-500"
                          >
                            Hủy
                          </button>
                        </div>
                      ) : (
                        <button
                          type="button"
                          onClick={() => setConfirmDeleteClassId(cls.id)}
                          className="p-1.5 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50"
                          title="Xóa lớp học"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      )
                    )}
                  </div>

                  {/* Tìm nhanh GV / HV để thêm vào lớp bằng 🔍 */}
                  <div className="relative">
                    <span aria-hidden="true" className="absolute left-3 top-1/2 -translate-y-1/2 text-xs select-none">
                      🔍
                    </span>
                    <input
                      type="text"
                      value={classMemberSearch[cls.id] || ''}
                      onChange={(e) =>
                        setClassMemberSearch({ ...classMemberSearch, [cls.id]: e.target.value })
                      }
                      placeholder="Tìm nhanh Giáo viên / Học viên theo tên hoặc ID để thêm vào lớp..."
                      className="w-full pl-8 pr-3 py-1.5 rounded-xl bg-slate-50 border border-slate-200 text-xs focus:bg-white focus:ring-2 focus:ring-indigo-500 focus:outline-none"
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {/* Cột Giáo viên */}
                    <div className="space-y-2">
                      <h4 className="text-xs font-bold text-indigo-900 uppercase tracking-wider">
                        Giáo viên phụ trách ({cls.teacherIds.length})
                      </h4>
                      <div className="space-y-1.5 max-h-56 overflow-y-auto pr-0.5">
                        {activeMemberPool
                          .filter((u) => u.memberType === 'teacher' || isAnyAdminRole(u.systemRole))
                          .map((u) => {
                          const inClass = cls.teacherIds.includes(u.id);
                          const targetProtectedForAdmin =
                            isRegularAdmin && isSuperOrDeputy(u.systemRole);
                          return (
                            <div
                              key={u.id}
                              className={`flex items-center justify-between gap-2 p-2 rounded-xl border text-xs ${
                                inClass ? 'bg-indigo-50/50 border-indigo-200' : 'bg-slate-50 border-slate-100'
                              }`}
                            >
                              <button
                                type="button"
                                onClick={() => onViewProfile(u)}
                                className="text-left min-w-0 hover:text-indigo-700"
                              >
                                <div className="font-semibold text-slate-900 truncate">{u.name}</div>
                                <div className="text-[10px] text-slate-500">@{u.username}</div>
                              </button>
                              <button
                                type="button"
                                disabled={targetProtectedForAdmin && inClass}
                                onClick={() =>
                                  setPendingClassMemberAction({
                                    title: inClass
                                      ? 'Xác nhận xóa Giáo viên phụ trách'
                                      : 'Xác nhận thêm Giáo viên phụ trách',
                                    desc: inClass
                                      ? `Bạn có chắc chắn muốn xóa Giáo viên "${u.name}" (@${u.username}) khỏi lớp "${cls.code} - ${cls.title}" không?`
                                      : `Bạn có chắc chắn muốn thêm Giáo viên "${u.name}" (@${u.username}) phụ trách lớp "${cls.code} - ${cls.title}" không?`,
                                    confirmLabel: inClass ? 'Xác nhận xóa GV' : 'Xác nhận thêm GV',
                                    btnClass: inClass
                                      ? 'bg-rose-600 hover:bg-rose-700 text-white'
                                      : 'bg-indigo-600 hover:bg-indigo-700 text-white',
                                    classId: cls.id,
                                    userId: u.id,
                                    roleInClass: 'teacher'
                                  })
                                }
                                className={`shrink-0 inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] font-bold transition disabled:opacity-40 ${
                                  inClass
                                    ? 'bg-rose-100 text-rose-700 hover:bg-rose-200'
                                    : 'bg-indigo-600 text-white hover:bg-indigo-700'
                                }`}
                              >
                                {inClass ? <UserMinus className="w-3 h-3" /> : <UserCheck className="w-3 h-3" />}
                                <span>{inClass ? 'Xóa GV' : 'Thêm GV'}</span>
                              </button>
                            </div>
                          );
                        })}
                      </div>
                    </div>

                    {/* Cột Học viên */}
                    <div className="space-y-2">
                      <h4 className="text-xs font-bold text-emerald-900 uppercase tracking-wider">
                        Học viên trong lớp ({cls.studentIds.length})
                      </h4>
                      <div className="space-y-1.5 max-h-56 overflow-y-auto pr-0.5">
                        {activeMemberPool
                          .filter((u) => u.memberType === 'student')
                          .map((u) => {
                          const inClass = cls.studentIds.includes(u.id);
                          return (
                            <div
                              key={u.id}
                              className={`flex items-center justify-between gap-2 p-2 rounded-xl border text-xs ${
                                inClass ? 'bg-emerald-50/50 border-emerald-200' : 'bg-slate-50 border-slate-100'
                              }`}
                            >
                              <button
                                type="button"
                                onClick={() => onViewProfile(u)}
                                className="text-left min-w-0 hover:text-emerald-700"
                              >
                                <div className="font-semibold text-slate-900 truncate">{u.name}</div>
                                <div className="text-[10px] text-slate-500">@{u.username}</div>
                              </button>
                              <button
                                type="button"
                                onClick={() =>
                                  setPendingClassMemberAction({
                                    title: inClass
                                      ? 'Xác nhận xóa Học viên khỏi lớp'
                                      : 'Xác nhận thêm Học viên vào lớp',
                                    desc: inClass
                                      ? `Bạn có chắc chắn muốn xóa Học viên "${u.name}" (@${u.username}) khỏi lớp "${cls.code} - ${cls.title}" không?`
                                      : `Bạn có chắc chắn muốn thêm Học viên "${u.name}" (@${u.username}) vào lớp "${cls.code} - ${cls.title}" không?`,
                                    confirmLabel: inClass ? 'Xác nhận xóa HV' : 'Xác nhận thêm HV',
                                    btnClass: inClass
                                      ? 'bg-rose-600 hover:bg-rose-700 text-white'
                                      : 'bg-emerald-600 hover:bg-emerald-700 text-white',
                                    classId: cls.id,
                                    userId: u.id,
                                    roleInClass: 'student'
                                  })
                                }
                                className={`shrink-0 inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] font-bold transition ${
                                  inClass
                                    ? 'bg-rose-100 text-rose-700 hover:bg-rose-200'
                                    : 'bg-emerald-600 text-white hover:bg-emerald-700'
                                }`}
                              >
                                {inClass ? <UserMinus className="w-3 h-3" /> : <UserCheck className="w-3 h-3" />}
                                <span>{inClass ? 'Xóa HV' : 'Thêm HV'}</span>
                              </button>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })
          )}
            </>
          )}
        </div>
      )}

      {/* =====================================================================
          MỤC 3: BÀI ĐĂNG & NỘI DUNG VI PHẠM
         ===================================================================== */}
      {section === 'violations' && canManageAccounts && (
        <div className="space-y-4">
          <div className="bg-white/95 rounded-2xl p-4 sm:p-5 border border-rose-200 shadow-xs space-y-3">
            <h3 className="font-bold text-rose-800 text-sm flex items-center gap-2">
              <ShieldAlert className="w-4 h-4" />
              <span>Nội dung / Hình ảnh vi phạm bị hệ thống tự động chặn ({violationLogs.length})</span>
            </h3>
            {violationLogs.length === 0 ? (
              <p className="text-xs text-slate-500">Chưa phát hiện hành vi đăng hình ảnh nhạy cảm nào.</p>
            ) : (
              <div className="space-y-2.5">
                {violationLogs.map((log) => (
                  <div key={log.id} className="p-3 rounded-xl bg-rose-50/70 border border-rose-200 text-xs space-y-1.5">
                    <div className="flex items-center justify-between gap-2 flex-wrap">
                      <span className="font-bold text-rose-900">
                        {log.userName} (@{log.username}) — {log.source === 'avatar_upload' ? 'Ảnh đại diện' : 'Ảnh bài đăng'}
                      </span>
                      <span className="text-[10px] text-slate-500">
                        {new Date(log.createdAt).toLocaleString('vi-VN')}
                      </span>
                    </div>
                    <p className="text-rose-800"><strong>Lý do chặn:</strong> {log.reason}</p>
                    {log.excerpt && <p className="text-slate-600">Nội dung kèm theo: {log.excerpt}</p>}
                    <div className="flex justify-end gap-2 pt-1">
                      <button
                        type="button"
                        onClick={() => onDismissViolationLog(log.id)}
                        className="px-2.5 py-1 rounded-lg bg-white border border-slate-200 text-slate-600 font-semibold"
                      >
                        Đánh dấu đã xem
                      </button>
                      {log.userId !== currentUser.id && (
                        <button
                          type="button"
                          onClick={() => onToggleUserAccess(log.userId)}
                          className="px-2.5 py-1 rounded-lg bg-rose-600 text-white font-bold"
                        >
                          Khóa quyền truy cập
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="bg-white/95 rounded-2xl p-4 sm:p-5 border border-slate-200 shadow-xs space-y-3">
            <h3 className="font-bold text-slate-900 text-sm flex items-center gap-2">
              <Flag className="w-4 h-4 text-rose-600" />
              <span>Bài đăng cộng đồng bị báo cáo vi phạm ({reportedViolationPosts.length})</span>
            </h3>
            {reportedViolationPosts.length === 0 ? (
              <p className="text-xs text-slate-500">Chưa có bài đăng nào bị báo cáo vi phạm.</p>
            ) : (
              <div className="space-y-3">
                {reportedViolationPosts.map(({ report, post }) => (
                  <div key={report.id} className="p-3.5 rounded-xl border border-rose-200 bg-slate-50 space-y-2 text-xs">
                    <div className="flex items-center justify-between gap-2 flex-wrap">
                      <span className="font-bold text-slate-900">{report.targetLabel}</span>
                      <span className="text-[11px] text-slate-500">
                        Người báo cáo: <strong>{report.reporterName}</strong>
                      </span>
                    </div>
                    <p className="text-rose-800 bg-rose-50 p-2 rounded-lg border border-rose-100">
                      <strong>Mô tả vi phạm:</strong> {report.description}
                    </p>
                    {post ? (
                      <div className="p-3 rounded-xl bg-white border border-slate-200 space-y-2">
                        <p className="text-[11px] font-bold text-slate-500">
                          Nội dung bài đăng hiện tại (Tác giả: {post.author}):
                        </p>
                        <p className="text-slate-800 whitespace-pre-line">{post.content}</p>
                        {Array.isArray(post.images) && post.images.length > 0 && (
                          <div className="grid grid-cols-2 gap-2">
                            {post.images.map((src, i) => (
                              <img key={i} src={src} alt="Ảnh vi phạm" className="w-full h-28 object-cover rounded-lg border" />
                            ))}
                          </div>
                        )}
                        <div className="flex justify-end pt-1">
                          <button
                            type="button"
                            onClick={() => {
                              onDeletePost(post.id);
                              onUpdateReportStatus(report.id, 'resolved', 'Đã xóa bài đăng vi phạm.');
                            }}
                            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white font-bold"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                            <span>Xóa bài đăng vi phạm</span>
                          </button>
                        </div>
                      </div>
                    ) : (
                      <p className="text-emerald-700 font-semibold">✓ Bài đăng này đã được xóa khỏi cộng đồng.</p>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {/* =====================================================================
          MỤC 4: XỬ LÝ BÁO LỖI & PHẢN HỒI
         ===================================================================== */}
      {section === 'reports' && (
        <div className="space-y-3">
          {!canManageAccounts && (
            <div className="p-3 rounded-xl bg-amber-50 border border-amber-200 text-xs text-amber-900 flex items-center gap-2">
              <AlertTriangle className="w-4 h-4 shrink-0 text-amber-600" />
              <span>
                Admin xử lý nhóm <strong>Báo lỗi & Góp ý cải tiến app</strong>. Báo cáo vi phạm được bảo mật riêng cho Super Admin & Phó Super Admin.
              </span>
            </div>
          )}

          {visibleReports.length === 0 ? (
            <div className="bg-white/95 rounded-2xl p-8 text-center text-xs text-slate-500 border border-slate-200">
              Hiện chưa có báo cáo nào.
            </div>
          ) : (
            visibleReports.map((rep) => {
              const cat = REPORT_CATEGORIES.find((c) => c.id === rep.category);
              const statusMeta = REPORT_STATUS_META[rep.status] || REPORT_STATUS_META.pending;
              const isPolicyGroup = rep.group === 'policy_privacy';

              return (
                <div
                  key={rep.id}
                  className={`bg-white/95 rounded-2xl p-4 border shadow-xs space-y-2.5 text-xs ${
                    isPolicyGroup ? 'border-rose-300' : 'border-slate-200'
                  }`}
                >
                  <div className="flex items-start justify-between gap-2 flex-wrap">
                    <div>
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className={`font-bold px-2 py-0.5 rounded-full text-[10px] ${
                          isPolicyGroup ? 'bg-rose-100 text-rose-800' : 'bg-indigo-100 text-indigo-800'
                        }`}>
                          {isPolicyGroup ? 'Báo cáo vi phạm' : 'Báo lỗi / Góp ý'}
                        </span>
                        <span className="font-bold text-slate-900">{cat?.label || rep.category}</span>
                      </div>
                      <p className="text-[11px] text-slate-500 mt-1">
                        Người gửi: <strong>{rep.reporterName}</strong> • Mục: <strong>{rep.targetLabel}</strong>
                      </p>
                    </div>
                    <span className={`text-[10px] font-bold px-2.5 py-1 rounded-full ${statusMeta.className}`}>
                      {statusMeta.label}
                    </span>
                  </div>

                  <p className="text-slate-800 bg-slate-50 p-3 rounded-xl border border-slate-100 leading-relaxed whitespace-pre-line">
                    {rep.description}
                  </p>

                  <div className="flex flex-col sm:flex-row gap-2 pt-1">
                    <input
                      type="text"
                      value={adminNotes[rep.id] ?? rep.adminNote ?? ''}
                      onChange={(e) => setAdminNotes({ ...adminNotes, [rep.id]: e.target.value })}
                      placeholder="Nhập ghi chú phản hồi cho người báo cáo..."
                      className="flex-1 px-3 py-1.5 rounded-xl border border-slate-300 text-xs"
                    />
                    <div className="flex gap-1.5 shrink-0">
                      <button
                        type="button"
                        onClick={() =>
                          onUpdateReportStatus(rep.id, 'in_progress', adminNotes[rep.id] ?? rep.adminNote ?? '')
                        }
                        className="px-2.5 py-1.5 rounded-xl bg-blue-100 text-blue-800 font-bold hover:bg-blue-200"
                      >
                        Đang kiểm tra
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          onUpdateReportStatus(rep.id, 'resolved', adminNotes[rep.id] ?? rep.adminNote ?? '')
                        }
                        className="px-2.5 py-1.5 rounded-xl bg-emerald-600 text-white font-bold hover:bg-emerald-700 inline-flex items-center gap-1"
                      >
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        <span>Đã xử lý</span>
                      </button>
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>
      )}

      {/* =====================================================================
          MỤC 5: QUẢN LÝ HUY HIỆU ⭐ & THEO DÕI LƯỢT XEM QUẢNG CÁO TỪNG USER
         ===================================================================== */}
      {section === 'stars' && (
        <div className="bg-white/95 rounded-2xl p-4 sm:p-5 border border-amber-200 shadow-xs space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-slate-100">
            <div>
              <h3 className="font-extrabold text-slate-900 text-sm sm:text-base flex items-center gap-2">
                <span className="nt-star-shimmer text-lg">⭐</span>
                <span>Thống kê Huy hiệu ⭐ & Lượt xem Quảng cáo từng User</span>
              </h3>
              <p className="text-xs text-slate-500 mt-0.5">
                Cấp 1: Sao Đỏ (GV thiện nguyện hoặc 1–99 lượt) • Cấp 2: Sao Xanh lá (100+) • Cấp 3: Sao Vàng (200+) • Cấp 4: Sao Bạc (300+)
              </p>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-2">
            <div className="relative flex-1">
              <span aria-hidden="true" className="absolute left-3 top-1/2 -translate-y-1/2 text-xs">🔍</span>
              <input
                type="text"
                value={starFilterQuery}
                onChange={(e) => setStarFilterQuery(e.target.value)}
                placeholder="Tìm theo họ tên hoặc ID tài khoản..."
                className="w-full pl-8 pr-3 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs sm:text-sm focus:bg-white focus:ring-2 focus:ring-amber-500 focus:outline-none"
              />
            </div>

            <select
              value={starLevelFilter}
              onChange={(e) => setStarLevelFilter(e.target.value)}
              className="px-3 py-2 rounded-xl border border-slate-200 bg-white text-xs font-bold text-slate-700"
            >
              <option value="all">Tất cả cấp sao</option>
              <option value="4">⭐ Cấp 4 • Sao Bạc (300+)</option>
              <option value="3">⭐ Cấp 3 • Sao Vàng (200+)</option>
              <option value="2">⭐ Cấp 2 • Sao Xanh lá (100+)</option>
              <option value="1">⭐ Cấp 1 • Sao Đỏ (1–99 / GV)</option>
              <option value="0">Chưa có sao (0 lượt)</option>
            </select>
          </div>

          {(() => {
            const q = starFilterQuery.trim().toLowerCase();
            const rows = users
              .map((u) => {
                const badge = computeUserStarBadge(u, starBadgeMap);
                const rec = getUserAdRecord(starBadgeMap, u.id);
                return { user: u, badge, rec };
              })
              .filter(({ user, badge }) => {
                if (starLevelFilter !== 'all' && String(badge.level) !== starLevelFilter) {
                  return false;
                }
                if (!q) return true;
                return (
                  (user.name || '').toLowerCase().includes(q) ||
                  (user.username || '').toLowerCase().includes(q)
                );
              })
              .sort((a, b) => b.rec.totalViews - a.rec.totalViews || b.badge.level - a.badge.level);

            return (
              <div className="divide-y divide-slate-100 border border-slate-200 rounded-2xl max-h-[60dvh] overflow-y-auto">
                {rows.length === 0 ? (
                  <div className="py-10 text-center text-xs text-slate-500">
                    Không có tài khoản nào khớp bộ lọc.
                  </div>
                ) : (
                  rows.map(({ user, badge, rec }, idx) => (
                    <div
                      key={user.id}
                      className="p-3.5 bg-white hover:bg-amber-50/40 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 text-xs"
                    >
                      <div className="flex items-center gap-2.5 min-w-0">
                        <span className="text-[11px] font-bold text-slate-400 w-6 shrink-0">
                          #{idx + 1}
                        </span>
                        <div className="min-w-0">
                          <button
                            type="button"
                            onClick={() => onViewProfile && onViewProfile(user)}
                            className="font-extrabold text-sm text-slate-900 hover:text-rose-600 hover:underline truncate text-left block"
                          >
                            {user.name}
                          </button>
                          <p className="text-[11px] text-slate-500">
                            @{user.username} • {MEMBER_TYPE_LABELS[user.memberType || 'member'] || 'Thành viên'}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center gap-2 flex-wrap shrink-0">
                        <span className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full border font-extrabold text-[11px] ${badge.pillClass}`}>
                          {badge.level > 0 && (
                            <span className="nt-star-shimmer text-xs" style={badge.starTintStyle}>
                              ⭐
                            </span>
                          )}
                          <span>{badge.labelVi}</span>
                        </span>
                        <span className="px-2.5 py-1 rounded-xl bg-slate-900 text-white font-extrabold text-[11px]">
                          Tổng: {rec.totalViews} lượt QC
                        </span>
                        <span className="px-2.5 py-1 rounded-xl bg-indigo-50 text-indigo-800 border border-indigo-200 font-bold text-[11px]">
                          Hôm nay: {rec.dailyViews}/10
                        </span>
                      </div>
                    </div>
                  ))
                )}
              </div>
            );
          })()}
        </div>
      )}


      {/* =====================================================================
          MỤC 6: CÔNG CỤ NÉN & LƯU TRỮ / DỌN DẸP DỮ LIỆU FIRESTORE QUÁ 90 NGÀY
         ===================================================================== */}
      {/* =====================================================================
          MỤC SỨC KHỎE: TÂM TRẠNG & TRẠNG THÁI CHIA SẺ CỦA THÀNH VIÊN
         ===================================================================== */}
      {section === 'health' && (
        <div className="bg-white/95 rounded-2xl p-4 sm:p-5 border border-slate-200 shadow-xs space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-100">
            <div>
              <h3 className="font-extrabold text-slate-900 text-sm sm:text-base flex items-center gap-2">
                <span>💚</span>
                <span>Sức khỏe tinh thần & Tâm trạng thành viên</span>
              </h3>
              <p className="text-xs text-slate-500 mt-0.5">
                Tổng hợp phản hồi tâm trạng sau khi đăng nhập — bấm vào từng biểu tượng để lọc nhanh.
              </p>
            </div>
            <span className="text-xs font-extrabold px-3 py-1 rounded-full bg-rose-50 text-rose-700 border border-rose-200">
              {moodHealthLogs.length} lượt chia sẻ
            </span>
          </div>

          {/* 5 thẻ thống kê nhanh + lọc theo tâm trạng */}
          <div className="grid grid-cols-2 sm:grid-cols-6 gap-2">
            <button
              type="button"
              onClick={() => setHealthMoodFilter('all')}
              className={`p-2.5 rounded-xl border text-left transition ${
                healthMoodFilter === 'all'
                  ? 'bg-slate-900 text-white border-slate-900 shadow-xs'
                  : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
              }`}
            >
              <p className="text-[11px] font-bold opacity-80">Tất cả</p>
              <p className="font-black text-lg leading-tight mt-0.5">{moodHealthLogs.length}</p>
            </button>
            {MOOD_OPTIONS.map((m) => {
              const cnt = moodHealthLogs.filter((item) => item.moodId === m.id).length;
              const active = healthMoodFilter === m.id;
              return (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => setHealthMoodFilter(active ? 'all' : m.id)}
                  className={`p-2.5 rounded-xl border text-left transition ${
                    active
                      ? m.activeCls
                      : `${m.chipCls} hover:opacity-90`
                  }`}
                >
                  <p className="text-[11px] font-extrabold flex items-center gap-1">
                    <span>{m.emoji}</span>
                    <span className="truncate">{m.label}</span>
                  </p>
                  <p className="font-black text-lg leading-tight mt-0.5">{cnt}</p>
                </button>
              );
            })}
            {(() => {
              const legacyJoyfulCnt = moodHealthLogs.filter((item) => item.moodId === 'joyful').length;
              if (legacyJoyfulCnt === 0) return null;
              const active = healthMoodFilter === 'joyful';
              return (
                <button
                  type="button"
                  onClick={() => setHealthMoodFilter(active ? 'all' : 'joyful')}
                  className={`p-2.5 rounded-xl border text-left transition ${
                    active
                      ? 'bg-rose-600 text-white border-rose-600 ring-4 ring-rose-200'
                      : 'bg-rose-50 text-rose-800 border-rose-200 hover:opacity-90'
                  }`}
                >
                  <p className="text-[11px] font-extrabold flex items-center gap-1">
                    <span>🥰</span>
                    <span className="truncate">Yêu đời (cũ)</span>
                  </p>
                  <p className="font-black text-lg leading-tight mt-0.5">{legacyJoyfulCnt}</p>
                </button>
              );
            })()}
          </div>

          {/* Thanh tìm kiếm gọn */}
          <div className="relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={healthSearch}
              onChange={(e) => setHealthSearch(e.target.value)}
              placeholder="Tìm theo tên, ID thành viên hoặc nội dung tâm trạng..."
              className="w-full pl-9 pr-3 py-2 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-rose-400"
            />
          </div>

          {/* Danh sách phản hồi tâm trạng */}
          {(() => {
            const q = healthSearch.trim().toLowerCase();
            const filteredMoods = moodHealthLogs.filter((item) => {
              if (healthMoodFilter !== 'all' && item.moodId !== healthMoodFilter) return false;
              if (!q) return true;
              return (
                (item.userName || '').toLowerCase().includes(q) ||
                (item.username || '').toLowerCase().includes(q) ||
                (item.note || '').toLowerCase().includes(q) ||
                (item.moodLabel || '').toLowerCase().includes(q)
              );
            });

            if (filteredMoods.length === 0) {
              return (
                <div className="py-10 text-center text-xs text-slate-500 bg-slate-50 rounded-2xl border border-slate-200">
                  Chưa có dữ liệu tâm trạng nào phù hợp bộ lọc.
                </div>
              );
            }

            return (
              <div className="divide-y divide-slate-100 border border-slate-200 rounded-2xl max-h-[60dvh] overflow-y-auto bg-white">
                {filteredMoods.map((entry) => {
                  const moodMeta = getMoodOptionById(entry.moodId);
                  const matchedUser = users.find((u) => u.id === entry.userId) || null;
                  const timeStr = entry.createdAt
                    ? new Date(entry.createdAt).toLocaleString('vi-VN', {
                        day: '2-digit',
                        month: '2-digit',
                        year: 'numeric',
                        hour: '2-digit',
                        minute: '2-digit'
                      })
                    : '';

                  return (
                    <div
                      key={entry.id}
                      className="p-3.5 hover:bg-slate-50/80 flex items-start justify-between gap-3 transition"
                    >
                      <div className="flex items-start gap-3 min-w-0 flex-1">
                        <div className="w-10 h-10 rounded-2xl bg-slate-100 border border-slate-200 flex items-center justify-center text-xl shrink-0">
                          {moodMeta.emoji}
                        </div>
                        <div className="min-w-0 flex-1 space-y-1">
                          <div className="flex items-center gap-2 flex-wrap">
                            <button
                              type="button"
                              onClick={() => matchedUser && onViewProfile && onViewProfile(matchedUser)}
                              className="font-extrabold text-sm text-slate-900 hover:text-rose-600 hover:underline truncate"
                            >
                              {entry.userName}
                            </button>
                            <span className="text-[11px] text-slate-500">@{entry.username}</span>
                            <span className={`text-[11px] font-extrabold px-2 py-0.5 rounded-full border ${moodMeta.chipCls}`}>
                              {moodMeta.emoji} {moodMeta.label}
                            </span>
                            {timeStr && (
                              <span className="text-[11px] text-slate-400">{timeStr}</span>
                            )}
                          </div>
                          {entry.note ? (
                            <p className="text-xs sm:text-sm text-slate-700 bg-slate-50 border border-slate-200/80 rounded-xl px-3 py-2 leading-relaxed whitespace-pre-line break-words">
                              {entry.note}
                            </p>
                          ) : (
                            <p className="text-[11px] italic text-slate-400">
                              (Không nhập ghi chú chi tiết)
                            </p>
                          )}
                        </div>
                      </div>

                      {canManageAccounts && (
                        <button
                          type="button"
                          onClick={() => deleteMoodHealthLog(entry.id, currentUser?.name || 'Admin')}
                          title="Xóa bản ghi này"
                          className="p-1.5 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition shrink-0"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      )}
                    </div>
                  );
                })}
              </div>
            );
          })()}
        </div>
      )}

      {section === 'cleanup' && canManageAccounts && (
        <div className="bg-white/95 rounded-2xl p-4 sm:p-5 border border-emerald-200 shadow-xs space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-slate-100">
            <div>
              <h3 className="font-extrabold text-slate-900 text-sm sm:text-base flex items-center gap-2">
                <span className="text-lg">🗄️</span>
                <span>Công cụ nén & lưu trữ dữ liệu định kỳ trên Firestore (&gt; {DEFAULT_RETENTION_DAYS} ngày)</span>
              </h3>
              <p className="text-xs text-slate-500 mt-0.5 leading-relaxed">
                Quét, sao lưu nén (.json) và dọn dẹp các <strong>Thông báo hệ thống</strong> và <strong>Tin nhắn Chat 1-1</strong> cũ quá 90 ngày để giữ dung lượng Firebase gói miễn phí luôn gọn nhẹ, tốc độ tải nhanh và ổn định lâu dài.
              </p>
            </div>

            <button
              type="button"
              disabled={cleanupScanning || cleanupPurging}
              onClick={async () => {
                setCleanupScanning(true);
                setCleanupError('');
                setCleanupDoneResult(null);
                try {
                  const res = await scanOldNotificationsAndChats(DEFAULT_RETENTION_DAYS);
                  setCleanupScanResult(res);
                } catch (err) {
                  setCleanupError(err?.message || 'Không thể quét dữ liệu Firestore lúc này.');
                } finally {
                  setCleanupScanning(false);
                }
              }}
              className="shrink-0 px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 disabled:opacity-55 text-white text-xs font-extrabold transition shadow-xs"
            >
              {cleanupScanning ? 'Đang quét Firestore...' : '🔍 Quét dữ liệu cũ > 90 ngày'}
            </button>
          </div>

          {cleanupError && (
            <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-xs font-semibold text-rose-800">
              {cleanupError}
            </div>
          )}

          {cleanupScanResult && (
            <div className="space-y-3">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs">
                <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200">
                  <p className="text-slate-500 font-semibold">Tổng bản ghi đã kiểm tra</p>
                  <p className="text-lg font-black text-slate-900 mt-0.5">{cleanupScanResult.totalScanned}</p>
                </div>
                <div className="p-3.5 rounded-xl bg-amber-50 border border-amber-200">
                  <p className="text-amber-800 font-semibold">Bản ghi cũ quá 90 ngày</p>
                  <p className="text-lg font-black text-amber-900 mt-0.5">{cleanupScanResult.totalExpired}</p>
                </div>
                <div className="p-3.5 rounded-xl bg-emerald-50 border border-emerald-200">
                  <p className="text-emerald-800 font-semibold">Dung lượng dự kiến giải phóng</p>
                  <p className="text-lg font-black text-emerald-900 mt-0.5">
                    {formatKbLabel(cleanupScanResult.totalEstimatedBytes)}
                  </p>
                </div>
              </div>

              <div className="divide-y divide-slate-100 border border-slate-200 rounded-xl overflow-hidden text-xs">
                {cleanupScanResult.details.map((col) => (
                  <div key={col.collectionId} className="p-3 bg-white flex items-center justify-between gap-2">
                    <div>
                      <p className="font-bold text-slate-900">{col.label}</p>
                      <p className="text-[11px] text-slate-500">
                        Tổng hiện có: {col.totalCount} bản ghi • Giải phóng: {formatKbLabel(col.estimatedBytes)}
                      </p>
                    </div>
                    <span
                      className={`px-2.5 py-1 rounded-full font-extrabold text-[11px] ${
                        col.expiredCount > 0
                          ? 'bg-amber-100 text-amber-900'
                          : 'bg-emerald-100 text-emerald-800'
                      }`}
                    >
                      {col.expiredCount > 0 ? `${col.expiredCount} bản ghi cũ` : '✓ Đã gọn sạch'}
                    </span>
                  </div>
                ))}
              </div>

              {cleanupScanResult.totalExpired > 0 && (
                <div className="flex flex-col sm:flex-row gap-2.5 pt-1">
                  <button
                    type="button"
                    disabled={cleanupPurging}
                    onClick={() => {
                      const ok = downloadFirestoreArchiveJson(cleanupScanResult);
                      if (!ok) setCleanupError('Không thể tải tệp lưu trữ trên thiết bị này.');
                    }}
                    className="flex-1 py-2.5 px-4 rounded-xl bg-indigo-50 hover:bg-indigo-100 border border-indigo-200 text-indigo-800 text-xs font-extrabold transition"
                  >
                    📦 Tải bản lưu trữ nén (.json) trước khi xóa
                  </button>

                  <button
                    type="button"
                    disabled={cleanupPurging}
                    onClick={() => setConfirmPurgeModalOpen(true)}
                    className="flex-1 py-2.5 px-4 rounded-xl bg-rose-600 hover:bg-rose-700 disabled:opacity-55 text-white text-xs font-extrabold transition shadow-xs"
                  >
                    {cleanupPurging
                      ? `Đang dọn dẹp (${cleanupProgress?.deletedTotal || 0}/${cleanupScanResult.totalExpired})...`
                      : `🧹 Dọn dẹp ${cleanupScanResult.totalExpired} bản ghi cũ > 90 ngày`}
                  </button>
                </div>
              )}
            </div>
          )}

          {cleanupDoneResult && (
            <div className="p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 text-xs text-emerald-950 space-y-1">
              <p className="font-extrabold text-emerald-800">
                ✓ Đã dọn dẹp xong {cleanupDoneResult.deletedTotal} bản ghi cũ quá 90 ngày (giải phóng ~{formatKbLabel(cleanupDoneResult.freedBytes)})!
              </p>
              <p className="text-[11px] text-emerald-700">
                Cơ sở dữ liệu Firestore đã được tối ưu gọn nhẹ và sẵn sàng vận hành ổn định.
              </p>
            </div>
          )}
        </div>
      )}

      {/* Hộp thoại xác nhận trước khi dọn dẹp dữ liệu Firestore cũ quá 90 ngày */}
      {confirmPurgeModalOpen && cleanupScanResult && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-[105] bg-slate-950/80 flex items-center justify-center p-4"
        >
          <div className="bg-white rounded-2xl max-w-md w-full p-5 shadow-2xl border border-rose-200 space-y-4">
            <h4 className="font-extrabold text-rose-900 text-sm sm:text-base">
              Xác nhận dọn dẹp dữ liệu cũ quá 90 ngày
            </h4>
            <p className="text-xs sm:text-sm text-slate-700 bg-rose-50/70 border border-rose-200 rounded-xl p-3.5 leading-relaxed">
              Hệ thống sẽ xóa vĩnh viễn <strong>{cleanupScanResult.totalExpired}</strong> thông báo và tin nhắn cũ hơn 90 ngày trên Firestore để giải phóng dung lượng (~{formatKbLabel(cleanupScanResult.totalEstimatedBytes)}). Bạn có chắc chắn muốn tiếp tục không?
            </p>
            <div className="flex gap-2.5">
              <button
                type="button"
                onClick={() => setConfirmPurgeModalOpen(false)}
                className="flex-1 py-2.5 rounded-xl bg-slate-100 text-slate-700 text-xs font-bold"
              >
                Hủy
              </button>
              <button
                type="button"
                onClick={async () => {
                  setConfirmPurgeModalOpen(false);
                  setCleanupPurging(true);
                  setCleanupError('');
                  try {
                    const done = await purgeScannedOldFirestoreData(cleanupScanResult, (prog) => {
                      setCleanupProgress(prog);
                    });
                    setCleanupDoneResult(done);
                    setCleanupScanResult(null);
                  } catch (err) {
                    setCleanupError(err?.message || 'Lỗi trong quá trình dọn dẹp dữ liệu.');
                  } finally {
                    setCleanupPurging(false);
                  }
                }}
                className="flex-1 py-2.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-extrabold"
              >
                Xác nhận dọn dẹp
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Hộp thoại xác nhận trước khi Super Admin hoặc Phó Super Admin thay đổi Loại tài khoản / Phân quyền hệ thống */}
      {pendingRoleChange && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-[90] bg-slate-900/65  flex items-center justify-center p-4"
        >
          <div className="bg-white rounded-2xl max-w-md w-full p-5 shadow-2xl border border-slate-200 space-y-4">
            <div className="flex items-start justify-between gap-2">
              <div className="flex items-center gap-2.5">
                <div className="w-10 h-10 rounded-xl bg-amber-100 text-amber-700 flex items-center justify-center shrink-0">
                  <ShieldAlert className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-slate-900 text-sm sm:text-base">
                    Xác nhận thay đổi quyền tài khoản
                  </h4>
                  <p className="text-xs text-slate-500">
                    Vui lòng kiểm tra kỹ thông tin trước khi xác nhận
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setPendingRoleChange(null)}
                className="p-1 text-slate-400 hover:text-slate-700 rounded-lg"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 space-y-2 text-xs sm:text-sm">
              <p className="text-slate-700">
                Tài khoản: <strong className="text-slate-900">{pendingRoleChange.user.name}</strong>{' '}
                <span className="text-slate-500">(@{pendingRoleChange.user.username})</span>
              </p>
              <p className="text-slate-700">
                Mục thay đổi: <strong className="text-indigo-700">{pendingRoleChange.fieldLabel}</strong>
              </p>
              <div className="flex items-center gap-2 flex-wrap pt-1">
                <span className="px-2.5 py-1 rounded-lg bg-slate-200 text-slate-800 font-semibold text-xs">
                  {pendingRoleChange.oldLabel}
                </span>
                <span className="font-bold text-slate-400">→</span>
                <span className="px-2.5 py-1 rounded-lg bg-rose-600 text-white font-bold text-xs">
                  {pendingRoleChange.newLabel}
                </span>
              </div>
            </div>

            <div className="flex gap-2.5 pt-1">
              <button
                type="button"
                onClick={() => setPendingRoleChange(null)}
                className="flex-1 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs sm:text-sm font-bold transition"
              >
                Hủy
              </button>
              <button
                type="button"
                onClick={handleConfirmPendingRoleChange}
                className="flex-1 py-2.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs sm:text-sm font-bold transition"
              >
                Xác nhận thay đổi
              </button>
            </div>
          </div>
        </div>
      )}
      {/* Hộp thoại xác nhận Đặt lại mật khẩu (♻️) — Chỉ Super Admin & Phó Super Admin */}
      {pendingPasswordReset && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-[92] bg-slate-900/65  flex items-center justify-center p-4"
        >
          <form
            onSubmit={handleConfirmPasswordReset}
            className="bg-white rounded-2xl max-w-md w-full p-5 shadow-2xl border border-slate-200 space-y-4"
          >
            <div className="flex items-start justify-between gap-2">
              <div className="flex items-center gap-2.5">
                <div className="w-10 h-10 rounded-xl bg-amber-100 text-amber-800 flex items-center justify-center text-xl shrink-0">
                  ♻️
                </div>
                <div>
                  <h4 className="font-bold text-slate-900 text-sm sm:text-base">
                    Xác nhận đặt lại mật khẩu
                  </h4>
                  <p className="text-xs text-slate-500">
                    Đặt lại mật khẩu đăng nhập mới cho thành viên
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setPendingPasswordReset(null)}
                className="p-1 text-slate-400 hover:text-slate-700 rounded-lg"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 space-y-2.5 text-xs sm:text-sm">
              <p className="text-slate-700">
                Tài khoản: <strong className="text-slate-900">{pendingPasswordReset.name}</strong>{' '}
                <span className="text-slate-500">(@{pendingPasswordReset.username})</span>
              </p>
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Mật khẩu mới (tối thiểu 6 ký tự):
                </label>
                <input
                  type="text"
                  required
                  minLength={6}
                  value={resetNewPassword}
                  onChange={(e) => setResetNewPassword(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 bg-white font-mono text-xs sm:text-sm focus:ring-2 focus:ring-amber-500 focus:outline-none"
                />
              </div>
            </div>

            <div className="flex gap-2.5 pt-1">
              <button
                type="button"
                onClick={() => setPendingPasswordReset(null)}
                className="flex-1 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs sm:text-sm font-bold transition"
              >
                Hủy
              </button>
              <button
                type="submit"
                className="flex-1 py-2.5 rounded-xl bg-amber-600 hover:bg-amber-700 text-white text-xs sm:text-sm font-bold transition"
              >
                Xác nhận đặt lại
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Hộp thoại xác nhận Xóa tài khoản user (🗑️) — Chỉ Super Admin & Phó Admin */}
      {pendingDeleteUser && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-[92] bg-slate-900/65  flex items-center justify-center p-4"
        >
          <div className="bg-white rounded-2xl max-w-md w-full p-5 shadow-2xl border border-red-200 space-y-4">
            <div className="flex items-start justify-between gap-2">
              <div className="flex items-center gap-2.5">
                <div className="w-10 h-10 rounded-xl bg-red-100 text-red-800 flex items-center justify-center text-xl shrink-0">
                  🗑️
                </div>
                <div>
                  <h4 className="font-bold text-red-900 text-sm sm:text-base">
                    Xác nhận xóa tài khoản khỏi hệ thống
                  </h4>
                  <p className="text-xs text-slate-500">
                    Hành động này sẽ xóa vĩnh viễn tài khoản người dùng
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setPendingDeleteUser(null)}
                className="p-1 text-slate-400 hover:text-slate-700 rounded-lg"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-3.5 rounded-xl bg-red-50/70 border border-red-200 space-y-1.5 text-xs sm:text-sm text-red-950">
              <p>
                Bạn có chắc chắn muốn xóa tài khoản{' '}
                <strong>{pendingDeleteUser.name}</strong> (@{pendingDeleteUser.username}) ra khỏi hệ thống không?
              </p>
              <p className="text-xs text-red-700">
                Sau khi xóa, người dùng này sẽ không thể đăng nhập lại bằng tài khoản cũ.
              </p>
            </div>

            <div className="flex gap-2.5 pt-1">
              <button
                type="button"
                onClick={() => setPendingDeleteUser(null)}
                className="flex-1 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs sm:text-sm font-bold transition"
              >
                Hủy
              </button>
              <button
                type="button"
                onClick={handleConfirmDeleteUser}
                className="flex-1 py-2.5 rounded-xl bg-red-800 hover:bg-red-900 text-white text-xs sm:text-sm font-extrabold transition"
              >
                Xác nhận xóa
              </button>
            </div>
          </div>
        </div>
      )}
      {/* Hộp thoại xác nhận trước khi Cấp Giáo án / Cấp quyền Kho tài liệu / Khóa quyền truy cập */}
      {pendingUserAction && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-[92] bg-slate-900/65  flex items-center justify-center p-4"
        >
          <div className="bg-white rounded-2xl max-w-md w-full p-5 shadow-2xl border border-slate-200 space-y-4">
            <div className="flex items-start justify-between gap-2">
              <div className="flex items-center gap-2.5">
                <div className="w-10 h-10 rounded-xl bg-amber-100 text-amber-700 flex items-center justify-center shrink-0">
                  <ShieldAlert className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-slate-900 text-sm sm:text-base">
                    {pendingUserAction.title}
                  </h4>
                  <p className="text-xs text-slate-500">
                    Vui lòng xác nhận trước khi thực hiện thao tác này
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setPendingUserAction(null)}
                className="p-1 text-slate-400 hover:text-slate-700 rounded-lg"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 space-y-1.5 text-xs sm:text-sm">
              <p className="text-slate-700">
                Tài khoản: <strong className="text-slate-900">{pendingUserAction.user.name}</strong>{' '}
                <span className="text-slate-500">(@{pendingUserAction.user.username})</span>
              </p>
              <p className="text-slate-700 leading-relaxed">{pendingUserAction.desc}</p>
            </div>

            <div className="flex gap-2.5 pt-1">
              <button
                type="button"
                onClick={() => setPendingUserAction(null)}
                className="flex-1 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs sm:text-sm font-bold transition"
              >
                Hủy
              </button>
              <button
                type="button"
                onClick={handleConfirmPendingUserAction}
                className={`flex-1 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition ${pendingUserAction.btnClass}`}
              >
                {pendingUserAction.confirmLabel}
              </button>
            </div>
          </div>
        </div>
      )}
      {/* Hộp thoại xác nhận trước khi tạo lớp học mới */}
      {pendingCreateClass && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-[92] bg-slate-900/65  flex items-center justify-center p-4"
        >
          <div className="bg-white rounded-2xl max-w-md w-full p-5 shadow-2xl border border-indigo-200 space-y-4">
            <div className="flex items-start justify-between gap-2">
              <div className="flex items-center gap-2.5">
                <div className="w-10 h-10 rounded-xl bg-indigo-100 text-indigo-700 flex items-center justify-center shrink-0">
                  <GraduationCap className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-slate-900 text-sm sm:text-base">
                    Xác nhận tạo lớp học mới
                  </h4>
                  <p className="text-xs text-slate-500">
                    Vui lòng kiểm tra thông tin lớp học trước khi xác nhận
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setPendingCreateClass(null)}
                className="p-1 text-slate-400 hover:text-slate-700 rounded-lg"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 space-y-2 text-xs sm:text-sm">
              <div className="flex items-center gap-3">
                {pendingCreateClass.avatarUrl ? (
                  <img
                    src={pendingCreateClass.avatarUrl}
                    alt={pendingCreateClass.title}
                    className="w-12 h-12 rounded-xl object-cover border border-indigo-200 shrink-0"
                  />
                ) : (
                  <div className="w-12 h-12 rounded-xl bg-indigo-100 text-indigo-700 font-bold text-xs flex items-center justify-center shrink-0">
                    {pendingCreateClass.code.slice(0, 4)}
                  </div>
                )}
                <div className="min-w-0">
                  <p className="font-extrabold text-slate-900 truncate">{pendingCreateClass.title}</p>
                  <p className="text-xs text-indigo-700 font-bold">
                    {pendingCreateClass.code} • Danh mục {pendingCreateClass.category}
                  </p>
                </div>
              </div>
              <p className="text-xs text-slate-600">
                Lịch học: <strong>{pendingCreateClass.schedule}</strong>
              </p>
              {pendingCreateClass.note && (
                <p className="text-xs text-slate-600">Ghi chú: {pendingCreateClass.note}</p>
              )}
            </div>

            <div className="flex gap-2.5 pt-1">
              <button
                type="button"
                onClick={() => setPendingCreateClass(null)}
                className="flex-1 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs sm:text-sm font-bold transition"
              >
                Hủy
              </button>
              <button
                type="button"
                onClick={handleConfirmCreateClass}
                className="flex-1 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs sm:text-sm font-bold transition"
              >
                Xác nhận tạo lớp
              </button>
            </div>
          </div>
        </div>
      )}
      {/* Hộp thoại xác nhận Thêm GV / Xóa GV / Thêm HV / Xóa HV / Xếp lớp / Huỷ xếp lớp */}
      {pendingClassMemberAction && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-[95] bg-slate-900/65  flex items-center justify-center p-4"
        >
          <div className="bg-white rounded-2xl max-w-md w-full p-5 shadow-2xl border border-slate-200 space-y-4">
            <div className="flex items-start justify-between gap-2">
              <div className="flex items-center gap-2.5">
                <div className="w-10 h-10 rounded-xl bg-indigo-100 text-indigo-700 flex items-center justify-center shrink-0">
                  <Users className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-slate-900 text-sm sm:text-base">
                    {pendingClassMemberAction.title}
                  </h4>
                  <p className="text-xs text-slate-500">
                    Vui lòng xác nhận trước khi thực hiện
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setPendingClassMemberAction(null)}
                className="p-1 text-slate-400 hover:text-slate-700 rounded-lg"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <p className="text-xs sm:text-sm text-slate-700 leading-relaxed bg-slate-50 border border-slate-200 rounded-xl p-3.5">
              {pendingClassMemberAction.desc}
            </p>

            <div className="flex gap-2.5 pt-1">
              <button
                type="button"
                onClick={() => setPendingClassMemberAction(null)}
                className="flex-1 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs sm:text-sm font-bold transition"
              >
                Hủy
              </button>
              <button
                type="button"
                onClick={() => {
                  const act = pendingClassMemberAction;
                  setPendingClassMemberAction(null);
                  if (onToggleClassMember) {
                    onToggleClassMember(act.classId, act.userId, act.roleInClass);
                  }
                }}
                className={`flex-1 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition ${pendingClassMemberAction.btnClass}`}
              >
                {pendingClassMemberAction.confirmLabel}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
