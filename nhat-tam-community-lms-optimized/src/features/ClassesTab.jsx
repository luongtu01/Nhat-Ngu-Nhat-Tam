import React, { useState, useEffect, useMemo } from 'react';
import {
  Video, Clock, Lock, Users, Calendar, Edit3, X, Check,
  ShieldAlert, GraduationCap, Search, Sparkles, ClipboardCheck, ExternalLink, Plus, Trash2
} from 'lucide-react';
import {
  CLASS_CATEGORIES,
  getEffectiveSystemRole,
  inferClassCategory,
  isAnyAdminRole,
  isSuperOrDeputy
} from '../lib/constants';
import { CLASS_SCHEDULES, getJstTimeInfo, isScheduleOpenNow } from '../lib/schedule';

const JLPT_SUBFOLDERS = [
  { id: 'N5', label: 'N5', activeCls: 'border-emerald-600 bg-emerald-50 text-emerald-950 shadow-xs' },
  { id: 'N4', label: 'N4', activeCls: 'border-teal-600 bg-teal-50 text-teal-950 shadow-xs' },
  { id: 'N3', label: 'N3', activeCls: 'border-indigo-600 bg-indigo-50 text-indigo-950 shadow-xs' },
  { id: 'N2', label: 'N2', activeCls: 'border-blue-600 bg-blue-50 text-blue-950 shadow-xs' },
  { id: 'N1', label: 'N1', activeCls: 'border-purple-600 bg-purple-50 text-purple-950 shadow-xs' }
];

