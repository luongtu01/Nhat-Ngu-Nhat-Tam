import React, { useState, useEffect } from 'react';
import {
  Video, Clock, Lock, Users, Calendar, Edit3, X, Check, ShieldAlert, GraduationCap
} from 'lucide-react';
import {
  CLASS_CATEGORIES,
  SYSTEM_ROLES,
  getEffectiveSystemRole,
  inferClassCategory,
  isAnyAdminRole,
  isSuperOrDeputy
} from '../lib/constants';
import { CLASS_SCHEDULES, getJstTimeInfo, isScheduleOpenNow } from '../lib/schedule';

export function ClassesTab({
  t,
  classes,
  users,
  currentUser,
  onSelectTeamsClass,
  onUpdateClass,
  onRequestClassroomAccess,
  onViewProfile
}) {
  const [now, setNow] = useState(() => new Date());

  // Hộp thoại xác nhận xin "Cấp quyền vào phòng học" dành cho Giáo viên thiện nguyện
  const [confirmRequestAccess, setConfirmRequestAccess] = useState(false);

  // Giao diện chỉnh sửa lớp học (dành cho Phó Super Admin và Super Admin) + hộp thoại xác nhận lại
  const [editingClass, setEditingClass] = useState(null);
  const [editClassForm, setEditClassForm] = useState({
    category: 'N5',
    code: '',
    title: '',
    avatarUrl: '',
    scheduleGroup: 'mon_wed_fri',
    teamsUrl: '',
    note: ''
  });
  const [pendingConfirmEditClass, setPendingConfirmEditClass] = useState(null);

  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 30_000);
    return () => clearInterval(timer);
  }, []);

  const effectiveRole = getEffectiveSystemRole(currentUser);
  // Vai trò từ Phó Admin trở lên (Phó Admin, Admin, Phó Super Admin, Super Admin) được trực tiếp vào phòng học
  const isDeputyAdminOrUp = isAnyAdminRole(currentUser.systemRole);
  // Chỉ Phó Super Admin và Super Admin có quyền chỉnh sửa lớp học & xem lớp mẫu
  const canEditClasses = isSuperOrDeputy(effectiveRole);
  const isVolunteerTeacher = currentUser.memberType === 'teacher';
  const hasClassroomPermission =
    isVolunteerTeacher && Boolean(currentUser.classroomAccessApproved);
  const isClassroomRequestPending =
    isVolunteerTeacher &&
    !hasClassroomPermission &&
    currentUser.classroomAccessRequest?.status === 'pending';

  const getUserById = (id) => users.find((u) => u.id === id);

  // Tất cả tài khoản User đều có thể xem thấy các lớp học trong Tab "Lớp học"
  const visibleClasses = canEditClasses
    ? classes
    : classes.filter((c) => {
        const label = `${c.code || ''} ${c.title || ''}`.trim().normalize('NFC').toLowerCase();
        return !label.includes('n3a - khóa 20') && !label.includes('n2b - khóa 18');
      });

  const jst = getJstTimeInfo(now);
  const mwfOpen = isScheduleOpenNow('mon_wed_fri', now);
  const ttsOpen = isScheduleOpenNow('tue_thu_sat', now);

  const schedulePanels = [
    {
      meta: CLASS_SCHEDULES.mon_wed_fri,
      isOpen: mwfOpen,
      classes: visibleClasses.filter((c) => (c.scheduleGroup || 'mon_wed_fri') === 'mon_wed_fri')
    },
    {
      meta: CLASS_SCHEDULES.tue_thu_sat,
      isOpen: ttsOpen,
      classes: visibleClasses.filter((c) => c.scheduleGroup === 'tue_thu_sat')
    }
  ];

  const handleOpenEditClass = (cls) => {
    if (!canEditClasses || !cls) return;
    setEditingClass(cls);
    setEditClassForm({
      category: inferClassCategory(cls),
      code: cls.code || '',
      title: cls.title || '',
      avatarUrl: cls.avatarUrl || '',
      scheduleGroup: cls.scheduleGroup || 'mon_wed_fri',
      teamsUrl: cls.teamsUrl || 'https://teams.microsoft.com/',
      note: cls.note || ''
    });
  };

  const handleEditClassAvatarPick = (e) => {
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
        setEditClassForm((prev) => ({ ...prev, avatarUrl: compactDataUrl }));
      };
      img.src = reader.result;
    };
    reader.readAsDataURL(file);
  };

  const handleSubmitEditClassForm = (e) => {
    e.preventDefault();
    if (!editingClass || !editClassForm.code.trim() || !editClassForm.title.trim()) return;
    const scheduleLabel =
      editClassForm.scheduleGroup === 'tue_thu_sat'
        ? 'Thứ 3, Thứ 5, Thứ 7 • 21:00 ~ 22:30 (Giờ Nhật Bản)'
        : 'Thứ 2, Thứ 4, Thứ 6 • 21:00 ~ 22:30 (Giờ Nhật Bản)';

    setPendingConfirmEditClass({
      ...editingClass,
      category: editClassForm.category || inferClassCategory(editingClass),
      code: editClassForm.code.trim(),
      title: editClassForm.title.trim(),
      avatarUrl: editClassForm.avatarUrl || '',
      scheduleGroup: editClassForm.scheduleGroup,
      schedule: scheduleLabel,
      teamsUrl: editClassForm.teamsUrl.trim() || 'https://teams.microsoft.com/',
      note: editClassForm.note.trim()
    });
  };

  const handleConfirmApplyClassEdit = () => {
    if (!pendingConfirmEditClass || !onUpdateClass) return;
    onUpdateClass(pendingConfirmEditClass);
    setPendingConfirmEditClass(null);
    setEditingClass(null);
  };

  return (
    <div className="space-y-5">
      {/* Header Lớp học + Giờ Nhật Bản hiện tại */}
      <div className="bg-indigo-900 text-white rounded-2xl p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h2 className="font-bold text-base sm:text-lg flex items-center gap-2">
            <Video className="w-5 h-5 text-indigo-300" />
            <span>{t.classes.title}</span>
          </h2>
          <p className="text-xs text-indigo-200 mt-1">
            {t.classes.scheduleInfo}
          </p>
        </div>
        <div className="flex flex-col items-start sm:items-end gap-1 shrink-0">
          <span className="inline-flex items-center gap-1.5 text-xs bg-indigo-800 px-3 py-1.5 rounded-xl font-semibold">
            <Clock className="w-3.5 h-3.5 text-amber-300" />
            <span>{t.classes.jstNow}: {jst.dayLabelVi}, {jst.formattedTime}</span>
          </span>
          <span className="text-[11px] text-indigo-200">
            {isDeputyAdminOrUp || hasClassroomPermission ? t.classes.adminView : t.classes.memberView}
          </span>
        </div>
      </div>

      {/* 2 BẢNG THÔNG BÁO RIÊNG CHO 2 LỊCH: T2-T4-T6 & T3-T5-T7 */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        {schedulePanels.map(({ meta, isOpen, classes: groupClasses }) => (
          <div
            key={meta.id}
            className={`rounded-2xl p-4 border shadow-xs flex items-center justify-between gap-3 transition ${
              isOpen
                ? 'bg-emerald-50 border-emerald-300'
                : 'bg-white border-slate-200'
            }`}
          >
            <div className="space-y-0.5 min-w-0">
              <div className="flex items-center gap-1.5 text-xs font-bold text-slate-900">
                <Calendar className="w-4 h-4 text-indigo-600 shrink-0" />
                <span className="truncate">{meta.title}</span>
              </div>
              <p className="text-[11px] text-slate-500">
                {meta.timeRange} • {groupClasses.length} lớp
              </p>
            </div>

            {isOpen ? (
              <span className="shrink-0 inline-flex items-center gap-1.5 text-xs font-bold px-3 py-1 rounded-full bg-emerald-600 text-white shadow-xs">
                <span className="w-2 h-2 rounded-full bg-white animate-ping" />
                {t.classes.openNow}
              </span>
            ) : (
              <span className="shrink-0 text-[11px] font-semibold px-2.5 py-1 rounded-full bg-slate-100 text-slate-600">
                {jst.isSunday ? t.classes.sundayOff : t.classes.outsideHours}
              </span>
            )}
          </div>
        ))}
      </div>

      {/* DANH SÁCH LỚP HỌC PHÂN NHÓM THEO 2 LỊCH */}
      {schedulePanels.map(({ meta, isOpen, classes: groupClasses }) => (
        <section key={meta.id} className="space-y-3">
          <div className="flex items-center justify-between gap-2">
            <h3 className="font-bold text-slate-900 text-sm sm:text-base flex items-center gap-2">
              <span className="w-2 h-5 rounded-full bg-indigo-600 inline-block" />
              <span>{meta.title}</span>
              <span className="text-xs font-normal text-slate-500">({meta.timeRange})</span>
            </h3>
            {isOpen && (
              <span className="inline-flex items-center gap-1 text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-700">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-600 animate-ping" />
                {t.classes.openNow}
              </span>
            )}
          </div>

          {groupClasses.length === 0 ? (
            <div className="bg-white rounded-2xl p-4 border border-slate-200 text-xs text-slate-500">
              Chưa có lớp nào trong lịch {meta.shortDays}.
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {groupClasses.map((cls) => {
                // Giữ nguyên chức năng: Học viên & Giáo viên đã được thêm vào lớp có thể trực tiếp vào phòng học
                const isEnrolledTeacher =
                  Array.isArray(cls.teacherIds) && cls.teacherIds.includes(currentUser.id);
                const isEnrolledStudent =
                  Array.isArray(cls.studentIds) && cls.studentIds.includes(currentUser.id);
                const canJoin =
                  isDeputyAdminOrUp ||
                  isEnrolledTeacher ||
                  isEnrolledStudent ||
                  hasClassroomPermission;
                const teacherList = (cls.teacherIds || []).map(getUserById).filter(Boolean);
                const classLiveNow = isScheduleOpenNow(cls.scheduleGroup || 'mon_wed_fri', now);

                return (
                  <div
                    key={cls.id}
                    className={`bg-white rounded-2xl p-4 border shadow-sm flex flex-col justify-between gap-4 ${
                      classLiveNow ? 'border-emerald-300 ring-1 ring-emerald-200' : 'border-slate-200'
                    }`}
                  >
                    <div>
                      <div className="flex items-start gap-3 mb-2.5">
                        {cls.avatarUrl ? (
                          <img
                            src={cls.avatarUrl}
                            alt={cls.title}
                            className="w-12 h-12 rounded-xl object-cover border border-indigo-200 shrink-0 shadow-2xs"
                          />
                        ) : (
                          <div className="w-12 h-12 rounded-xl bg-indigo-50 border border-indigo-100 text-indigo-700 font-extrabold text-xs flex items-center justify-center shrink-0">
                            {(cls.code || 'NT').slice(0, 4)}
                          </div>
                        )}

                        <div className="min-w-0 flex-1">
                          <div className="flex items-center justify-between gap-2 flex-wrap">
                            <span className="text-xs font-bold px-2.5 py-0.5 rounded-lg bg-indigo-50 text-indigo-700">
                              {cls.code}
                            </span>

                            <div className="flex items-center gap-1.5 flex-wrap">
                              {canEditClasses && (
                                <button
                                  type="button"
                                  onClick={() => handleOpenEditClass(cls)}
                                  className="inline-flex items-center gap-1 text-[11px] font-bold px-2.5 py-0.5 rounded-lg bg-amber-50 hover:bg-amber-100 text-amber-900 border border-amber-200 transition"
                                >
                                  <Edit3 className="w-3 h-3" />
                                  <span>{t.classes.editClassBtn || 'Chỉnh sửa'}</span>
                                </button>
                              )}

                              {classLiveNow ? (
                                <span className="inline-flex items-center gap-1 text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-700">
                                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-600 animate-ping" />
                                  {t.classes.openNow}
                                </span>
                              ) : (
                                <span className="text-[11px] font-medium px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-600">
                                  {jst.isSunday ? t.classes.sundayOff : t.classes.notOpenYet}
                                </span>
                              )}
                            </div>
                          </div>

                          <h4 className="font-bold text-slate-900 text-sm sm:text-base mt-1 leading-snug">
                            {cls.title}
                          </h4>
                        </div>
                      </div>

                      <div className="mt-2 flex flex-wrap items-center gap-1.5 text-xs text-slate-600">
                        <span className="text-slate-400">{t.classes.teachersLabel}</span>
                        {teacherList.length === 0 ? (
                          <span className="italic text-slate-400">Đang cập nhật</span>
                        ) : (
                          teacherList.map((teacher) => (
                            <button
                              key={teacher.id}
                              type="button"
                              onClick={() => onViewProfile(teacher)}
                              className="font-semibold text-indigo-700 hover:underline bg-indigo-50/70 px-2 py-0.5 rounded-md"
                            >
                              {teacher.name}
                            </button>
                          ))
                        )}
                      </div>

                      <div className="mt-2 flex items-center gap-1.5 text-xs font-medium text-slate-700">
                        <Clock className="w-3.5 h-3.5 text-rose-600 shrink-0" />
                        <span>{cls.schedule}</span>
                      </div>

                      <div className="mt-1.5 flex items-center gap-1.5 text-xs text-slate-500">
                        <Users className="w-3.5 h-3.5" />
                        <span>{(cls.studentIds || []).length} {t.classes.studentsEnrolled}</span>
                      </div>

                      {cls.note && (
                        <div className="mt-2.5 bg-amber-50 border border-amber-100 rounded-xl p-2.5 text-xs text-amber-900">
                          <strong>{t.classes.noteLabel}</strong> {cls.note}
                        </div>
                      )}
                    </div>

                    {canJoin ? (
                      <button
                        type="button"
                        onClick={() => onSelectTeamsClass(cls)}
                        className="w-full py-2.5 px-4 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold flex items-center justify-center gap-2 transition"
                      >
                        <Video className="w-4 h-4" />
                        <span>{t.classes.joinTeams}</span>
                      </button>
                    ) : isVolunteerTeacher ? (
                      isClassroomRequestPending ? (
                        <div className="w-full py-2.5 px-3 rounded-xl bg-amber-50 border border-amber-200 text-amber-900 text-xs font-bold flex items-center justify-center gap-1.5 text-center">
                          <Clock className="w-3.5 h-3.5 text-amber-600 shrink-0" />
                          <span>{t.classes.classroomAccessPending}</span>
                        </div>
                      ) : (
                        <button
                          type="button"
                          onClick={() => setConfirmRequestAccess(true)}
                          className="w-full py-2.5 px-4 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold flex items-center justify-center gap-1.5 shadow-2xs transition"
                        >
                          <Lock className="w-3.5 h-3.5" />
                          <span>{t.classes.requestClassroomAccessBtn}</span>
                        </button>
                      )
                    ) : (
                      <div className="w-full py-2.5 px-3 rounded-xl bg-slate-100 text-slate-500 text-xs font-medium flex items-center justify-center gap-1.5">
                        <Lock className="w-3.5 h-3.5" />
                        <span>{t.classes.notEnrolled}</span>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </section>
      ))}

      {/* Hộp thoại xác nhận xin "Cấp quyền vào phòng học" dành cho Giáo viên thiện nguyện */}
      {confirmRequestAccess && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-[95] bg-slate-900/65 backdrop-blur-xs flex items-center justify-center p-4"
        >
          <div className="bg-white rounded-2xl max-w-md w-full p-5 shadow-2xl border border-slate-200 space-y-4">
            <div className="flex items-start justify-between gap-2">
              <div className="flex items-center gap-2.5">
                <div className="w-10 h-10 rounded-xl bg-rose-100 text-rose-600 flex items-center justify-center shrink-0">
                  <ShieldAlert className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-slate-900 text-sm sm:text-base">
                    {t.classes.confirmRequestClassroomTitle}
                  </h4>
                  <p className="text-xs text-slate-500">
                    {currentUser.name} (@{currentUser.username})
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setConfirmRequestAccess(false)}
                className="p-1 text-slate-400 hover:text-slate-700 rounded-lg"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <p className="text-xs sm:text-sm text-slate-700 leading-relaxed bg-slate-50 border border-slate-200 rounded-xl p-3.5">
              {t.classes.confirmRequestClassroomDesc}
            </p>

            <div className="flex gap-2.5 pt-1">
              <button
                type="button"
                onClick={() => setConfirmRequestAccess(false)}
                className="flex-1 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs sm:text-sm font-bold transition"
              >
                {t.common.cancel}
              </button>
              <button
                type="button"
                onClick={() => {
                  setConfirmRequestAccess(false);
                  if (onRequestClassroomAccess) {
                    onRequestClassroomAccess();
                  }
                }}
                className="flex-1 py-2.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs sm:text-sm font-bold transition"
              >
                {t.classes.confirmRequestClassroomBtn}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Modal Chỉnh sửa lớp học (dành cho Phó Super Admin & Super Admin) */}
      {editingClass && canEditClasses && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-[90] bg-slate-900/65 backdrop-blur-xs flex items-center justify-center p-4"
        >
          <form
            onSubmit={handleSubmitEditClassForm}
            className="bg-white rounded-2xl max-w-lg w-full max-h-[90dvh] overflow-y-auto p-5 shadow-2xl border border-slate-200 space-y-3.5"
          >
            <div className="flex items-center justify-between gap-2 pb-2 border-b border-slate-100">
              <div className="flex items-center gap-2">
                <GraduationCap className="w-5 h-5 text-indigo-600" />
                <h4 className="font-extrabold text-slate-900 text-sm sm:text-base">
                  {t.classes.editClassModalTitle || 'Chỉnh sửa thông tin lớp học'}
                </h4>
              </div>
              <button
                type="button"
                onClick={() => setEditingClass(null)}
                className="p-1 text-slate-400 hover:text-slate-700 rounded-lg"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-[11px] font-bold text-slate-600 mb-1">
                  Danh mục lớp
                </label>
                <select
                  value={editClassForm.category}
                  onChange={(e) => setEditClassForm({ ...editClassForm, category: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs bg-white font-semibold"
                >
                  {CLASS_CATEGORIES.map((cat) => (
                    <option key={cat.id} value={cat.id}>
                      {cat.label}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-[11px] font-bold text-slate-600 mb-1">
                  Mã lớp *
                </label>
                <input
                  type="text"
                  required
                  value={editClassForm.code}
                  onChange={(e) => setEditClassForm({ ...editClassForm, code: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="block text-[11px] font-bold text-slate-600 mb-1">
                  Tên lớp học *
                </label>
                <input
                  type="text"
                  required
                  value={editClassForm.title}
                  onChange={(e) => setEditClassForm({ ...editClassForm, title: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="block text-[11px] font-bold text-slate-600 mb-1">
                  Lịch học
                </label>
                <select
                  value={editClassForm.scheduleGroup}
                  onChange={(e) =>
                    setEditClassForm({ ...editClassForm, scheduleGroup: e.target.value })
                  }
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs bg-white"
                >
                  <option value="mon_wed_fri">
                    Thứ 2, Thứ 4, Thứ 6 • 21:00 ~ 22:30 (Giờ Nhật)
                  </option>
                  <option value="tue_thu_sat">
                    Thứ 3, Thứ 5, Thứ 7 • 21:00 ~ 22:30 (Giờ Nhật)
                  </option>
                </select>
              </div>

              <div className="sm:col-span-2">
                <label className="block text-[11px] font-bold text-slate-600 mb-1">
                  Link phòng học
                </label>
                <input
                  type="url"
                  value={editClassForm.teamsUrl}
                  onChange={(e) => setEditClassForm({ ...editClassForm, teamsUrl: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="block text-[11px] font-bold text-slate-600 mb-1">
                  Ghi chú nội quy lớp
                </label>
                <input
                  type="text"
                  value={editClassForm.note}
                  onChange={(e) => setEditClassForm({ ...editClassForm, note: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs"
                />
              </div>

              <div className="sm:col-span-2 p-3 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-between gap-3">
                <div className="flex items-center gap-3 min-w-0">
                  {editClassForm.avatarUrl ? (
                    <img
                      src={editClassForm.avatarUrl}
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
                      Tải ảnh mới hoặc giữ ảnh hiện tại
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-1.5 shrink-0">
                  <label className="cursor-pointer inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white hover:bg-indigo-50 border border-indigo-200 text-indigo-700 text-xs font-bold transition">
                    <span>📷 Tải ảnh</span>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleEditClassAvatarPick}
                      className="hidden"
                    />
                  </label>
                  {editClassForm.avatarUrl && (
                    <button
                      type="button"
                      onClick={() => setEditClassForm((prev) => ({ ...prev, avatarUrl: '' }))}
                      className="px-2 py-1.5 rounded-xl bg-slate-200 hover:bg-slate-300 text-slate-700 text-xs font-semibold"
                    >
                      Xóa
                    </button>
                  )}
                </div>
              </div>
            </div>

            <div className="flex gap-2.5 pt-2">
              <button
                type="button"
                onClick={() => setEditingClass(null)}
                className="flex-1 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs sm:text-sm font-bold transition"
              >
                {t.common.cancel}
              </button>
              <button
                type="submit"
                className="flex-1 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs sm:text-sm font-bold inline-flex items-center justify-center gap-1.5 transition"
              >
                <Check className="w-4 h-4" />
                <span>{t.classes.saveClassChangesBtn || 'Lưu thay đổi'}</span>
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Hộp thoại xác nhận lại trước khi áp dụng chỉnh sửa lớp học */}
      {pendingConfirmEditClass && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-[100] bg-slate-950/70 backdrop-blur-xs flex items-center justify-center p-4"
        >
          <div className="bg-white rounded-2xl max-w-md w-full p-5 shadow-2xl border border-indigo-200 space-y-4">
            <div className="flex items-start justify-between gap-2">
              <div className="flex items-center gap-2.5">
                <div className="w-10 h-10 rounded-xl bg-indigo-100 text-indigo-700 flex items-center justify-center shrink-0">
                  <Edit3 className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-slate-900 text-sm sm:text-base">
                    {t.classes.confirmEditClassTitle || 'Xác nhận chỉnh sửa lớp học'}
                  </h4>
                  <p className="text-xs text-slate-500">
                    {pendingConfirmEditClass.code} — {pendingConfirmEditClass.title}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setPendingConfirmEditClass(null)}
                className="p-1 text-slate-400 hover:text-slate-700 rounded-lg"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 space-y-1.5 text-xs sm:text-sm">
              <p className="text-slate-700 leading-relaxed">
                {t.classes.confirmEditClassDesc ||
                  'Bạn có chắc chắn muốn lưu các thay đổi cho lớp học này không?'}
              </p>
              <p className="text-xs text-slate-600">
                Lịch học: <strong>{pendingConfirmEditClass.schedule}</strong>
              </p>
              {pendingConfirmEditClass.note && (
                <p className="text-xs text-slate-600">Ghi chú: {pendingConfirmEditClass.note}</p>
              )}
            </div>

            <div className="flex gap-2.5 pt-1">
              <button
                type="button"
                onClick={() => setPendingConfirmEditClass(null)}
                className="flex-1 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs sm:text-sm font-bold transition"
              >
                {t.common.cancel}
              </button>
              <button
                type="button"
                onClick={handleConfirmApplyClassEdit}
                className="flex-1 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs sm:text-sm font-bold transition"
              >
                {t.classes.confirmEditClassBtn || 'Xác nhận thay đổi'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
