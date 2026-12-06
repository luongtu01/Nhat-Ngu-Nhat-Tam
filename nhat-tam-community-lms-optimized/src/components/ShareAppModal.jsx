import React, { useState } from 'react';
import { Share2, Copy, Check, X } from 'lucide-react';
import { copyTextSafely } from '../lib/deviceNotifications';

const OFFICIAL_APP_URL = 'https://nhattam.congdong.org';

export function ShareAppModal({ open, onClose, activeTheme, t, showToast }) {
  const [copied, setCopied] = useState(false);

  if (!open) return null;

  const sm = t.shareAppModal || {
    title: 'Giới thiệu với bạn bè',
    desc: 'Sao chép đường dẫn bên dưới để chia sẻ Cộng đồng Thiện Nguyện Nhật Ngữ Nhất Tâm đến bạn bè cùng tham gia học tập miễn phí:',
    linkLabel: 'Link truy cập ứng dụng Nhất Tâm',
    copyBtn: 'Copy link',
    copiedBtn: 'Đã sao chép link!'
  };

  const shareUrl =
    typeof window !== 'undefined' &&
    window.location?.origin &&
    !window.location.origin.includes('localhost') &&
    !window.location.origin.includes('127.0.0.1')
      ? window.location.origin
      : OFFICIAL_APP_URL;

  const primaryBtn = activeTheme?.primaryBtnClass || 'bg-rose-600 hover:bg-rose-700 text-white';

  const handleCopyLink = async () => {
    const ok = await copyTextSafely(shareUrl);
    if (ok) {
      setCopied(true);
      if (showToast) {
        showToast(`✓ ${sm.copiedBtn} (${shareUrl})`);
      }
      setTimeout(() => setCopied(false), 2600);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={sm.title}
      className="fixed inset-0 z-[95] bg-slate-900/65 backdrop-blur-xs flex items-center justify-center p-4"
    >
      <div className="bg-white rounded-3xl max-w-md w-full p-5 sm:p-6 shadow-2xl border border-slate-200 space-y-4">
        <div className="flex items-start justify-between gap-2">
          <div className="flex items-center gap-2.5">
            <div className="w-11 h-11 rounded-2xl bg-sky-50 border border-sky-200 text-sky-700 flex items-center justify-center shrink-0">
              <Share2 className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-extrabold text-slate-900 text-base sm:text-lg">
                {sm.title}
              </h3>
              <p className="text-xs text-slate-500">
                {t.appName} — {t.appSubName}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={t.common.close}
            className="p-1.5 text-slate-400 hover:text-slate-700 rounded-xl hover:bg-slate-100 transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
          {sm.desc}
        </p>

        <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200 space-y-2.5">
          <label
            htmlFor="nt-share-app-url"
            className="block text-[11px] font-extrabold uppercase tracking-wider text-slate-500"
          >
            {sm.linkLabel}
          </label>
          <div className="flex items-center gap-2">
            <input
              id="nt-share-app-url"
              type="text"
              readOnly
              value={shareUrl}
              onFocus={(e) => e.target.select()}
              className="flex-1 min-w-0 px-3 py-2.5 rounded-xl bg-white border border-slate-300 text-xs sm:text-sm font-bold text-slate-900 select-all focus:outline-none focus:ring-2 focus:ring-sky-500"
            />
            <button
              type="button"
              onClick={handleCopyLink}
              className={`shrink-0 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-extrabold inline-flex items-center gap-1.5 shadow-xs transition ${
                copied
                  ? 'bg-emerald-600 text-white'
                  : primaryBtn
              }`}
            >
              {copied ? (
                <>
                  <Check className="w-4 h-4" />
                  <span>{sm.copiedBtn}</span>
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4" />
                  <span>{sm.copyBtn}</span>
                </>
              )}
            </button>
          </div>
        </div>

        <button
          type="button"
          onClick={onClose}
          className="w-full py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs sm:text-sm font-bold transition"
        >
          {t.common.close}
        </button>
      </div>
    </div>
  );
}
