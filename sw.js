// BébéSync service worker - offline app shell
const CACHE = 'bebesync-v22';
const ASSETS = [
  '.',
  'index.html',
  'manifest.webmanifest',
  'assets/batia.jpg',
  'firebase-config.js',
  'app-config.js',
  'sync.bundle.js',
  'sync-ui.js',
  'content.js',
  'export.js',
  'push.js',
  'quick.js',
  'sleep.js',
  'vitamins.js',
  'meds.js',
  'trial.js',
  'tip.js',
  'icons/logo.svg',
  'icons/logo.png',
  'icons/icon-192.png',
  'icons/icon-512.png',
  'icons/icon-maskable-512.png',
  'icons/apple-touch-icon.png'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE).then((cache) => cache.addAll(ASSETS)).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
      /* Tell every open tab a new version took over, so it reloads once and never
         keeps running old JS against new HTML. */
      .then(() => self.clients.matchAll({ type: 'window', includeUncontrolled: true }))
      .then((list) => { list.forEach((c) => c.postMessage({ type: 'bb-update', v: 21 })); })
  );
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  const u = event.request.url;
  if (u.includes('firestore.googleapis.com') || u.includes('identitytoolkit.googleapis.com') || u.includes('securetoken.googleapis.com') || u.includes('firebase')) return;
  if (u.includes('tip.json')) return;
  if (event.request.mode === 'navigate') {
    event.respondWith(fetch(event.request).then((r) => { const c = r.clone(); caches.open(CACHE).then((x) => x.put('index.html', c)); return r; }).catch(() => caches.match('index.html')));
    return;
  }
  event.respondWith(
    caches.match(event.request, { ignoreSearch: true }).then((cached) => {
      if (cached) return cached;
      return fetch(event.request).then((response) => {
        const copy = response.clone();
        if (response.ok && new URL(event.request.url).origin === location.origin) {
          caches.open(CACHE).then((cache) => cache.put(event.request, copy));
        }
        return response;
      }).catch(() => {
        if (event.request.mode === 'navigate') return caches.match('index.html');
      });
    })
  );
});

self.addEventListener('push', (event) => {
  let m = {};
  try { m = event.data ? event.data.json() : {}; } catch (e) { m = {}; }
  const title = m.title || 'BébéSync';
  event.waitUntil(self.registration.showNotification(title, {
    body: m.body || '', dir: m.dir || 'auto', lang: m.lang || '',
    icon: 'icons/icon-192.png', badge: 'icons/icon-192.png', data: { url: './' }
  }));
});

self.addEventListener('notificationclick', (event) => {
  event.notification.close();
  event.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then((list) => {
    for (const c of list) { if ('focus' in c) return c.focus(); }
    return self.clients.openWindow('./');
  }));
});
