/* =====================================================================
 * Arena do Altar — Botão de Retorno Padronizado (Módulos & Jogos)
 * Preserva o tema ativo (dark | light | emerald | oled)
 * ===================================================================== */
(function () {
  'use strict';

  const THEME_KEY = 'arena_do_altar_theme';
  const ALLOWED = ['dark', 'light', 'emerald', 'oled'];

  function resolveTheme() {
    try {
      const urlTheme = new URLSearchParams(window.location.search).get('tema');
      if (urlTheme && ALLOWED.includes(urlTheme)) {
        localStorage.setItem(THEME_KEY, urlTheme);
        return urlTheme;
      }
      const saved = localStorage.getItem(THEME_KEY);
      if (saved && ALLOWED.includes(saved)) return saved;
    } catch (_) { /* noop */ }
    return document.documentElement.getAttribute('data-theme') || 'dark';
  }

  function injectBackBar() {
    const theme = resolveTheme();
    document.documentElement.setAttribute('data-theme', theme);

    if (document.getElementById('altarBackBar')) return;

    const bar = document.createElement('div');
    bar.id = 'altarBackBar';
    bar.style.cssText =
      'position:sticky;top:0;z-index:900;display:flex;align-items:center;justify-content:space-between;' +
      'padding:10px 14px;background:var(--surface,#0f172a);border-bottom:1px solid rgba(148,163,184,0.22);';

    const btn = document.createElement('a');
    btn.href = `../../index.html?tema=${encodeURIComponent(theme)}#hoje`;
    btn.setAttribute('aria-label', 'Voltar para a tela Hoje');
    btn.textContent = '← Voltar para Hoje';
    btn.style.cssText =
      'display:inline-flex;align-items:center;gap:6px;padding:7px 13px;border-radius:999px;' +
      'background:rgba(234,179,8,0.14);border:1px solid var(--gold,#eab308);color:var(--text,#f8fafc);' +
      'font-size:0.84rem;font-weight:700;text-decoration:none;';

    const badge = document.createElement('span');
    badge.textContent = (window.ALTAR_UTILS && window.ALTAR_UTILS.APP_VERSION) || 'v3.1.0';
    badge.style.cssText = 'font-size:0.72rem;opacity:0.65;color:var(--text,#f8fafc);';

    bar.appendChild(btn);
    bar.appendChild(badge);
    document.body.prepend(bar);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', injectBackBar);
  } else {
    injectBackBar();
  }
})();
