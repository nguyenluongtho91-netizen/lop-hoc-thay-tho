// Service Worker cho Lớp Học Thầy Thọ PWA (v1.0)
const CACHE_NAME = 'lophoc-thaytho-pwa-v4.93';
const CACHE_NAME = 'lophoc-thaytho-pwa-v4.96';
const STATIC_ASSETS = [
  './',
  './index.html',
  './app-main.css',
  './code83-home.css',
  './app-tailwind.css',
  './luxury-theme.css',
  './students-db.js',
  './word-template.js',
  './bank-module.js',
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

  const isStaticAsset = /\.(css|js)(\?|$)/i.test(url) && !url.endsWith('/sw.js');
  if (isStaticAsset) {
    // Stale-while-revalidate cho CSS/JS: mở tức thì từ cache, cập nhật ngầm
    event.respondWith(
      caches.match(event.request).then((cached) => {
        const net = fetch(event.request).then((res) => {
          if (res && res.status === 200) {
            const clone = res.clone();
            caches.open(CACHE_NAME).then((c) => c.put(event.request, clone));
          }
          return res;
        }).catch(() => cached);
        return cached || net;
      })
    );
    return;
  }

  const reqInit = (event.request.mode === 'navigate' || url.endsWith('.html') || url.endsWith('/')) ? { cache: 'no-store' } : undefined;
  event.respondWith(
    fetch(event.request, reqInit)
      .then((networkResponse) => {
        if (networkResponse && networkResponse.status === 200) {
          const resClone = networkResponse.clone();
          caches.open(CACHE_NAME).then((cache) => {
            cache.put(event.request, resClone);
          });
        }
        return networkResponse;
      })
      .catch(() => {
        return caches.match(event.request).then((cachedResponse) => {
          return cachedResponse || caches.match('./index.html') || fetch(event.request);
        });
      })
  );
});
