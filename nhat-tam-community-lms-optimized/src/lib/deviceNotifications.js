export function isIosDevice() {
  if (typeof navigator === 'undefined') return false;
  const ua = navigator.userAgent || '';
  const isClassicIos = /iPhone|iPad|iPod/i.test(ua);
  const isIpadOs = navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1;
  return isClassicIos || isIpadOs;
}

export function isAndroidDevice() {
  if (typeof navigator === 'undefined') return false;
  return /Android/i.test(navigator.userAgent || '');
}

const PWA_SESSION_KEY = 'nt_running_as_pwa_session_v1';

export function isStandalonePwa() {
  if (typeof window === 'undefined') return false;
  try {
    if (window.navigator?.standalone === true) {
      sessionStorage.setItem(PWA_SESSION_KEY, '1');
      return true;
    }
    if (
      window.matchMedia?.('(display-mode: standalone)')?.matches === true ||
      window.matchMedia?.('(display-mode: fullscreen)')?.matches === true ||
      window.matchMedia?.('(display-mode: minimal-ui)')?.matches === true
    ) {
      sessionStorage.setItem(PWA_SESSION_KEY, '1');
      return true;
    }
    if (typeof document !== 'undefined' && document.referrer?.startsWith('android-app://')) {
      sessionStorage.setItem(PWA_SESSION_KEY, '1');
      return true;
    }
    if (window.location?.search?.includes('source=pwa')) {
      sessionStorage.setItem(PWA_SESSION_KEY, '1');
      return true;
    }
    if (sessionStorage.getItem(PWA_SESSION_KEY) === '1') {
      return true;
    }
  } catch {
    // Bỏ qua
  }
  return false;
}

export function markAppInstalledOnDevice() {
  try {
    sessionStorage.setItem(PWA_SESSION_KEY, '1');
  } catch {
    // Bỏ qua
  }
}

export function hasInstalledAppOnDevice() {
  return isStandalonePwa();
}

export function getOsNotificationSupport() {
  if (typeof window === 'undefined') {
    return { supported: false, permission: 'default', needsIosInstall: false };
  }
  const ios = isIosDevice();
  const standalone = isStandalonePwa();
  const hasNotificationApi = 'Notification' in window;

  if (ios && !standalone && !hasNotificationApi) {
    return {
      supported: false,
      permission: 'default',
      needsIosInstall: true
    };
  }

  return {
    supported: hasNotificationApi,
    permission: hasNotificationApi ? Notification.permission : 'denied',
    needsIosInstall: ios && !standalone
  };
}

export async function requestOsNotificationPermission() {
  const status = getOsNotificationSupport();
  if (!status.supported) {
    return {
      granted: false,
      permission: status.permission,
      needsIosInstall: status.needsIosInstall
    };
  }

  try {
    const result = await Notification.requestPermission();
    return {
      granted: result === 'granted',
      permission: result,
      needsIosInstall: false
    };
  } catch {
    return {
      granted: false,
      permission: 'denied',
      needsIosInstall: false
    };
  }
}

let autoPermissionHooked = false;

export function setupAutoOsNotificationPermissionOnFirstTap() {
  if (typeof window === 'undefined' || autoPermissionHooked) return;
  const status = getOsNotificationSupport();
  if (!status.supported || status.permission !== 'default') return;
  autoPermissionHooked = true;

  const onFirstInteract = () => {
    window.removeEventListener('pointerdown', onFirstInteract);
    window.removeEventListener('keydown', onFirstInteract);
    requestOsNotificationPermission().catch(() => {});
  };

  window.addEventListener('pointerdown', onFirstInteract, { once: true, passive: true });
  window.addEventListener('keydown', onFirstInteract, { once: true });
}

function getServiceWorkerRegWithTimeout(timeoutMs = 1500) {
  if (typeof navigator === 'undefined' || !('serviceWorker' in navigator)) {
    return Promise.resolve(null);
  }
  return Promise.race([
    navigator.serviceWorker.ready.catch(() => null),
    new Promise((resolve) => setTimeout(() => resolve(null), timeoutMs))
  ]);
}

export async function showOsScreenNotification({
  title = 'Bạn có thông báo mới',
  body = '',
  tag = '',
  notificationId = null,
  chatPeerId = null
}) {
  if (typeof window === 'undefined' || !('Notification' in window)) return false;
  if (Notification.permission !== 'granted') return false;

  const effectiveTag =
    tag ||
    (notificationId
      ? `nhat-tam-noti-${notificationId}`
      : chatPeerId
        ? `nhat-tam-chat-${chatPeerId}`
        : `nhat-tam-noti-${Date.now()}`);

  try {
    if (typeof navigator !== 'undefined' && typeof navigator.vibrate === 'function') {
      navigator.vibrate([120, 60, 120]);
    }
  } catch {
    // Bỏ qua trên iOS
  }

  // 1. Ưu tiên hiển thị qua Service Worker (với giới hạn chờ 1.5s chống treo trên WebView)
  try {
    if ('serviceWorker' in navigator) {
      const reg =
        (await getServiceWorkerRegWithTimeout(1500)) ||
        (await navigator.serviceWorker.getRegistration().catch(() => null));
      if (reg && typeof reg.showNotification === 'function') {
        await reg.showNotification(title, {
          body: body || 'Mở Nhật Ngữ Nhất Tâm để xem chi tiết.',
          icon: '/icon-192.png',
          badge: '/favicon.png',
          tag: effectiveTag,
          renotify: true,
          data: { url: '/', notificationId, chatPeerId }
        });
        return true;
      }
      if (navigator.serviceWorker.controller) {
        navigator.serviceWorker.controller.postMessage({
          type: 'SHOW_OS_NOTIFICATION',
          title,
          body,
          tag: effectiveTag,
          notificationId,
          chatPeerId
        });
        return true;
      }
    }
  } catch {
    // Chuyển sang fallback bên dưới
  }

  // 2. Fallback trực tiếp Notification API trên trình duyệt PC / Android
  try {
    new Notification(title, {
      body: body || 'Mở Nhật Ngữ Nhất Tâm để xem chi tiết.',
      icon: '/icon-192.png',
      tag: effectiveTag
    });
    return true;
  } catch {
    return false;
  }
}

export async function copyTextSafely(text) {
  if (!text) return false;
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    // Fallback cho iOS Safari / WebView cũ
  }

  try {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.setAttribute('readonly', '');
    textarea.style.position = 'fixed';
    textarea.style.top = '-9999px';
    textarea.style.left = '-9999px';
    document.body.appendChild(textarea);
    textarea.focus();
    textarea.select();
    textarea.setSelectionRange(0, textarea.value.length);
    const ok = document.execCommand('copy');
    document.body.removeChild(textarea);
    return ok;
  } catch {
    return false;
  }
}
