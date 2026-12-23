import React, { useEffect, useState, useRef, useCallback, useMemo } from 'react';
import { RefreshCw, Sparkles, X, Rocket, ArrowRight } from 'lucide-react';
import { APP_RELEASE_NOTES, APP_VERSION, formatAppVersion } from '../lib/constants';
import { getEnvStorageKey } from '../lib/envNamespace';

const DEFERRED_UPDATE_KEY = 'nt_deferred_update_v1';
const UPDATE_ATTEMPT_KEY = 'nt_update_attempt_v3';

function parseVersionNumbers(ver) {
  return String(ver || '')
    .replace(/^ver\./i, '')
    .replace(/^v/i, '')
    .split(/[^0-9]+/)
    .filter(Boolean)
    .map((n) => Number(n));
}

export function isNewerAppVersion(remoteVer, localVer = APP_VERSION) {
  const r = String(remoteVer || '').trim();
  const l = String(localVer || '').trim();
  if (!r || !l || r === l) return false;
  const rParts = parseVersionNumbers(r);
  const lParts = parseVersionNumbers(l);
  if (rParts.length === 0 || lParts.length === 0) return r !== l;
  const maxLen = Math.max(rParts.length, lParts.length);
  for (let i = 0; i < maxLen; i += 1) {
    const rv = rParts[i] ?? 0;
    const lv = lParts[i] ?? 0;
    if (rv > lv) return true;
    if (rv < lv) return false;
  }
  return false;
}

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

