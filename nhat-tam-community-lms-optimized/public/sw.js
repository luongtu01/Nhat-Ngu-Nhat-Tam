const APP_SW_VERSION = 'Ver.sw01.100';
const CACHE_NAME = `nhat-tam-lms-${APP_SW_VERSION}`;
const ASSETS = [
  '/manifest.webmanifest',
  '/favicon.png',
  '/logo.png',
  '/icon-192.png',
  '/icon-512.png',
  '/apple-touch-icon.png'
];

self.addEventListener('install', (event) => {
  self.skipWaiting();
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => Promise.allSettled(ASSETS.map((u) => cache.add(u)))).catch(() => {})
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) =>
        Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
      )
      .then(() => self.clients.claim())
      .then(() =>
        self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then((clients) => {
          clients.forEach((client) => {
            client.postMessage({ type: 'SW_ACTIVATED', version: APP_SW_VERSION });
          });
        })
      )
  );
});

self.addEventListener('message', (event) => {
  const payload = event.data;
  if (!payload) return;

  if (payload.type === 'SKIP_WAITING') {
    self.skipWaiting();
    return;
  }

  // Hiển thị thông báo native trên màn hình iPhone (iOS 16.4+ PWA) và Android
  if (payload.type === 'SHOW_OS_NOTIFICATION') {
    const title = payload.title || 'Bạn có thông báo mới';
    const options = {
      body: payload.body || 'Mở Nhật Ngữ Nhất Tâm để xem chi tiết.',
      icon: '/icon-192.png',
      badge: '/favicon.png',
      tag: payload.tag || 'nhat-tam-noti',
      renotify: true,
      data: {
        url: payload.url || '/',
        notificationId: payload.notificationId || null,
        chatPeerId: payload.chatPeerId || null
      }
    };
    event.waitUntil(self.registration.showNotification(title, options));
  }
});

// Sẵn sàng nhận Web Push từ server (iOS 16.4+ & Android)
self.addEventListener('push', (event) => {
  let data = { title: 'Bạn có thông báo mới', body: 'Nhật Ngữ Nhất Tâm có thông báo mới.' };
  try {
    if (event.data) {
      const parsed = event.data.json();
      data = { ...data, ...parsed };
    }
  } catch {
    if (event.data) {
      data.body = event.data.text();
    }
  }
  event.waitUntil(
    self.registration.showNotification(data.title, {
      body: data.body,
      icon: '/icon-192.png',
      badge: '/favicon.png',
      tag: data.tag || 'nhat-tam-push',
      renotify: true,
      data: { url: data.url || '/' }
    })
  );
});

// Khi user bấm vào thông báo trên màn hình khóa / thanh thông báo -> mở hoặc focus lại app
self.addEventListener('notificationclick', (event) => {
  event.notification.close();
  const targetUrl = (event.notification.data && event.notification.data.url) || '/';
  event.waitUntil(
    self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then((clientList) => {
      for (const client of clientList) {
        if ('focus' in client) {
          if (event.notification.data?.chatPeerId) {
            client.postMessage({
              type: 'OPEN_CHAT_VIEW',
              chatPeerId: event.notification.data.chatPeerId
            });
          } else {
            client.postMessage({
              type: 'OPEN_NOTIFICATIONS_VIEW',
              notificationId: event.notification.data?.notificationId || null
            });
          }
          return client.focus();
        }
      }
      if (self.clients.openWindow) {
        return self.clients.openWindow(targetUrl);
      }
      return undefined;
    })
  );
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (
    req.method !== 'GET' ||
    !req.url.startsWith(self.location.origin) ||
    req.url.includes('/api/') ||
    req.url.includes('/version.json')
  ) {
    return;
  }

  // Luôn ưu tiên tải bản mới nhất từ mạng cho trang HTML (iOS PWA & Android PWA)
  if (req.mode === 'navigate' || req.destination === 'document') {
    event.respondWith(
      fetch(req, { cache: 'no-store' })
        .then((res) => {
          if (res && res.status === 200 && res.type === 'basic') {
            const clone = res.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put('/index.html', clone));
          }
          return res;
        })
        .catch(() => caches.match('/index.html'))
    );
    return;
  }

  if (req.url.includes('/assets/')) {
    event.respondWith(
      caches.match(req).then((cached) => {
        if (cached) return cached;
        return fetch(req).then((res) => {
          const contentType = (res && res.headers && res.headers.get('content-type')) || '';
          const isHtmlFallback = contentType.includes('text/html');
          if (res && res.status === 200 && res.type === 'basic' && !isHtmlFallback) {
            const clone = res.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(req, clone));
          }
          return res;
        });
      })
    );
    return;
  }

  event.respondWith(
    fetch(req)
      .then((res) => {
        if (res && res.status === 200 && res.type === 'basic') {
          const clone = res.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(req, clone));
        }
        return res;
      })
      .catch(() => caches.match(req).then((cached) => cached || caches.match('/index.html')))
  );
});
