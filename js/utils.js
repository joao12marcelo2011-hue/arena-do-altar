/* =====================================================================
 * Arena do Altar — Utilitários & Versão Centralizada (v3.3.2)
 * Arquivo: ./js/utils.js (100% offline-first, zero deps, CSP-safe)
 * ===================================================================== */
(function (global) {
  'use strict';

  const APP_VERSION = 'v3.3.2';
  const CACHE_NAME = `arena-do-altar-${APP_VERSION}`;
  const THEME_KEY = 'arena_do_altar_theme';
  const ALLOWED_THEMES = ['dark', 'light', 'emerald', 'oled'];
  const THEME_META_COLOR = {
    dark: '#080E1B',
    light: '#F5EFE3',
    emerald: '#07120F',
    oled: '#000000'
  };

  /* -------------------- DOM Helpers -------------------- */
  function $(sel, root) {
    try {
      return (root || document).querySelector(sel);
    } catch (_) {
      return null;
    }
  }

  function $$(sel, root) {
    try {
      return Array.from((root || document).querySelectorAll(sel));
    } catch (_) {
      return [];
    }
  }

  /* -------------------- Segurança & Texto -------------------- */
  function esc(val) {
    return String(val ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function normText(val) {
    return String(val ?? '')
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .trim();
  }

  function norm(val) {
    return normText(val);
  }

  function uid(prefix) {
    const p = prefix ? String(prefix) : 'id';
    return `${p}_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 8)}`;
  }

  function clamp(num, min, max) {
    const n = Number(num);
    if (!Number.isFinite(n)) return min;
    return Math.min(max, Math.max(min, n));
  }

  function shuffle(arr) {
    const copy = Array.isArray(arr) ? arr.slice() : [];
    for (let i = copy.length - 1; i > 0; i -= 1) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function debounce(fn, wait) {
    let t = null;
    return function debounced(...args) {
      global.clearTimeout(t);
      t = global.setTimeout(() => fn.apply(this, args), wait || 120);
    };
  }

  /* -------------------- Datas -------------------- */
  function todayKey(d) {
    const dt = d instanceof Date ? d : new Date();
    return `${dt.getFullYear()}-${String(dt.getMonth() + 1).padStart(2, '0')}-${String(dt.getDate()).padStart(2, '0')}`;
  }

  function formatDateBR(dateOrIso) {
    const dt = dateOrIso instanceof Date ? dateOrIso : new Date(dateOrIso);
    if (Number.isNaN(dt.getTime())) return '—';
    return `${String(dt.getDate()).padStart(2, '0')}/${String(dt.getMonth() + 1).padStart(2, '0')}/${dt.getFullYear()}`;
  }

  function formatTime(sec) {
    const s = Math.max(0, Math.floor(Number(sec) || 0));
    const m = Math.floor(s / 60);
    const r = s % 60;
    return `${String(m).padStart(2, '0')}:${String(r).padStart(2, '0')}`;
  }

  /* -------------------- Storage Seguro -------------------- */
  function safeGet(key, fallback) {
    try {
      const val = global.localStorage.getItem(key);
      return val === null ? fallback : val;
    } catch (_) {
      return fallback;
    }
  }

  function safeSet(key, value) {
    try {
      global.localStorage.setItem(key, value);
      return true;
    } catch (_) {
      return false;
    }
  }

  function safeReadJSON(key, fallback) {
    const raw = safeGet(key, '');
    if (!raw) return fallback;
    try {
      const parsed = JSON.parse(raw);
      return parsed !== null && parsed !== undefined ? parsed : fallback;
    } catch (_) {
      return fallback;
    }
  }

  function safeWriteJSON(key, value) {
    try {
      return safeSet(key, JSON.stringify(value));
    } catch (_) {
      return false;
    }
  }

  /* -------------------- Toast -------------------- */
  let toastTimer = null;

  function toast(msg, ms) {
    const el = $('#toast');
    if (!el) return;
    el.textContent = String(msg ?? '');
    el.classList.add('show');
    global.clearTimeout(toastTimer);
    toastTimer = global.setTimeout(() => {
      el.classList.remove('show');
    }, Number(ms) || 2400);
  }

  function hideToast() {
    global.clearTimeout(toastTimer);
    const el = $('#toast');
    if (el) el.classList.remove('show');
  }

  /* -------------------- Tema & Versão -------------------- */
  function getActiveTheme() {
    try {
      const current =
        document.documentElement.getAttribute('data-theme') ||
        (document.body && document.body.getAttribute('data-theme')) ||
        safeGet(THEME_KEY, 'dark') ||
        'dark';
      return ALLOWED_THEMES.includes(current) ? current : 'dark';
    } catch (_) {
      return 'dark';
    }
  }

  function applyTheme(theme) {
    const safe = ALLOWED_THEMES.includes(theme) ? theme : 'dark';
    document.documentElement.setAttribute('data-theme', safe);
    if (document.body) {
      document.body.setAttribute('data-theme', safe);
    }
    safeSet(THEME_KEY, safe);

    const meta = $('#metaThemeColor') || $('meta[name="theme-color"]');
    if (meta && THEME_META_COLOR[safe]) {
      meta.setAttribute('content', THEME_META_COLOR[safe]);
    }

    const sel = $('#themeSelect');
    if (sel && sel.value !== safe) {
      sel.value = safe;
    }
    return safe;
  }

  function syncVersionElements() {
    $$('[data-app-version]').forEach((el) => {
      el.textContent = APP_VERSION;
    });
  }

  /* -------------------- Inicialização -------------------- */
  function boot() {
    syncVersionElements();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot, { once: true });
  } else {
    boot();
  }

  global.ALTAR_UTILS = {
    APP_VERSION,
    CACHE_NAME,
    $,
    $$,
    esc,
    norm,
    normText,
    uid,
    clamp,
    shuffle,
    debounce,
    todayKey,
    formatDateBR,
    formatTime,
    safeGet,
    safeSet,
    safeReadJSON,
    safeWriteJSON,
    toast,
    hideToast,
    getActiveTheme,
    applyTheme,
    syncVersionElements
  };
})(window);
