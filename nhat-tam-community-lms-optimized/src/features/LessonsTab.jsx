import React, { useState } from 'react';
import { Lock, ShieldAlert, Eye, Flag, FileText } from 'lucide-react';
import { SYSTEM_ROLES } from '../lib/constants';
import { TranslatableText } from '../components/TranslatableText';

export function LessonsTab({
  t,
  lessons,
  classes,
  currentUser,
  onOpenReport,
  showToast
}) {
  const [selectedLesson, setSelectedLesson] = useState(null);

  const isAdmin = currentUser.systemRole !== SYSTEM_ROLES.NORMAL_USER;
  const isAssignedTeacher = classes.some((c) => c.teacherIds.includes(currentUser.id));
  const canAccessLessons = isAdmin || (currentUser.memberType === 'teacher' && isAssignedTeacher);

  if (!canAccessLessons) {
    return (
      <div className="max-w-3xl mx-auto">
        <div className="bg-white rounded-2xl p-6 sm:p-8 border border-rose-200 text-center space-y-3 shadow-sm">
          <div className="w-12 h-12 rounded-2xl bg-rose-100 text-rose-600 flex items-center justify-center mx-auto">
            <Lock className="w-6 h-6" />
          </div>
          <h2 className="font-bold text-slate-900 text-base sm:text-lg">{t.lessonLockedTitle}</h2>
          <p className="text-xs sm:text-sm text-slate-600 max-w-md mx-auto leading-relaxed">
            {t.lessonLockedDesc}
          </p>
          <div className="inline-block text-xs font-medium bg-slate-100 text-slate-700 px-3 py-1.5 rounded-xl">
            Tài khoản hiện tại: <strong>{currentUser.name}</strong> ({currentUser.memberType})
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto space-y-4">
      <div className="bg-amber-50 border border-amber-200 rounded-2xl p-3.5 flex items-center gap-2.5 text-xs text-amber-900">
        <ShieldAlert className="w-5 h-5 text-amber-600 shrink-0" />
        <span>{t.watermarkNotice}</span>
      </div>

      {!selectedLesson ? (
        <div className="grid grid-cols-1 gap-3">
          {lessons.map((ls) => (
            <div
              key={ls.id}
              className="bg-white rounded-2xl p-4 border border-slate-200 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-3"
            >
              <div>
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="text-xs font-bold px-2 py-0.5 rounded bg-indigo-50 text-indigo-700">
                    Trình độ {ls.level}
                  </span>
                  <span className="text-xs text-slate-400">{ls.duration}</span>
                  {ls.pdfFilename && (
                    <span className="inline-flex items-center gap-1 text-[11px] text-rose-700 bg-rose-50 px-2 py-0.5 rounded">
                      <FileText className="w-3 h-3" />
                      {ls.pdfFilename}
                    </span>
                  )}
                </div>
                <h3 className="font-bold text-slate-900 text-sm sm:text-base mt-1">{ls.title}</h3>
                <p className="text-xs text-slate-500 mt-0.5">{ls.updatedAt}</p>
              </div>
              <div className="flex items-center gap-2 self-end sm:self-center">
                <button
                  type="button"
                  onClick={() =>
                    onOpenReport({
                      targetType: 'lesson_pdf',
                      targetId: ls.id,
                      targetLabel: `Giáo án / PDF: ${ls.title}`,
                      defaultCategory: 'app_bug'
                    })
                  }
                  className="inline-flex items-center gap-1 px-2.5 py-2 rounded-xl border border-slate-200 text-slate-600 hover:text-rose-600 text-xs font-semibold"
                >
                  <Flag className="w-3.5 h-3.5" />
                  <span>Báo lỗi</span>
                </button>
                <button
                  type="button"
                  onClick={() => setSelectedLesson(ls)}
                  className="inline-flex items-center gap-1.5 bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold px-3.5 py-2 rounded-xl"
                >
                  <Eye className="w-3.5 h-3.5" />
                  <span>Mở giáo án</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div
          onContextMenu={(e) => {
            e.preventDefault();
            showToast('Tính năng sao chép bị vô hiệu hóa để bảo vệ bản quyền giáo án!');
          }}
          className="relative bg-white rounded-2xl p-5 sm:p-7 border border-slate-300 shadow-md overflow-hidden no-select no-print"
        >
          {/* Watermark động */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 flex flex-wrap items-center justify-around gap-8 opacity-[0.09] -rotate-12 select-none overflow-hidden"
          >
            {Array.from({ length: 12 }).map((_, idx) => (
              <span key={idx} className="text-xs font-black text-rose-900 whitespace-nowrap">
                {currentUser.name} • {currentUser.email} • NHẤT TÂM LMS
              </span>
            ))}
          </div>

          <div className="relative z-10 space-y-4">
            <div className="flex items-center justify-between gap-2">
              <button
                type="button"
                onClick={() => setSelectedLesson(null)}
                className="text-xs font-semibold text-rose-600 hover:underline"
              >
                ← Quay lại danh sách giáo án
              </button>
              <button
                type="button"
                onClick={() =>
                  onOpenReport({
                    targetType: 'lesson_pdf',
                    targetId: selectedLesson.id,
                    targetLabel: `Giáo án / PDF: ${selectedLesson.title}`,
                    defaultCategory: 'app_bug'
                  })
                }
                className="inline-flex items-center gap-1 text-xs font-semibold text-rose-600 hover:underline"
              >
                <Flag className="w-3.5 h-3.5" />
                <span>Báo lỗi tài liệu</span>
              </button>
            </div>

            <div>
              <span className="text-xs font-bold px-2.5 py-1 rounded-lg bg-rose-50 text-rose-700">
                Bản quyền Nhật Ngữ Nhất Tâm • {selectedLesson.level}
              </span>
              <h2 className="font-bold text-lg sm:text-xl text-slate-900 mt-2">
                {selectedLesson.title}
              </h2>
            </div>

            <div className="bg-slate-50 rounded-xl p-3.5 border border-slate-200">
              <h4 className="font-bold text-xs uppercase tracking-wider text-slate-500 mb-1">
                Mục tiêu bài giảng
              </h4>
              <TranslatableText text={selectedLesson.objectives} t={t} defaultTarget="ja" compact />
            </div>

            <div className="space-y-2.5">
              <h4 className="font-bold text-xs uppercase tracking-wider text-slate-500">
                Tiến trình lên lớp chi tiết
              </h4>
              {selectedLesson.slides.map((step, i) => (
                <div key={i} className="p-3 rounded-xl border border-slate-200 bg-white/80 text-xs sm:text-sm text-slate-800">
                  {step}
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
