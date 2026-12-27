/* =====================================================================
 * Arena do Altar — Utilitários Gerais & Versão Centralizada (v3.3.2)
 * ===================================================================== */
(function (global) {
  'use strict';

  const APP_VERSION = 'v3.3.2';
  const CACHE_NAME = `arena-do-altar-${APP_VERSION}`;
  const THEME_KEY = 'arena_do_altar_theme_v1';

  const $ = (sel, root = document) => (root ? root.querySelector(sel) : null);
  const $$ = (sel, root = document) => (root ? Array.from(root.querySelectorAll(sel)) : []);

  function escapeHtml(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function normalizeText(str) {
    return String(str ?? '')
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .toLowerCase()
      .replace(/[^a-z0-9\s]/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
  }

  function levenshtein(a, b) {
    const s = String(a || '');
    const t = String(b || '');
    const m = s.length;
    const n = t.length;
    if (!m) return n;
    if (!n) return m;
    const dp = Array.from({ length: m + 1 }, () => new Array(n + 1).fill(0));
    for (let i = 0; i <= m; i++) dp[i][0] = i;
    for (let j = 0; j <= n; j++) dp[0][j] = j;
    for (let i = 1; i <= m; i++) {
      for (let j = 1; j <= n; j++) {
        const cost = s[i - 1] === t[j - 1] ? 0 : 1;
        dp[i][j] = Math.min(dp[i - 1][j] + 1, dp[i][j - 1] + 1, dp[i - 1][j - 1] + cost);
      }
    }
    return dp[m][n];
  }

  function shuffle(arr) {
    const copy = Array.isArray(arr) ? arr.slice() : [];
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function formatTime(sec) {
    const s = Math.max(0, Math.floor(Number(sec) || 0));
    const mm = String(Math.floor(s / 60)).padStart(2, '0');
    const ss = String(s % 60).padStart(2, '0');
    return `${mm}:${ss}`;
  }

  function todayKey() {
    const d = new Date();
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${y}-${m}-${day}`;
  }

  function formatDateBR(iso) {
    if (!iso) return '—';
    const d = new Date(iso);
    if (Number.isNaN(d.getTime())) return String(iso);
    return d.toLocaleDateString('pt-BR');
  }

  function debounce(fn, wait = 160) {
    let timer = null;
    return (...args) => {
      clearTimeout(timer);
      timer = setTimeout(() => fn(...args), wait);
    };
  }

  let toastTimer = null;
  function toast(msg, ms = 2400) {
    const el = $('#toast');
    if (!el) return;
    el.textContent = String(msg ?? '');
    el.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      el.classList.remove('show');
    }, ms);
  }

  function hideToast() {
    clearTimeout(toastTimer);
    toastTimer = null;
    $('#toast')?.classList.remove('show');
  }

  function haptic(pattern = 15, enabled = true) {
    if (!enabled) return;
    try {
      if (navigator.vibrate) navigator.vibrate(pattern);
    } catch (_) { /* noop */ }
  }

  function beep(enabled = true) {
    if (!enabled) return;
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;
      const ctx = new AudioCtx();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.value = 660;
      gain.gain.value = 0.08;
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.16);
      setTimeout(() => ctx.close().catch(() => {}), 260);
    } catch (_) { /* noop */ }
  }

  function openModal(sel) {
    const el = typeof sel === 'string' ? $(sel) : sel;
    if (!el) return;
    el.classList.remove('hidden');
    document.body.classList.add('modal-open');
  }

  function closeModal(sel) {
    const el = typeof sel === 'string' ? $(sel) : sel;
    if (!el) return;
    el.classList.add('hidden');
    if (!$$('.modal-backdrop:not(.hidden)').length) {
      document.body.classList.remove('modal-open');
    }
  }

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
    APP_VERSION, CACHE_NAME, getActiveTheme, applyTheme, syncVersionElements,
    $, $$, escapeHtml, normalizeText, levenshtein, shuffle,
    formatTime, todayKey, formatDateBR, debounce, toast, hideToast,
    haptic, beep, openModal, closeModal
  };
})(window);