function readUpdateAttempt() {
  try {
    const raw = sessionStorage.getItem(UPDATE_ATTEMPT_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

function writeUpdateAttempt(targetVer) {
  try {
    const prev = readUpdateAttempt();
    const sameVer = prev && prev.version === targetVer && Date.now() - (prev.at || 0) < 120000;
    sessionStorage.setItem(
      UPDATE_ATTEMPT_KEY,
      JSON.stringify({
        version: targetVer || 'latest',
        fromVersion: APP_VERSION,
        at: Date.now(),
        count: sameVer ? (prev.count || 0) + 1 : 1
      })
    );
  } catch {
    // Bỏ qua
  }
}

function clearUpdateAttempt() {
  try {
    sessionStorage.removeItem(UPDATE_ATTEMPT_KEY);
  } catch {
    // Bỏ qua
  }
}

function isStuckReloadLoop(targetVer) {
  const prev = readUpdateAttempt();
  if (!prev) return false;
  const elapsed = Date.now() - (prev.at || 0);
  if (elapsed > 90000) return false;
  return prev.version === (targetVer || 'latest') && prev.fromVersion === APP_VERSION && (prev.count || 0) >= 1;
}

function normalizeReleaseInfo(data, fallbackVersion = APP_VERSION) {
  const highlights =
    Array.isArray(data?.highlights) && data.highlights.length > 0
      ? data.highlights.slice(0, 5)
      : APP_RELEASE_NOTES.highlights;
  const headline =
    typeof data?.headline === 'string' && data.headline.trim()
      ? data.headline.trim()
      : APP_RELEASE_NOTES.headline;
  return {
    version: data?.version || fallbackVersion,
    headline,
    highlights
  };
}

function withTimeout(promise, ms = 1500) {
  return Promise.race([
    promise,
    new Promise((resolve) => setTimeout(resolve, ms))
  ]);
}

export function useAppUpdater({ onToast }) {
  const [availableVersion, setAvailableVersion] = useState(() => {
    const saved = getDeferredUpdateVersion();
    return saved && isNewerAppVersion(saved, APP_VERSION) ? saved : '';
  });
  const [availableReleaseInfo, setAvailableReleaseInfo] = useState(() => APP_RELEASE_NOTES);
  const [showPrompt, setShowPrompt] = useState(false);
  const [updating, setUpdating] = useState(false);
  const [checking, setChecking] = useState(false);
  const reloadingRef = useRef(false);

  // Khi app vừa tải xong phiên bản mới thành công -> dọn cờ và báo thành công
  useEffect(() => {
    const saved = getDeferredUpdateVersion();
    if (saved && !isNewerAppVersion(saved, APP_VERSION)) {
      setDeferredUpdateVersion('');
      setAvailableVersion('');
    }
    const prevAttempt = readUpdateAttempt();
    if (prevAttempt) {
      if (prevAttempt.version === APP_VERSION || !isNewerAppVersion(prevAttempt.version, APP_VERSION)) {
        clearUpdateAttempt();
        if (onToast && prevAttempt.fromVersion && prevAttempt.fromVersion !== APP_VERSION) {
          onToast(`✓ Đã cập nhật thành công lên ${formatAppVersion(APP_VERSION)}!`);
        }
      }
    }
  }, [onToast]);

  const cancelUpdatingAndEnter = useCallback(() => {
    reloadingRef.current = false;
    setUpdating(false);
    setShowPrompt(false);
    if (availableVersion) {
      setDeferredUpdateVersion(availableVersion);
    }
  }, [availableVersion]);

  const applyUpdateNow = useCallback(async (targetVer, { forceManual = false } = {}) => {
    if (reloadingRef.current) return;

    // Nếu vừa thử cập nhật lên đúng phiên bản này mà máy chủ/trình duyệt vẫn trả về mã JS cũ -> không khóa người dùng trong vòng lặp!
    const prevAttempt = readUpdateAttempt();
    const recentlyFailedSameTarget =
      prevAttempt &&
      prevAttempt.version === (targetVer || 'latest') &&
      prevAttempt.fromVersion === APP_VERSION &&
      Date.now() - (prevAttempt.at || 0) < 90000 &&
      (prevAttempt.count || 0) >= 2;

    if ((!forceManual && isStuckReloadLoop(targetVer)) || recentlyFailedSameTarget) {
      setShowPrompt(false);
      setUpdating(false);
      if (targetVer) setDeferredUpdateVersion(targetVer);
      if (onToast) {
        onToast(
          `Hệ thống vẫn đang phục vụ gói ${formatAppVersion(APP_VERSION)}. Bạn có thể tiếp tục sử dụng bình thường hoặc bấm Ctrl+Shift+R sau khi Vercel hoàn tất build.`
        );
      }
      return;
    }

    reloadingRef.current = true;
    setShowPrompt(false);
    setUpdating(true);
    setDeferredUpdateVersion('');
    writeUpdateAttempt(targetVer || 'latest');

    // Dọn sạch Cache + gỡ Service Worker cũ (giới hạn tối đa 1.5 giây để tuyệt đối không treo)
    try {
      await withTimeout(
        Promise.allSettled([
          (async () => {
            if ('caches' in window) {
              const cacheNames = await caches.keys();
              await Promise.allSettled(cacheNames.map((name) => caches.delete(name)));
            }
          })(),
          (async () => {
            if ('serviceWorker' in navigator) {
              const regs = await navigator.serviceWorker.getRegistrations();
              await Promise.allSettled(
                regs.map(async (reg) => {
                  if (reg.waiting) {
                    try {
                      reg.waiting.postMessage({ type: 'SKIP_WAITING' });
                    } catch {
                      // Bỏ qua
                    }
                  }
                  await reg.unregister().catch(() => {});
                })
              );
            }
          })()
        ]),
        1500
      );
    } catch {
      // Vẫn tiếp tục tải lại trang
    }

    // Dùng URL mới duy nhất để phá HTTP cache trên mọi trình duyệt / iOS Safari / WebView
    try {
      const url = new URL(window.location.href);
      url.searchParams.set('_v', `${Date.now()}`);
      window.location.replace(url.toString());
    } catch {
      window.location.reload();
    }

    // Dự phòng nếu WebView chặn location.replace
    setTimeout(() => {
      try {
        window.location.reload();
      } catch {
        // Bỏ qua
      }
    }, 2400);
  }, [onToast]);

  const checkForUpdate = useCallback(
    async ({ manual = false, autoApplyIfFound = false } = {}) => {
      if (manual) setChecking(true);
      let foundVersion = '';

      try {
        const res = await fetch(`/version.json?t=${Date.now()}`, {
          cache: 'no-store',
          headers: { 'Cache-Control': 'no-cache' }
        });
        if (res.ok) {
          const data = await res.json();
          setAvailableReleaseInfo(normalizeReleaseInfo(data, data?.version || APP_VERSION));
          // CHỈ báo cập nhật khi phiên bản trên server THỰC SỰ MỚI HƠN phiên bản đang chạy
          if (data?.version && isNewerAppVersion(data.version, APP_VERSION)) {
            foundVersion = data.version;
          }
        }
      } catch {
        // Offline
      }

      try {
        if ('serviceWorker' in navigator) {
          const reg = await navigator.serviceWorker.getRegistration();
          if (reg) {
            await withTimeout(reg.update().catch(() => {}), 1500);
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

        // Nếu vừa bấm cập nhật xong mà vẫn nhận bản cũ -> bỏ qua tự bật popup để user vào dùng ngay
        if (!manual && isStuckReloadLoop(foundVersion)) {
          setDeferredUpdateVersion(foundVersion);
          setShowPrompt(false);
          return false;
        }

        if (autoApplyIfFound && !isStuckReloadLoop(foundVersion)) {
          applyUpdateNow(foundVersion);
          return true;
        }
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

  const applyDeferredUpdateOnSessionEnd = useCallback(async () => {
    const deferred = getDeferredUpdateVersion() || availableVersion;
    if (deferred && isNewerAppVersion(deferred, APP_VERSION) && !isStuckReloadLoop(deferred)) {
      await applyUpdateNow(deferred);
      return true;
    }
    return false;
  }, [availableVersion, applyUpdateNow]);

  useEffect(() => {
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
    const intervalId = setInterval(() => checkForUpdate({ manual: false }), 15 * 60 * 1000);
    const onFocus = () => checkForUpdate({ manual: false });
    const onVisibility = () => {
      if (document.visibilityState === 'visible') checkForUpdate({ manual: false });
    };

    window.addEventListener('focus', onFocus);
    document.addEventListener('visibilitychange', onVisibility);

    const handleSwMessage = (event) => {
      if (
        event.data?.type === 'SW_ACTIVATED' &&
        event.data?.version &&
        isNewerAppVersion(event.data.version, APP_VERSION)
      ) {
        const nextVer = event.data.version;
        setAvailableVersion(nextVer);
        const deferred = getDeferredUpdateVersion();
        if (deferred !== nextVer && !isStuckReloadLoop(nextVer)) {
          setShowPrompt(true);
        }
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
              checkForUpdate({ manual: false, autoApplyIfFound: false });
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
  }, [checkForUpdate]);

  return useMemo(
    () => ({
      availableVersion,
      availableReleaseInfo,
      hasUpdateAvailable: Boolean(
        availableVersion &&
          (availableVersion === 'mới nhất' || isNewerAppVersion(availableVersion, APP_VERSION))
      ),
      showPrompt,
      updating,
      checking,
      checkForUpdate,
      applyUpdateNow,
      handleDeclineUpdate,
      cancelUpdatingAndEnter,
      applyDeferredUpdateOnSessionEnd
    }),
    [
      availableVersion,
      availableReleaseInfo,
      showPrompt,
      updating,
      checking,
      checkForUpdate,
      applyUpdateNow,
      handleDeclineUpdate,
      cancelUpdatingAndEnter,
      applyDeferredUpdateOnSessionEnd
    ]
  );
}

export function AppUpdateOverlay({
  showPrompt,
  updating,
  availableVersion,
  releaseInfo = APP_RELEASE_NOTES,
  onAccept,
  onDecline,
  onCancelUpdating
}) {
  const [showFallbackBtn, setShowFallbackBtn] = useState(false);

  useEffect(() => {
    if (!updating) {
      setShowFallbackBtn(false);
      return undefined;
    }
    const timer = setTimeout(() => setShowFallbackBtn(true), 2500);
    return () => clearTimeout(timer);
  }, [updating]);

  if (updating) {
    return (
      <div
        role="status"
        aria-live="assertive"
        className="fixed inset-0 z-[100] bg-slate-900/75 backdrop-blur-sm flex items-center justify-center p-4"
      >
        <div className="bg-white rounded-3xl max-w-sm w-full p-6 text-center shadow-2xl border border-rose-200 space-y-3">
          <div className="w-14 h-14 mx-auto rounded-2xl bg-gradient-to-br from-rose-500 to-amber-500 text-white shadow-md flex items-center justify-center">
            <RefreshCw className="w-7 h-7 animate-spin" />
          </div>
          <h2 className="font-extrabold text-slate-900 text-base">
            Đang nâng cấp phiên bản mới...
          </h2>
          <p className="text-xs text-slate-500 leading-relaxed">
            Ứng dụng sẽ tự động làm mới trong giây lát mà không cần tải lại
            {availableVersion && availableVersion !== 'mới nhất' ? ` (${formatAppVersion(availableVersion)})` : ''}.
          </p>
          {showFallbackBtn && (
            <div className="pt-2 flex flex-col gap-2">
              <button
                type="button"
                onClick={() => window.location.reload()}
                className="w-full py-2.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-extrabold transition"
              >
                Tải lại ngay
              </button>
              <button
                type="button"
                onClick={() => {
                  if (onCancelUpdating) onCancelUpdating();
                  else if (onDecline) onDecline();
                }}
                className="w-full py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold transition"
              >
                Tiếp tục vào hệ thống
              </button>
            </div>
          )}
        </div>
      </div>
    );
  }

  if (!showPrompt) return null;

  const info = releaseInfo || APP_RELEASE_NOTES;
  const highlights = Array.isArray(info?.highlights) && info.highlights.length > 0
    ? info.highlights
    : APP_RELEASE_NOTES.highlights;

  return (
    <div
      role="dialog"
      aria-modal="true"
      className="fixed inset-0 z-[95] bg-slate-950/70 backdrop-blur-xs flex items-center justify-center p-4"
    >
      <div className="bg-white rounded-3xl max-w-md w-full max-h-[90dvh] overflow-hidden shadow-2xl border border-rose-200/80 flex flex-col">
        <div className="relative p-5 bg-gradient-to-br from-rose-600 via-pink-600 to-amber-500 text-white">
          <button
            type="button"
            onClick={onDecline}
            aria-label="Đóng"
            className="absolute top-3.5 right-3.5 p-1.5 rounded-xl bg-white/15 hover:bg-white/25 text-white transition"
          >
            <X className="w-4 h-4" />
          </button>

          <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/20 border border-white/30 text-[11px] font-extrabold tracking-wide mb-2.5">
            <Sparkles className="w-3.5 h-3.5 text-amber-200" />
            <span>
              CẬP NHẬT MỚI{' '}
              {availableVersion && availableVersion !== 'mới nhất'
                ? formatAppVersion(availableVersion)
                : ''}
            </span>
          </div>

          <h3 className="font-extrabold text-lg leading-snug pr-6">
            Khám phá trải nghiệm mới!
          </h3>
          <p className="text-xs text-rose-50/95 mt-1 leading-relaxed">
            {info.headline || APP_RELEASE_NOTES.headline}
          </p>

          <div className="mt-2.5 inline-flex items-center gap-1.5 text-[11px] font-semibold bg-black/20 px-2.5 py-1 rounded-lg">
            <span>{formatAppVersion(APP_VERSION)}</span>
            <ArrowRight className="w-3 h-3 text-amber-200" />
            <span className="text-amber-200 font-extrabold">
              {availableVersion && availableVersion !== 'mới nhất'
                ? formatAppVersion(availableVersion)
                : 'Phiên bản mới nhất'}
            </span>
          </div>
        </div>

        <div className="p-4 sm:p-5 space-y-3 overflow-y-auto">
          <p className="text-[11px] font-extrabold uppercase tracking-wider text-slate-500">
            ✨ Điểm mới nổi bật trong bản này
          </p>

          <div className="space-y-2">
            {highlights.map((item, idx) => (
              <div
                key={idx}
                className="p-3 rounded-2xl bg-slate-50 hover:bg-rose-50/40 border border-slate-200/80 flex items-start gap-3 transition"
              >
                <span className="w-9 h-9 rounded-xl bg-white border border-slate-200 shadow-2xs flex items-center justify-center text-lg shrink-0 select-none">
                  {item.icon || '✨'}
                </span>
                <div className="min-w-0">
                  <p className="font-bold text-xs sm:text-sm text-slate-900 leading-snug">
                    {item.title}
                  </p>
                  <p className="text-[11px] sm:text-xs text-slate-600 mt-0.5 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="flex gap-2.5 pt-2">
            <button
              type="button"
              onClick={onDecline}
              className="px-4 py-2.5 rounded-2xl bg-slate-100 hover:bg-slate-200 text-slate-600 text-xs sm:text-sm font-bold transition"
            >
              Để sau
            </button>
            <button
              type="button"
              onClick={() => onAccept(availableVersion, { forceManual: true })}
              className="flex-1 py-2.5 px-4 rounded-2xl bg-gradient-to-r from-rose-600 to-pink-600 hover:from-rose-700 hover:to-pink-700 text-white text-xs sm:text-sm font-extrabold shadow-md inline-flex items-center justify-center gap-2 transition active:scale-[0.99]"
            >
              <Rocket className="w-4 h-4" />
              <span>Cập nhật & Trải nghiệm ngay</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
