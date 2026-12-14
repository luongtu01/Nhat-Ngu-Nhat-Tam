import React, { useState, useEffect } from 'react';
import { X, ArrowLeft, CheckCircle2, Play } from 'lucide-react';
import {
  getAdCooldownRemainingMs,
  recordCompletedAdView,
  subscribeStarBadgeRecords
} from '../lib/starBadgeService';

function formatCooldownClock(ms) {
  const totalSec = Math.max(1, Math.ceil(ms / 1000));
  const mins = Math.floor(totalSec / 60);
  const secs = totalSec % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export function SponsorAdsModal({ open, onClose, t, currentUser, showToast }) {
  const [step, setStep] = useState('confirm'); // 'confirm' | 'player'
  const [starMap, setStarMap] = useState({});
  const [nowTick, setNowTick] = useState(() => Date.now());
  const [adSecondsLeft, setAdSecondsLeft] = useState(15);
  const [adCompleted, setAdCompleted] = useState(false);

  useEffect(() => subscribeStarBadgeRecords(setStarMap), []);

  useEffect(() => {
    if (!open) return undefined;
    setStep('confirm');
    setAdSecondsLeft(15);
    setAdCompleted(false);
    setNowTick(Date.now());
    const interval = setInterval(() => {
      setNowTick(Date.now());
    }, 1000);
    return () => clearInterval(interval);
  }, [open]);

  // Đếm ngược 15 giây xem video quảng cáo trong bước 'player'
  useEffect(() => {
    if (!open || step !== 'player' || adCompleted) return undefined;
    const timer = setInterval(() => {
      setAdSecondsLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          setAdCompleted(true);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [open, step, adCompleted]);

  // Ghi nhận lượt xem hoàn tất & cộng vào Huy hiệu ⭐ của user
  useEffect(() => {
    if (!adCompleted || !currentUser?.id) return;
    recordCompletedAdView(currentUser).then(() => {
      setNowTick(Date.now());
      if (showToast) {
        showToast('⭐ +1');
      }
    });
  }, [adCompleted, currentUser, showToast]);

  if (!open) return null;

  const cooldownMs = currentUser?.id
    ? getAdCooldownRemainingMs(starMap, currentUser.id, nowTick)
    : 0;
  const isCoolingDown = cooldownMs > 0;

  const sa = t.sponsorAds || {
    confirmTitle: 'Xem video quảng cáo để nhận Huy hiệu ⭐ ngay!',
    confirmDesc:
      '⭐: Bạn sẽ trở thành "Thành viên tích cực" cống hiến hết mình vì Cộng đồng Nhất Tâm',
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
            <span className="nt-star-shimmer">⭐</span>
          </div>

          <h3 className="font-extrabold text-slate-900 text-base sm:text-lg leading-snug">
            {sa.confirmTitle}
          </h3>

          <p className="text-xs sm:text-sm text-slate-700 leading-relaxed bg-amber-50/70 border border-amber-200/80 rounded-2xl p-3.5 text-left font-medium">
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

            {/* Nút Đồng ý: khi đang trong thời gian chờ (>5 phút hoặc hết lượt ngày) sẽ đổi sang màu xám kèm số phút đếm ngược và không thể tương tác */}
            <button
              type="button"
              disabled={isCoolingDown}
              onClick={() => {
                if (isCoolingDown) return;
                setAdSecondsLeft(15);
                setAdCompleted(false);
                setStep('player');
              }}
              className={`flex-1 py-3 px-4 rounded-2xl text-xs sm:text-sm font-extrabold inline-flex items-center justify-center gap-1.5 transition ${
                isCoolingDown
                  ? 'bg-slate-200 text-slate-500 cursor-not-allowed shadow-none'
                  : 'bg-rose-600 hover:bg-rose-700 active:scale-[0.99] text-white shadow-md cursor-pointer'
              }`}
            >
              <CheckCircle2 className="w-4 h-4 shrink-0" />
              <span>
                {isCoolingDown
                  ? `${sa.agreeBtn} (${formatCooldownClock(cooldownMs)})`
                  : sa.agreeBtn}
              </span>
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

          <div className="min-h-[260px] p-6 bg-slate-50 flex flex-col items-center justify-center text-center gap-3">
            {!adCompleted ? (
              <>
                <div className="w-14 h-14 rounded-2xl bg-rose-100 text-rose-600 flex items-center justify-center">
                  <Play className="w-7 h-7" />
                </div>
                <p className="text-sm sm:text-base font-bold text-slate-700">
                  {sa.emptyNotice}
                </p>
                <span className="text-xs font-extrabold px-3 py-1 rounded-full bg-slate-200 text-slate-700">
                  {adSecondsLeft}s
                </span>
              </>
            ) : (
              <>
                <div className="text-4xl nt-star-shimmer">⭐</div>
                <p className="text-sm sm:text-base font-extrabold text-emerald-700">
                  ✓ ⭐
                </p>
                <p className="text-xs text-slate-600 max-w-xs leading-relaxed">
                  {sa.confirmDesc}
                </p>
              </>
            )}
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
