/* =====================================================================
 * Arena do Altar v3.5.0 — Retorno ao Topo com Progresso e Seção Ativa
 * Arquivo: ./js/retorno-padrao.js
 * Novidades v3.5.0:
 *   - Indicador sutil de seção ativa e porcentagem ao rolar abas longas
 *   - Pulso leve ao atingir 100% de rolagem (respeita prefers-reduced-motion)
 *   - Estilos leves injetados de forma segura (zero dependência externa)
 * Mantém v3.4.1:
 *   - Prioriza window.ALTAR_HOJE_NAV.goToTab('hoje')
 *   - Seletor real [data-hn-nav="hoje"] com fallbacks seguros
 *   - Oculta em modais (modal-open, hn-modal-open, is-real-exam)
 * ===================================================================== */
(function (global) {
  'use strict';

  const VERSION = '3.5.0';

  const ICON_HOME =
    '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 10.5 12 3l9 7.5"/><path d="M5 9.5V20a1 1 0 0 0 1 1h4.5v-6h3v6H18a1 1 0 0 0 1-1V9.5"/></svg>';
  const ICON_UP =
    '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 19V5"/><path d="m5 12 7-7 7 7"/></svg>';

  const TAB_LABELS = {
    hoje: 'Hoje',
    estudo: 'Estudar',
    quiz: 'Quiz',
    jogo: 'Jogos',
    prova: 'Simulado',
    erros: 'Erros',
    plano: 'Plano'
  };

  const LONG_TABS = new Set(['estudo', 'plano', 'erros', 'prova', 'quiz']);

  function injectStyles() {
    if (document.getElementById('retV35Styles')) return;
    try {
      const style = document.createElement('style');
      style.id = 'retV35Styles';
      style.textContent = `
        .ret-fab-label {
          align-self: flex-end;
          padding: 4px 9px;
          border-radius: 999px;
          background: var(--surface, #12213F);
          border: 1px solid var(--border-gold, rgba(232,192,104,0.45));
          color: var(--text, #F6F1E6);
          font-size: 0.68rem;
          font-weight: 700;
          letter-spacing: 0.02em;
          white-space: nowrap;
          box-shadow: 0 6px 16px rgba(0,0,0,0.28);
          pointer-events: none;
          opacity: 0;
          transform: translateY(4px);
          transition: opacity 0.18s ease, transform 0.18s ease, border-color 0.18s ease, color 0.18s ease;
        }
        .ret-fab-label.is-shown {
          opacity: 1;
          transform: translateY(0);
        }
        .ret-fab-label.is-complete {
          border-color: var(--ok, #34d399);
          color: var(--ok, #34d399);
        }
        @keyframes retPulseDone {
          0% { box-shadow: 0 8px 22px rgba(0,0,0,0.38), 0 0 0 0 rgba(52,211,153,0.45); }
          70% { box-shadow: 0 8px 22px rgba(0,0,0,0.38), 0 0 0 9px rgba(52,211,153,0); }
          100% { box-shadow: 0 8px 22px rgba(0,0,0,0.38), 0 0 0 0 rgba(52,211,153,0); }
        }
        .ret-fab-top.is-complete {
          animation: retPulseDone 1.6s ease-out infinite;
        }
        @media (prefers-reduced-motion: reduce) {
          .ret-fab-top.is-complete { animation: none; }
          .ret-fab-label { transition: none; }
        }
      `;
      document.head.appendChild(style);
    } catch (_) {
      // Fallback silencioso caso a CSP bloqueie style inline
    }
  }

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

  function getActiveTabId() {
    const hojeTab = document.getElementById('tab-hoje');
    if (hojeTab && !hojeTab.classList.contains('hidden')) return 'hoje';

    const ids = ['estudo', 'quiz', 'jogo', 'prova', 'erros', 'plano'];
    for (let i = 0; i < ids.length; i += 1) {
      const sec = document.getElementById(`tab-${ids[i]}`);
      if (sec && !sec.classList.contains('hidden')) return ids[i];
    }

    const activeDock = document.querySelector('#nav-dock [data-tab][aria-selected="true"]');
    return activeDock ? activeDock.dataset.tab : 'hoje';
  }

  function isOnHomeOrStudy() {
    const active = getActiveTabId();
    return active === 'hoje';
  }

  function init() {
    if (document.getElementById('retornoPadraoWrap')) return;

    injectStyles();

    const wrap = document.createElement('div');
    wrap.id = 'retornoPadraoWrap';

    const label = document.createElement('span');
    label.id = 'retFabLabel';
    label.className = 'ret-fab-label';
    label.setAttribute('aria-hidden', 'true');

    const btnHome = document.createElement('button');
    btnHome.id = 'btnRetornoEstudo';
    btnHome.type = 'button';
    btnHome.className = 'ret-fab-btn';
    btnHome.setAttribute('aria-label', 'Voltar para Hoje');
    btnHome.title = 'Voltar para Hoje';
    btnHome.innerHTML = ICON_HOME;

    const btnTop = document.createElement('button');
    btnTop.id = 'btnRetornoTopo';
    btnTop.type = 'button';
    btnTop.className = 'ret-fab-btn ret-fab-top';
    btnTop.setAttribute('aria-label', 'Voltar ao topo');
    btnTop.title = 'Voltar ao topo';
    btnTop.innerHTML = ICON_UP;

    wrap.appendChild(label);
    wrap.appendChild(btnHome);
    wrap.appendChild(btnTop);
    document.body.appendChild(wrap);

    let ticking = false;
    const updateUI = () => {
      ticking = false;
      const y = global.scrollY || document.documentElement.scrollTop || 0;
      const pct = getScrollPercent();
      const show = y > 240 && !isOverlayActive();
      const activeTab = getActiveTabId();
      const tabName = TAB_LABELS[activeTab] || 'Início';
      const isComplete = pct >= 99;
      const isLongTab = LONG_TABS.has(activeTab);

      wrap.classList.toggle('is-visible', show);
      btnTop.style.setProperty('--ret-pct', `${pct}%`);
      btnTop.classList.toggle('is-complete', show && isComplete);
      btnTop.title = isComplete ? `${tabName}: 100% — Voltar ao topo` : `${tabName}: ${pct}% — Voltar ao topo`;
      btnTop.setAttribute('aria-label', `Voltar ao topo de ${tabName} (${pct}%)`);

      btnHome.style.display = isOnHomeOrStudy() ? 'none' : 'inline-flex';

      const showLabel = show && (isLongTab || isComplete);
      label.classList.toggle('is-shown', showLabel);
      label.classList.toggle('is-complete', showLabel && isComplete);
      if (showLabel) {
        label.textContent = isComplete ? `${tabName} • 100% ✓` : `${tabName} • ${pct}%`;
      }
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

  global.RETORNO_PADRAO = { version: VERSION, init };
})(window);
