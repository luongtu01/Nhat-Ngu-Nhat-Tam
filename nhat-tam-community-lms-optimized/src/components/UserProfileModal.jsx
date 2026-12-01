import React, { useState } from 'react';
import { User, Edit3, Check, X, ShieldCheck, Flag, BookOpen } from 'lucide-react';
import { MEMBER_TYPE_LABELS, ROLE_META, SYSTEM_ROLES } from '../lib/constants';

export function UserProfileModal({
  targetUser,
  currentUser,
  classes,
  onUpdateProfile,
  onReportUser,
  onOpenPolicy,
  onClose
}) {
  const isSelf = targetUser.id === currentUser.id;
  const isAdminViewer = currentUser.systemRole !== SYSTEM_ROLES.NORMAL_USER;

  const [editing, setEditing] = useState(false);
  const [name, setName] = useState(targetUser.name);
  const [bio, setBio] = useState(targetUser.bio || '');
  const [studyGoal, setStudyGoal] = useState(targetUser.studyGoal || '');

  const roleMeta = ROLE_META[targetUser.systemRole] || ROLE_META.normal_user;
  const joinedClasses = classes.filter(
    (c) => c.teacherIds.includes(targetUser.id) || c.studentIds.includes(targetUser.id)
  );

  const handleSave = (e) => {
    e.preventDefault();
    if (!name.trim()) return;
    onUpdateProfile(targetUser.id, {
      name: name.trim(),
      bio: bio.trim(),
      studyGoal: studyGoal.trim()
    });
    setEditing(false);
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-3">
      <div className="bg-white rounded-2xl max-w-md w-full shadow-2xl border border-slate-200 overflow-hidden">
        <div className="px-4 py-3.5 bg-slate-900 text-white flex items-center justify-between">
          <div className="flex items-center gap-2">
            <User className="w-4 h-4 text-rose-400" />
            <h3 className="font-bold text-sm">
              {isSelf ? 'Hồ Sơ & Giới Thiệu Bản Thân' : 'Thông Tin Thành Viên'}
            </h3>
          </div>
          <button onClick={onClose} className="p-1 text-slate-300 hover:text-white">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-5 space-y-4">
          <div className="flex items-start justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-rose-500 to-indigo-600 text-white font-bold text-lg flex items-center justify-center shrink-0">
                {targetUser.name.slice(0, 1).toUpperCase()}
              </div>
              <div>
                <h4 className="font-bold text-slate-900 text-base">{targetUser.name}</h4>
                <div className="flex flex-wrap items-center gap-1.5 mt-1">
                  <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${roleMeta.badgeClass}`}>
                    {roleMeta.label}
                  </span>
                  <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700">
                    {MEMBER_TYPE_LABELS[targetUser.memberType] || 'Thành viên'}
                  </span>
                </div>
              </div>
            </div>

            {isSelf && !editing && (
              <button
                type="button"
                onClick={() => setEditing(true)}
                className="inline-flex items-center gap-1 text-xs font-semibold text-indigo-600 hover:bg-indigo-50 px-2.5 py-1.5 rounded-lg"
              >
                <Edit3 className="w-3.5 h-3.5" />
                <span>Sửa</span>
              </button>
            )}
          </div>

          {/* Bảo vệ quyền riêng tư: chỉ hiện email cho chính chủ hoặc Admin */}
          {(isSelf || isAdminViewer) && (
            <div className="text-xs text-slate-500 bg-slate-50 px-3 py-2 rounded-xl border border-slate-200">
              Email: <strong className="text-slate-700">{targetUser.email}</strong>
              <span className="block text-[10px] text-slate-400 mt-0.5">
                (Ẩn với thành viên khác theo Chính sách Quyền riêng tư)
              </span>
            </div>
          )}

          {editing ? (
            <form onSubmit={handleSave} className="space-y-3">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Tên hiển thị</label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs sm:text-sm focus:ring-2 focus:ring-rose-500 focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Giới thiệu bản thân ({bio.length}/500)
                </label>
                <textarea
                  rows={4}
                  maxLength={500}
                  value={bio}
                  onChange={(e) => setBio(e.target.value)}
                  placeholder="Viết vài dòng giới thiệu về bản thân, kinh nghiệm học tiếng Nhật / phúc lợi..."
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs sm:text-sm focus:ring-2 focus:ring-rose-500 focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Mục tiêu học tập</label>
                <input
                  type="text"
                  value={studyGoal}
                  onChange={(e) => setStudyGoal(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs sm:text-sm focus:ring-2 focus:ring-rose-500 focus:outline-none"
                />
              </div>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => setEditing(false)}
                  className="flex-1 py-2 rounded-xl bg-slate-100 text-slate-700 text-xs font-semibold"
                >
                  Hủy
                </button>
                <button
                  type="submit"
                  className="flex-1 py-2 rounded-xl bg-rose-600 text-white text-xs font-bold inline-flex items-center justify-center gap-1"
                >
                  <Check className="w-4 h-4" />
                  <span>Lưu hồ sơ</span>
                </button>
              </div>
            </form>
          ) : (
            <div className="space-y-3">
              <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 space-y-1">
                <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                  Giới thiệu bản thân
                </p>
                <p className="text-xs sm:text-sm text-slate-800 whitespace-pre-line leading-relaxed">
                  {targetUser.bio || 'Thành viên này chưa cập nhật phần giới thiệu bản thân.'}
                </p>
              </div>

              {targetUser.studyGoal && (
                <div className="text-xs text-slate-700 flex items-center gap-2">
                  <BookOpen className="w-4 h-4 text-rose-600 shrink-0" />
                  <span><strong>Mục tiêu:</strong> {targetUser.studyGoal}</span>
                </div>
              )}

              <div className="space-y-1.5">
                <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                  Lớp học đang tham gia ({joinedClasses.length})
                </p>
                {joinedClasses.length === 0 ? (
                  <p className="text-xs text-slate-400 italic">Chưa được gán vào lớp Teams nào.</p>
                ) : (
                  <div className="flex flex-wrap gap-1.5">
                    {joinedClasses.map((c) => {
                      const asTeacher = c.teacherIds.includes(targetUser.id);
                      return (
                        <span
                          key={c.id}
                          className="text-[11px] font-semibold px-2.5 py-1 rounded-lg bg-indigo-50 text-indigo-800 border border-indigo-100"
                        >
                          {c.code} ({asTeacher ? 'Giáo viên' : 'Học viên'})
                        </span>
                      );
                    })}
                  </div>
                )}
              </div>

              <div className="pt-2 border-t border-slate-100 flex items-center justify-between gap-2">
                {isSelf ? (
                  <button
                    type="button"
                    onClick={onOpenPolicy}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700 hover:underline"
                  >
                    <ShieldCheck className="w-4 h-4" />
                    <span>Đã đồng ý Chính sách ({targetUser.acceptedPolicyVersion})</span>
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      onReportUser({
                        targetType: 'user',
                        targetId: targetUser.id,
                        targetLabel: `Tài khoản: ${targetUser.name}`,
                        defaultCategory: 'violation_report'
                      });
                    }}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-rose-600 hover:underline"
                  >
                    <Flag className="w-3.5 h-3.5" />
                    <span>Báo cáo vi phạm / quyền riêng tư</span>
                  </button>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
