import React, { useEffect, useState, useRef, useCallback, useMemo } from 'react';
import { RefreshCw, Sparkles, X } from 'lucide-react';
import { APP_VERSION, formatAppVersion } from '../lib/constants';
import { getEnvStorageKey } from '../lib/envNamespace';

const DEFERRED_UPDATE_KEY = 'nt_deferred_update_v1';

export function getDeferredUpdateVersion() {
  try {
    return localStorage.getItem(getEnvStorageKey(DEFERRED_UPDATE_KEY)) || '';
  } catch {
    return '';
  }
}

export function setDeferredUpdateVersion(version) {
  try {
    if (version) {
      localStorage.setItem(getEnvStorageKey(DEFERRED_UPDATE_KEY), version);
    } else {
      localStorage.removeItem(getEnvStorageKey(DEFERRED_UPDATE_KEY));
    }
  } catch {
    // Bỏ qua nếu trình duyệt chặn storage
  }
}

export function useAppUpdater({ onToast }) {
  const [availableVersion, setAvailableVersion] = useState(() => {
    const saved = getDeferredUpdateVersion();
    return saved && saved !== APP_VERSION ? saved : '';
  });
  const [showPrompt, setShowPrompt] = useState(false);
  const [updating, setUpdating] = useState(false);
  const [checking, setChecking] = useState(false);
  const reloadingRef = useRef(false);

  // Dọn cờ deferred nếu app đã chạy đúng phiên bản mới
  useEffect(() => {
    const saved = getDeferredUpdateVersion();
    if (saved && saved === APP_VERSION) {
      setDeferredUpdateVersion('');
      setAvailableVersion('');
    }
  }, []);

  const applyUpdateNow = useCallback(async (targetVer) => {
    if (reloadingRef.current) return;
    reloadingRef.current = true;
    setShowPrompt(false);
    setUpdating(true);
    setDeferredUpdateVersion('');

    try {
      if ('caches' in window) {
        const cacheNames = await caches.keys();
        await Promise.all(cacheNames.map((name) => caches.delete(name)));
      }
      if ('serviceWorker' in navigator) {
        const regs = await navigator.serviceWorker.getRegistrations();
        await Promise.all(
          regs.map(async (reg) => {
            if (reg.waiting) {
              reg.waiting.postMessage({ type: 'SKIP_WAITING' });
            }
            await reg.update().catch(() => {});
          })
        );
      }
    } catch {
      // Vẫn tiếp tục nạp lại phiên bản mới
    }

    setTimeout(() => {
      // Reload bỏ qua cache mà vẫn ở nguyên trong PWA
      const url = new URL(window.location.href);
      if (targetVer) {
        url.searchParams.set('_v', targetVer);
      } else {
        url.searchParams.set('_v', String(Date.now()));
      }
      window.location.replace(url.toString());
    }, 1400);
  }, []);

  const checkForUpdate = useCallback(
    async ({ manual = false, autoApplyIfFound = false } = {}) => {
      if (manual) setChecking(true);
      let foundVersion = '';

      try {
        // 1. Kiểm tra version.json từ server
        const res = await fetch(`/version.json?t=${Date.now()}`, {
          cache: 'no-store',
          headers: { 'Cache-Control': 'no-cache' }
        });
        if (res.ok) {
          const data = await res.json();
          if (data?.version && data.version !== APP_VERSION) {
            foundVersion = data.version;
          }
        }
      } catch {
        // Offline
      }

      try {
        // 2. Kiểm tra Service Worker waiting
        if ('serviceWorker' in navigator) {
          const reg = await navigator.serviceWorker.getRegistration();
          if (reg) {
            await reg.update().catch(() => {});
            if (reg.waiting && !foundVersion) {
              foundVersion = 'mới nhất';
            }
          }
        }
      } catch {
        // Bỏ qua
      }

      if (manual) setChecking(false);

      if (foundVersion) {
        setAvailableVersion(foundVersion);
        if (autoApplyIfFound) {
          applyUpdateNow(foundVersion);
          return true;
        }
        // Nếu người dùng đã chủ động bấm "Không" trong phiên hiện tại, không làm phiền lại trừ khi bấm thủ công
        const deferred = getDeferredUpdateVersion();
        if (manual || deferred !== foundVersion) {
          setShowPrompt(true);
        }
        return true;
      }

      if (manual && onToast) {
        onToast(`Bạn đang sử dụng phiên bản mới nhất (${formatAppVersion(APP_VERSION)}).`);
      }
      return false;
    },
    [applyUpdateNow, onToast]
  );

  const handleDeclineUpdate = useCallback(() => {
    setShowPrompt(false);
    const ver = availableVersion || 'pending';
    setDeferredUpdateVersion(ver);
    if (onToast) {
      onToast('Đã tạm hoãn cập nhật. App sẽ tự động cập nhật khi bạn kết thúc phiên đăng nhập.');
    }
  }, [availableVersion, onToast]);

  // Gọi khi người dùng kết thúc phiên đăng nhập (Đăng xuất hoặc hết phiên)
  const applyDeferredUpdateOnSessionEnd = useCallback(async () => {
    const deferred = getDeferredUpdateVersion() || availableVersion;
    if (deferred && deferred !== APP_VERSION) {
      await applyUpdateNow(deferred);
      return true;
    }
    return false;
  }, [availableVersion, applyUpdateNow]);

  // Kiểm tra tự động khi mở app, quay lại tab và mỗi 3 phút
  useEffect(() => {
    // Dọn query param _v khỏi thanh địa chỉ sau khi cập nhật xong
    try {
      const url = new URL(window.location.href);
      if (url.searchParams.has('_v')) {
        url.searchParams.delete('_v');
        window.history.replaceState({}, '', url.toString());
      }
    } catch {
      // Bỏ qua
    }

    checkForUpdate({ manual: false });
    const intervalId = setInterval(() => checkForUpdate({ manual: false }), 3 * 60 * 1000);
    const onFocus = () => checkForUpdate({ manual: false });
    const onVisibility = () => {
      if (document.visibilityState === 'visible') checkForUpdate({ manual: false });
    };

    window.addEventListener('focus', onFocus);
    document.addEventListener('visibilitychange', onVisibility);

    const handleSwMessage = (event) => {
      if (event.data?.type === 'SW_ACTIVATED' && event.data?.version && event.data.version !== APP_VERSION) {
        applyUpdateNow(event.data.version);
      }
    };

    if ('serviceWorker' in navigator) {
      navigator.serviceWorker.addEventListener('message', handleSwMessage);
      navigator.serviceWorker.getRegistration().then((reg) => {
        if (!reg) return;
        reg.addEventListener('updatefound', () => {
          const installing = reg.installing;
          if (!installing) return;
          installing.addEventListener('statechange', () => {
            if (installing.state === 'installed' && navigator.serviceWorker.controller) {
              checkForUpdate({ manual: false, autoApplyIfFound: true });
            }
          });
        });
      }).catch(() => {});
    }

    return () => {
      clearInterval(intervalId);
      window.removeEventListener('focus', onFocus);
      document.removeEventListener('visibilitychange', onVisibility);
      if ('serviceWorker' in navigator) {
        navigator.serviceWorker.removeEventListener('message', handleSwMessage);
      }
    };
  }, [checkForUpdate, applyUpdateNow]);

  return useMemo(
    () => ({
      availableVersion,
      hasUpdateAvailable: Boolean(availableVersion && availableVersion !== APP_VERSION),
      showPrompt,
      updating,
      checking,
      checkForUpdate,
      applyUpdateNow,
      handleDeclineUpdate,
      applyDeferredUpdateOnSessionEnd
    }),
    [
      availableVersion,
      showPrompt,
      updating,
      checking,
      checkForUpdate,
      applyUpdateNow,
      handleDeclineUpdate,
      applyDeferredUpdateOnSessionEnd
    ]
  );
}

