import React, { useState } from 'react';
import { HeartHandshake, Send, X } from 'lucide-react';
import { MOOD_OPTIONS } from '../lib/moodHealthService';

export function MoodCheckinModal({ userName, onSubmit, onSkip }) {
  const [selectedMoodId, setSelectedMoodId] = useState('');
  const [note, setNote] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!selectedMoodId || submitting) return;
    setSubmitting(true);
    try {
      await onSubmit(selectedMoodId, note.trim());
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Hôm nay, tâm trạng của bạn như thế nào?"
      className="fixed inset-0 z-[95] bg-slate-950/65 backdrop-blur-xs flex items-center justify-center p-4"
    >
      <form
        onSubmit={handleSubmit}
        className="bg-white rounded-3xl max-w-lg w-full overflow-hidden shadow-2xl border border-rose-200 animate-in fade-in zoom-in-95 duration-200"
      >
        <div className="px-5 py-4 bg-gradient-to-r from-rose-600 via-pink-600 to-amber-500 text-white flex items-center justify-between gap-2">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="w-10 h-10 rounded-2xl bg-white/20 flex items-center justify-center shrink-0">
              <HeartHandshake className="w-5 h-5" />
            </div>
            <div className="min-w-0">
              <p className="text-[11px] font-bold text-rose-100 truncate">
                Chào {userName || 'bạn'}
              </p>
              <h3 className="font-black text-base sm:text-lg leading-snug">
                Hôm nay, tâm trạng của bạn như thế nào?
              </h3>
            </div>
          </div>
          <button
            type="button"
            onClick={onSkip}
            aria-label="Đóng"
            className="p-1.5 rounded-xl bg-white/15 hover:bg-white/25 text-white transition shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-5 space-y-4">
          {/* Hàng 1: 5 icon mô tả tâm trạng */}
          <div className="grid grid-cols-5 gap-1.5 sm:gap-2.5">
            {MOOD_OPTIONS.map((m) => {
              const active = selectedMoodId === m.id;
              return (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => setSelectedMoodId(m.id)}
                  className={`py-3 px-1 rounded-2xl border-2 flex flex-col items-center justify-center gap-1.5 transition cursor-pointer ${
                    active
                      ? m.activeCls
                      : 'bg-slate-50 hover:bg-white text-slate-800 border-slate-200 hover:border-rose-300'
                  }`}
                >
                  <span className="text-2xl sm:text-3xl leading-none select-none" aria-hidden="true">
                    {m.emoji}
                  </span>
                  <span className="text-[11px] sm:text-xs font-extrabold leading-tight text-center">
                    {m.label}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Hàng 2: Ô nhập dòng trạng thái mô tả chi tiết (không bắt buộc) */}
          <div className="space-y-1.5">
            <label
              htmlFor="nt-mood-note-input"
              className="block text-xs font-bold text-slate-700"
            >
              Chia sẻ thêm cảm nhận của bạn <span className="text-slate-400 font-medium">(không bắt buộc)</span>
            </label>
            <textarea
              id="nt-mood-note-input"
              rows={3}
              maxLength={500}
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder="Bạn muốn chia sẻ điều gì hôm nay không? (VD: Hôm nay học rất vào, hơi mệt một chút...)"
              className="w-full rounded-2xl border border-slate-300 bg-slate-50/60 focus:bg-white px-3.5 py-2.5 text-xs sm:text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-rose-500 resize-none transition"
            />
          </div>

          <div className="flex items-center gap-2.5 pt-1">
            <button
              type="button"
              onClick={onSkip}
              className="px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs sm:text-sm font-bold transition"
            >
              Để sau
            </button>
            <button
              type="submit"
              disabled={!selectedMoodId || submitting}
              className="flex-1 py-2.5 px-4 rounded-xl bg-rose-600 hover:bg-rose-700 disabled:opacity-45 text-white text-xs sm:text-sm font-extrabold inline-flex items-center justify-center gap-1.5 shadow-sm transition"
            >
              <Send className="w-4 h-4" />
              <span>{submitting ? 'Đang gửi...' : 'Gửi tâm trạng'}</span>
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}
