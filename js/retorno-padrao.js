/* =====================================================================
 * Arena do Altar — Checklist Completo PWA & Offline (v3.3.3)
 * Arquivo: ./js/pwa-checklist.js
 * ===================================================================== */
(function (global) {
  'use strict';

  const U = global.ALTAR_UTILS || {};

  function getLocalStorageKB() {
    try {
      let bytes = 0;
      for (let i = 0; i < localStorage.length; i++) {
        const k = localStorage.key(i) || '';
        const v = localStorage.getItem(k) || '';
        bytes += (k.length + v.length) * 2;
      }
      return (bytes / 1024).toFixed(1);
    } catch (_) {
      return '0.0';
    }
  }

  async function inspectCaches() {
    if (!('caches' in global)) return { activeName: null, count: 0, oldKeys: [] };
    try {
      const keys = await caches.keys();
      const altarKeys = keys.filter((k) => k.startsWith('arena-do-altar-'));
      if (!altarKeys.length) return { activeName: null, count: 0, oldKeys: [] };
      const latest = altarKeys[altarKeys.length - 1];
      const c = await caches.open(latest);
      const count = (await c.keys()).length;
      return {
        activeName: latest,
        count,
        oldKeys: altarKeys.slice(0, -1)
      };
    } catch (_) {
      return { activeName: null, count: 0, oldKeys: [] };
    }
  }

  async function runChecks() {
    const hasSw = 'serviceWorker' in navigator;
    let swActive = false;
    let swVersion = '—';

    if (hasSw) {
      try {
        const reg = await navigator.serviceWorker.getRegistration();
        swActive = Boolean(reg && (reg.active || reg.waiting));
        if (reg && reg.active && global.MessageChannel) {
          swVersion = await new Promise((resolve) => {
            const ch = new MessageChannel();
            const timer = setTimeout(() => resolve('Ativo'), 900);
            ch.port1.onmessage = (ev) => {
              clearTimeout(timer);
              resolve(ev.data && ev.data.version ? ev.data.version : 'Ativo');
            };
            reg.active.postMessage({ type: 'GET_VERSION' }, [ch.port2]);
          });
        }
      } catch (_) { /* noop */ }
    }

    const cacheInfo = await inspectCaches();
    const hasManifest = Boolean(document.querySelector('link[rel="manifest"]'));
    const isStandalone =
      (global.matchMedia && global.matchMedia('(display-mode: standalone)').matches) ||
      global.navigator.standalone === true;
    const kb = getLocalStorageKB();

    return {
      cacheInfo,
      items: [
        { label: 'Service Worker ativo', ok: swActive, info: swActive ? swVersion : 'Não registrado' },
        { label: 'Arquivos em cache offline', ok: cacheInfo.count > 0, info: cacheInfo.count ? `${cacheInfo.count} itens` : 'Vazio' },
        { label: 'Caches antigos sobrando', ok: cacheInfo.oldKeys.length === 0, info: cacheInfo.oldKeys.length ? `${cacheInfo.oldKeys.length} p/ limpar` : 'Limpo' },
        { label: 'Progresso salvo (localStorage)', ok: true, info: `${kb} KB` },
        { label: 'Manifest PWA detectado', ok: hasManifest, info: hasManifest ? 'OK' : 'Ausente' },
        { label: 'Modo de execução', ok: isStandalone, info: isStandalone ? 'App instalado' : 'Navegador' },
        { label: 'Status de rede', ok: navigator.onLine, info: navigator.onLine ? 'Online' : 'Offline' }
      ]
    };
  }

  async function cleanOldCaches() {
    const info = await inspectCaches();
    if (!info.oldKeys.length) {
      if (U.toast) U.toast('Nenhum cache antigo encontrado.');
      return;
    }
    await Promise.all(info.oldKeys.map((k) => caches.delete(k)));
    if (U.toast) U.toast(`${info.oldKeys.length} cache(s) antigo(s) removido(s)!`);
    renderChecklist();
  }

  async function renderChecklist() {
    const diagSw = document.getElementById('diagSw');
    const hostCard = diagSw ? diagSw.closest('.card') : document.getElementById('tab-plano');
    if (!hostCard) return;

    let box = document.getElementById('pwaChecklistBox');
    if (!box) {
      box = document.createElement('div');
      box.id = 'pwaChecklistBox';
      box.style.cssText = 'margin-top:12px;padding-top:10px;border-top:1px solid var(--border,rgba(255,255,255,0.12));';
      hostCard.appendChild(box);
    }

    const { items, cacheInfo } = await runChecks();
    const esc = U.escapeHtml || ((s) => String(s ?? ''));
    const rows = items
      .map(
        (it) =>
          `<li style="display:flex;justify-content:space-between;align-items:center;gap:8px;padding:6px 0;font-size:0.86rem;border-bottom:1px dashed rgba(255,255,255,0.06);">
            <span>${it.ok ? '✅' : '⚠️'} ${esc(it.label)}</span>
            <strong style="opacity:0.9;white-space:nowrap;">${esc(it.info)}</strong>
          </li>`
      )
      .join('');

    box.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:6px;">
        <span style="font-size:0.82rem;font-weight:700;opacity:0.85;">Checklist Técnico PWA</span>
        <div class="btn-row">
          <button type="button" class="btn btn-sm" id="btnPwaRecheck">Reverificar</button>
          <button type="button" class="btn btn-sm" id="btnPwaCleanOld"${cacheInfo.oldKeys.length ? '' : ' disabled'}>Limpar antigos</button>
        </div>
      </div>
      <ul style="list-style:none;margin:0;padding:0;">${rows}</ul>
    `;

    box.querySelector('#btnPwaRecheck').addEventListener('click', () => {
      if (U.haptic) U.haptic(10, true);
      renderChecklist();
    });
    box.querySelector('#btnPwaCleanOld').addEventListener('click', cleanOldCaches);
  }

  global.addEventListener('online', renderChecklist);
  global.addEventListener('offline', renderChecklist);

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => setTimeout(renderChecklist, 450));
  } else {
    setTimeout(renderChecklist, 450);
  }

  global.PWA_CHECKLIST = { atualizar: renderChecklist, limparAntigos: cleanOldCaches };
})(window);
