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

// Kiểm tra chính xác phiên hiện tại đang chạy trong App đã cài lên màn hình chính (iOS PWA / Android WebAPK)
// hay đang mở bằng trình duyệt web thông thường (Chrome, Safari, Cốc Cốc, Samsung Internet...)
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

  // Trên iPhone (iOS 16.4+), Web Notifications chỉ được Apple cấp phép khi app mở từ Màn hình chính (PWA)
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

export async function showOsScreenNotification({ title = 'Bạn có thông báo mới', body = '', tag = 'nhat-tam-noti', notificationId = null, chatPeerId = null }) {
  if (typeof window === 'undefined' || !('Notification' in window)) return false;
  if (Notification.permission !== 'granted') return false;

  // Rung nhẹ trên Android nếu hỗ trợ
  try {
    if (typeof navigator !== 'undefined' && typeof navigator.vibrate === 'function') {
      navigator.vibrate([120, 60, 120]);
    }
  } catch {
    // Bỏ qua trên iOS
  }

  // Ưu tiên hiển thị qua Service Worker (bắt buộc cho cả iPhone PWA lẫn Android Chrome)
  try {
    if ('serviceWorker' in navigator) {
      const reg = await navigator.serviceWorker.ready;
      if (reg && typeof reg.showNotification === 'function') {
        await reg.showNotification(title, {
          body: body || 'Mở Nhật Ngữ Nhất Tâm để xem chi tiết.',
          icon: '/icon-192.png',
          badge: '/favicon.png',
          tag,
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
          tag,
          notificationId,
          chatPeerId
        });
        return true;
      }
    }
  } catch {
    // Chuyển sang fallback bên dưới
  }

  try {
    new Notification(title, {
      body: body || 'Mở Nhật Ngữ Nhất Tâm để xem chi tiết.',
      icon: '/icon-192.png',
      tag
    });
    return true;
  } catch {
    return false;
  }
}

// Sao chép văn bản an toàn cho cả iOS Safari / iOS WebView & Android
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
    textarea.dataset.allowSystemCopy = 'true';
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