export function AppUpdateOverlay({
  showPrompt,
  updating,
  availableVersion,
  onAccept,
  onDecline
}) {
  if (updating) {
    return (
      <div
        role="status"
        aria-live="assertive"
        className="fixed inset-0 z-[100] bg-slate-900/75 backdrop-blur-sm flex items-center justify-center p-4"
      >
        <div className="bg-white rounded-2xl max-w-sm w-full p-6 text-center shadow-2xl border border-rose-200 space-y-3">
          <div className="w-14 h-14 mx-auto rounded-2xl bg-rose-50 border border-rose-100 flex items-center justify-center">
            <RefreshCw className="w-7 h-7 text-rose-600 animate-spin" />
          </div>
          <h2 className="font-bold text-slate-900 text-base">
            Hệ thống đang cập nhật phiên bản mới
          </h2>
          <p className="text-xs text-slate-500 leading-relaxed">
            Ứng dụng sẽ tự động nâng cấp ngay trong app mà không cần tải lại
            {availableVersion && availableVersion !== 'mới nhất' ? ` (${formatAppVersion(availableVersion)})` : ''}.
          </p>
        </div>
      </div>
    );
  }

  if (!showPrompt) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      className="fixed inset-0 z-[95] bg-slate-900/65 backdrop-blur-xs flex items-center justify-center p-4"
    >
      <div className="bg-white rounded-2xl max-w-sm w-full p-5 shadow-2xl border border-rose-100 space-y-4">
        <div className="flex items-start justify-between gap-2">
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-xl bg-rose-50 text-rose-600 flex items-center justify-center shrink-0">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold text-slate-900 text-sm sm:text-base">
                Đã có phiên bản mới
              </h3>
              <p className="text-[11px] text-slate-500">
                Hiện tại: {formatAppVersion(APP_VERSION)}
                {availableVersion && availableVersion !== 'mới nhất' ? ` → Mới: ${formatAppVersion(availableVersion)}` : ''}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onDecline}
            aria-label="Đóng"
            className="p-1 text-slate-400 hover:text-slate-700 rounded-lg"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
          Bạn có muốn cập nhật ứng dụng <strong>Nhật Ngữ Nhất Tâm</strong> lên phiên bản mới nhất ngay bây giờ không?
        </p>

        <div className="flex gap-2.5 pt-1">
          <button
            type="button"
            onClick={onDecline}
            className="flex-1 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs sm:text-sm font-bold transition"
          >
            Không
          </button>
          <button
            type="button"
            onClick={() => onAccept(availableVersion)}
            className="flex-1 py-2.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs sm:text-sm font-bold inline-flex items-center justify-center gap-1.5 transition"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            <span>Có, cập nhật ngay</span>
          </button>
        </div>
      </div>
    </div>
  );
}
