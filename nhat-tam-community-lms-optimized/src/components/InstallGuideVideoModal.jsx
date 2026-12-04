import React from 'react';
import { X } from 'lucide-react';

const DRIVE_INSTALL_VIDEO_ID = '1XnR_CjctzAyfbeWZ2fsMHh-BmhHpURrS';

export function InstallGuideVideoModal({ open, onClose, t }) {
  if (!open) return null;

  const im = t.installModal;
  const embedSrc = `https://drive.google.com/file/d/${DRIVE_INSTALL_VIDEO_ID}/preview?autoplay=1&mute=1`;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={im.videoModalTitle}
      className="fixed inset-0 z-[105] bg-slate-950/80 backdrop-blur-xs flex items-center justify-center p-3 sm:p-4"
    >
      <div className="bg-white rounded-3xl max-w-md w-full max-h-[92dvh] flex flex-col shadow-2xl border border-slate-200 overflow-hidden">
        {/* Header */}
        <div className="px-4 py-3.5 bg-gradient-to-r from-rose-600 to-red-600 text-white flex items-center justify-between gap-2 shrink-0">
          <div className="flex items-center gap-2 min-w-0">
            <span className="text-lg leading-none shrink-0" aria-hidden="true">🎬</span>
            <h3 className="font-extrabold text-sm sm:text-base truncate">
              {im.videoModalTitle}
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

        {/* Khung phát video trực tiếp từ Google Drive (tỷ lệ dọc 9:16 chuẩn màn hình điện thoại) */}
        <div className="flex-1 overflow-y-auto p-3.5 sm:p-4 bg-slate-900 flex flex-col items-center justify-center">
          <div className="w-full max-w-[310px] aspect-[9/16] max-h-[64dvh] rounded-2xl overflow-hidden bg-black border border-slate-700 shadow-xl">
            <iframe
              src={embedSrc}
              title={im.videoModalTitle}
              allow="autoplay; fullscreen; encrypted-media"
              allowFullScreen
              className="w-full h-full border-0"
            />
          </div>
        </div>

        {/* Nút Đóng */}
        <div className="p-3.5 bg-white border-t border-slate-200 shrink-0">
          <button
            type="button"
            onClick={onClose}
            className="w-full py-2.5 px-4 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs sm:text-sm font-bold transition"
          >
            {t.common.close}
          </button>
        </div>
      </div>
    </div>
  );
}
