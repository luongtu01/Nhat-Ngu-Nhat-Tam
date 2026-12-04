import React, { useState } from 'react';
import { hasInstalledAppOnDevice, isIosDevice, markAppInstalledOnDevice } from '../lib/deviceNotifications';
import { InstallGuideVideoModal } from './InstallGuideVideoModal';

export function isMobileWebNotInstalled() {
  if (typeof window === 'undefined') return false;
  if (hasInstalledAppOnDevice()) return false;
  const ua = navigator.userAgent || '';
  const isMobileOs = /Android|iPhone|iPad|iPod/i.test(ua) || isIosDevice();
  return isMobileOs;
}

export function isIosMobileDevice() {
  return isIosDevice();
}

function renderHighlightedBrandPrompt(fullText, brandPhrase) {
  const text = String(fullText || '');
  const brand = String(brandPhrase || 'Cộng đồng Nhất Tâm');
  const idx = text.indexOf(brand);
  if (idx === -1) return text;
  const before = text.slice(0, idx);
  const after = text.slice(idx + brand.length);
  return (
    <>
      {before}
      <span className="text-rose-600 font-extrabold">{brand}</span>
      {after}
    </>
  );
}

export function MobileInstallPromptModal({
  open,
  deferredPrompt,
  onClearDeferredPrompt,
  onAppInstalled,
  onClose,
  t
}) {
  const [showGuide, setShowGuide] = useState(false);
  const [showVideoModal, setShowVideoModal] = useState(false);

  if (!open || hasInstalledAppOnDevice()) return null;

  const isIos = isIosMobileDevice();
  const im = t.installModal;

  const handleOpenGuideClick = () => {
    setShowGuide(true);
  };

  const handleDirectAndroidInstall = async () => {
    if (!deferredPrompt || typeof deferredPrompt.prompt !== 'function') return;
    try {
      deferredPrompt.prompt();
      const choice = await deferredPrompt.userChoice;
      if (onClearDeferredPrompt) onClearDeferredPrompt();
      if (choice?.outcome === 'accepted') {
        markAppInstalledOnDevice();
        if (onAppInstalled) onAppInstalled();
        setShowGuide(false);
        onClose();
      }
    } catch {
      // Giữ nguyên hướng dẫn nếu trình duyệt chặn hộp thoại tự động
    }
  };

  return (
    <>
      <div
        role="dialog"
        aria-modal="true"
        className="fixed inset-0 z-[95] bg-slate-900/65 backdrop-blur-xs flex items-center justify-center p-4"
      >
        <div className="bg-white rounded-3xl max-w-sm w-full max-h-[90dvh] overflow-y-auto p-6 shadow-2xl border border-slate-200 text-center space-y-4">
          <div className="w-14 h-14 mx-auto rounded-2xl bg-rose-50 border border-rose-100 flex items-center justify-center text-2xl">
            📱
          </div>

          <p className="text-[15px] leading-relaxed font-semibold text-slate-900">
            {renderHighlightedBrandPrompt(im.mobileLoginPrompt, im.mobileLoginBrand)}
          </p>

          <button
            type="button"
            onClick={handleOpenGuideClick}
            className="w-full py-3.5 px-5 rounded-2xl bg-rose-600 hover:bg-rose-700 active:scale-[0.99] text-white font-bold text-base shadow-md transition"
          >
            {im.mobileLoginBtn}
          </button>

          {showGuide && (
            <div className="space-y-2.5 text-left">
              <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200 text-xs leading-relaxed text-slate-700 space-y-2">
                {isIos ? (
                  <>
                    <p className="font-bold text-slate-900 text-[13px]">{im.iosTitle}</p>
                    <p>• {im.iosStep1}</p>
                  </>
                ) : (
                  <>
                    <p className="font-bold text-slate-900 text-[13px]">{im.androidTitle}</p>
                    <p>• {im.androidStep1}</p>
                    {deferredPrompt && (
                      <button
                        type="button"
                        onClick={handleDirectAndroidInstall}
                        className="mt-1.5 w-full py-2 px-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs transition"
                      >
                        Cài đặt nhanh ngay
                      </button>
                    )}
                  </>
                )}
              </div>

              <button
                type="button"
                onClick={() => setShowVideoModal(true)}
                className="w-full py-3 px-4 rounded-2xl bg-gradient-to-r from-indigo-600 to-blue-600 hover:from-indigo-700 hover:to-blue-700 active:scale-[0.99] text-white font-extrabold text-sm shadow-md flex items-center justify-center gap-2 transition"
              >
                <span className="text-base leading-none" aria-hidden="true">🎬</span>
                <span>{im.watchVideoBtn}</span>
              </button>
            </div>
          )}

          <button
            type="button"
            onClick={() => {
              setShowGuide(false);
              onClose();
            }}
            className="text-xs font-medium text-slate-500 hover:text-slate-700 py-1 px-3"
          >
            {im.laterBtn}
          </button>
        </div>
      </div>

      <InstallGuideVideoModal
        open={showVideoModal}
        onClose={() => setShowVideoModal(false)}
        t={t}
      />
    </>
  );
}