export function ClassesTab({
  t,
  classes,
  attendanceForms = [],
  onSaveAttendanceForms,
  users,
  currentUser,
  focusTarget = null,
  onSelectTeamsClass,
  onUpdateClass,
  onRequestClassroomAccess,
  onToggleClassroomAccess,
  onViewProfile
}) {
  const [now, setNow] = useState(() => new Date());

  // 3 mục chính: 'japanese' (Lớp tiếng Nhật) | 'kaigo' (Lớp 介護) | 'self_study' (Lớp Tự học)
  const [mainCategory, setMainCategory] = useState('japanese');
  // 5 thư mục con trong "Lớp tiếng Nhật": N5, N4, N3, N2, N1
  const [jlptLevelFolder, setJlptLevelFolder] = useState('N5');
  const [classSearch, setClassSearch] = useState('');

  // Hộp thoại xác nhận xin "Cấp quyền vào phòng học" (hỗ trợ cả xin lần đầu lẫn chuyển sang lớp khác)
  const [pendingAccessRequest, setPendingAccessRequest] = useState(null);
  // Lớp học được điều hướng tới từ Thông báo & xác nhận duyệt nhanh quyền vào phòng học ngay trên thẻ lớp
  const [highlightedClassId, setHighlightedClassId] = useState(null);
  const [pendingApproveTeacher, setPendingApproveTeacher] = useState(null);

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

  // Quản lý mục "Điểm danh" (Link Google Form — hiển thị dưới "Lịch Lớp Học Trực Tuyến", trên "Lớp tiếng Nhật")
  const [showAttendanceFormEditor, setShowAttendanceFormEditor] = useState(false);
  const [editingAttendanceId, setEditingAttendanceId] = useState(null);
  const [attendanceDraft, setAttendanceDraft] = useState({ title: '', url: '', note: '' });
  const [pendingDeleteAttendance, setPendingDeleteAttendance] = useState(null);

  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 30_000);
    return () => clearInterval(timer);
  }, []);

  // Tự động mở đúng thư mục & cuộn tới lớp học gốc khi bấm vào thông báo yêu cầu/duyệt quyền phòng học
  useEffect(() => {
    if (!focusTarget?.nonce) return undefined;
    setClassSearch('');

    let targetCls = focusTarget.classId
      ? (classes || []).find((c) => c.id === focusTarget.classId) || null
      : null;

    if (!targetCls && focusTarget.requesterId) {
      const reqUser = (users || []).find((u) => u.id === focusTarget.requesterId);
      const fallbackCid =
        reqUser?.classroomAccessRequest?.classId || reqUser?.approvedClassroomId || '';
      if (fallbackCid) {
        targetCls = (classes || []).find((c) => c.id === fallbackCid) || null;
      }
    }

    const cat = targetCls ? inferClassCategory(targetCls) : focusTarget.category || '';
    if (['N5', 'N4', 'N3', 'N2', 'N1'].includes(cat)) {
      setMainCategory('japanese');
      setJlptLevelFolder(cat);
    } else if (cat === 'KAIGO') {
      setMainCategory('kaigo');
    } else if (['SELF_STUDY', 'ENGLISH', 'CHINESE'].includes(cat)) {
      setMainCategory('self_study');
    }

    if (!targetCls?.id) return undefined;

    setHighlightedClassId(targetCls.id);
    const scrollTimer = setTimeout(() => {
      const el = document.getElementById(`class-card-${targetCls.id}`);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    }, 120);
    const clearHighlightTimer = setTimeout(() => {
      setHighlightedClassId((prev) => (prev === targetCls.id ? null : prev));
    }, 4800);

    return () => {
      clearTimeout(scrollTimer);
      clearTimeout(clearHighlightTimer);
    };
  }, [focusTarget?.nonce, focusTarget?.classId, focusTarget?.category, focusTarget?.requesterId, classes, users]);

  const safeUsers = Array.isArray(users) ? users : [];
  const effectiveRole = getEffectiveSystemRole(currentUser);
  // Vai trò từ Phó Admin trở lên (Phó Admin, Admin, Phó Super Admin, Super Admin) được trực tiếp vào phòng học
  const isDeputyAdminOrUp = Boolean(currentUser && isAnyAdminRole(currentUser.systemRole));
  // Chỉ Phó Super Admin và Super Admin có quyền chỉnh sửa lớp học & xem lớp mẫu
  const canEditClasses = Boolean(currentUser && isSuperOrDeputy(effectiveRole));
  const isVolunteerTeacher = currentUser?.memberType === 'teacher';

  const getUserById = (id) => safeUsers.find((u) => u && u.id === id);

  // Đồng bộ hiển thị đầy đủ danh sách lớp từ Firestore cho tất cả tài khoản (quyền vào phòng học kiểm soát riêng ở canJoin)
  const visibleClasses = useMemo(() => {
    return Array.isArray(classes) ? classes : [];
  }, [classes]);

  // Xác định lớp duy nhất mà Giáo viên thiện nguyện đã được cấp quyền vào phòng học (hoặc đang phụ trách)
  const teacherExistingClass = useMemo(() => {
    if (!isVolunteerTeacher) return null;
    if (currentUser?.approvedClassroomId) {
      const byApprovedId = visibleClasses.find((c) => c.id === currentUser?.approvedClassroomId);
      if (byApprovedId) return byApprovedId;
    }
    const byTeacherIds = visibleClasses.find(
      (c) => Array.isArray(c.teacherIds) && c.teacherIds.includes(currentUser?.id)
    );
    if (byTeacherIds) return byTeacherIds;
    if (currentUser?.classroomAccessApproved && currentUser?.approvedClassroomName) {
      return {
        id: currentUser.approvedClassroomId || 'approved_legacy',
        code: '',
        title: currentUser.approvedClassroomName
      };
    }
    return null;
  }, [isVolunteerTeacher, currentUser, visibleClasses]);

  const pendingReqObj =
    isVolunteerTeacher && currentUser?.classroomAccessRequest?.status === 'pending'
      ? currentUser?.classroomAccessRequest
      : null;

  // Phân loại lớp học vào 3 mục chính: Lớp tiếng Nhật (N5-N1), Lớp 介護, Lớp Tự học
  const japaneseClassesAll = useMemo(
    () =>
      visibleClasses.filter((c) =>
        ['N5', 'N4', 'N3', 'N2', 'N1'].includes(inferClassCategory(c))
      ),
    [visibleClasses]
  );

  const kaigoClassesAll = useMemo(
    () => visibleClasses.filter((c) => inferClassCategory(c) === 'KAIGO'),
    [visibleClasses]
  );

  const selfStudyClassesAll = useMemo(
    () =>
      visibleClasses.filter((c) =>
        ['SELF_STUDY', 'ENGLISH', 'CHINESE'].includes(inferClassCategory(c))
      ),
    [visibleClasses]
  );

  const jlptCountsByLevel = useMemo(() => {
    const counts = { N5: 0, N4: 0, N3: 0, N2: 0, N1: 0 };
    japaneseClassesAll.forEach((c) => {
      const cat = inferClassCategory(c);
      if (counts[cat] !== undefined) counts[cat] += 1;
    });
    return counts;
  }, [japaneseClassesAll]);

  // Danh sách lớp thuộc mục & thư mục con đang chọn + bộ lọc tìm kiếm nhanh
  const activeFilteredClasses = useMemo(() => {
    let baseList = [];
    if (mainCategory === 'japanese') {
      baseList = japaneseClassesAll.filter((c) => inferClassCategory(c) === jlptLevelFolder);
    } else if (mainCategory === 'kaigo') {
      baseList = kaigoClassesAll;
    } else {
      baseList = selfStudyClassesAll;
    }

    const q = classSearch.trim().toLowerCase();
    if (!q) return baseList;
    return baseList.filter((c) => {
      const teacherNames = (c.teacherIds || [])
        .map((tid) => getUserById(tid)?.name || '')
        .join(' ')
        .toLowerCase();
      return (
        (c.code || '').toLowerCase().includes(q) ||
        (c.title || '').toLowerCase().includes(q) ||
        (c.note || '').toLowerCase().includes(q) ||
        teacherNames.includes(q)
      );
    });
  }, [
    mainCategory,
    jlptLevelFolder,
    japaneseClassesAll,
    kaigoClassesAll,
    selfStudyClassesAll,
    classSearch,
    users
  ]);

  const jst = getJstTimeInfo(now);
  const mwfOpen = isScheduleOpenNow('mon_wed_fri', now);
  const ttsOpen = isScheduleOpenNow('tue_thu_sat', now);

  const schedulePanels = [
    {
      meta: CLASS_SCHEDULES.mon_wed_fri,
      isOpen: mwfOpen,
      classes: activeFilteredClasses.filter((c) => (c.scheduleGroup || 'mon_wed_fri') === 'mon_wed_fri')
    },
    {
      meta: CLASS_SCHEDULES.tue_thu_sat,
      isOpen: ttsOpen,
      classes: activeFilteredClasses.filter((c) => c.scheduleGroup === 'tue_thu_sat')
    }
  ];

  const handleClickRequestClassroomAccess = (targetCls) => {
    if (!isVolunteerTeacher || !targetCls) return;
    if (teacherExistingClass && teacherExistingClass.id !== targetCls.id) {
      const prevClassDisplay = teacherExistingClass.code
        ? `${teacherExistingClass.code} - ${teacherExistingClass.title}`
        : teacherExistingClass.title;
      setPendingAccessRequest({
        mode: 'switch',
        targetClass: targetCls,
        previousClass: teacherExistingClass,
        previousClassDisplay: prevClassDisplay
      });
    } else {
      setPendingAccessRequest({
        mode: 'initial',
        targetClass: targetCls,
        previousClass: null,
        previousClassDisplay: ''
      });
    }
  };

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

  const safeAttendanceForms = Array.isArray(attendanceForms) ? attendanceForms : [];

  const handleOpenAddAttendanceForm = () => {
    setEditingAttendanceId(null);
    setAttendanceDraft({ title: '', url: '', note: '' });
    setShowAttendanceFormEditor(true);
  };

  const handleOpenEditAttendanceForm = (formItem) => {
    if (!formItem) return;
    setEditingAttendanceId(formItem.id);
    setAttendanceDraft({
      title: formItem.title || '',
      url: formItem.url || '',
      note: formItem.note || ''
    });
    setShowAttendanceFormEditor(true);
  };

  const handleSubmitAttendanceForm = async (e) => {
    e.preventDefault();
    if (!canEditClasses || !onSaveAttendanceForms) return;
    const cleanTitle = attendanceDraft.title.trim();
    const cleanUrl = attendanceDraft.url.trim();
    const cleanNote = attendanceDraft.note.trim();
    if (!cleanTitle || !cleanUrl) return;

    if (editingAttendanceId) {
      const nextList = safeAttendanceForms.map((item) =>
        item.id === editingAttendanceId
          ? { ...item, title: cleanTitle, url: cleanUrl, note: cleanNote, updatedAtMs: Date.now() }
          : item
      );
      await onSaveAttendanceForms(nextList, '✓ Đã cập nhật link điểm danh!');
    } else {
      const newForm = {
        id: 'att_' + Date.now() + '_' + Math.random().toString(36).slice(2, 6),
        title: cleanTitle,
        url: cleanUrl,
        note: cleanNote,
        createdBy: currentUser?.name || 'Admin',
        updatedAtMs: Date.now()
      };
      await onSaveAttendanceForms([newForm, ...safeAttendanceForms], '✓ Đã thêm link Google Form điểm danh!');
    }

    setShowAttendanceFormEditor(false);
    setEditingAttendanceId(null);
    setAttendanceDraft({ title: '', url: '', note: '' });
  };

  const handleConfirmDeleteAttendance = async () => {
    if (!pendingDeleteAttendance || !onSaveAttendanceForms) return;
    const nextList = safeAttendanceForms.filter((f) => f.id !== pendingDeleteAttendance.id);
    setPendingDeleteAttendance(null);
    await onSaveAttendanceForms(nextList, '✓ Đã xoá link điểm danh.');
  };

  const mainSections = [
    {
      id: 'japanese',
      emoji: '🇯🇵',
      title: t.classes.sectionJapanese || 'Lớp tiếng Nhật',
      count: japaneseClassesAll.length,
      subtitle: 'N5 • N4 • N3 • N2 • N1',
      activeCls: 'border-indigo-600 bg-gradient-to-br from-indigo-50 to-white ring-2 ring-indigo-200',
      badgeCls: 'bg-indigo-600 text-white'
    },
    {
      id: 'kaigo',
      emoji: '🩺',
      title: t.classes.sectionKaigo || 'Lớp 介護',
      count: kaigoClassesAll.length,
      subtitle: 'Chuyên ngành Điều dưỡng Nhật Bản',
      activeCls: 'border-rose-600 bg-gradient-to-br from-rose-50 to-white ring-2 ring-rose-200',
      badgeCls: 'bg-rose-600 text-white'
    },
    {
      id: 'self_study',
      emoji: '📖',
      title: t.classes.sectionSelfStudy || 'Lớp Tự học',
      count: selfStudyClassesAll.length,
      subtitle: 'Nhóm tự học & kỹ năng bổ trợ',
      activeCls: 'border-emerald-600 bg-gradient-to-br from-emerald-50 to-white ring-2 ring-emerald-200',
      badgeCls: 'bg-emerald-600 text-white'
    }
  ];

  return (
    <div className="space-y-5">
      {/* Header Lớp học + Giờ Nhật Bản hiện tại */}
      <div className="bg-gradient-to-r from-indigo-900 via-indigo-800 to-blue-900 text-white rounded-3xl p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-md">
        <div>
          <h2 className="font-extrabold text-base sm:text-lg flex items-center gap-2">
            <Video className="w-5 h-5 text-amber-300" />
            <span>{t.classes.title}</span>
          </h2>
          <p className="text-xs text-indigo-100 mt-1 leading-relaxed">
            {t.classes.scheduleInfo}
          </p>
        </div>
        <div className="flex flex-col items-start sm:items-end gap-1.5 shrink-0">
          <span className="inline-flex items-center gap-1.5 text-xs bg-white/15 border border-white/20 px-3 py-1.5 rounded-xl font-bold">
            <Clock className="w-3.5 h-3.5 text-amber-300" />
            <span>{t.classes.jstNow}: {jst.dayLabelVi}, {jst.formattedTime}</span>
          </span>
          <span className="text-[11px] text-indigo-200 font-medium">
            {isDeputyAdminOrUp || Boolean(teacherExistingClass) ? t.classes.adminView : t.classes.memberView}
          </span>
        </div>
      </div>

      {/* MỤC ĐIỂM DANH (NẰM DƯỚI "LỊCH LỚP HỌC TRỰC TUYẾN", TRÊN "LỚP TIẾNG NHẬT") */}
      <section className="rounded-2xl p-4 sm:p-5 bg-gradient-to-r from-teal-50/90 via-sky-50/75 to-emerald-50/85 border border-teal-200/90 shadow-xs space-y-3.5">
        <div className="flex flex-wrap items-center justify-between gap-2.5">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-10 h-10 rounded-xl bg-teal-600/15 border border-teal-300/80 text-teal-800 flex items-center justify-center shrink-0">
              <ClipboardCheck className="w-5 h-5" />
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-2 flex-wrap">
                <h3 className="font-extrabold text-sm sm:text-base text-teal-950">
                  Điểm danh
                </h3>
                <span className="text-[10px] font-extrabold px-2 py-0.5 rounded-full bg-white/90 text-teal-800 border border-teal-200">
                  Google Form
                </span>
              </div>
              <p className="text-xs text-slate-600 mt-0.5 leading-snug">
                Chọn biểu mẫu bên dưới để thực hiện điểm danh tham gia lớp học
              </p>
            </div>
          </div>

          {canEditClasses && onSaveAttendanceForms && (
            <button
              type="button"
              onClick={handleOpenAddAttendanceForm}
              className="shrink-0 inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-blue-900 hover:bg-blue-800 text-white text-xs font-bold shadow-2xs transition"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Thêm link Google Form</span>
            </button>
          )}
        </div>

        {canEditClasses && showAttendanceFormEditor && (
          <form
            onSubmit={handleSubmitAttendanceForm}
            className="p-3.5 rounded-xl bg-white border border-teal-200 shadow-2xs space-y-2.5"
          >
            <div className="flex items-center justify-between gap-2">
              <p className="text-xs font-extrabold text-teal-950">
                {editingAttendanceId ? 'Chỉnh sửa link Google Form điểm danh' : 'Thêm link Google Form điểm danh mới'}
              </p>
              <button
                type="button"
                onClick={() => {
                  setShowAttendanceFormEditor(false);
                  setEditingAttendanceId(null);
                }}
                className="p-1 text-slate-400 hover:text-slate-700 rounded-lg"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <input
                type="text"
                required
                maxLength={120}
                value={attendanceDraft.title}
                onChange={(e) => setAttendanceDraft((prev) => ({ ...prev, title: e.target.value }))}
                placeholder="Tên phiếu điểm danh (VD: Điểm danh lớp tiếng Nhật Khóa 20) *"
                className="px-3 py-2 rounded-xl border border-slate-300 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-teal-500"
              />
              <input
                type="url"
                required
                value={attendanceDraft.url}
                onChange={(e) => setAttendanceDraft((prev) => ({ ...prev, url: e.target.value }))}
                placeholder="Link Google Form (https://docs.google.com/forms/...) *"
                className="px-3 py-2 rounded-xl border border-slate-300 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-teal-500"
              />
              <input
                type="text"
                maxLength={180}
                value={attendanceDraft.note}
                onChange={(e) => setAttendanceDraft((prev) => ({ ...prev, note: e.target.value }))}
                placeholder="Ghi chú ngắn (tùy chọn — VD: Điểm danh trong giờ học 21:00 ~ 22:30 JST)"
                className="sm:col-span-2 px-3 py-2 rounded-xl border border-slate-300 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-teal-500"
              />
            </div>

            <div className="flex justify-end gap-2 pt-0.5">
              <button
                type="button"
                onClick={() => {
                  setShowAttendanceFormEditor(false);
                  setEditingAttendanceId(null);
                }}
                className="px-3.5 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold transition"
              >
                Hủy
              </button>
              <button
                type="submit"
                className="px-4 py-1.5 rounded-xl bg-teal-600 hover:bg-teal-700 text-white text-xs font-bold inline-flex items-center gap-1 transition"
              >
                <Check className="w-3.5 h-3.5" />
                <span>{editingAttendanceId ? 'Lưu thay đổi' : 'Lưu link điểm danh'}</span>
              </button>
            </div>
          </form>
        )}

        {safeAttendanceForms.length === 0 ? (
          <div className="rounded-xl bg-white/80 border border-dashed border-teal-200 px-3.5 py-3 text-xs text-slate-600 flex items-center justify-between gap-2">
            <span>
              Chưa có link Google Form điểm danh nào. {canEditClasses ? 'Nhấn "Thêm link Google Form" ở góc trên để tạo ngay.' : 'Admin sẽ cập nhật link điểm danh tại đây khi đến buổi học.'}
            </span>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {safeAttendanceForms.map((formItem) => (
              <div
                key={formItem.id}
                className="rounded-xl bg-white/95 border border-teal-200/90 hover:border-teal-400 p-3 flex items-center justify-between gap-2.5 shadow-2xs transition"
              >
                <div className="min-w-0 flex-1">
                  <p data-no-auto-translate="true" className="font-bold text-xs sm:text-sm text-slate-900 break-words leading-snug">
                    {formItem.title}
                  </p>
                  {formItem.note && (
                    <p data-no-auto-translate="true" className="text-[11px] text-slate-500 mt-0.5 line-clamp-2 leading-snug">
                      {formItem.note}
                    </p>
                  )}
                </div>

                <div className="flex items-center gap-1.5 shrink-0">
                  <a
                    href={formItem.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 px-3 py-2 rounded-xl bg-teal-600 hover:bg-teal-700 text-white text-xs font-bold shadow-2xs transition whitespace-nowrap"
                  >
                    <span>Điểm danh</span>
                    <ExternalLink className="w-3.5 h-3.5 shrink-0" />
                  </a>

                  {canEditClasses && onSaveAttendanceForms && (
                    <>
                      <button
                        type="button"
                        onClick={() => handleOpenEditAttendanceForm(formItem)}
                        title="Chỉnh sửa link điểm danh"
                        className="p-2 rounded-xl bg-amber-50 hover:bg-amber-100 text-amber-800 border border-amber-200 transition"
                      >
                        <Edit3 className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => setPendingDeleteAttendance(formItem)}
                        title="Xoá link điểm danh"
                        className="p-2 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-700 border border-rose-200 transition"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* 3 MỤC CHÍNH: LỚP TIẾNG NHẬT | LỚP 介護 | LỚP TỰ HỌC */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        {mainSections.map((sec) => {
          const isActive = mainCategory === sec.id;
          return (
            <button
              key={sec.id}
              type="button"
              onClick={() => setMainCategory(sec.id)}
              className={`rounded-2xl p-4 border-2 text-left transition flex items-center justify-between gap-3 ${
                isActive
                  ? `${sec.activeCls} shadow-sm`
                  : 'border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50/70'
              }`}
            >
              <div className="flex items-center gap-3 min-w-0">
                <span className="text-2xl sm:text-3xl leading-none shrink-0" aria-hidden="true">
                  {sec.emoji}
                </span>
                <div className="min-w-0">
                  <p className="font-extrabold text-sm sm:text-base text-slate-900 truncate">
                    {sec.title}
                  </p>
                  <p className="text-[11px] text-slate-500 truncate mt-0.5">
                    {sec.subtitle}
                  </p>
                </div>
              </div>
              <span
                className={`shrink-0 text-xs font-extrabold px-2.5 py-1 rounded-full ${
                  isActive ? sec.badgeCls : 'bg-slate-100 text-slate-700'
                }`}
              >
                {sec.count}
              </span>
            </button>
          );
        })}
      </div>

      {/* 5 THƯ MỤC CON TRONG "LỚP TIẾNG NHẬT": N5, N4, N3, N2, N1 (Tối giản, không dùng ký tự đặc biệt) */}
      {mainCategory === 'japanese' && (
        <div className="bg-white rounded-2xl p-3.5 sm:p-4 border border-indigo-200/80 shadow-xs space-y-2.5">
          <div className="flex items-center justify-between gap-2">
            <p className="text-xs font-extrabold uppercase tracking-wider text-indigo-900 flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-amber-500" />
              <span>Chọn trình độ tiếng Nhật</span>
            </p>
            <span className="text-[11px] font-semibold text-slate-500">
              {japaneseClassesAll.length} lớp
            </span>
          </div>

          <div className="grid grid-cols-5 gap-2">
            {JLPT_SUBFOLDERS.map((sub) => {
              const isSelected = jlptLevelFolder === sub.id;
              const cnt = jlptCountsByLevel[sub.id] || 0;
              return (
                <button
                  key={sub.id}
                  type="button"
                  onClick={() => setJlptLevelFolder(sub.id)}
                  className={`py-3 px-2 sm:py-3.5 sm:px-3 rounded-2xl border-2 text-center transition flex flex-col items-center justify-center gap-1.5 ${
                    isSelected
                      ? sub.activeCls
                      : 'border-slate-200 bg-slate-50/60 hover:bg-white hover:border-slate-300 text-slate-700'
                  }`}
                >
                  <span className="font-black text-base sm:text-lg tracking-tight text-slate-900 leading-none">
                    {sub.label}
                  </span>
                  <span
                    className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                      isSelected ? 'bg-blue-900 text-white' : 'bg-white text-slate-600 border border-slate-200'
                    }`}
                  >
                    {cnt} lớp
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Thanh tìm kiếm nhanh lớp học */}
      <div className="relative">
        <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
        <input
          type="text"
          value={classSearch}
          onChange={(e) => setClassSearch(e.target.value)}
          placeholder={t.classes.searchClassPlaceholder || 'Tìm nhanh lớp học theo mã lớp, tên lớp hoặc giáo viên...'}
          className="w-full pl-10 pr-4 py-2.5 rounded-2xl bg-white border border-slate-200 text-xs sm:text-sm text-slate-900 shadow-2xs focus:ring-2 focus:ring-indigo-500 focus:outline-none"
        />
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
                  Array.isArray(cls.teacherIds) && cls.teacherIds.includes(currentUser?.id);
                const isEnrolledStudent =
                  Array.isArray(cls.studentIds) && cls.studentIds.includes(currentUser?.id);

                // Đối với Giáo viên thiện nguyện: chỉ được phép vào phòng học của duy nhất 1 lớp đã cấp quyền
                const isApprovedForThisClass =
                  isVolunteerTeacher &&
                  (isEnrolledTeacher ||
                    (Boolean(currentUser?.classroomAccessApproved) &&
                      (currentUser?.approvedClassroomId === cls.id ||
                        (!currentUser?.approvedClassroomId && teacherExistingClass?.id === cls.id))));

                const isPendingForThisClass =
                  isVolunteerTeacher && pendingReqObj?.classId === cls.id;

                const canJoin =
                  isDeputyAdminOrUp ||
                  isEnrolledStudent ||
                  isApprovedForThisClass;

                const teacherList = (Array.isArray(cls.teacherIds) ? cls.teacherIds : []).map(getUserById).filter(Boolean);
                const classLiveNow = isScheduleOpenNow(cls.scheduleGroup || 'mon_wed_fri', now);
                const isFocusedClass = highlightedClassId === cls.id;
                const pendingTeachersForClass = canEditClasses
                  ? (users || []).filter(
                      (u) =>
                        u.memberType === 'teacher' &&
                        !u.classroomAccessApproved &&
                        u.classroomAccessRequest?.status === 'pending' &&
                        u.classroomAccessRequest?.classId === cls.id
                    )
                  : [];

                return (
                  <div
                    id={`class-card-${cls.id}`}
                    key={cls.id}
                    className={`bg-white rounded-2xl p-4 border shadow-sm hover:shadow-md transition flex flex-col justify-between gap-4 ${
                      isFocusedClass
                        ? 'border-amber-500 ring-2 ring-amber-400 bg-amber-50/20'
                        : classLiveNow
                          ? 'border-emerald-300 ring-1 ring-emerald-200'
                          : 'border-slate-200'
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
                        <span>{Array.isArray(cls.studentIds) ? cls.studentIds.length : 0} {t.classes.studentsEnrolled}</span>
                      </div>

                      {cls.note && (
                        <div className="mt-2.5 bg-amber-50 border border-amber-100 rounded-xl p-2.5 text-xs text-amber-900">
                          <strong>{t.classes.noteLabel}</strong> {cls.note}
                        </div>
                      )}

                      {pendingTeachersForClass.length > 0 && onToggleClassroomAccess && (
                        <div className="mt-2.5 space-y-1.5">
                          {pendingTeachersForClass.map((reqTeacher) => (
                            <div
                              key={reqTeacher.id}
                              className="p-2.5 rounded-xl bg-rose-50 border border-rose-200 flex flex-wrap items-center justify-between gap-2 text-xs"
                            >
                              <div className="min-w-0">
                                <p className="font-bold text-rose-900 truncate">
                                  📩 {reqTeacher.name} (@{reqTeacher.username})
                                </p>
                                <p className="text-[11px] text-rose-700">
                                  Đang xin cấp quyền vào phòng học lớp này
                                </p>
                              </div>
                              <button
                                type="button"
                                onClick={() =>
                                  setPendingApproveTeacher({
                                    teacher: reqTeacher,
                                    targetClass: cls
                                  })
                                }
                                className="shrink-0 px-3 py-1.5 rounded-lg bg-rose-600 hover:bg-rose-700 text-white text-[11px] font-bold shadow-2xs transition"
                              >
                                Cấp quyền vào phòng học
                              </button>
                            </div>
                          ))}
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
                      isPendingForThisClass ? (
                        <div className="w-full py-2.5 px-3 rounded-xl bg-amber-50 border border-amber-200 text-amber-900 text-xs font-bold flex items-center justify-center gap-1.5 text-center">
                          <Clock className="w-3.5 h-3.5 text-amber-600 shrink-0" />
                          <span>{t.classes.classroomAccessPending}</span>
                        </div>
                      ) : (
                        <button
                          type="button"
                          onClick={() => handleClickRequestClassroomAccess(cls)}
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

      {/* Hộp thoại xác nhận xin "Cấp quyền vào phòng học" (lần đầu hoặc chuyển lớp) dành cho Giáo viên thiện nguyện */}
      {pendingAccessRequest && (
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
                    {pendingAccessRequest.mode === 'switch'
                      ? (t.classes.switchClassTitle || 'Xác nhận chuyển lớp phụ trách')
                      : t.classes.confirmRequestClassroomTitle}
                  </h4>
                  <p className="text-xs text-slate-500">
                    {pendingAccessRequest.targetClass.code} — {pendingAccessRequest.targetClass.title}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setPendingAccessRequest(null)}
                className="p-1 text-slate-400 hover:text-slate-700 rounded-lg"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 space-y-1.5 text-xs sm:text-sm text-slate-700 leading-relaxed">
              {pendingAccessRequest.mode === 'switch' ? (
                <p className="font-medium text-rose-900">
                  Nếu bạn nhấn vào “Tiếp tục”, Bạn sẽ thoát ra khỏi Lớp [{pendingAccessRequest.previousClassDisplay}]
                </p>
              ) : (
                <p>{t.classes.confirmRequestClassroomDesc}</p>
              )}
            </div>

            <div className="flex gap-2.5 pt-1">
              <button
                type="button"
                onClick={() => setPendingAccessRequest(null)}
                className="flex-1 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs sm:text-sm font-bold transition"
              >
                {t.common.cancel}
              </button>
              <button
                type="button"
                onClick={() => {
                  const reqPayload = pendingAccessRequest;
                  setPendingAccessRequest(null);
                  if (onRequestClassroomAccess) {
                    onRequestClassroomAccess(reqPayload.targetClass, reqPayload.previousClass);
                  }
                }}
                className="flex-1 py-2.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs sm:text-sm font-bold transition"
              >
                {pendingAccessRequest.mode === 'switch'
                  ? (t.classes.switchClassContinueBtn || 'Tiếp tục')
                  : t.classes.confirmRequestClassroomBtn}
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

      {/* Hộp thoại xác nhận cấp quyền vào phòng học ngay trên thẻ lớp (Phó Super Admin & Super Admin) */}
      {pendingApproveTeacher && onToggleClassroomAccess && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-[100] bg-slate-950/70 backdrop-blur-xs flex items-center justify-center p-4"
        >
          <div className="bg-white rounded-2xl max-w-md w-full p-5 shadow-2xl border border-rose-200 space-y-4">
            <div className="flex items-start justify-between gap-2">
              <div className="flex items-center gap-2.5">
                <div className="w-10 h-10 rounded-xl bg-rose-100 text-rose-600 flex items-center justify-center shrink-0">
                  <Video className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-slate-900 text-sm sm:text-base">
                    Xác nhận cấp quyền vào phòng học
                  </h4>
                  <p className="text-xs text-slate-500">
                    {pendingApproveTeacher.targetClass.code} — {pendingApproveTeacher.targetClass.title}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setPendingApproveTeacher(null)}
                className="p-1 text-slate-400 hover:text-slate-700 rounded-lg"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 space-y-1 text-xs sm:text-sm text-slate-700 leading-relaxed">
              <p>
                Bạn có chắc chắn muốn cấp quyền vào phòng học cho Giáo viên thiện nguyện{' '}
                <strong>{pendingApproveTeacher.teacher.name}</strong> (@{pendingApproveTeacher.teacher.username}) không?
              </p>
            </div>

            <div className="flex gap-2.5 pt-1">
              <button
                type="button"
                onClick={() => setPendingApproveTeacher(null)}
                className="flex-1 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs sm:text-sm font-bold transition"
              >
                {t.common.cancel}
              </button>
              <button
                type="button"
                onClick={() => {
                  const teacherId = pendingApproveTeacher.teacher.id;
                  setPendingApproveTeacher(null);
                  onToggleClassroomAccess(teacherId);
                }}
                className="flex-1 py-2.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs sm:text-sm font-bold transition"
              >
                Xác nhận cấp quyền
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Hộp thoại xác nhận xoá link Google Form điểm danh */}
      {pendingDeleteAttendance && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-[100] bg-slate-950/70 backdrop-blur-xs flex items-center justify-center p-4"
        >
          <div className="bg-white rounded-2xl max-w-md w-full p-5 shadow-2xl border border-rose-200 space-y-4">
            <div className="flex items-start justify-between gap-2">
              <div className="flex items-center gap-2.5">
                <div className="w-10 h-10 rounded-xl bg-rose-100 text-rose-700 flex items-center justify-center shrink-0">
                  <Trash2 className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-slate-900 text-sm sm:text-base">
                    Xác nhận xoá link điểm danh
                  </h4>
                  <p className="text-xs text-slate-500">
                    Biểu mẫu này sẽ được gỡ khỏi mục Điểm danh
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setPendingDeleteAttendance(null)}
                className="p-1 text-slate-400 hover:text-slate-700 rounded-lg"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 text-xs sm:text-sm text-slate-700">
              Bạn có chắc chắn muốn xoá phiếu điểm danh <strong>{pendingDeleteAttendance.title}</strong> không?
            </div>

            <div className="flex gap-2.5 pt-1">
              <button
                type="button"
                onClick={() => setPendingDeleteAttendance(null)}
                className="flex-1 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs sm:text-sm font-bold transition"
              >
                Hủy
              </button>
              <button
                type="button"
                onClick={handleConfirmDeleteAttendance}
                className="flex-1 py-2.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs sm:text-sm font-bold transition"
              >
                Xác nhận xoá
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
