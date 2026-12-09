// Service Worker cho Lớp Học Thầy Thọ PWA (v1.0)
const CACHE_NAME = 'lophoc-thaytho-pwa-v4.91';
const STATIC_ASSETS = [
  './',
  './index.html',
  './manifest.json',
  './icon-192.png',
  './icon-512.png',
  './cloud-config.json',
  './og-banner.png'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(STATIC_ASSETS))
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) => {
      return Promise.all(
        keys.map((key) => {
          if (key !== CACHE_NAME) {
            return caches.delete(key);
          }
        })
      );
    })
  );
  self.clients.claim();
});

// Network-first strategy with cache fallback
self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  // Ignore Firebase realtime requests or chrome-extension
  const url = event.request.url;
  if (url.includes('firebasedatabase.app') || url.startsWith('chrome-extension:')) {
    return;
  }

  const isNav = (event.request.mode === 'navigate' || url.endsWith('.html') || url.endsWith('/'));
  const ctrl = isNav && typeof AbortController !== 'undefined' ? new AbortController() : null;
  const tmr = ctrl ? setTimeout(() => ctrl.abort(), 3000) : null;
  const reqInit = isNav ? { cache: 'no-store', signal: ctrl ? ctrl.signal : undefined } : undefined;
  event.respondWith(
    fetch(event.request, reqInit)
      .then((networkResponse) => {
        if (tmr) clearTimeout(tmr);
        if (networkResponse && networkResponse.status === 200) {
          const resClone = networkResponse.clone();
          caches.open(CACHE_NAME).then((cache) => {
            cache.put(event.request, resClone);
          });
        }
        return networkResponse;
      })
      .catch(() => {
        if (tmr) clearTimeout(tmr);
        return caches.match(event.request).then((cachedResponse) => {
          return cachedResponse || caches.match('./index.html');
        });
      })
  );
});
