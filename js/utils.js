/* =====================================================================
 * Arena do Altar — Utilitários & Versão Centralizada (v3.1.0)
 * ===================================================================== */
(function (global) {
  'use strict';

  const APP_VERSION = 'v3.1.0';
  const CACHE_NAME = `arena-do-altar-${APP_VERSION}`;
  const THEME_KEY = 'arena_do_altar_theme';

  function getActiveTheme() {
    try {
      return (
        document.documentElement.getAttribute('data-theme') ||
        localStorage.getItem(THEME_KEY) ||
        'dark'
      );
    } catch (_) {
      return 'dark';
    }
  }

  function applyTheme(theme) {
    const allowed = ['dark', 'light', 'emerald', 'oled'];
    const safe = allowed.includes(theme) ? theme : 'dark';
    document.documentElement.setAttribute('data-theme', safe);
    try {
      localStorage.setItem(THEME_KEY, safe);
    } catch (_) { /* noop */ }
    return safe;
  }

  function syncVersionElements() {
    document.querySelectorAll('[data-app-version]').forEach((el) => {
      el.textContent = APP_VERSION;
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', syncVersionElements);
  } else {
    syncVersionElements();
  }

  global.ALTAR_UTILS = {
    APP_VERSION,
    CACHE_NAME,
    getActiveTheme,
    applyTheme,
    syncVersionElements
  };
})(window);
