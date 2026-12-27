/* =====================================================================
 * Arena do Altar v3.4.1 — Service Worker Offline-First
 * Arquivo: ./sw.js (colocar na RAIZ do projeto, junto do index.html)
 * Atualizações v3.4.1:
 *   - Inclui ./css/correcoes-ui-v341.css
 *   - Mantém ./js/consulta-rapida.js, ./js/cola-erros.js e ./js/ui-upgrade-v34.js
 * ===================================================================== */
const SW_VERSION = 'arena-do-altar-v3.4.6';

const PRECACHE_ASSETS = [
  './',
  './index.html',
  './manifest.webmanifest',
  './icon.svg',
  './css/estilo.css',
  './css/midia.css',
  './css/hoje-nav.css',
  './css/extras-v23.css',
  './css/prova-fix-v25.css',
  './css/estudos-aparte.css',
  './css/modulos-pro.css',
  './css/ui-upgrade-v34.css',
  './css/correcoes-ui-v341.css',
  './js/utils.js',
  './js/dados-altar.js',
  './js/questoes.js',
  './js/questoes-extras.js',
  './js/data.js',
  './js/storage.js',
  './js/cloud-config.js',
  './js/auth-db.js',
  './js/textos-estudo.js',
  './js/app.js',
  './js/midia.js',
  './js/hoje-nav.js',
  './js/extras-v23.js',
  './js/prova-fix-v25.js',
  './js/estudos-aparte.js',
  './js/modulos-pro.js',
  './js/tutorial.js',
  './js/alertas-treino.js',
  './js/pwa-checklist.js',
  './js/retorno-padrao.js',
  './js/consulta-rapida.js',
  './js/cola-erros.js',
  './js/ui-upgrade-v34.js',
  './data/midia-altar.json',
  './assets/icon-192.png',
  './assets/icon-512.png',
  './assets/apple-touch-icon.png',
  './jogos/lacunas/index.html',
  './jogos/referencias/index.html',
  './modulos/banca/index.html',
  './modulos/leitura/index.html',
  './modulos/vespera/index.html'
];

function cleanCacheKey(requestOrUrl) {
  try {
    const raw = typeof requestOrUrl === 'string' ? requestOrUrl : requestOrUrl.url;
    const u = new URL(raw, self.location.origin);
    u.search = '';
    u.hash = '';
    return u.href;
  } catch (_) {
    return requestOrUrl;
  }
}

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(SW_VERSION).then(async (cache) => {
      await Promise.allSettled(
        PRECACHE_ASSETS.map(async (url) => {
          try {
            const resp = await fetch(new Request(url, { cache: 'reload' }));
            if (resp && resp.ok) {
              await cache.put(cleanCacheKey(url), resp);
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

  const cacheKey = cleanCacheKey(req);

  const isHtml =
    req.mode === 'navigate' ||
    url.pathname.endsWith('.html') ||
    url.pathname.endsWith('/');

  const isCodeOrData =
    url.pathname.endsWith('.json') ||
    url.pathname.endsWith('.webmanifest') ||
    url.pathname.endsWith('.css') ||
    url.pathname.endsWith('.js');

  if (isHtml || isCodeOrData) {
    const netReq = req.mode === 'navigate'
      ? req
      : new Request(req.url, { cache: 'no-cache' });

    event.respondWith(
      fetch(netReq)
        .then((resp) => {
          if (resp && resp.ok) {
            const copy = resp.clone();
            caches.open(SW_VERSION).then((c) => c.put(cacheKey, copy));
          }
          return resp;
        })
        .catch(() =>
          caches.match(cacheKey, { ignoreSearch: true }).then((cached) => {
            if (cached) return cached;
            if (isHtml) {
              return caches.match('./index.html', { ignoreSearch: true }).then(
                (fallback) => fallback || new Response('Offline', { status: 503, statusText: 'Offline' })
              );
            }
            return new Response('Offline', { status: 503, statusText: 'Offline' });
          })
        )
    );
    return;
  }

  event.respondWith(
    caches.match(cacheKey, { ignoreSearch: true }).then((cached) => {
      const networkFetch = fetch(req)
        .then((resp) => {
          if (resp && resp.ok) {
            const copy = resp.clone();
            caches.open(SW_VERSION).then((c) => c.put(cacheKey, copy));
          }
          return resp;
        })
        .catch(() => cached || new Response('Offline', { status: 503, statusText: 'Offline' }));
      return cached || networkFetch;
    })
  );
});
