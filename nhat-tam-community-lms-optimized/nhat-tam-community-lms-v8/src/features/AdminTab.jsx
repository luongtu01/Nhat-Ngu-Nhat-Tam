import React, { useState } from 'react';
import {
  Shield, Users, Flag, Plus, UserCheck, UserMinus,
  CheckCircle2, Lock, AlertTriangle, Ban, RotateCcw, Search, BookOpen
} from 'lucide-react';
import {
  MEMBER_TYPE_LABELS, REPORT_CATEGORIES, REPORT_STATUS_META,
  ROLE_META, SYSTEM_ROLES, isSuperOrDeputy
} from '../lib/constants';

export function AdminTab({
  currentUser,
  users,
  classes,
  reports,
  onCreateClass,
  onToggleClassMember,
  onUpdateSystemRole,
  onToggleLessonAccess,
  onToggleUserAccess,
  onUpdateReportStatus,
  onViewProfile
}) {
  const isSuperAdmin = currentUser.systemRole === SYSTEM_ROLES.SUPER_ADMIN;
  const isDeputySuperAdmin = currentUser.systemRole === SYSTEM_ROLES.DEPUTY_SUPER_ADMIN;
  const isRegularAdmin = currentUser.systemRole === SYSTEM_ROLES.ADMIN;
  const canManageAccounts = isSuperOrDeputy(currentUser.systemRole);

  const [section, setSection] = useState(canManageAccounts ? 'roles' : 'classes');
  const [accountQuery, setAccountQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('all'); // 'all' | 'online' | 'offline'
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

  const onlineUsersCount = users.filter((u) => u.isOnline && u.accessStatus !== 'revoked').length;
  const offlineUsersCount = users.filter((u) => !u.isOnline || u.accessStatus === 'revoked').length;

  const filteredUsers = users
    .filter((u) => {
      if (statusFilter === 'online') return Boolean(u.isOnline) && u.accessStatus !== 'revoked';
      if (statusFilter === 'offline') return !u.isOnline || u.accessStatus === 'revoked';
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
      {/* Thanh tổng quan Bảng điều khiển */}
      <div className="bg-slate-900 text-white rounded-2xl p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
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

        {canManageAccounts && (
          <div className="flex items-center gap-2 shrink-0 text-xs">
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-emerald-500/20 border border-emerald-400/30 text-emerald-200 font-bold">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span>Online: {onlineUsersCount}</span>
            </span>
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/10 border border-white/15 text-slate-200 font-semibold">
              <span className="w-2 h-2 rounded-full bg-slate-400" />
              <span>Offline: {offlineUsersCount}</span>
            </span>
          </div>
        )}
      </div>

      {/* Sub-navigation */}
      <div className="bg-white rounded-2xl p-2 border border-slate-200 flex flex-wrap gap-1.5">
        <button
          type="button"
          onClick={() => setSection('roles')}
          className={`px-3.5 py-2 rounded-xl text-xs font-bold inline-flex items-center gap-1.5 transition ${
            section === 'roles' ? 'bg-slate-900 text-white' : 'text-slate-600 hover:bg-slate-100'
          }`}
        >
          <Shield className="w-4 h-4" />
          <span>Người dùng Online/Offline & Quyền ({users.length})</span>
        </button>

        <button
          type="button"
          onClick={() => setSection('classes')}
          className={`px-3.5 py-2 rounded-xl text-xs font-bold inline-flex items-center gap-1.5 transition ${
            section === 'classes' ? 'bg-indigo-600 text-white' : 'text-slate-600 hover:bg-slate-100'
          }`}
        >
          <Users className="w-4 h-4" />
          <span>Quản lý lớp học ({classes.length} lớp)</span>
        </button>

        <button
          type="button"
          onClick={() => setSection('reports')}
          className={`px-3.5 py-2 rounded-xl text-xs font-bold inline-flex items-center gap-1.5 transition ${
            section === 'reports' ? 'bg-rose-600 text-white' : 'text-slate-600 hover:bg-slate-100'
          }`}
        >
          <Flag className="w-4 h-4" />
          <span>Báo lỗi & Vi phạm ({visibleReports.filter((r) => r.status === 'pending').length} mới)</span>
        </button>
      </div>

      {/* PHẦN 1: QUẢN LÝ NGƯỜI DÙNG ONLINE/OFFLINE, QUYỀN ADMIN/PHÓ SUPER ADMIN & QUYỀN GIÁO ÁN */}
      {section === 'roles' && (
        <div className="bg-white rounded-2xl p-4 sm:p-5 border border-slate-200 shadow-xs space-y-4">
          {!canManageAccounts ? (
            <div className="p-6 text-center space-y-2">
              <Lock className="w-8 h-8 text-rose-500 mx-auto" />
              <h3 className="font-bold text-slate-900 text-sm">
                Khu vực dành riêng cho Super Admin & Phó Super Admin
              </h3>
              <p className="text-xs text-slate-500 max-w-md mx-auto leading-relaxed">
                Vai trò <strong>Admin</strong> có quyền thêm/xóa Học viên và Giáo viên trong các lớp học, nhưng <strong>không có quyền thay đổi hoặc xóa Super Admin, Phó Super Admin</strong> hay quản lý phân quyền hệ thống.
              </p>
            </div>
          ) : (
            <>
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="flex items-center gap-1.5 bg-slate-100 p-1 rounded-xl self-start text-xs font-bold">
                  {[
                    { id: 'all', label: `Tất cả (${users.length})` },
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
                  const isOnlineNow = Boolean(u.isOnline) && !isRevoked;
                  const superAdminCount = users.filter(
                    (x) => x.systemRole === SYSTEM_ROLES.SUPER_ADMIN && x.accessStatus !== 'revoked'
                  ).length;
                  const isLastActiveSuper = isTargetSuper && superAdminCount <= 1;

                  const lockedForViewer =
                    (isDeputySuperAdmin && isTargetSuper) || isLastActiveSuper;

                  const canRevokeThisUser =
                    !isSelf &&
                    !isLastActiveSuper &&
                    !(isDeputySuperAdmin && isTargetSuper);

                  const isVolunteerTeacher =
                    u.systemRole === SYSTEM_ROLES.NORMAL_USER && u.memberType === 'teacher';

                  return (
                    <div
                      key={u.id}
                      className={`py-3.5 flex flex-col lg:flex-row lg:items-center justify-between gap-3 ${
                        isRevoked ? 'opacity-70 bg-rose-50/40 -mx-2 px-2 rounded-xl' : ''
                      }`}
                    >
                      <div className="min-w-0 space-y-1">
                        <div className="flex items-center gap-2 flex-wrap">
                          <span
                            className={`w-2.5 h-2.5 rounded-full shrink-0 ${
                              isOnlineNow ? 'bg-emerald-500 animate-pulse' : 'bg-slate-300'
                            }`}
                            title={isOnlineNow ? 'Đang online' : 'Đang offline'}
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
                          <span
                            className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                              isOnlineNow
                                ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                                : 'bg-slate-100 text-slate-500'
                            }`}
                          >
                            {isOnlineNow ? 'Online' : 'Offline'}
                          </span>
                          {isRevoked && (
                            <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-rose-600 text-white">
                              Đã xóa quyền truy cập
                            </span>
                          )}
                        </div>
                        <p className="text-xs text-slate-500 truncate">
                          ID: <strong>@{u.username}</strong> • {u.gender || 'Khác'}
                          {u.memberType ? ` • ${MEMBER_TYPE_LABELS[u.memberType]}` : ''}
                        </p>
                      </div>

                      <div className="flex flex-wrap items-center gap-2 shrink-0">
                        {/* Cấp / Thu hồi quyền Giáo án cho Giáo viên thiện nguyện */}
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
                            <span>
                              {u.lessonAccessApproved ? 'Đã cấp quyền Giáo án' : 'Cấp quyền Giáo án'}
                            </span>
                          </button>
                        )}

                        {/* Thêm / Xóa quyền Admin & Phó Super Admin */}
                        <select
                          value={u.systemRole}
                          disabled={lockedForViewer}
                          onChange={(e) => onUpdateSystemRole(u.id, e.target.value)}
                          aria-label={`Quyền của ${u.name}`}
                          className="text-xs font-semibold bg-slate-100 border border-slate-200 rounded-xl px-2.5 py-1.5 text-slate-800 disabled:opacity-55"
                        >
                          <option value={SYSTEM_ROLES.NORMAL_USER}>
                            Người dùng bình thường (Xóa quyền Admin)
                          </option>
                          <option value={SYSTEM_ROLES.ADMIN}>Admin</option>
                          <option value={SYSTEM_ROLES.DEPUTY_SUPER_ADMIN}>Phó Super Admin</option>
                          {isSuperAdmin && (
                            <option value={SYSTEM_ROLES.SUPER_ADMIN}>Super Admin</option>
                          )}
                        </select>

                        {/* Xóa / Khôi phục quyền truy cập */}
                        {canRevokeThisUser ? (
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
                                <span>Khôi phục</span>
                              </>
                            ) : (
                              <>
                                <Ban className="w-3.5 h-3.5" />
                                <span>Xóa quyền truy cập</span>
                              </>
                            )}
                          </button>
                        ) : (
                          isTargetSuper && (
                            <span className="text-[11px] font-semibold text-slate-400 px-2">
                              Được bảo vệ
                            </span>
                          )
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </>
          )}
        </div>
      )}

      {/* PHẦN 2: QUẢN LÝ LỚP HỌC */}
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
            <form onSubmit={handleAddClass} className="bg-white rounded-2xl p-4 border border-indigo-200 shadow-xs grid grid-cols-1 sm:grid-cols-2 gap-2.5">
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
            <div key={cls.id} className="bg-white rounded-2xl p-4 sm:p-5 border border-slate-200 shadow-xs space-y-3">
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

      {/* PHẦN 3: XỬ LÝ BÁO LỖI & VI PHẠM */}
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
            <div className="bg-white rounded-2xl p-8 text-center text-xs text-slate-500 border border-slate-200">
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
                  className={`bg-white rounded-2xl p-4 border shadow-xs space-y-2.5 text-xs ${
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
