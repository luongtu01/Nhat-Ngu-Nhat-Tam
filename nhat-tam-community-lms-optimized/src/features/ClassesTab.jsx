import React, { useState, useEffect } from 'react';
import { Video, Clock, Lock, Users, Calendar } from 'lucide-react';
import { isAnyAdminRole, isSuperOrDeputy } from '../lib/constants';
import { CLASS_SCHEDULES, getJstTimeInfo, isScheduleOpenNow } from '../lib/schedule';

export function ClassesTab({
  t,
  classes,
  users,
  currentUser,
  onSelectTeamsClass,
  onViewProfile
}) {
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 30_000);
    return () => clearInterval(timer);
  }, []);

  // Tất cả tài khoản từ Phó Admin trở lên (Phó Admin, Admin, Phó Super Admin, Super Admin) có quyền xem toàn bộ lớp học
  const isAdminOrDeputyUp = isAnyAdminRole(currentUser.systemRole);
  const canSeeSampleClasses = isSuperOrDeputy(currentUser.systemRole);
  const isApprovedTeacher =
    currentUser.memberType === 'teacher' && Boolean(currentUser.lessonAccessApproved);

  const getUserById = (id) => users.find((u) => u.id === id);

  // Lọc danh sách lớp hiển thị:
  // 1. Ẩn 2 lớp mẫu "N3A - Khóa 20" và "N2B - Khóa 18" đối với user thường (trừ Super & Phó Super Admin)
  // 2. Tài khoản Giáo viên thiện nguyện (chỉ khi đã được "Cấp quyền xem giáo án") được thêm vào lớp nào sẽ xem được lớp đó
  const visibleClasses = classes.filter((c) => {
    if (!canSeeSampleClasses) {
      const label = `${c.code || ''} ${c.title || ''}`.trim().normalize('NFC').toLowerCase();
      if (label.includes('n3a - khóa 20') || label.includes('n2b - khóa 18')) {
        return false;
      }
    }
    if (isAdminOrDeputyUp) return true;
    if (currentUser.memberType === 'teacher') {
      return isApprovedTeacher && Array.isArray(c.teacherIds) && c.teacherIds.includes(currentUser.id);
    }
    return true;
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
            {isAdminOrDeputyUp ? t.classes.adminView : t.classes.memberView}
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
                const isEnrolledTeacher =
                  isApprovedTeacher && Array.isArray(cls.teacherIds) && cls.teacherIds.includes(currentUser.id);
                const isEnrolledStudent =
                  Array.isArray(cls.studentIds) && cls.studentIds.includes(currentUser.id);
                const canJoin = isAdminOrDeputyUp || isEnrolledTeacher || isEnrolledStudent;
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
    </div>
  );
}
