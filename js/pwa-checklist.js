/* =====================================================================
 * Arena do Altar — Checklist de Cache Real (Diagnóstico PWA)
 * ===================================================================== */
(function () {
  'use strict';

  const ESSENTIAL_FILES = [
    './index.html',
    './css/estilo.css',
    './css/hoje-nav.css',
    './js/utils.js',
    './js/app.js',
    './js/hoje-nav.js',
    './js/tutorial.js',
    './js/questoes.js',
    './js/questoes-extras.js',
    './js/alertas-treino.js',
    './js/retorno-padrao.js',
    './modulos/vespera/index.html',
    './modulos/leitura/index.html',
    './modulos/banca/index.html',
    './jogos/lacunas/index.html',
    './jogos/referencias/index.html'
  ];

  async function renderCacheChecklist() {
    const container = document.getElementById('pwaCacheChecklist');
    if (!container) return;

    const version = (window.ALTAR_UTILS && window.ALTAR_UTILS.APP_VERSION) || 'v3.1.0';
    if (!('caches' in window)) {
      container.innerHTML = '<p style="font-size:0.84rem;opacity:0.8;">Cache API indisponível neste navegador.</p>';
      return;
    }

    try {
      const keys = await caches.keys();
      const targetKey = keys.find((k) => k.includes(version)) || keys[keys.length - 1];
      const cache = targetKey ? await caches.open(targetKey) : null;

      let okCount = 0;
      const rows = [];

      for (const path of ESSENTIAL_FILES) {
        const hit = cache ? await cache.match(path, { ignoreSearch: true }) : null;
        if (hit) okCount += 1;
        rows.push(
          `<li style="display:flex;justify-content:space-between;padding:5px 0;border-bottom:1px solid rgba(148,163,184,0.14);font-size:0.82rem;">` +
            `<span>${path}</span>` +
            `<span>${hit ? '✅ Offline' : '❌ Faltando'}</span>` +
          `</li>`
        );
      }

      container.innerHTML =
        `<div style="margin-bottom:8px;font-size:0.84rem;font-weight:700;">` +
          `Cache ativo: <code>${targetKey || 'nenhum'}</code> · ${okCount}/${ESSENTIAL_FILES.length} arquivos salvos` +
        `</div>` +
        `<ul style="list-style:none;margin:0;padding:0;">${rows.join('')}</ul>`;
    } catch (err) {
      container.innerHTML = `<p style="font-size:0.84rem;color:#f87171;">Erro ao ler cache: ${err.message}</p>`;
    }
  }

  window.ALTAR_PWA_CHECK = { refresh: renderCacheChecklist };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', renderCacheChecklist);
  } else {
    renderCacheChecklist();
  }
})();
