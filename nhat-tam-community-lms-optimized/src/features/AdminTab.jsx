import React, { useState } from 'react';
import {
  Shield, Users, Flag, Plus, UserCheck, UserMinus,
  CheckCircle2, Lock, AlertTriangle, Ban, RotateCcw, Search,
  BookOpen, Edit3, Trash2, Bell, Send, ShieldAlert
} from 'lucide-react';
import {
  GENDER_OPTIONS, MEMBER_TYPE_LABELS, REPORT_CATEGORIES,
  REPORT_STATUS_META, ROLE_META, SYSTEM_ROLES, isSuperOrDeputy
} from '../lib/constants';
import { isUserOnlineNow } from '../lib/realtimeSyncService';

export function AdminTab({
  activeTheme,
  currentUser,
  users,
  posts,
  classes,
  reports,
  violationLogs = [],
  onCreateClass,
  onToggleClassMember,
  onUpdateSystemRole,
  onAdminEditUser,
  onToggleLessonAccess,
  onToggleUserAccess,
  onDeletePost,
  onDismissViolationLog,
  onSendSystemBroadcast,
  onUpdateReportStatus,
  onViewProfile
}) {
  const isSuperAdmin = currentUser.systemRole === SYSTEM_ROLES.SUPER_ADMIN;
  const isDeputySuperAdmin = currentUser.systemRole === SYSTEM_ROLES.DEPUTY_SUPER_ADMIN;
  const isRegularAdmin = currentUser.systemRole === SYSTEM_ROLES.ADMIN;
  const canManageAccounts = isSuperOrDeputy(currentUser.systemRole);

  const [section, setSection] = useState(canManageAccounts ? 'roles' : 'classes');
  const [accountQuery, setAccountQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [editingUserId, setEditingUserId] = useState(null);
  const [editUserForm, setEditUserForm] = useState({
    name: '',
    gender: 'Khác',
    memberType: 'student',
    bio: '',
    studyGoal: ''
  });

  // Phát thông báo hệ thống (Admin / Phó Super Admin / Super Admin)
  const [broadcastText, setBroadcastText] = useState('');

  // Tạo lớp học
  const [showNewClass, setShowNewClass] = useState(false);
  const [classForm, setClassForm] = useState({
    code: '',
    title: '',
    scheduleGroup: 'mon_wed_fri',
    teamsUrl: 'https://teams.microsoft.com/',
    note: ''
  });
  const [adminNotes, setAdminNotes] = useState({});

  if (!isSuperAdmin && !isDeputySuperAdmin && !isRegularAdmin) {
    return null;
  }

  const visibleReports = reports.filter((r) =>
    canManageAccounts ? true : r.group === 'technical_content'
  );

  // Các bài đăng đang tồn tại bị báo cáo vi phạm
  const reportedViolationPosts = reports
    .filter((r) => r.targetType === 'post' && r.category === 'violation_report')
    .map((rep) => ({
      report: rep,
      post: posts.find((p) => p.id === rep.targetId) || null
    }));

  const totalViolationsCount = reportedViolationPosts.length + violationLogs.length;

  const totalRegisteredUsers = users.length;
  const onlineUsersCount = users.filter((u) => isUserOnlineNow(u)).length;
  const offlineUsersCount = users.filter((u) => !isUserOnlineNow(u)).length;

  const filteredUsers = users
    .filter((u) => {
      if (statusFilter === 'online') return isUserOnlineNow(u);
      if (statusFilter === 'offline') return !isUserOnlineNow(u);
      return true;
    })
    .filter((u) => {
      const q = accountQuery.trim().toLowerCase();
      if (!q) return true;
      return (
        u.name.toLowerCase().includes(q) ||
        (u.username || '').toLowerCase().includes(q)
      );
    })
    .sort((a, b) => Number(Boolean(b.isOnline)) - Number(Boolean(a.isOnline)));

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

  const handleAddClass = (e) => {
    e.preventDefault();
    if (!classForm.code.trim() || !classForm.title.trim()) return;
    const scheduleLabel =
      classForm.scheduleGroup === 'tue_thu_sat'
        ? 'Thứ 3, Thứ 5, Thứ 7 • 21:00 ~ 22:30 (Giờ Nhật Bản)'
        : 'Thứ 2, Thứ 4, Thứ 6 • 21:00 ~ 22:30 (Giờ Nhật Bản)';
    onCreateClass({
      id: 'cl_' + Date.now(),
      code: classForm.code.trim(),
      title: classForm.title.trim(),
      scheduleGroup: classForm.scheduleGroup,
      schedule: scheduleLabel,
      teamsUrl: classForm.teamsUrl.trim() || 'https://teams.microsoft.com/',
      note: classForm.note.trim(),
      teacherIds: [],
      studentIds: []
    });
    setClassForm({ code: '', title: '', scheduleGroup: 'mon_wed_fri', teamsUrl: 'https://teams.microsoft.com/', note: '' });
    setShowNewClass(false);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-4">
      {/* Tổng quan Bảng điều khiển + Tổng số user đã đăng ký trên Hệ thống */}
      <div className={`rounded-2xl p-4 sm:p-5 space-y-4 shadow-md ${activeTheme?.adminHeaderClass || "bg-slate-900 text-white"}`}>
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h2 className="font-bold text-base sm:text-lg flex items-center gap-2">
              <Shield className="w-5 h-5 text-rose-400" />
              <span>Bảng Điều Khiển Quản Trị</span>
            </h2>
            <p className="text-xs text-slate-300 mt-1">
              Quyền hiện tại: <strong>{ROLE_META[currentUser.systemRole]?.label}</strong>
              {' — '}{ROLE_META[currentUser.systemRole]?.description}
            </p>
          </div>
        </div>

        {/* 4 thẻ thống kê tổng quan */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 text-xs">
          <div className="p-3 rounded-xl bg-white/10 border border-white/15">
            <p className="text-slate-300 text-[11px]">Tổng User đã đăng ký</p>
            <p className="text-xl font-extrabold text-white mt-0.5">{totalRegisteredUsers}</p>
          </div>
          <div className="p-3 rounded-xl bg-emerald-500/20 border border-emerald-400/30">
            <p className="text-emerald-200 text-[11px]">Đang Online</p>
            <p className="text-xl font-extrabold text-emerald-300 mt-0.5">{onlineUsersCount}</p>
          </div>
          <div className="p-3 rounded-xl bg-white/10 border border-white/15">
            <p className="text-slate-300 text-[11px]">Đang Offline</p>
            <p className="text-xl font-extrabold text-slate-200 mt-0.5">{offlineUsersCount}</p>
          </div>
          <div className="p-3 rounded-xl bg-rose-500/20 border border-rose-400/30">
            <p className="text-rose-200 text-[11px]">Bài đăng / Ảnh vi phạm</p>
            <p className="text-xl font-extrabold text-rose-300 mt-0.5">{totalViolationsCount}</p>
          </div>
        </div>

        {/* Khung phát thông báo hệ thống bắt buộc đến tất cả User */}
        <form
          onSubmit={handleBroadcastSubmit}
          className="p-3 rounded-xl bg-white/10 border border-white/15 flex flex-col sm:flex-row gap-2"
        >
          <div className="flex items-center gap-2 flex-1">
            <Bell className="w-4 h-4 text-amber-300 shrink-0" />
            <input
              type="text"
              value={broadcastText}
              onChange={(e) => setBroadcastText(e.target.value)}
              placeholder="Phát thông báo hệ thống đến tất cả user (gửi cả khi user đã tắt thông báo)..."
              className="flex-1 bg-transparent text-xs sm:text-sm text-white placeholder:text-slate-400 focus:outline-none"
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

      {/* Sub-navigation */}
      <div className="bg-white/95 rounded-2xl p-2 border border-slate-200 flex flex-wrap gap-1.5">
        <button
          type="button"
          onClick={() => setSection('roles')}
          className={`px-3 py-2 rounded-xl text-xs font-bold inline-flex items-center gap-1.5 transition ${
            section === 'roles' ? 'bg-slate-900 text-white' : 'text-slate-600 hover:bg-slate-100'
          }`}
        >
          <Shield className="w-4 h-4" />
          <span>Kiểm soát User & Vai trò ({totalRegisteredUsers})</span>
        </button>

        {canManageAccounts && (
          <button
            type="button"
            onClick={() => setSection('violations')}
            className={`px-3 py-2 rounded-xl text-xs font-bold inline-flex items-center gap-1.5 transition ${
              section === 'violations' ? 'bg-rose-600 text-white' : 'text-slate-600 hover:bg-slate-100'
            }`}
          >
            <ShieldAlert className="w-4 h-4" />
            <span>Bài đăng vi phạm ({totalViolationsCount})</span>
          </button>
        )}

        <button
          type="button"
          onClick={() => setSection('classes')}
          className={`px-3 py-2 rounded-xl text-xs font-bold inline-flex items-center gap-1.5 transition ${
            section === 'classes' ? 'bg-indigo-600 text-white' : 'text-slate-600 hover:bg-slate-100'
          }`}
        >
          <Users className="w-4 h-4" />
          <span>Quản lý lớp ({classes.length})</span>
        </button>

        <button
          type="button"
          onClick={() => setSection('reports')}
          className={`px-3 py-2 rounded-xl text-xs font-bold inline-flex items-center gap-1.5 transition ${
            section === 'reports' ? 'bg-amber-600 text-white' : 'text-slate-600 hover:bg-slate-100'
          }`}
        >
          <Flag className="w-4 h-4" />
          <span>Báo lỗi & Phản hồi ({visibleReports.filter((r) => r.status === 'pending').length} mới)</span>
        </button>
      </div>

      {/* PHẦN 1: TOÀN QUYỀN KIỂM SOÁT USER (XEM, CHỈNH SỬA, ĐỔI HỌC VIÊN / GIÁO VIÊN / ADMIN) */}
      {section === 'roles' && (
        <div className="bg-white/95 rounded-2xl p-4 sm:p-5 border border-slate-200 shadow-xs space-y-4">
          {!canManageAccounts ? (
            <div className="p-6 text-center space-y-2">
              <Lock className="w-8 h-8 text-rose-500 mx-auto" />
              <h3 className="font-bold text-slate-900 text-sm">
                Khu vực dành riêng cho Super Admin & Phó Super Admin
              </h3>
              <p className="text-xs text-slate-500 max-w-md mx-auto leading-relaxed">
                Vai trò <strong>Admin</strong> có quyền quản lý lớp học và phát thông báo, không có quyền thay đổi tài khoản hoặc xóa Super Admin / Phó Super Admin.
              </p>
            </div>
          ) : (
            <>
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="flex items-center gap-1.5 bg-slate-100 p-1 rounded-xl self-start text-xs font-bold">
                  {[
                    { id: 'all', label: `Tất cả (${totalRegisteredUsers})` },
                    { id: 'online', label: `Online (${onlineUsersCount})` },
                    { id: 'offline', label: `Offline (${offlineUsersCount})` }
                  ].map((f) => (
                    <button
                      key={f.id}
                      type="button"
                      onClick={() => setStatusFilter(f.id)}
                      className={`px-3 py-1.5 rounded-lg transition ${
                        statusFilter === f.id
                          ? 'bg-white text-slate-900 shadow-xs'
                          : 'text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      {f.label}
                    </button>
                  ))}
                </div>

                <div className="relative w-full sm:w-64 shrink-0">
                  <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
                  <input
                    type="text"
                    value={accountQuery}
                    onChange={(e) => setAccountQuery(e.target.value)}
                    placeholder="Tìm theo tên hoặc ID..."
                    className="w-full pl-9 pr-3 py-2 rounded-xl border border-slate-200 text-xs focus:ring-2 focus:ring-rose-500 focus:outline-none"
                  />
                </div>
              </div>

              <div className="divide-y divide-slate-100">
                {filteredUsers.map((u) => {
                  const meta = ROLE_META[u.systemRole] || ROLE_META.normal_user;
                  const isTargetSuper = u.systemRole === SYSTEM_ROLES.SUPER_ADMIN;
                  const isSelf = u.id === currentUser.id;
                  const isRevoked = u.accessStatus === 'revoked';
                  const isOnlineNow = isUserOnlineNow(u);
                  const superAdminCount = users.filter(
                    (x) => x.systemRole === SYSTEM_ROLES.SUPER_ADMIN && x.accessStatus !== 'revoked'
                  ).length;
                  const isLastActiveSuper = isTargetSuper && superAdminCount <= 1;

                  const lockedForViewer =
                    (isDeputySuperAdmin && isTargetSuper) || isLastActiveSuper;

                  const canEditTarget = !(isDeputySuperAdmin && isTargetSuper);

                  const canRevokeThisUser =
                    !isSelf &&
                    !isLastActiveSuper &&
                    !(isDeputySuperAdmin && isTargetSuper);

                  const isVolunteerTeacher =
                    u.systemRole === SYSTEM_ROLES.NORMAL_USER && u.memberType === 'teacher';

                  return (
                    <div
                      key={u.id}
                      className={`py-3.5 space-y-3 ${
                        isRevoked ? 'opacity-70 bg-rose-50/40 -mx-2 px-2 rounded-xl' : ''
                      }`}
                    >
                      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
                        <div className="min-w-0 space-y-1">
                          <div className="flex items-center gap-2 flex-wrap">
                            <span
                              className={`w-2.5 h-2.5 rounded-full shrink-0 ${
                                isOnlineNow ? 'bg-emerald-500 animate-pulse' : 'bg-slate-300'
                              }`}
                            />
                            <button
                              type="button"
                              onClick={() => onViewProfile(u)}
                              className="font-bold text-sm text-slate-900 hover:text-rose-600 hover:underline"
                            >
                              {u.name}
                            </button>
                            <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${meta.badgeClass}`}>
                              {meta.label}
                            </span>
                            {u.memberType && (
                              <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700">
                                {MEMBER_TYPE_LABELS[u.memberType]}
                              </span>
                            )}
                            {isRevoked && (
                              <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-rose-600 text-white">
                                Đã khóa truy cập
                              </span>
                            )}
                          </div>
                          <p className="text-xs text-slate-500 truncate">
                            ID: <strong>@{u.username}</strong> • {u.gender || 'Khác'}{u.deviceOs ? ` • ${u.deviceOs}` : ''}{isOnlineNow ? ' • ❄️ Tuyết rơi (25s)' : ''}
                            {u.studyGoal ? ` • Mục tiêu: ${u.studyGoal}` : ''}
                          </p>
                        </div>

                        <div className="flex flex-wrap items-center gap-1.5 shrink-0">
                          {/* Nút Chỉnh sửa thông tin user */}
                          {canEditTarget && (
                            <button
                              type="button"
                              onClick={() =>
                                editingUserId === u.id ? setEditingUserId(null) : startEditUser(u)
                              }
                              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold"
                            >
                              <Edit3 className="w-3.5 h-3.5" />
                              <span>Sửa User</span>
                            </button>
                          )}

                          {/* Đổi nhanh Vai trò học tập: Học viên <-> Giáo viên thiện nguyện */}
                          {canEditTarget && (
                            <select
                              value={u.memberType || 'student'}
                              onChange={(e) =>
                                onAdminEditUser(u.id, {
                                  memberType: e.target.value,
                                  profileCompleted: true
                                })
                              }
                              aria-label={`Vai trò học tập của ${u.name}`}
                              className="text-xs font-semibold bg-emerald-50 border border-emerald-200 rounded-xl px-2 py-1.5 text-emerald-900"
                            >
                              <option value="student">Học viên</option>
                              <option value="teacher">Giáo viên thiện nguyện</option>
                            </select>
                          )}

                          {/* Đổi Vai trò hệ thống: User / Admin / Phó Super Admin / Super Admin */}
                          <select
                            value={u.systemRole}
                            disabled={lockedForViewer}
                            onChange={(e) => onUpdateSystemRole(u.id, e.target.value)}
                            aria-label={`Quyền hệ thống của ${u.name}`}
                            className="text-xs font-semibold bg-slate-100 border border-slate-200 rounded-xl px-2 py-1.5 text-slate-800 disabled:opacity-55"
                          >
                            <option value={SYSTEM_ROLES.NORMAL_USER}>Thành viên thường</option>
                            <option value={SYSTEM_ROLES.ADMIN}>Admin</option>
                            <option value={SYSTEM_ROLES.DEPUTY_SUPER_ADMIN}>Phó Super Admin</option>
                            {isSuperAdmin && (
                              <option value={SYSTEM_ROLES.SUPER_ADMIN}>Super Admin</option>
                            )}
                          </select>

                          {/* Cấp quyền Giáo án cho Giáo viên thiện nguyện */}
                          {isVolunteerTeacher && !isRevoked && (
                            <button
                              type="button"
                              onClick={() => onToggleLessonAccess(u.id)}
                              className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl text-xs font-bold transition ${
                                u.lessonAccessApproved
                                  ? 'bg-indigo-100 text-indigo-800 hover:bg-indigo-200'
                                  : 'bg-slate-100 text-slate-700 hover:bg-indigo-50 hover:text-indigo-700'
                              }`}
                            >
                              <BookOpen className="w-3.5 h-3.5" />
                              <span>{u.lessonAccessApproved ? 'Đã cấp Giáo án' : 'Cấp Giáo án'}</span>
                            </button>
                          )}

                          {/* Xóa / Khôi phục quyền truy cập */}
                          {canRevokeThisUser && (
                            <button
                              type="button"
                              onClick={() => onToggleUserAccess(u.id)}
                              className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl text-xs font-bold transition ${
                                isRevoked
                                  ? 'bg-emerald-100 text-emerald-800 hover:bg-emerald-200'
                                  : 'bg-rose-100 text-rose-700 hover:bg-rose-200'
                              }`}
                            >
                              {isRevoked ? (
                                <>
                                  <RotateCcw className="w-3.5 h-3.5" />
                                  <span>Mở khóa</span>
                                </>
                              ) : (
                                <>
                                  <Ban className="w-3.5 h-3.5" />
                                  <span>Xóa quyền truy cập</span>
                                </>
                              )}
                            </button>
                          )}
                        </div>
                      </div>

                      {/* Form chỉnh sửa chi tiết tài khoản User */}
                      {editingUserId === u.id && (
                        <form
                          onSubmit={handleSaveUserEdit}
                          className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs"
                        >
                          <div>
                            <label className="block font-bold text-slate-700 mb-1">Họ và tên</label>
                            <input
                              type="text"
                              required
                              value={editUserForm.name}
                              onChange={(e) => setEditUserForm({ ...editUserForm, name: e.target.value })}
                              className="w-full px-3 py-1.5 rounded-lg border border-slate-300 bg-white"
                            />
                          </div>
                          <div>
                            <label className="block font-bold text-slate-700 mb-1">Giới tính</label>
                            <select
                              value={editUserForm.gender}
                              onChange={(e) => setEditUserForm({ ...editUserForm, gender: e.target.value })}
                              className="w-full px-3 py-1.5 rounded-lg border border-slate-300 bg-white"
                            >
                              {GENDER_OPTIONS.map((g) => (
                                <option key={g} value={g}>{g}</option>
                              ))}
                            </select>
                          </div>
                          <div>
                            <label className="block font-bold text-slate-700 mb-1">Vai trò học tập</label>
                            <select
                              value={editUserForm.memberType}
                              onChange={(e) => setEditUserForm({ ...editUserForm, memberType: e.target.value })}
                              className="w-full px-3 py-1.5 rounded-lg border border-slate-300 bg-white"
                            >
                              <option value="student">Học viên</option>
                              <option value="teacher">Giáo viên thiện nguyện</option>
                            </select>
                          </div>
                          <div>
                            <label className="block font-bold text-slate-700 mb-1">Mục tiêu học tập</label>
                            <input
                              type="text"
                              value={editUserForm.studyGoal}
                              onChange={(e) => setEditUserForm({ ...editUserForm, studyGoal: e.target.value })}
                              className="w-full px-3 py-1.5 rounded-lg border border-slate-300 bg-white"
                            />
                          </div>
                          <div className="sm:col-span-2">
                            <label className="block font-bold text-slate-700 mb-1">Giới thiệu bản thân</label>
                            <textarea
                              rows={2}
                              maxLength={500}
                              value={editUserForm.bio}
                              onChange={(e) => setEditUserForm({ ...editUserForm, bio: e.target.value })}
                              className="w-full px-3 py-1.5 rounded-lg border border-slate-300 bg-white"
                            />
                          </div>
                          <div className="sm:col-span-2 flex justify-end gap-2">
                            <button
                              type="button"
                              onClick={() => setEditingUserId(null)}
                              className="px-3 py-1.5 rounded-lg bg-slate-200 text-slate-700 font-semibold"
                            >
                              Hủy
                            </button>
                            <button
                              type="submit"
                              className="px-4 py-1.5 rounded-lg bg-rose-600 text-white font-bold"
                            >
                              Lưu thông tin User
                            </button>
                          </div>
                        </form>
                      )}
                    </div>
                  );
                })}
              </div>
            </>
          )}
        </div>
      )}

      {/* PHẦN 2: BÀI ĐĂNG VI PHẠM CỦA USER (CHỈ SUPER ADMIN & PHÓ SUPER ADMIN) */}
      {section === 'violations' && canManageAccounts && (
        <div className="space-y-4">
          {/* 2A. Nhật ký hệ thống tự động chặn ảnh nhạy cảm / vi phạm */}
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
                          Khóa quyền truy cập user
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* 2B. Các bài đăng cộng đồng bị báo cáo vi phạm */}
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

      {/* PHẦN 3: QUẢN LÝ LỚP HỌC */}
      {section === 'classes' && (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="text-xs text-slate-600">
              Admin, Phó Super Admin và Super Admin có quyền tạo lớp, thêm hoặc xóa Học viên và Giáo viên trong từng lớp.
            </p>
            <button
              type="button"
              onClick={() => setShowNewClass((v) => !v)}
              className="shrink-0 inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Tạo lớp mới</span>
            </button>
          </div>

          {showNewClass && (
            <form onSubmit={handleAddClass} className="bg-white/95 rounded-2xl p-4 border border-indigo-200 shadow-xs grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <input
                type="text"
                required
                value={classForm.code}
                onChange={(e) => setClassForm({ ...classForm, code: e.target.value })}
                placeholder="Mã lớp (VD: N3B - Khóa 22) *"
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
                className="sm:col-span-2 px-3 py-2 rounded-xl border border-slate-300 text-xs"
              />
              <button
                type="submit"
                className="sm:col-span-2 py-2 rounded-xl bg-indigo-600 text-white text-xs font-bold"
              >
                Tạo lớp học mới
              </button>
            </form>
          )}

          {classes.map((cls) => (
            <div key={cls.id} className="bg-white/95 rounded-2xl p-4 sm:p-5 border border-slate-200 shadow-xs space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-slate-100">
                <div>
                  <span className="text-xs font-bold px-2 py-0.5 rounded bg-indigo-50 text-indigo-700 mr-2">
                    {cls.code}
                  </span>
                  <span className="font-bold text-slate-900 text-sm">{cls.title}</span>
                </div>
                <span className="text-xs text-slate-500">
                  {cls.teacherIds.length} GV • {cls.studentIds.length} HV
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <h4 className="text-xs font-bold text-indigo-900 uppercase tracking-wider">
                    Giáo viên phụ trách lớp
                  </h4>
                  <div className="space-y-1.5">
                    {users.filter((u) => u.accessStatus !== 'revoked').map((u) => {
                      const inClass = cls.teacherIds.includes(u.id);
                      const targetProtectedForAdmin =
                        isRegularAdmin && isSuperOrDeputy(u.systemRole);
                      return (
                        <div key={u.id} className="flex items-center justify-between gap-2 p-2 rounded-xl bg-slate-50 border border-slate-100 text-xs">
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
                            onClick={() => onToggleClassMember(cls.id, u.id, 'teacher')}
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

                <div className="space-y-2">
                  <h4 className="text-xs font-bold text-emerald-900 uppercase tracking-wider">
                    Học viên trong lớp
                  </h4>
                  <div className="space-y-1.5">
                    {users.filter((u) => u.accessStatus !== 'revoked').map((u) => {
                      const inClass = cls.studentIds.includes(u.id);
                      return (
                        <div key={u.id} className="flex items-center justify-between gap-2 p-2 rounded-xl bg-slate-50 border border-slate-100 text-xs">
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
                            onClick={() => onToggleClassMember(cls.id, u.id, 'student')}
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
          ))}
        </div>
      )}

      {/* PHẦN 4: XỬ LÝ BÁO LỖI & PHẢN HỒI */}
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
    </div>
  );
}
