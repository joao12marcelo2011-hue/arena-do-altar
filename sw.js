/* =====================================================================
 * Arena do Altar v1.3 — Service Worker Offline-First
 * Arquivo: ./sw.js
 * ===================================================================== */
const SW_VERSION = 'arena-do-altar-v1.3.0';
const PRECACHE_ASSETS = [
  './',
  './index.html',
  './manifest.webmanifest',
  './icon.svg',
  './css/estilo.css',
  './css/midia.css',
  './js/utils.js',
  './js/dados-altar.js',
  './js/questoes.js',
  './js/textos-estudo.js'
  './js/data.js',
  './js/storage.js',
  './js/cloud-config.js',
  './js/auth-db.js',
  './js/app.js',
  './js/midia.js',
  './data/midia-altar.json',
  './assets/icon-192.png',
  './assets/icon-512.png',
  './assets/apple-touch-icon.png'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(SW_VERSION).then(async (cache) => {
      // Promise.allSettled evita falha total caso um arquivo oscile no 3G/4G
      await Promise.allSettled(
        PRECACHE_ASSETS.map(async (url) => {
          try {
            const resp = await fetch(new Request(url, { cache: 'reload' }));
            if (resp && resp.ok) {
              await cache.put(url, resp);
            }
          } catch (_) {
            /* ignora asset temporariamente inacessível */
          }
        })
      );
    }).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys
          .filter((k) => k.startsWith('arena-do-altar-') && k !== SW_VERSION)
          .map((k) => caches.delete(k))
      )
    ).then(() => self.clients.claim())
  );
});

self.addEventListener('message', (event) => {
  if (!event.data) return;
  if (event.data.type === 'SKIP_WAITING') {
    self.skipWaiting();
  }
  if (event.data.type === 'GET_VERSION' && event.ports && event.ports[0]) {
    event.ports[0].postMessage({ version: SW_VERSION });
  }
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;

  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;

  const isHtml = req.mode === 'navigate' || url.pathname.endsWith('.html') || url.pathname.endsWith('/');
  const isJson = url.pathname.endsWith('.json');

  if (isHtml || isJson) {
    // Network-first para garantir atualizações rápidas de HTML e textos
    event.respondWith(
      fetch(req)
        .then((resp) => {
          if (resp && resp.ok) {
            const copy = resp.clone();
            caches.open(SW_VERSION).then((c) => c.put(req, copy));
          }
          return resp;
        })
        .catch(() => caches.match(req).then((r) => r || (isHtml ? caches.match('./index.html') : undefined)))
    );
    return;
  }

  // Stale-while-revalidate para CSS, JS e assets locais
  event.respondWith(
    caches.match(req).then((cached) => {
      const networkFetch = fetch(req)
        .then((resp) => {
          if (resp && resp.ok) {
            const copy = resp.clone();
            caches.open(SW_VERSION).then((c) => c.put(req, copy));
          }
          return resp;
        })
        .catch(() => cached);
      return cached || networkFetch;
    })
  );
});
