/* =====================================================================
 * Arena do Altar v3.0.2 — Service Worker Offline-First
 * Arquivo: ./sw.js (colocar na RAIZ do projeto, junto do index.html)
 * ===================================================================== */
const SW_VERSION = 'arena-do-altar-v3.0.2';

const PRECACHE_ASSETS = [
  './',
  './index.html',
  './manifest.webmanifest',
  './config-edicao.json',
  './icon.svg',
  './css/estilo.css',
  './css/midia.css',
  './css/hoje-nav.css',
  './css/extras-v23.css',
  './css/prova-fix-v25.css',
  './css/estudos-aparte.css',
  './js/utils.js',
  './js/config-loader.js',
  './js/estudo-loader.js',
  './js/modos-banca.js',
  './js/dados-altar.js',
  './js/questoes.js',
  './js/questoes-extras.js',
  './js/data.js',
  './js/storage.js',
  './js/cloud-config.js',
  './js/auth-db.js',
  './js/app.js',
  './js/midia.js',
  './js/hoje-nav.js',
  './js/extras-v23.js',
  './js/prova-fix-v25.js',
  './js/estudos-aparte.js',
  './data/estudo-licoes.json',
  './data/q-l01.json',
  './data/q-l02.json',
  './data/q-l03.json',
  './data/q-l04.json',
  './assets/icon-192.png',
  './assets/icon-512.png',
  './assets/apple-touch-icon.png'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(SW_VERSION)
      .then(async (cache) => {
        await Promise.allSettled(
          PRECACHE_ASSETS.map(async (url) => {
            try {
              const resp = await fetch(new Request(url, { cache: 'reload' }));
              if (resp && resp.ok && resp.type !== 'opaque') {
                await cache.put(url, resp);
              }
            } catch (_) {
              /* ignora asset temporariamente inacessível ou inexistente */
            }
          })
        );
      })
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) =>
        Promise.all(
          keys
            .filter((k) => k.startsWith('arena-do-altar-') && k !== SW_VERSION)
            .map((k) => caches.delete(k))
        )
      )
      .then(() => self.clients.claim())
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

  const isHtml =
    req.mode === 'navigate' ||
    url.pathname.endsWith('.html') ||
    url.pathname.endsWith('/');

  const isCodeOrData =
    url.pathname.endsWith('.json') ||
    url.pathname.endsWith('.css') ||
    url.pathname.endsWith('.js') ||
    url.pathname.endsWith('.webmanifest');

  const cacheKey = isHtml ? req : new Request(url.origin + url.pathname);

  const saveToCache = (response) => {
    if (!response || !response.ok || response.type === 'opaque') return;
    const copy = response.clone();
    event.waitUntil(
      caches.open(SW_VERSION).then((c) => c.put(cacheKey, copy)).catch(() => { /* noop */ })
    );
  };

  if (isHtml || isCodeOrData) {
    const netReq = req.mode === 'navigate'
      ? req
      : new Request(req.url, { cache: 'no-cache' });

    event.respondWith(
      fetch(netReq)
        .then((resp) => {
          saveToCache(resp);
          return resp;
        })
        .catch(() =>
          caches.match(cacheKey, { ignoreSearch: true, ignoreVary: true }).then((cached) => {
            if (cached) return cached;
            if (isHtml) {
              return caches.match('./index.html', { ignoreSearch: true, ignoreVary: true }).then(
                (fallback) => fallback || new Response('Offline', { status: 503, statusText: 'Offline' })
              );
            }
            return new Response('Offline', { status: 503, statusText: 'Offline' });
          })
        )
    );
    return;
  }

  // Assets estáticos (imagens, ícones, fontes): Cache-First com fallback de rede
  event.respondWith(
    caches.match(cacheKey, { ignoreSearch: true, ignoreVary: true }).then((cached) => {
      if (cached) return cached;
      return fetch(req)
        .then((resp) => {
          saveToCache(resp);
          return resp;
        })
        .catch(() => new Response('Offline', { status: 503, statusText: 'Offline' }));
    })
  );
});
