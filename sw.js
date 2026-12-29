// Service Worker cho Lớp Học Thọ PWA (v4.484 — Nang cap muc Sua Phieu thu sua day du moi thong tin)
const CACHE_NAME = 'lophoc-thaytho-pwa-v4.512';
const STATIC_ASSETS = [
  './giaovien.html',
  './app-main.css?v=4465',
  './code83-home.css',
  './app-tailwind.css',
  './luxury-theme.css',
  './word-template.js',
  './chem-foundation-data.js',
  './bank-module.js',
  './omr-module.js',
  './survey-module.js',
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

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  const url = event.request.url;
  // Không can thiệp Firebase / extension / API ngoài
  if (url.includes('firebasedatabase.app') || url.includes('generativelanguage.googleapis.com') || url.startsWith('chrome-extension:')) {
    return;
  }

  // Cache-first cho font/CSS/JS CDN (KaTeX, Google Fonts) -> hiển thị công thức tức thì
  const isCdnAsset = url.includes('cdn.jsdelivr.net') || url.includes('cdnjs.cloudflare.com') || url.includes('fonts.gstatic.com') || url.includes('fonts.googleapis.com');
  if (isCdnAsset) {
    event.respondWith(
      caches.match(event.request).then((cached) => {
        if (cached) return cached;
        return fetch(event.request).then((res) => {
          if (res && res.status === 200) {
            const clone = res.clone();
            caches.open(CACHE_NAME).then((c) => c.put(event.request, clone));
          }
          return res;
        }).catch(() => cached);
      })
    );
    return;
  }

  // Stale-while-revalidate cho CSS/JS/ảnh/icon cục bộ: mở ngay lập tức từ cache, cập nhật ngầm
  const isStaticAsset = /\.(css|js|png|jpg|jpeg|svg|woff2?|json)(\?|$)/i.test(url) && !url.endsWith('/sw.js');
  if (isStaticAsset) {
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

  // Điều hướng trang chính (index.html): Network-first để luôn nhận bản cập nhật bảo mật/đăng nhập mới nhất
  const isNav = event.request.mode === 'navigate' || /\.html(\?|$)/i.test(url) || url.endsWith('/');
  if (isNav) {
    event.respondWith(
      fetch(event.request, { cache: 'no-store' })
        .then((res) => {
          if (res && res.status === 200) {
            const clone = res.clone();
            caches.open(CACHE_NAME).then((c) => {
              c.put('./index.html', clone.clone());
              c.put(event.request, clone);
            });
          }
          return res;
        })
        .catch(() => caches.match(event.request).then((c) => c || caches.match('./index.html')))
    );
    return;
  }

  // Fallback Network-first
  const reqInit = isNav ? { cache: 'no-store' } : undefined;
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

});

});

});

});

});

});

});

});

});

});

});

});

});

});

});

});

});

});

});

});

});

});

});

});

});

});

});

});

});

});

});

});

});

});

});

});

});

});

});

});

});

});

});

});

});

});

});

});

});

});

});

});

});

});

});

});

});

});

});

});

});

});

});

});

});

});

});

});

});

});

});

});

});

});

});

});

});

});

});

});

});

});

});

});

});

});

});

});

});

});

});

});

});

});

});

});

});

});

});

});

});

});

});

});

});

});

});

});

});

});

});

});

});

});

});

});

});

});

});

});

});

});

});

});

});

});

});

});

});

});

});

});

});

});

});

});

});

});

});

});

});

});

});

