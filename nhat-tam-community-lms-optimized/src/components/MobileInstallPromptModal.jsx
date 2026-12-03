import React, { useState } from 'react';

export function isMobileWebNotInstalled() {
  if (typeof window === 'undefined') return false;
  const ua = navigator.userAgent || '';
  const isMobileOs = /Android|iPhone|iPad|iPod/i.test(ua);
  const isStandalone =
    window.matchMedia?.('(display-mode: standalone)')?.matches ||
    window.navigator?.standalone === true;
  return isMobileOs && !isStandalone;
}

export function isIosMobileDevice() {
  if (typeof window === 'undefined') return false;
  return /iPhone|iPad|iPod/i.test(navigator.userAgent || '');
}

export function MobileInstallPromptModal({
  open,
  deferredPrompt,
  onClearDeferredPrompt,
  onClose,
  t
}) {
  const [showGuide, setShowGuide] = useState(false);

  if (!open) return null;

  const isIos = isIosMobileDevice();
  const im = t.installModal;

  const handleInstallClick = async () => {
    if (deferredPrompt && typeof deferredPrompt.prompt === 'function') {
      try {
        deferredPrompt.prompt();
        await deferredPrompt.userChoice;
        if (onClearDeferredPrompt) onClearDeferredPrompt();
        setShowGuide(false);
        onClose();
        return;
      } catch {
        // Fallback sang hướng dẫn trực quan nếu trình duyệt không bật prompt tự động
      }
    }
    setShowGuide(true);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      className="fixed inset-0 z-[95] bg-slate-900/65 backdrop-blur-xs flex items-center justify-center p-4"
    >
      <div className="bg-white rounded-3xl max-w-sm w-full p-6 shadow-2xl border border-slate-200 text-center space-y-4">
        <div className="w-14 h-14 mx-auto rounded-2xl bg-rose-50 border border-rose-100 flex items-center justify-center text-2xl">
          📱
        </div>

        <p className="text-[15px] leading-relaxed font-semibold text-slate-900">
          {im.mobileLoginPrompt}
        </p>

        <button
          type="button"
          onClick={handleInstallClick}
          className="w-full py-3.5 px-5 rounded-2xl bg-rose-600 hover:bg-rose-700 active:scale-[0.99] text-white font-bold text-base shadow-md transition"
        >
          {im.mobileLoginBtn}
        </button>

        {showGuide && (
          <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200 text-left text-xs leading-relaxed text-slate-700 space-y-1.5">
            {isIos ? (
              <>
                <p className="font-bold text-slate-900">{im.iosTitle}</p>
                <p>• {im.iosStep1}</p>
                <p>• {im.iosStep2}</p>
              </>
            ) : (
              <>
                <p className="font-bold text-slate-900">{im.androidTitle}</p>
                <p>• {im.androidStep1}</p>
              </>
            )}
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
  );
}
