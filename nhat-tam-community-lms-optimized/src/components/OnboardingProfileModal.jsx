import React, { useState } from 'react';
import { UserCheck, GraduationCap, HeartHandshake, CheckCircle2 } from 'lucide-react';

export function OnboardingProfileModal({ userName, onComplete, onLogout }) {
  const [memberType, setMemberType] = useState(''); // Bắt buộc chọn 'student' hoặc 'teacher'
  const [bio, setBio] = useState('');
  const [studyGoal, setStudyGoal] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!memberType) {
      setError('Vui lòng chọn Vai trò học tập của bạn (Học viên hoặc Giáo viên tình nguyện).');
      return;
    }
    onComplete({
      memberType,
      bio: bio.trim(),
      studyGoal: studyGoal.trim() || (memberType === 'teacher' ? 'Giảng dạy thiện nguyện' : 'Học tiếng Nhật'),
      profileCompleted: true
    });
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      className="fixed inset-0 z-50 bg-slate-900/75 backdrop-blur-sm flex items-center justify-center p-3 sm:p-4"
    >
      <div className="bg-white rounded-2xl max-w-lg w-full max-h-[92vh] overflow-y-auto shadow-2xl border border-slate-200">
        <div className="px-5 py-4 bg-gradient-to-r from-rose-600 to-indigo-700 text-white flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-white/15 flex items-center justify-center shrink-0">
            <UserCheck className="w-5 h-5" />
          </div>
          <div>
            <h2 className="font-bold text-sm sm:text-base">Hoàn tất hồ sơ thành viên</h2>
            <p className="text-[11px] text-rose-100">
              Chào mừng <strong>{userName}</strong> đến với Nhật Ngữ Nhất Tâm!
            </p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="p-5 space-y-4">
          {error && (
            <div className="p-2.5 rounded-xl bg-rose-50 border border-rose-200 text-xs text-rose-700 font-medium">
              {error}
            </div>
          )}

          {/* Vai trò học tập — Bắt buộc chọn */}
          <div className="space-y-2">
            <label className="block text-xs font-bold text-slate-800">
              Vai trò học tập <span className="text-rose-600">* (Bắt buộc chọn)</span>
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {[
                {
                  id: 'student',
                  label: 'Học viên',
                  desc: 'Tham gia lớp học miễn phí & luyện đề',
                  icon: GraduationCap
                },
                {
                  id: 'teacher',
                  label: 'Giáo viên tình nguyện',
                  desc: 'Đồng hành giảng dạy & chia sẻ kinh nghiệm',
                  icon: HeartHandshake
                }
              ].map((opt) => {
                const Icon = opt.icon;
                const active = memberType === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => {
                      setMemberType(opt.id);
                      setError('');
                    }}
                    className={`p-3.5 rounded-xl border text-left transition flex items-start gap-2.5 ${
                      active
                        ? 'border-rose-600 bg-rose-50/70 ring-2 ring-rose-500/30'
                        : 'border-slate-200 hover:border-slate-300 bg-white'
                    }`}
                  >
                    <div
                      className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${
                        active ? 'bg-rose-600 text-white' : 'bg-slate-100 text-slate-600'
                      }`}
                    >
                      <Icon className="w-4 h-4" />
                    </div>
                    <div className="min-w-0">
                      <p className={`font-bold text-xs sm:text-sm ${active ? 'text-rose-900' : 'text-slate-900'}`}>
                        {opt.label}
                      </p>
                      <p className="text-[11px] text-slate-500 mt-0.5 leading-snug">{opt.desc}</p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Giới thiệu bản thân (tối đa 500 ký tự) */}
          <div className="space-y-1.5">
            <div className="flex items-center justify-between">
              <label className="text-xs font-bold text-slate-800">Giới thiệu bản thân</label>
              <span className="text-[11px] text-slate-400">{bio.length}/500 ký tự</span>
            </div>
            <textarea
              rows={3}
              maxLength={500}
              value={bio}
              onChange={(e) => setBio(e.target.value)}
              placeholder="Giới thiệu ngắn về trình độ tiếng Nhật, công việc hoặc sở thích học tập của bạn..."
              className="w-full px-3 py-2.5 rounded-xl border border-slate-300 text-xs sm:text-sm focus:ring-2 focus:ring-rose-500 focus:outline-none"
            />
          </div>

          {/* Mục tiêu học tập */}
          <div className="space-y-1.5">
            <label className="block text-xs font-bold text-slate-800">Mục tiêu học tập</label>
            <input
              type="text"
              value={studyGoal}
              onChange={(e) => setStudyGoal(e.target.value)}
              placeholder="VD: Đỗ JLPT N3/N2, Luyện đề 介護福祉士, 社会福祉士..."
              className="w-full px-3 py-2.5 rounded-xl border border-slate-300 text-xs sm:text-sm focus:ring-2 focus:ring-rose-500 focus:outline-none"
            />
          </div>

          <div className="flex items-center gap-2.5 pt-2">
            {onLogout && (
              <button
                type="button"
                onClick={onLogout}
                className="px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-600 text-xs font-semibold"
              >
                Đăng xuất
              </button>
            )}
            <button
              type="submit"
              disabled={!memberType}
              className="flex-1 py-2.5 px-4 rounded-xl bg-rose-600 hover:bg-rose-700 disabled:bg-slate-300 disabled:cursor-not-allowed text-white text-xs sm:text-sm font-bold inline-flex items-center justify-center gap-1.5 transition"
            >
              <CheckCircle2 className="w-4 h-4" />
              <span>Hoàn tất & Vào ứng dụng</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
