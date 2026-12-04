import React, { useState, useEffect } from 'react';
import { X, ArrowLeft, CheckCircle2 } from 'lucide-react';

export function SponsorAdsModal({ open, onClose, t }) {
  const [step, setStep] = useState('confirm'); // 'confirm' | 'player'

  useEffect(() => {
    if (open) {
      setStep('confirm');
    }
  }, [open]);

  if (!open) return null;

  const sa = t.sponsorAds || {
    confirmTitle: 'Bạn có muốn xem quảng cáo không?',
    confirmDesc:
      'Với mỗi lượt xem quảng cáo của bạn, thì bên phía công ty quảng cáo sẽ trả (vài xu ~ 0.1 $) kinh phí duy trì video quảng cáo đó cho Nhất Tâm. Giúp cho Tập thể Admin Nhất Tâm có thêm động lực, để duy trì và phát triển Cộng đồng Thiện Nguyện Nhật Ngữ Nhất Tâm',
    agreeBtn: 'Đồng ý',
    backBtn: 'Quay trở lại',
    playerTitle: 'Video Quảng Cáo Tài Trợ Nhất Tâm',
    emptyNotice: 'Đang chờ cập nhật quảng cáo mới'
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={step === 'confirm' ? sa.confirmTitle : sa.playerTitle}
      className="fixed inset-0 z-[105] bg-slate-950/75 backdrop-blur-xs flex items-center justify-center p-3 sm:p-4"
    >
      {step === 'confirm' ? (
        <div className="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl border border-rose-100 text-center space-y-4">
          <div className="w-14 h-14 mx-auto rounded-2xl bg-rose-50 border border-rose-200 flex items-center justify-center text-3xl select-none">
            ♥️
          </div>

          <h3 className="font-extrabold text-slate-900 text-base sm:text-lg">
            {sa.confirmTitle}
          </h3>

          <p className="text-xs sm:text-sm text-slate-700 leading-relaxed bg-rose-50/60 border border-rose-100 rounded-2xl p-3.5 text-left">
            {sa.confirmDesc}
          </p>

          <div className="flex flex-col sm:flex-row gap-2.5 pt-1">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 py-3 px-4 rounded-2xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs sm:text-sm font-bold inline-flex items-center justify-center gap-1.5 transition"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>{sa.backBtn}</span>
            </button>

            <button
              type="button"
              onClick={() => setStep('player')}
              className="flex-1 py-3 px-4 rounded-2xl bg-rose-600 hover:bg-rose-700 active:scale-[0.99] text-white text-xs sm:text-sm font-extrabold shadow-md inline-flex items-center justify-center gap-1.5 transition"
            >
              <CheckCircle2 className="w-4 h-4" />
              <span>{sa.agreeBtn}</span>
            </button>
          </div>
        </div>
      ) : (
        <div className="bg-white rounded-3xl max-w-md w-full overflow-hidden shadow-2xl border border-slate-200 flex flex-col">
          <div className="px-4 py-3.5 bg-gradient-to-r from-rose-600 to-pink-600 text-white flex items-center justify-between gap-2 shrink-0">
            <div className="flex items-center gap-2 min-w-0">
              <span className="text-lg leading-none shrink-0" aria-hidden="true">♥️</span>
              <h3 className="font-extrabold text-sm sm:text-base truncate">
                {sa.playerTitle}
              </h3>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label={t.common.close}
              className="p-1.5 rounded-xl bg-white/15 hover:bg-white/25 text-white transition shrink-0"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Giao diện trống & thông báo "Đang chờ cập nhật quảng cáo mới" */}
          <div className="min-h-[260px] p-6 bg-slate-50 flex items-center justify-center text-center">
            <p className="text-sm sm:text-base font-bold text-slate-600">
              {sa.emptyNotice}
            </p>
          </div>

          <div className="p-3.5 bg-white border-t border-slate-200 shrink-0">
            <button
              type="button"
              onClick={onClose}
              className="w-full py-2.5 px-4 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs sm:text-sm font-bold inline-flex items-center justify-center gap-1.5 transition"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>{sa.backBtn}</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
