/* =====================================================================
 * Arena do Altar v3.4.1 — Retorno ao Topo com Progresso de Rolagem
 * Arquivo: ./js/retorno-padrao.js
 * Correções v3.4.1:
 *   - Botão de início prioriza window.ALTAR_HOJE_NAV.goToTab('hoje')
 *   - Corrige seletor real da barra inferior para [data-hn-nav="hoje"]
 *     (com fallbacks [data-hn="hoje"], [data-tab="hoje"] e #nav-dock Estudo)
 *   - Mantém body.is-real-exam, SVGs inline, rAF throttle e MutationObserver
 * ===================================================================== */
(function (global) {
  'use strict';

  const ICON_HOME =
    '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 10.5 12 3l9 7.5"/><path d="M5 9.5V20a1 1 0 0 0 1 1h4.5v-6h3v6H18a1 1 0 0 0 1-1V9.5"/></svg>';
  const ICON_UP =
    '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 19V5"/><path d="m5 12 7-7 7 7"/></svg>';

  function getScrollPercent() {
    const doc = document.documentElement;
    const scrollTop = global.scrollY || doc.scrollTop || 0;
    const max = Math.max(1, doc.scrollHeight - doc.clientHeight);
    return Math.min(100, Math.max(0, Math.round((scrollTop / max) * 100)));
  }

  function isOverlayActive() {
    const body = document.body;
    return (
      body.classList.contains('modal-open') ||
      body.classList.contains('hn-modal-open') ||
      body.classList.contains('is-real-exam') ||
      body.classList.contains('is-printing-cheat') ||
      Boolean(document.querySelector('#hnSheetBackdrop.is-open, #hnBlitzBackdrop.is-open, #hnCmdBackdrop.is-open'))
    );
  }

  function isOnHomeOrStudy() {
    const hojeTab = document.getElementById('tab-hoje');
    if (hojeTab && !hojeTab.classList.contains('hidden')) return true;
    const estudoBtn = document.querySelector('#nav-dock [data-tab="estudo"]');
    return Boolean(estudoBtn && estudoBtn.getAttribute('aria-selected') === 'true');
  }

  function init() {
    if (document.getElementById('retornoPadraoWrap')) return;

    const wrap = document.createElement('div');
    wrap.id = 'retornoPadraoWrap';

    const btnHome = document.createElement('button');
    btnHome.id = 'btnRetornoEstudo';
    btnHome.type = 'button';
    btnHome.className = 'ret-fab-btn';
    btnHome.setAttribute('aria-label', 'Voltar para o início');
    btnHome.title = 'Voltar para Hoje / Estudo';
    btnHome.innerHTML = ICON_HOME;

    const btnTop = document.createElement('button');
    btnTop.id = 'btnRetornoTopo';
    btnTop.type = 'button';
    btnTop.className = 'ret-fab-btn ret-fab-top';
    btnTop.setAttribute('aria-label', 'Voltar ao topo');
    btnTop.title = 'Voltar ao topo';
    btnTop.innerHTML = ICON_UP;

    wrap.appendChild(btnHome);
    wrap.appendChild(btnTop);
    document.body.appendChild(wrap);

    let ticking = false;
    const updateUI = () => {
      ticking = false;
      const y = global.scrollY || document.documentElement.scrollTop || 0;
      const pct = getScrollPercent();
      const show = y > 240 && !isOverlayActive();

      wrap.classList.toggle('is-visible', show);
      btnTop.style.setProperty('--ret-pct', `${pct}%`);
      btnHome.style.display = isOnHomeOrStudy() ? 'none' : 'inline-flex';
    };

    const scheduleUpdate = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(updateUI);
      }
    };

    const scrollToTop = () => {
      const reduce = global.matchMedia && global.matchMedia('(prefers-reduced-motion: reduce)').matches;
      global.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
    };

    btnTop.addEventListener('click', scrollToTop);
    btnHome.addEventListener('click', () => {
      if (global.ALTAR_HOJE_NAV && typeof global.ALTAR_HOJE_NAV.goToTab === 'function') {
        global.ALTAR_HOJE_NAV.goToTab('hoje');
      } else {
        const hnHomeBtn =
          document.querySelector('#hnBottomNav .hn-nav-btn[data-hn-nav="hoje"]') ||
          document.querySelector('#hnBottomNav .hn-nav-btn[data-hn="hoje"]') ||
          document.querySelector('#hnBottomNav [data-tab="hoje"]') ||
          document.querySelector('[data-hn-nav="hoje"]');

        if (hnHomeBtn) {
          hnHomeBtn.click();
        } else {
          const estudoBtn = document.querySelector('#nav-dock [data-tab="estudo"]');
          if (estudoBtn) estudoBtn.click();
        }
      }
      scrollToTop();
    });

    global.addEventListener('scroll', scheduleUpdate, { passive: true });
    global.addEventListener('resize', scheduleUpdate, { passive: true });
    document.addEventListener('click', () => setTimeout(scheduleUpdate, 90), { passive: true });

    if (global.MutationObserver) {
      new MutationObserver(scheduleUpdate).observe(document.body, {
        attributes: true,
        attributeFilter: ['class']
      });
    }

    updateUI();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

  global.RETORNO_PADRAO = { init };
})(window);
