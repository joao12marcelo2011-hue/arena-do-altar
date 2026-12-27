/* =====================================================================
   Arena do Altar v/* =====================================================================
   Arena do Altar v3.0.3 — Hoje Editorial Pro + Motor Adaptativo
   Arquivo: ./js/hoje-nav.js (100% offline-first, CSP-safe, zero deps)
   Compatível com: index.html v2.9.3+, css/hoje-nav.css v2.9.2+,
                   safira (dark), pergaminho (light), esmeralda, ônix (oled)
   Inclui:
     - Roteamento unificado (Hoje + 5 abas + deep-links por hash)
     - Cabeçalho dinâmico do módulo ativo (#hnAtlasHeader) + atlas-non-licoes
     - Dashboard Editorial "Hoje": anel de meta, trilha de níveis, ofensiva
       backup-safe, streak recorde, heatmap de 28 dias e plano express de 5 min
     - Motor Adaptativo (SmartCoach): detecta lição mais fraca, erros ativos,
       cards SRS vencidos e simulado salvo para montar a melhor próxima ação
     - Busca Rápida / Command Palette (Ctrl+K / Cmd+K) com filtro sem acentos
     - Duelo Relâmpago Pro (30s / 60s / 90s com combo, vidas, filtros e revisão)
     - Flashcards Limpos v3 (botão revelar, linha SRS e swipe touch / teclas)
     - Nota rápida de véspera + banner inteligente de backup + áudio WebAudio
     - API pública em window.ALTAR_HOJE_NAV
   ===================================================================== */
(function () {
  'use strict';

  if (window.__ALTAR_HOJE_NAV_V3_BOOTED__) return;

  const U = window.ALTAR_UTILS;
  const D = window.ALTAR_DATA;
  const S = window.ALTAR_STORAGE;
  if (!U || !D || !S) return;

  window.__ALTAR_HOJE_NAV_V3_BOOTED__ = true;

  /* ==================== CONSTANTES & CHAVES ==================== */
  const VERSION = '3.0.3';

  // Chaves preservadas da v2.9.2 (compatibilidade total com progresso existente)
  const DAYS_KEY = 'arena_do_altar_days_v1';
  const BLITZ_BEST_KEY = 'arena_do_altar_blitz_best_v1';
  const DUEL_BEST_KEY = 'arena_do_altar_duel_best_v1';
  const EP_DONE_KEY = 'arena_do_altar_ep_done_v1';

  // Chaves aditivas da v3.0.0 (isoladas, nunca interferem no backup legado)
  const V3_PREFS_KEY = 'arena_do_altar_hn_v3_prefs';
  const V3_SESSIONS_KEY = 'arena_do_altar_hn_v3_sessions';
  const V3_PINS_KEY = 'arena_do_altar_hn_v3_pins';
  const V3_NOTE_KEY = 'arena_do_altar_hn_v3_note';
  const V3_BACKUP_KEY = 'arena_do_altar_hn_v3_backup_meta';
  const V3_BLITZ_MODES_KEY = 'arena_do_altar_hn_v3_blitz_modes';

  const MAIN_STORAGE_KEY = 'arena_do_altar_v1';
  const RING_RADIUS = 38;
  const RING_CIRC = 2 * Math.PI * RING_RADIUS;
  const ORIGINAL_TABS = ['estudo', 'quiz', 'jogo', 'prova', 'erros', 'plano'];
  const WEEK_LETTERS = ['D', 'S', 'T', 'Q', 'Q', 'S', 'S'];
  const BACKUP_WARN_DAYS = 7;
  const BACKUP_MIN_ANSWERS = 10;
  const MAX_SESSION_LOGS = 60;
  const MAX_PINS = 4;

  const LEVEL_TRAIL = [
    { name: 'Átrio', minLvl: 1, label: 'Nív. 1+' },
    { name: 'Altar', minLvl: 3, label: 'Nív. 3+' },
    { name: 'Santo Lugar', minLvl: 6, label: 'Nív. 6+' },
    { name: 'Santos', minLvl: 10, label: 'Nív. 10+' }
  ];

  const THEMES = [
    { id: 'dark', label: 'Safira', full: 'Safira & Ouro', meta: '#080E1B' },
    { id: 'light', label: 'Pergaminho', full: 'Pergaminho Claro', meta: '#F5EFE3' },
    { id: 'emerald', label: 'Esmeralda', full: 'Esmeralda & Ouro', meta: '#07120F' },
    { id: 'oled', label: 'Ônix', full: 'Ônix OLED', meta: '#000000' }
  ];

  const DAILY_VERSES = [
    {
      text: '“Santos sereis, porque eu, o Senhor, vosso Deus, sou santo.”',
      ref: 'Levítico 19.2',
      tip: 'Tema central de santidade prática em Levítico.'
    },
    {
      text: '“O fogo arderá continuamente sobre o altar; não se apagará.”',
      ref: 'Levítico 6.13',
      tip: 'Constância no culto: base simbólica da vida de oração.'
    },
    {
      text: '“Mas para vós que temeis o meu nome nascerá o sol da justiça e salvação trará debaixo das suas asas.”',
      ref: 'Malaquias 4.2',
      tip: 'Promessa messiânica de encerramento do Antigo Testamento.'
    },
    {
      text: '“Trazei todos os dízimos à casa do tesouro, para que haja mantimento na minha casa.”',
      ref: 'Malaquias 3.10',
      tip: 'Fidelidade material vinculada à confiança no Senhor.'
    },
    {
      text: '“Porque eu, o Senhor, não mudo; por isso, vós, ó filhos de Jacó, não sois consumidos.”',
      ref: 'Malaquias 3.6',
      tip: 'Imutabilidade de Deus como garantia da aliança.'
    },
    {
      text: '“O filho honra o pai, e o servo, o seu senhor; se eu sou pai, onde está a minha honra?”',
      ref: 'Malaquias 1.6',
      tip: 'Repreensão aos sacerdotes por ofertas defeituosas.'
    },
    {
      text: '“Eu sou o Senhor, que vos faço subir da terra do Egito, para que eu seja vosso Deus.”',
      ref: 'Levítico 11.45',
      tip: 'A libertação precede e fundamenta a chamada à santificação.'
    },
    {
      text: '“Guardai os meus estatutos e cumpri-os. Eu sou o Senhor, que vos santifico.”',
      ref: 'Levítico 20.8',
      tip: 'A santificação vem de Deus e se expressa na obediência.'
    },
    {
      text: '“Porque a vida da carne está no sangue, pelo que vo-lo tenho dado sobre o altar, para fazer expiação.”',
      ref: 'Levítico 17.11',
      tip: 'Texto-chave sobre o princípio bíblico da expiação.'
    },
    {
      text: '“Porque naquele dia se fará expiação por vós, para purificar-vos; e sereis purificados de todos os vossos pecados.”',
      ref: 'Levítico 16.30',
      tip: 'Contexto de Yom Kippur (Dia da Expiação).'
    },
    {
      text: '“E andarei no meio de vós, e eu vos serei por Deus, e vós me sereis por povo.”',
      ref: 'Levítico 26.12',
      tip: 'Clímax da aliança: a presença de Deus no meio do povo.'
    },
    {
      text: '“Ninguém seja infiel para com a mulher da sua mocidade.”',
      ref: 'Malaquias 2.15',
      tip: 'Fidelidade conjugal e sacralidade da família na Lição 03.'
    },
    {
      text: '“Então, aqueles que temem ao Senhor falaram cada um com o seu companheiro.”',
      ref: 'Malaquias 3.16',
      tip: 'O remanescente fiel registrado no memorial diante de Deus.'
    },
    {
      text: '“E converterá o coração dos pais aos filhos e o coração dos filhos a seus pais.”',
      ref: 'Malaquias 4.6',
      tip: 'Restauração familiar antes do dia grande e terrível do Senhor.'
    },
    {
      text: '“Serei santificado naqueles que se cheguem a mim, e serei glorificado diante de todo o povo.”',
      ref: 'Levítico 10.3',
      tip: 'Reverência no culto após o episódio de Nadabe e Abiú.'
    },
    {
      text: '“Não profanareis o meu santo nome, para que eu seja santificado no meio dos filhos de Israel.”',
      ref: 'Levítico 22.32',
      tip: 'Zelo pela honra do nome divino nas ofertas.'
    }
  ];

  const ICONS = {
    home: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 10.5 12 3l9 7.5"/><path d="M5 9.5V20a1 1 0 0 0 1 1h4.5v-6h3v6H18a1 1 0 0 0 1-1V9.5"/></svg>',
    book: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>',
    fileText: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6M8 13h8M8 17h6"/></svg>',
    quiz: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><circle cx="12" cy="17" r=".6" fill="currentColor"/></svg>',
    prova: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="13" r="8"/><path d="M12 9v4l2.5 2.5M9 2h6M12 2v3"/></svg>',
    more: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="4" y="4" width="6.5" height="6.5" rx="1.6"/><rect x="13.5" y="4" width="6.5" height="6.5" rx="1.6"/><rect x="4" y="13.5" width="6.5" height="6.5" rx="1.6"/><rect x="13.5" y="13.5" width="6.5" height="6.5" rx="1.6"/></svg>',
    alert: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 9v4M12 17h.01"/><path d="M10.29 3.86 1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/></svg>',
    game: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="2" y="6" width="20" height="12" rx="4"/><path d="M6 12h4M8 10v4"/><circle cx="15.5" cy="10.5" r=".7" fill="currentColor"/><circle cx="18" cy="13" r=".7" fill="currentColor"/></svg>',
    calendar: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18M9 16l2 2 4-4"/></svg>',
    headphones: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 14v-2a9 9 0 0 1 18 0v2"/><rect x="3" y="14" width="4" height="6" rx="1.5"/><rect x="17" y="14" width="4" height="6" rx="1.5"/></svg>',
    layers: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m12 3 9 4.5-9 4.5-9-4.5Z"/><path d="m3 12 9 4.5 9-4.5"/><path d="m3 16.5 9 4.5 9-4.5"/></svg>',
    spark: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3v4M12 17v4M3 12h4M17 12h4M5.6 5.6l2.8 2.8M15.6 15.6l2.8 2.8M18.4 5.6l-2.8 2.8M8.4 15.6l-2.8 2.8"/></svg>',
    scale: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3v18M5 7h14"/><path d="m5 7-3 7h6Z"/><path d="m19 7-3 7h6Z"/></svg>',
    clock: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>',
    type: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7V4h16v3M9 20h6M12 4v16"/></svg>',
    users: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="9" cy="8" r="3.5"/><path d="M2 20c0-3.5 3-6 7-6s7 2.5 7 6"/><path d="M16 5a3 3 0 0 1 0 6M22 20c0-2.8-1.8-5-4.5-5.7"/></svg>',
    user: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="8" r="4"/><path d="M4 20c0-4 3.6-7 8-7s8 3 8 7"/></svg>',
    bolt: '<svg viewBox="0 0 24 24" aria-hidden="true"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>',
    flame: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 22c4 0 7-2.8 7-7 0-3-2-5.5-3.5-7.5C14.4 6 13.5 4.2 13 2c-2.5 2-4 4.7-4 7 0 .8.1 1.5.3 2.1A4.3 4.3 0 0 1 7 8c-1.3 1.7-2 4.1-2 7 0 4.2 3 7 7 7Z"/></svg>',
    star: '<svg viewBox="0 0 24 24" aria-hidden="true"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>',
    timer: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="13" r="8"/><path d="M12 9v4l2 2M10 2h4"/></svg>',
    search: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>',
    pin: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 17v5M5 17h14v-1.8a2 2 0 0 0-.8-1.6L16 12V6a1 1 0 0 1 1-1V3H7v2a1 1 0 0 1 1 1v6l-2.2 1.6a2 2 0 0 0-.8 1.6V17Z"/></svg>',
    note: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20h9M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4 12.5-12.5Z"/></svg>',
    trophy: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 9H4a2 2 0 0 1-2-2V5h4M18 9h2a2 2 0 0 0 2-2V5h-4"/><path d="M6 5h12v5a6 6 0 0 1-12 0V5Z"/><path d="M12 16v4M8 20h8"/></svg>',
    shield: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3 4 6v6c0 5 3.5 8.5 8 10 4.5-1.5 8-5 8-10V6l-8-3Z"/><path d="m9 12 2 2 4-4"/></svg>',
    refresh: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 12a9 9 0 0 1 15.3-6.4L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-15.3 6.4L3 16"/><path d="M8 16H3v5"/></svg>',
    share: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="M8.6 13.5 15.4 17.5M15.4 6.5 8.6 10.5"/></svg>',
    close: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M18 6 6 18M6 6l12 12"/></svg>',
    check: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg>',
    compass: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><polygon points="16 8 14 14 8 16 10 10 16 8"/></svg>'
  };

  const STUDY_ITEMS = [
    { atlas: 'licoes', title: 'Lições (01–04)', sub: 'Resumo, alertas de banca e leitura', icon: 'book', tone: '' },
    { atlas: 'midia', title: 'Textos & Áudio TTS', sub: 'Leitura guiada por voz offline', icon: 'headphones', tone: 'is-teal' },
    { atlas: 'estudos-aparte', title: 'Estudos à parte', sub: '4 módulos complementares das lições 01–04', icon: 'fileText', tone: 'is-teal' },
    { atlas: 'altar', title: 'Altar & Ofertas', sub: 'Diagrama do Tabernáculo e tabela', icon: 'layers', tone: '' },
    { atlas: 'tipologia', title: 'Tipologia em Cristo', sub: 'Animais e elementos de Manjares', icon: 'spark', tone: '' },
    { atlas: 'adoracao', title: '6×4 Adoração (L2×L4)', sub: 'Comparação Levítico × Malaquias', icon: 'scale', tone: 'is-teal' },
    { atlas: 'timeline', title: 'Linha do Tempo', sub: 'Levítico e período pós-exílio', icon: 'clock', tone: 'is-teal' },
    { atlas: 'glossario', title: 'Glossário (Heb/Gr)', sub: 'Wayyiqra, Olah, Malakhyah…', icon: 'type', tone: '' },
    { atlas: 'autores', title: 'Autores & Refs', sub: 'Comentaristas citados na apostila', icon: 'users', tone: '' },
    { atlas: 'alertas', title: 'Alertas de Banca', sub: 'Pegadinhas e conferências', icon: 'alert', tone: 'is-bad' }
  ];

  const BLITZ_MODES = [
    { id: 'sprint', label: 'Sprint 30s', seconds: 30, lives: 0, desc: 'Tiro curto de véspera' },
    { id: 'classic', label: 'Clássico 60s', seconds: 60, lives: 0, desc: 'Recorde oficial 60s' },
    { id: 'survival', label: 'Arena 90s', seconds: 90, lives: 3, desc: '3 vidas + combo ×3' }
  ];

  /* ==================== ESTADO INTERNO ==================== */
  let ignoringObserver = false;
  let rafQueued = false;
  let lastMoreBadgeVal = null;
  let lastAtlasHeaderKey = '';
  let verseOffset = 0;
  let heatmapOpen = false;
  let noteOpen = false;
  let currentTab = 'hoje';

  // Referências de DOM reutilizadas
  let homeSection = null;
  let bottomNav = null;
  let sheetBackdrop = null;
  let sheetPanel = null;
  let sheetTitle = null;
  let sheetList = null;
  let sheetPrefs = null;
  let atlasHeader = null;
  let blitzBackdrop = null;
  let cmdBackdrop = null;
  let lastFocusedEl = null;

  // Observers e timers
  let atlasClassObs = null;
  let atlasHostObs = null;
  let fcCardObs = null;
  let quizSyncTimer = null;
  let blitzInterval = null;
  let lastSyncedAnswered = -1;
  let lastSyncedToday = -1;
  const observedAtlasPanes = new WeakSet();

  // Estado do Duelo Relâmpago Pro
  const blitzState = {
    active: false,
    mode: 'classic',
    lesson: 'all',
    trapsOnly: false,
    pool: [],
    index: 0,
    score: 0,
    hits: 0,
    total: 0,
    combo: 0,
    maxCombo: 0,
    lives: 0,
    timeLeft: 60,
    maxTime: 60,
    locked: false,
    missed: [],
    startedAt: 0
  };

  // Estado do Command Palette
  const cmdState = {
    open: false,
    query: '',
    items: [],
    activeIndex: 0
  };

  /* ==================== UTILITÁRIOS SEGUROS ==================== */
  const $ = (sel, root) => (typeof U.$ === 'function' ? U.$(sel, root) : (root || document).querySelector(sel));
  const $$ = (sel, root) => (typeof U.$$ === 'function' ? U.$$(sel, root) : Array.from((root || document).querySelectorAll(sel)));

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

  function clamp(num, min, max) {
    const n = Number(num);
    if (!Number.isFinite(n)) return min;
    return Math.min(max, Math.max(min, n));
  }

  function safeStorageGet(key, fallback) {
    try {
      const val = window.localStorage.getItem(key);
      return val === null ? fallback : val;
    } catch (_) {
      return fallback;
    }
  }

  function safeStorageSet(key, value) {
    try {
      window.localStorage.setItem(key, value);
      return true;
    } catch (_) {
      return false;
    }
  }

  function safeReadJSON(key, fallback) {
    const raw = safeStorageGet(key, '');
    if (!raw) return fallback;
    try {
      const parsed = JSON.parse(raw);
      return parsed !== null && parsed !== undefined ? parsed : fallback;
    } catch (_) {
      return fallback;
    }
  }

  function safeWriteJSON(key, data) {
    try {
      return safeStorageSet(key, JSON.stringify(data));
    } catch (_) {
      return false;
    }
  }

  function dateKeyFromDate(d) {
    const dt = d instanceof Date ? d : new Date();
    return `${dt.getFullYear()}-${String(dt.getMonth() + 1).padStart(2, '0')}-${String(dt.getDate()).padStart(2, '0')}`;
  }

  function parseDateKey(key) {
    const parts = String(key || '').split('-').map(Number);
    if (parts.length !== 3 || parts.some((n) => !Number.isFinite(n))) return null;
    return new Date(parts[0], parts[1] - 1, parts[2]);
  }

  function daysBetween(dateA, dateB) {
    const a = new Date(dateA.getFullYear(), dateA.getMonth(), dateA.getDate()).getTime();
    const b = new Date(dateB.getFullYear(), dateB.getMonth(), dateB.getDate()).getTime();
    return Math.round((b - a) / 86400000);
  }

  function getGreeting() {
    const h = new Date().getHours();
    return h < 12 ? 'Bom dia' : h < 18 ? 'Boa tarde' : 'Boa noite';
  }

  function getDailyVerse() {
    const now = new Date();
    const dayOfYear = Math.floor((now - new Date(now.getFullYear(), 0, 0)) / 86400000);
    const idx = Math.abs(dayOfYear + verseOffset) % DAILY_VERSES.length;
    return DAILY_VERSES[idx];
  }

  function formatDuration(sec) {
    const s = Math.max(0, Math.floor(sec));
    const m = Math.floor(s / 60);
    const r = s % 60;
    return `${String(m).padStart(2, '0')}:${String(r).padStart(2, '0')}`;
  }

  function formatShortBrDate(iso) {
    const d = iso instanceof Date ? iso : new Date(iso);
    if (Number.isNaN(d.getTime())) return '—';
    return `${String(d.getDate()).padStart(2, '0')}/${String(d.getMonth() + 1).padStart(2, '0')}`;
  }

  function showToast(msg, ms) {
    if (typeof U.toast === 'function') U.toast(msg, ms || 2200);
  }

  function hideToast() {
    if (typeof U.hideToast === 'function') U.hideToast();
    else $('#toast')?.classList.remove('show');
  }

  function shuffleArray(arr) {
    const copy = arr.slice();
    for (let i = copy.length - 1; i > 0; i -= 1) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function isEditableTarget(target) {
    if (!target || !target.tagName) return false;
    const tag = target.tagName.toLowerCase();
    return tag === 'input' || tag === 'textarea' || tag === 'select' || Boolean(target.isContentEditable);
  }

  function debounce(fn, wait) {
    let t = null;
    return function debounced(...args) {
      window.clearTimeout(t);
      t = window.setTimeout(() => fn.apply(this, args), wait);
    };
  }

  /* ==================== FEEDBACK SONORO & HÁPTICO (OFFLINE) ==================== */
  let audioCtx = null;

  function playTone(kind) {
    const soundEl = $('#prefSound');
    if (soundEl && !soundEl.checked) return;
    try {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (!Ctx) return;
      if (!audioCtx) audioCtx = new Ctx();
      if (audioCtx.state === 'suspended') audioCtx.resume().catch(() => {});

      const now = audioCtx.currentTime;
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.connect(gain);
      gain.connect(audioCtx.destination);

      if (kind === 'hit') {
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(523.25, now);
        osc.frequency.exponentialRampToValueAtTime(783.99, now + 0.09);
        gain.gain.setValueAtTime(0.06, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.16);
        osc.start(now);
        osc.stop(now + 0.17);
      } else if (kind === 'miss') {
        osc.type = 'sine';
        osc.frequency.setValueAtTime(220, now);
        osc.frequency.exponentialRampToValueAtTime(145, now + 0.15);
        gain.gain.setValueAtTime(0.065, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.2);
        osc.start(now);
        osc.stop(now + 0.21);
      } else if (kind === 'combo') {
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(587.33, now);
        osc.frequency.setValueAtTime(739.99, now + 0.06);
        osc.frequency.setValueAtTime(987.77, now + 0.12);
        gain.gain.setValueAtTime(0.06, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.26);
        osc.start(now);
        osc.stop(now + 0.27);
      } else if (kind === 'finish') {
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(523.25, now);
        osc.frequency.setValueAtTime(659.25, now + 0.09);
        osc.frequency.setValueAtTime(783.99, now + 0.18);
        osc.frequency.setValueAtTime(1046.5, now + 0.28);
        gain.gain.setValueAtTime(0.06, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.45);
        osc.start(now);
        osc.stop(now + 0.46);
      }
    } catch (_) {
      // Dispositivo sem suporte ou autoplay bloqueado
    }
  }

  function vibrate(pattern) {
    const vibEl = $('#prefVibrate');
    if (vibEl && !vibEl.checked) return;
    try {
      if (typeof navigator.vibrate === 'function') navigator.vibrate(pattern);
    } catch (_) {}
  }

  /* ==================== ESTILOS COMPLEMENTARES V3 (CSP-SAFE) ==================== */
  function injectEnhancedStyles() {
    if ($('#hnV3Styles')) return;
    const style = document.createElement('style');
    style.id = 'hnV3Styles';
    style.textContent = `
      /* Arena do Altar — Extensões Visuais v3.0 (herda tokens dos 4 temas) */
      .hn-v3-row { display: flex; align-items: center; gap: 8px; flex-wrap: wrap; }
      .hn-v3-search-btn {
        display: flex; align-items: center; justify-content: space-between; gap: 10px;
        width: 100%; padding: 10px 13px; border-radius: var(--radius-md);
        background: var(--surface); border: 1px solid var(--border);
        color: var(--muted); font-size: 0.82rem; font-weight: 600;
        cursor: pointer; transition: border-color 0.15s var(--ease), background 0.15s var(--ease);
      }
      .hn-v3-search-btn:hover { background: var(--surface-2); border-color: var(--border-gold); color: var(--text); }
      .hn-v3-search-left { display: inline-flex; align-items: center; gap: 8px; min-width: 0; }
      .hn-v3-search-left svg { width: 15px; height: 15px; stroke: currentColor; fill: none; stroke-width: 2.2; flex-shrink: 0; }
      .hn-v3-kbd {
        padding: 2px 7px; border-radius: 6px; font-family: var(--font-mono);
        font-size: 0.68rem; font-weight: 700; color: var(--muted);
        background: var(--surface-2); border: 1px solid var(--border-strong);
      }
      /* Plano express de 5 minutos */
      .hn-v3-card {
        display: flex; flex-direction: column; gap: 9px;
        padding: 13px 14px; border-radius: var(--radius-lg);
        background: var(--surface); border: 1px solid var(--border);
        box-shadow: var(--shadow-sm), var(--surface-rim);
      }
      .hn-v3-card-head { display: flex; align-items: center; justify-content: space-between; gap: 8px; }
      .hn-v3-card-kicker {
        font-size: 0.66rem; font-weight: 800; letter-spacing: 0.085em;
        text-transform: uppercase; color: var(--gold-bright);
      }
      .hn-v3-card-title { font-family: var(--font-display); font-size: 1rem; color: var(--text); }
      .hn-v3-express { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 7px; }
      @media (max-width: 580px) { .hn-v3-express { grid-template-columns: 1fr; } }
      .hn-v3-step {
        display: flex; flex-direction: column; gap: 3px; text-align: left;
        padding: 10px 11px; border-radius: var(--radius-md);
        background: var(--surface-2); border: 1px solid var(--border);
        cursor: pointer; transition: border-color 0.15s var(--ease), transform 0.12s var(--ease);
      }
      .hn-v3-step:hover { border-color: var(--border-gold); background: var(--surface-hover); }
      .hn-v3-step:active { transform: scale(0.98); }
      .hn-v3-step.is-done { border-color: var(--ok-border); background: var(--ok-bg); }
      .hn-v3-step-top { display: flex; align-items: center; justify-content: space-between; gap: 6px; font-size: 0.66rem; font-weight: 800; color: var(--gold-bright); text-transform: uppercase; }
      .hn-v3-step.is-done .hn-v3-step-top { color: var(--ok); }
      .hn-v3-step strong { font-size: 0.83rem; color: var(--text); line-height: 1.25; }
      .hn-v3-step span { font-size: 0.72rem; color: var(--muted); line-height: 1.25; }
      /* Heatmap de 28 dias */
      .hn-v3-heatmap { display: grid; grid-template-columns: repeat(7, minmax(0, 1fr)); gap: 5px; margin-top: 6px; }
      .hn-v3-heat-cell {
        aspect-ratio: 1 / 1; min-height: 28px; border-radius: 7px;
        display: flex; align-items: center; justify-content: center;
        font-size: 0.66rem; font-weight: 700; font-variant-numeric: tabular-nums;
        background: var(--surface-2); border: 1px solid var(--border); color: var(--muted);
      }
      .hn-v3-heat-cell.lv-1 { background: var(--gold-bg); border-color: var(--border-gold); color: var(--gold-bright); }
      .hn-v3-heat-cell.lv-2 { background: var(--gold-bg-strong); border-color: var(--gold); color: var(--gold-bright); }
      .hn-v3-heat-cell.lv-3 { background: var(--ok-bg); border-color: var(--ok-border); color: var(--ok); }
      .hn-v3-heat-cell.lv-4 { background: var(--ok); border-color: var(--ok); color: var(--ok-ink); }
      .hn-v3-heat-cell.is-today { box-shadow: 0 0 0 2px var(--gold-bright); }
      .hn-v3-stats-row { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 7px; }
      .hn-v3-mini-stat {
        padding: 8px 9px; border-radius: var(--radius-sm);
        background: var(--surface-2); border: 1px solid var(--border);
        display: flex; flex-direction: column; gap: 2px;
      }
      .hn-v3-mini-stat span { font-size: 0.66rem; text-transform: uppercase; font-weight: 700; color: var(--muted); }
      .hn-v3-mini-stat strong { font-size: 0.96rem; font-variant-numeric: tabular-nums; color: var(--text); }
      /* Módulos fixados */
      .hn-v3-pins { display: flex; flex-wrap: wrap; gap: 6px; }
      .hn-v3-pin-chip {
        display: inline-flex; align-items: center; gap: 6px; padding: 6px 11px;
        border-radius: var(--radius-pill); background: var(--surface-2);
        border: 1px solid var(--border-gold); color: var(--gold-bright);
        font-size: 0.76rem; font-weight: 700; cursor: pointer;
      }
      .hn-v3-pin-chip:hover { background: var(--gold-bg-strong); }
      .hn-v3-pin-btn {
        display: inline-flex; align-items: center; justify-content: center;
        min-width: 34px; min-height: 34px; padding: 0 8px; border-radius: var(--radius-sm);
        background: var(--surface); border: 1px solid var(--border-strong); color: var(--muted);
        cursor: pointer; transition: color 0.14s ease, border-color 0.14s ease, background 0.14s ease;
      }
      .hn-v3-pin-btn.is-pinned { background: var(--gold-bg-strong); border-color: var(--border-gold); color: var(--gold-bright); }
      .hn-v3-pin-btn svg, .hn-atlas-head-actions .btn svg { width: 15px; height: 15px; stroke: currentColor; fill: none; stroke-width: 2.2; stroke-linecap: round; stroke-linejoin: round; display: block; }
      .hn-v3-card-title, .hn-goal-info h1 { margin: 0; }
      .hn-goal-info h1 { font-family: var(--font-display); font-size: clamp(1.18rem, 3.8vw, 1.42rem); line-height: 1.18; color: var(--text); }
      body.hn-modal-open { overflow: hidden; }
      /* Nota de véspera */
      .hn-v3-note-ta {
        width: 100%; min-height: 82px; resize: vertical; padding: 9px 11px;
        border-radius: var(--radius-sm); border: 1px solid var(--border-strong);
        background: var(--surface-2); color: var(--text); font: inherit; font-size: 0.84rem;
        line-height: 1.45;
      }
      .hn-v3-note-ta:focus { outline: none; border-color: var(--gold-bright); }
      /* Modal Duelo Relâmpago Pro */
      .hn-v3-modal-backdrop {
        position: fixed; inset: 0; z-index: 95;
        display: flex; align-items: center; justify-content: center; padding: 14px;
        background: var(--backdrop); backdrop-filter: blur(8px) saturate(135%);
        -webkit-backdrop-filter: blur(8px) saturate(135%);
        opacity: 0; pointer-events: none; transition: opacity 0.2s var(--ease);
      }
      .hn-v3-modal-backdrop.is-open { opacity: 1; pointer-events: auto; }
      .hn-v3-modal {
        width: min(100%, 560px); max-height: 90dvh; overflow-y: auto;
        background: var(--surface); color: var(--text);
        border: 1px solid var(--border-strong); border-radius: var(--radius-xl);
        padding: 16px; box-shadow: var(--shadow-lg), var(--surface-rim);
        transform: translateY(12px) scale(0.985); transition: transform 0.2s var(--ease);
      }
      .hn-v3-modal-backdrop.is-open .hn-v3-modal { transform: translateY(0) scale(1); }
      .hn-v3-blitz-modes { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 7px; margin: 10px 0; }
      .hn-v3-mode-card {
        display: flex; flex-direction: column; gap: 2px; padding: 9px 10px;
        border-radius: var(--radius-md); background: var(--surface-2); border: 1px solid var(--border);
        text-align: left; cursor: pointer;
      }
      .hn-v3-mode-card.is-active { background: var(--gold-bg-strong); border-color: var(--border-gold); }
      .hn-v3-mode-card strong { font-size: 0.82rem; color: var(--text); }
      .hn-v3-mode-card span { font-size: 0.68rem; color: var(--muted); }
      .hn-v3-blitz-hud { display: flex; align-items: center; justify-content: space-between; gap: 8px; flex-wrap: wrap; }
      .hn-v3-combo { color: var(--gold-bright); font-weight: 800; font-size: 0.82rem; }
      .hn-v3-lives { color: var(--bad); font-weight: 800; letter-spacing: 0.08em; }
      .hn-v3-miss-list { display: flex; flex-direction: column; gap: 7px; margin-top: 10px; max-height: 220px; overflow-y: auto; }
      .hn-v3-miss-item { padding: 8px 10px; border-radius: var(--radius-sm); background: var(--surface-2); border: 1px solid var(--border); font-size: 0.79rem; line-height: 1.38; }
      .hn-v3-miss-item strong { display: block; color: var(--text); margin-bottom: 2px; }
      .hn-v3-miss-item span { color: var(--ok); }
      /* Command Palette */
      .hn-v3-cmd-input {
        width: 100%; padding: 11px 13px; border-radius: var(--radius-md);
        background: var(--surface-2); border: 1px solid var(--border-gold);
        color: var(--text); font: inherit; font-size: 0.92rem; margin-bottom: 10px;
      }
      .hn-v3-cmd-input:focus { outline: none; box-shadow: 0 0 0 2px var(--gold-ring); }
      .hn-v3-cmd-list { display: flex; flex-direction: column; gap: 5px; max-height: 54dvh; overflow-y: auto; }
      .hn-v3-cmd-item {
        display: flex; align-items: center; justify-content: space-between; gap: 10px;
        width: 100%; padding: 9px 11px; border-radius: var(--radius-sm);
        background: var(--surface-2); border: 1px solid var(--border);
        text-align: left; cursor: pointer;
      }
      .hn-v3-cmd-item.is-active, .hn-v3-cmd-item:hover { background: var(--gold-bg); border-color: var(--border-gold); }
      .hn-v3-cmd-item strong { display: block; font-size: 0.86rem; color: var(--text); }
      .hn-v3-cmd-item span { display: block; font-size: 0.73rem; color: var(--muted); }
      .hn-v3-cmd-tag {
        flex-shrink: 0; font-size: 0.65rem; font-weight: 800; text-transform: uppercase;
        padding: 3px 7px; border-radius: var(--radius-pill);
        background: var(--surface); border: 1px solid var(--border-strong); color: var(--muted);
      }
      .hn-v3-sheet-item-wrap { display: flex; align-items: stretch; gap: 5px; }
      .hn-v3-sheet-item-wrap > .hn-sheet-item { flex: 1 1 auto; min-width: 0; }
      .hn-v3-verse-foot { display: flex; align-items: center; justify-content: space-between; gap: 8px; flex-wrap: wrap; }
      .hn-v3-verse-tip { font-size: 0.74rem; color: var(--muted); line-height: 1.3; }
      .hn-v3-inline-btn {
        background: transparent; border: 1px solid var(--border-strong); color: var(--text-soft);
        border-radius: var(--radius-pill); padding: 4px 10px; font-size: 0.71rem; font-weight: 700;
        cursor: pointer; transition: border-color 0.14s ease, color 0.14s ease;
      }
      .hn-v3-inline-btn:hover { border-color: var(--border-gold); color: var(--gold-bright); }
      @media (prefers-reduced-motion: reduce) {
        .hn-home.is-entering > *, .hn-v3-modal, .hn-sheet, .hn-ring-fill { animation: none !important; transition: none !important; }
      }
      @media print {
        #hnBlitzBackdrop, #hnCmdBackdrop { display: none !important; }
      }
    `;
    document.head.appendChild(style);
  }

  /* ==================== PONTE DE ESTADO & ARMAZENAMENTO ==================== */
  function readAppState() {
    let raw = null;
    try {
      if (typeof S.load === 'function') raw = S.load();
      else if (typeof S.getState === 'function') raw = S.getState();
      else if (S.state && typeof S.state === 'object') raw = S.state;
    } catch (_) {}
    if (!raw || typeof raw !== 'object') raw = safeReadJSON(MAIN_STORAGE_KEY, {});
    return raw && typeof raw === 'object' ? raw : {};
  }

  function getPrefs() {
    const p = safeReadJSON(V3_PREFS_KEY, {});
    return {
      lastTab: typeof p.lastTab === 'string' ? p.lastTab : 'hoje',
      heatmapOpen: Boolean(p.heatmapOpen),
      noteOpen: Boolean(p.noteOpen)
    };
  }

  function savePrefs(patch) {
    const next = Object.assign(getPrefs(), patch || {});
    safeWriteJSON(V3_PREFS_KEY, next);
    return next;
  }

  function getPins() {
    const list = safeReadJSON(V3_PINS_KEY, []);
    const valid = new Set(STUDY_ITEMS.map((i) => i.atlas));
    if (!Array.isArray(list)) return [];
    return list.filter((id) => valid.has(id)).slice(0, MAX_PINS);
  }

  function togglePin(atlasId) {
    const norm = normalizeAtlasId(atlasId);
    const pins = getPins();
    const idx = pins.indexOf(norm);
    let added = false;
    if (idx >= 0) {
      pins.splice(idx, 1);
    } else {
      if (pins.length >= MAX_PINS) pins.shift();
      pins.push(norm);
      added = true;
    }
    safeWriteJSON(V3_PINS_KEY, pins);
    showToast(added ? 'Módulo fixado na aba Hoje.' : 'Módulo removido dos fixados.');
    return added;
  }

  function readDaysMap() {
    const map = safeReadJSON(DAYS_KEY, {});
    return map && typeof map === 'object' && !Array.isArray(map) ? map : {};
  }

  function writeDaysMap(map) {
    // Mantém até os últimos 120 dias para manter o localStorage leve
    const keys = Object.keys(map).sort();
    if (keys.length > 120) {
      keys.slice(0, keys.length - 120).forEach((k) => delete map[k]);
    }
    safeWriteJSON(DAYS_KEY, map);
  }

  function recordDayActivity(deltaCount, state) {
    if (!Number.isFinite(deltaCount) || deltaCount <= 0) return;
    const map = readDaysMap();
    const today = dateKeyFromDate(new Date());
    const goal = getDailyGoal(state);
    const prev = Math.max(0, Number(map[today]) || 0);
    map[today] = prev + Math.round(deltaCount);
    writeDaysMap(map);
    if (prev < goal && map[today] >= goal) {
      showToast(`Meta diária atingida (${goal}/${goal})! Glória!`);
      playTone('finish');
      vibrate([30, 40, 60]);
    }
  }

  function syncActivityFromState(state) {
    const totalAnswered = getTotalAnswered(state);
    const todayVal = getTodayProgress(state);
    const todayKey = dateKeyFromDate(new Date());
    const map = readDaysMap();

    // Sincroniza valor diário sem sobrescrever para baixo (backup-safe).
    if (todayVal > (Number(map[todayKey]) || 0)) {
      map[todayKey] = todayVal;
      writeDaysMap(map);
    } else if (lastSyncedAnswered >= 0 && totalAnswered > lastSyncedAnswered) {
      const diff = totalAnswered - lastSyncedAnswered;
      if (diff > 0 && diff <= 50 && todayVal <= lastSyncedToday) recordDayActivity(diff, state);
    }
    lastSyncedAnswered = totalAnswered;
    lastSyncedToday = todayVal;
  }

  function clearActivityHistory() {
    safeWriteJSON(DAYS_KEY, {});
    lastSyncedAnswered = getTotalAnswered(readAppState());
    lastSyncedToday = 0;
    scheduleRefresh();
  }

  function getSessionLogs() {
    const list = safeReadJSON(V3_SESSIONS_KEY, []);
    return Array.isArray(list) ? list : [];
  }

  function logSession(entry) {
    const logs = getSessionLogs();
    logs.unshift({
      ts: Date.now(),
      kind: String(entry.kind || 'blitz'),
      score: Number(entry.score) || 0,
      hits: Number(entry.hits) || 0,
      total: Number(entry.total) || 0,
      sec: Number(entry.sec) || 0
    });
    safeWriteJSON(V3_SESSIONS_KEY, logs.slice(0, MAX_SESSION_LOGS));
  }

  function getBackupMeta() {
    const m = safeReadJSON(V3_BACKUP_KEY, {});
    let lastAt = Number(m.lastAt) || 0;
    if (!lastAt && typeof S.getDaysSinceBackup === 'function') {
      try {
        const rawDays = S.getDaysSinceBackup(readAppState());
        const days = Number(rawDays);
        if (rawDays !== null && rawDays !== undefined && rawDays !== '' && Number.isFinite(days) && days >= 0) {
          lastAt = Date.now() - days * 86400000;
        }
      } catch (_) {}
    }
    return { lastAt };
  }

  function markBackupDone() {
    safeWriteJSON(V3_BACKUP_KEY, { lastAt: Date.now() });
    showToast('Backup registrado! Aviso de segurança atualizado.');
    scheduleRefresh();
  }

  function getDailyGoal(state) {
    const sel = $('#dailyGoalSelect');
    const fromDom = sel ? Number(sel.value) : 0;
    const fromState = Number(state?.dailyGoal ?? state?.prefs?.dailyGoal ?? state?.goal) || 0;
    return clamp(fromState || fromDom || 10, 5, 200);
  }

  function getTodayProgress(state) {
    const todayKey = dateKeyFromDate(new Date());
    const fromDays = Number(readDaysMap()[todayKey]) || 0;
    const stateTodayDate = state?.todayDate || state?.daily?.date || state?.lastDay || '';
    const stateTodayCount = stateTodayDate === todayKey
      ? Number(state?.todayCount ?? state?.dailyCount ?? state?.daily?.count) || 0
      : 0;
    const kpiText = $('#kpiGoal')?.textContent || '';
    const match = kpiText.match(/(\d+)\s*\/\s*(\d+)/);
    const fromKpi = match ? Number(match[1]) : 0;
    return Math.max(fromDays, stateTodayCount, fromKpi, 0);
  }

  function getTotalAnswered(state) {
    if (Number.isFinite(Number(state?.totalAnswered))) return Number(state.totalAnswered);
    if (Number.isFinite(Number(state?.answered))) return Number(state.answered);
    const ok = Number(state?.correct ?? state?.totalCorrect ?? 0) || 0;
    const bad = Number(state?.wrong ?? state?.totalWrong ?? 0) || 0;
    if (ok + bad > 0) return ok + bad;
    const cs = state?.chapterStats || state?.byChapter || {};
    return Object.values(cs).reduce((acc, item) => {
      if (!item || typeof item !== 'object') return acc;
      return acc + (Number(item.total ?? item.answered ?? ((Number(item.ok || item.correct) || 0) + (Number(item.wrong) || 0))) || 0);
    }, 0);
  }

  function getActiveErrorsCount(state) {
    const errs = state?.errors || state?.wrongIds || state?.errorNotebook || [];
    if (Array.isArray(errs)) return errs.length;
    if (errs && typeof errs === 'object') return Object.keys(errs).length;
    const chipTxt = $('#errBadge')?.textContent || '';
    const parsed = parseInt(chipTxt, 10);
    return Number.isFinite(parsed) ? parsed : 0;
  }

  function getRecoveredErrorsCount(state) {
    if (Number.isFinite(Number(state?.recoveredErrors))) return Number(state.recoveredErrors);
    const hist = state?.resolvedErrors || state?.recovered || [];
    if (Array.isArray(hist)) return hist.length;
    if (hist && typeof hist === 'object') return Object.keys(hist).length;
    return 0;
  }

  function getDueSrsCount(state) {
    const chipText = $('#fcDueChip')?.textContent || '';
    const fromChip = parseInt(chipText, 10);
    if (Number.isFinite(fromChip) && fromChip >= 0) return fromChip;

    const primarySrs = state?.srs;
    const alternateSrs = state?.flashcards;
    const hasEntries = (value) => value && typeof value === 'object' && Object.keys(value).length > 0;
    const srs = hasEntries(primarySrs) ? primarySrs : (hasEntries(alternateSrs) ? alternateSrs : (primarySrs || alternateSrs || {}));
    const now = Date.now();
    const todayKey = dateKeyFromDate(new Date());

    const dueTime = (value) => {
      if (value instanceof Date) return value.getTime();
      if (typeof value === 'number' && Number.isFinite(value)) {
        // Aceita timestamps em segundos ou milissegundos.
        return value > 0 && value < 1e12 ? value * 1000 : value;
      }
      if (typeof value === 'string') {
        const trimmed = value.trim();
        if (!trimmed) return 0;
        if (/^\d{4}-\d{2}-\d{2}$/.test(trimmed)) {
          // O SRS legado considera o card vencido durante todo o dia indicado.
          return trimmed <= todayKey ? 1 : Number.POSITIVE_INFINITY;
        }
        const numeric = Number(trimmed);
        if (Number.isFinite(numeric)) return numeric > 0 && numeric < 1e12 ? numeric * 1000 : numeric;
        const parsed = Date.parse(trimmed);
        return Number.isFinite(parsed) ? parsed : 0;
      }
      return 0;
    };

    const isDue = (entry) => {
      // No formato antigo, um card sem registro ou sem due entrava na fila de revisão.
      if (entry === undefined || entry === null) return true;
      const rawDue = entry && typeof entry === 'object'
        ? (entry.due ?? entry.nextReview ?? entry.nextAt)
        : entry;
      if (rawDue === undefined || rawDue === null || rawDue === '' || rawDue === 0 || rawDue === false) return true;
      const due = dueTime(rawDue);
      return due > 0 && due <= now;
    };

    const fastCards = Array.isArray(D.FLASHCARDS) ? D.FLASHCARDS : [];
    const quizCards = Array.isArray(D.QUESTIONS) ? D.QUESTIONS : [];
    if (fastCards.length || quizCards.length) {
      const fastDue = fastCards.filter((card) => isDue(srs[card.id])).length;
      const quizDue = quizCards.filter((question) => isDue(srs[`QFC_${question.id}`])).length;
      return fastDue + quizDue;
    }

    return Object.values(srs).filter(isDue).length;
  }

  function getXpAndLevel(state) {
    const xpFromDom = parseInt($('#xpLabel')?.textContent || '', 10);
    const lvlFromDom = parseInt($('#xpLevel')?.textContent || '', 10);
    const xp = Math.max(0, Number(state?.xp) || (Number.isFinite(xpFromDom) ? xpFromDom : 0));
    let official = null;
    try {
      if (typeof S.getLevelInfo === 'function') official = S.getLevelInfo(xp);
    } catch (_) {}
    const level = Math.max(1, Number(official?.level) || Number(state?.level) || (Number.isFinite(lvlFromDom) ? lvlFromDom : Math.floor(xp / 100) + 1));
    const rank = String(official?.rank || state?.rank || $('#xpRank')?.textContent || 'Iniciante do Altar').trim();
    const officialPct = Number(official?.pct);
    const xpInLevel = Number.isFinite(officialPct) ? clamp(officialPct, 0, 100) : (xp % 100);
    const pctToNext = clamp(xpInLevel, 0, 100);
    return { xp, level, rank, xpInLevel, pctToNext };
  }

  function computeStreaks(goal) {
    const map = readDaysMap();
    const today = new Date();
    const todayKey = dateKeyFromDate(today);

    // Sequência atual (backup-safe: tolera se o usuário ainda não respondeu hoje mas respondeu ontem)
    let current = 0;
    const cursor = new Date(today.getFullYear(), today.getMonth(), today.getDate());
    if ((Number(map[todayKey]) || 0) <= 0) cursor.setDate(cursor.getDate() - 1);
    while (true) {
      const k = dateKeyFromDate(cursor);
      if ((Number(map[k]) || 0) > 0) {
        current += 1;
        cursor.setDate(cursor.getDate() - 1);
      } else {
        break;
      }
    }

    // Melhor sequência histórica registrada no mapa local
    const activeKeys = Object.keys(map).filter((k) => (Number(map[k]) || 0) > 0).sort();
    let best = 0;
    let run = 0;
    let prevDate = null;
    activeKeys.forEach((k) => {
      const d = parseDateKey(k);
      if (!d) return;
      if (prevDate && daysBetween(prevDate, d) === 1) run += 1;
      else run = 1;
      if (run > best) best = run;
      prevDate = d;
    });

    const goalHits = activeKeys.filter((k) => (Number(map[k]) || 0) >= goal).length;
    return { current, best: Math.max(best, current), goalHits, totalDays: activeKeys.length };
  }

  function getLast7Days(goal) {
    const map = readDaysMap();
    const today = new Date();
    const out = [];
    for (let i = 6; i >= 0; i -= 1) {
      const d = new Date(today.getFullYear(), today.getMonth(), today.getDate() - i);
      const key = dateKeyFromDate(d);
      const count = Math.max(0, Number(map[key]) || 0);
      out.push({
        key,
        letter: WEEK_LETTERS[d.getDay()],
        dayNum: d.getDate(),
        count,
        isToday: i === 0,
        isActive: count > 0,
        isHit: count >= goal
      });
    }
    return out;
  }

  function getLast28Days(goal) {
    const map = readDaysMap();
    const today = new Date();
    const out = [];
    for (let i = 27; i >= 0; i -= 1) {
      const d = new Date(today.getFullYear(), today.getMonth(), today.getDate() - i);
      const key = dateKeyFromDate(d);
      const count = Math.max(0, Number(map[key]) || 0);
      let lvl = 0;
      if (count >= goal) lvl = 4;
      else if (count >= Math.ceil(goal * 0.6)) lvl = 3;
      else if (count >= Math.ceil(goal * 0.25)) lvl = 2;
      else if (count > 0) lvl = 1;
      out.push({ key, dayNum: d.getDate(), count, lvl, isToday: i === 0 });
    }
    return out;
  }

  function getEpDoneStats() {
    try {
      const raw = safeReadJSON(EP_DONE_KEY, []);
      const doneSet = new Set(Array.isArray(raw) ? raw.map(String) : []);
      const list = window.ALTAR_ESTUDOS_APARTE?.getList?.() || D.ESTUDOS_PARTE || [];
      const total = Array.isArray(list) && list.length ? list.length : 4;
      const count = Array.isArray(list) && list.length
        ? list.filter((m) => doneSet.has(String(m.id))).length
        : Math.min(total, doneSet.size);
      return { count, total };
    } catch (_) {
      return { count: 0, total: 4 };
    }
  }

  function getLessonsInfo(state) {
    const lessons = Array.isArray(D.LESSONS) && D.LESSONS.length
      ? D.LESSONS
      : [
          { id: 'L1', title: 'Lição 01 — Adoração e serviço ao Senhor' },
          { id: 'L2', title: 'Lição 02 — A beleza e a glória do culto' },
          { id: 'L3', title: 'Lição 03 — Sacralidade da família' },
          { id: 'L4', title: 'Lição 04 — Verdadeira adoração (Malaquias)' }
        ];
    const readSet = new Set((state?.readLessons || []).map(String));
    const cs = state?.chapterStats || state?.byChapter || {};

    return lessons.map((l, idx) => {
      const id = String(l.id || `L${idx + 1}`);
      const title = String(l.title || l.name || `Lição 0${idx + 1}`);
      const bucket = cs[id] || cs[String(idx + 1)] || {};
      const ok = Number(bucket.ok ?? bucket.correct ?? 0) || 0;
      const total = Number(bucket.total ?? bucket.answered ?? (ok + (Number(bucket.wrong) || 0))) || 0;
      const acc = total > 0 ? Math.round((ok / total) * 100) : null;
      const read = readSet.has(id) || readSet.has(String(idx + 1));
      const readiness = acc !== null ? Math.round(acc * 0.75 + (read ? 25 : 0)) : (read ? 30 : 0);
      return { id, title, read, ok, total, acc, readiness };
    });
  }

  function getExamCountdown(state) {
    const raw = state?.examDate || state?.prefs?.examDate || $('#examDateInput')?.value || '';
    if (!raw) return null;
    const d = parseDateKey(raw);
    if (!d) return null;
    const days = daysBetween(new Date(), d);
    return { raw, date: d, days };
  }

  function getFavoritesCount(state) {
    const favs = state?.favorites || state?.favs || state?.starred || [];
    if (Array.isArray(favs)) return favs.length;
    if (favs && typeof favs === 'object') return Object.keys(favs).length;
    return 0;
  }

  function getBlitzBest(modeId) {
    if (modeId === 'classic' || !modeId) {
      const localBest = Math.max(
        Number(safeStorageGet(BLITZ_BEST_KEY, '0')) || 0,
        Number(safeStorageGet(DUEL_BEST_KEY, '0')) || 0
      );
      let extrasBest = 0;
      try {
        if (typeof window.ALTAR_EXTRAS?.getDuelBest === 'function') {
          extrasBest = Number(window.ALTAR_EXTRAS.getDuelBest()) || 0;
        }
      } catch (_) {}
      return Math.max(0, localBest, extrasBest);
    }
    const map = safeReadJSON(V3_BLITZ_MODES_KEY, {});
    return Number(map[modeId]) || 0;
  }

  function setBlitzBest(modeId, score) {
    const val = Math.max(0, Math.round(Number(score) || 0));
    if (modeId === 'classic' || !modeId) {
      const prev = getBlitzBest('classic');
      if (val > prev) {
        safeStorageSet(BLITZ_BEST_KEY, String(val));
        safeStorageSet(DUEL_BEST_KEY, String(Math.max(val, Number(safeStorageGet(DUEL_BEST_KEY, '0')) || 0)));
        return true;
      }
      // Harmoniza as chaves antigas sem reduzir nenhum recorde existente.
      const legacy = Math.max(val, prev, Number(safeStorageGet(DUEL_BEST_KEY, '0')) || 0);
      safeStorageSet(BLITZ_BEST_KEY, String(legacy));
      safeStorageSet(DUEL_BEST_KEY, String(legacy));
      return false;
    }
    const map = safeReadJSON(V3_BLITZ_MODES_KEY, {});
    const prev = Number(map[modeId]) || 0;
    if (val > prev) {
      map[modeId] = val;
      safeWriteJSON(V3_BLITZ_MODES_KEY, map);
      return true;
    }
    return false;
  }

  function normalizeQuestionPool(lessonFilter, trapsOnly) {
    const rawSources = [
      window.ALTAR_QUESTIONS,
      D.QUESTIONS,
      D.questions,
      D.QUIZ,
      window.QUESTOES,
      window.QUESTOES_EXTRAS
    ];
    let combined = [];
    rawSources.forEach((src) => {
      if (Array.isArray(src) && src.length) combined = combined.concat(src);
    });

    // Deduplica por id ou enunciado normalizado
    const seen = new Set();
    const out = [];
    combined.forEach((q) => {
      if (!q || typeof q !== 'object') return;
      const text = String(q.question || q.text || q.enunciado || q.prompt || q.q || '').trim();
      const rawOpts = q.options || q.opts || q.alternativas || [];
      if (!text || !Array.isArray(rawOpts) || rawOpts.length < 2) return;
      const type = String(q.type || 'ME').toUpperCase();
      if (type === 'MS') return; // Duelo Relâmpago usa apenas resposta única para agilidade

      const lesson = String(q.chapter || q.lesson || q.ch || q.licao || '').trim().toUpperCase();
      if (lessonFilter && lessonFilter !== 'all') {
        const needle = lessonFilter.replace('L0', 'L').toUpperCase();
        if (!lesson.replace('L0', 'L').includes(needle)) return;
      }
      const isTrap = Boolean(q.trap || q.isTrap || q.pegadinha || (q.tags && String(q.tags).toLowerCase().includes('pegadinha')));
      if (trapsOnly && !isTrap) return;

      const key = String(q.id || normText(text));
      if (seen.has(key)) return;
      seen.add(key);

      let correctIdx = -1;
      if (typeof q.answer === 'number') correctIdx = q.answer;
      else if (typeof q.correct === 'number') correctIdx = q.correct;
      else if (typeof q.ans === 'number') correctIdx = q.ans;
      else if (typeof q.gabarito === 'number') correctIdx = q.gabarito;
      else if (typeof q.answer === 'string' && /^[a-d]$/i.test(q.answer)) {
        correctIdx = q.answer.toUpperCase().charCodeAt(0) - 65;
      }
      if (correctIdx < 0 || correctIdx >= rawOpts.length) return;

      out.push({
        id: key,
        text,
        options: rawOpts.map((o) => String(typeof o === 'object' && o !== null ? (o.text || o.label || '') : o)),
        correctIdx,
        lesson: lesson || 'Geral',
        explain: String(q.explanation || q.explain || q.feedback || q.comentario || '').trim(),
        isTrap
      });
    });
    return out;
  }

  /* ==================== MOTOR ADAPTATIVO (SmartCoach) ==================== */
  function buildCoachSummary(state) {
    const goal = getDailyGoal(state);
    const today = getTodayProgress(state);
    const remaining = Math.max(0, goal - today);
    const errors = getActiveErrorsCount(state);
    const recovered = getRecoveredErrorsCount(state);
    const dueSrs = getDueSrsCount(state);
    const favs = getFavoritesCount(state);
    const lessons = getLessonsInfo(state);
    const ep = getEpDoneStats();
    const xp = getXpAndLevel(state);
    const streaks = computeStreaks(goal);
    const countdown = getExamCountdown(state);
    const backup = getBackupMeta();
    const totalAnswered = getTotalAnswered(state);

    const readCount = lessons.filter((l) => l.read).length;
    let avgReadiness = lessons.length
      ? Math.round(lessons.reduce((a, b) => a + b.readiness, 0) / lessons.length)
      : 0;
    try {
      const officialReadiness = typeof S.getReadiness === 'function'
        ? Number(S.getReadiness(state, lessons.length, (D.SCHEDULE_ITEMS || []).length))
        : NaN;
      if (Number.isFinite(officialReadiness)) avgReadiness = clamp(Math.round(officialReadiness), 0, 100);
    } catch (_) {}

    // Identifica lição prioritária (menor prontidão com questões ou não lida)
    const sortedWeak = lessons.slice().sort((a, b) => {
      if (a.total > 0 && b.total > 0) return (a.acc ?? 0) - (b.acc ?? 0);
      if (a.total > 0 && b.total === 0) return (a.acc ?? 0) < 75 ? -1 : 1;
      if (b.total > 0 && a.total === 0) return (b.acc ?? 0) < 75 ? 1 : -1;
      if (a.read !== b.read) return a.read ? 1 : -1;
      return 0;
    });
    const weakest = sortedWeak[0] || lessons[0];

    const resumeVisible = Boolean($('#btnResumeExam') && !$('#btnResumeExam').classList.contains('hidden'));
    const backupDays = backup.lastAt ? Math.floor((Date.now() - backup.lastAt) / 86400000) : 999;
    const needsBackup = (totalAnswered >= BACKUP_MIN_ANSWERS || readCount >= 1) && backupDays >= BACKUP_WARN_DAYS;

    let cta;
    if (resumeVisible) {
      cta = {
        action: 'resume-exam',
        title: 'Retomar simulado salvo',
        sub: 'Sua prova cronometrada está pausada esperando você'
      };
    } else if (errors >= 3) {
      cta = {
        action: 'errors',
        title: `Revisar ${errors} erros prioritários`,
        sub: 'Recuperar erros é o jeito mais rápido de subir a nota'
      };
    } else if (dueSrs >= 5) {
      cta = {
        action: 'flash',
        title: `Revisar ${dueSrs} flashcards pendentes`,
        sub: 'Repetição espaçada rápida para fixar termos e datas'
      };
    } else if (remaining > 0) {
      const targetName = weakest ? weakest.id : 'Geral';
      cta = {
        action: 'quiz-weak',
        lesson: weakest?.id || 'all',
        title: `Faltam ${remaining} ${remaining === 1 ? 'questão' : 'questões'} para a meta`,
        sub: weakest && weakest.acc !== null
          ? `Foco sugerido: ${targetName} (${weakest.acc}% de acerto)`
          : `Recomendação: praticar ${targetName} agora`
      };
    } else if (readCount < lessons.length) {
      const nextUnread = lessons.find((l) => !l.read) || lessons[0];
      cta = {
        action: 'licoes',
        title: `Ler ${nextUnread.id} e avançar na prontidão`,
        sub: `${readCount}/${lessons.length} lições marcadas como lidas`
      };
    } else {
      cta = {
        action: 'blitz',
        title: 'Jogar Duelo Relâmpago (60s)',
        sub: `Meta batida! Recorde atual: ${getBlitzBest('classic')} pts`
      };
    }

    // Plano Express de 5 minutos (3 micro-ações clicáveis)
    const expressSteps = [
      {
        id: 'read',
        time: '2 min',
        title: readCount < lessons.length ? `Revisar ${weakest?.id || 'L1'}` : 'Estudos à parte',
        sub: readCount < lessons.length ? 'Destaque os alertas de banca' : `${ep.count}/${ep.total} concluídos`,
        done: readCount >= lessons.length && ep.count >= ep.total,
        action: readCount < lessons.length ? 'licoes' : 'estudos-aparte'
      },
      {
        id: 'quiz',
        time: '2 min',
        title: errors > 0 ? `Treinar ${errors} ${errors === 1 ? 'erro' : 'erros'}` : 'Duelo Sprint 30s',
        sub: errors > 0 ? 'Zere seu caderno ativo' : `Recorde: ${getBlitzBest('sprint')} pts`,
        done: remaining === 0 && errors === 0,
        action: errors > 0 ? 'errors' : 'blitz-sprint'
      },
      {
        id: 'srs',
        time: '1 min',
        title: dueSrs > 0 ? `${dueSrs} cards p/ hoje` : 'Fixar com flashcards',
        sub: dueSrs > 0 ? 'Revisão espaçada relâmpago' : 'Fila em dia hoje',
        done: dueSrs === 0 && today > 0,
        action: 'flash'
      }
    ];

    return {
      goal, today, remaining, errors, recovered, dueSrs, favs,
      lessons, readCount, ep, avgReadiness, weakest, xp,
      streaks, countdown, needsBackup, backupDays, totalAnswered,
      cta, expressSteps, resumeVisible
    };
  }

  /* ==================== TEMAS & TIPOGRAFIA UNIFICADOS ==================== */
  function getCurrentTheme() {
    const t = document.documentElement.getAttribute('data-theme')
      || document.body.getAttribute('data-theme')
      || $('#themeSelect')?.value
      || 'dark';
    return THEMES.some((x) => x.id === t) ? t : 'dark';
  }

  function applyTheme(themeId, silent) {
    const found = THEMES.find((t) => t.id === themeId) || THEMES[0];
    document.documentElement.setAttribute('data-theme', found.id);
    document.body.setAttribute('data-theme', found.id);
    const meta = $('#metaThemeColor') || $('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', found.meta);

    const sel = $('#themeSelect');
    if (sel && sel.value !== found.id) {
      sel.value = found.id;
      sel.dispatchEvent(new Event('change', { bubbles: true }));
    }

    syncThemeSwatches(found.id);
    if (!silent) showToast(`Tema: ${found.full}`);
  }

  function syncThemeSwatches(activeId) {
    const cur = activeId || getCurrentTheme();
    $$('[data-hn-theme]').forEach((btn) => {
      const match = btn.dataset.hnTheme === cur;
      btn.classList.toggle('is-active', match);
      btn.setAttribute('aria-pressed', match ? 'true' : 'false');
    });
  }

  /* ==================== MÓDULOS DE ESTUDO & CABEÇALHO ==================== */
  function normalizeAtlasId(id) {
    return id === 'estudos-parte' ? 'estudos-aparte' : (id || 'licoes');
  }

  function isEstudoVisible() {
    const el = $('#tab-estudo');
    return Boolean(el && !el.classList.contains('hidden'));
  }

  function getActiveAtlasId() {
    const panes = $$('#tab-estudo .atlas-pane');
    const visible = panes.find((p) => !p.classList.contains('hidden'));
    if (visible && visible.id && visible.id.startsWith('atlas-')) {
      return normalizeAtlasId(visible.id.slice('atlas-'.length));
    }
    const activeBtn = $('#tab-estudo .subrail [data-atlas].active');
    return normalizeAtlasId(activeBtn ? activeBtn.dataset.atlas : 'licoes');
  }

  function getModuleMeta(atlasId, state) {
    if (atlasId === 'licoes') {
      const readCount = (state.readLessons || []).length;
      const total = (D.LESSONS || []).length || 4;
      return { text: `${readCount}/${total} lidas`, short: `${readCount}/${total}`, tone: readCount >= total && total > 0 ? 'ok' : 'gold' };
    }
    if (atlasId === 'estudos-aparte') {
      const ep = getEpDoneStats();
      return { text: `${ep.count}/${ep.total} concluídos`, short: `${ep.count}/${ep.total}`, tone: ep.count >= ep.total && ep.total > 0 ? 'ok' : 'teal' };
    }
    return null;
  }

  function syncAtlasNonLicoesClass() {
    const inEstudo = isEstudoVisible();
    const activeAtlas = getActiveAtlasId();
    document.body.classList.toggle('atlas-non-licoes', inEstudo && activeAtlas !== 'licoes');
  }

  function ensureAtlasHeader() {
    if (atlasHeader && atlasHeader.isConnected) return atlasHeader;
    const subrail = $('#tab-estudo .subrail');
    const card = subrail?.closest('.card') || $('#tab-estudo .card');
    if (!card) return null;

    atlasHeader = $('#hnAtlasHeader', card) || document.createElement('div');
    atlasHeader.id = 'hnAtlasHeader';
    atlasHeader.className = 'hn-atlas-header';
    atlasHeader.setAttribute('role', 'region');
    atlasHeader.setAttribute('aria-label', 'Módulo de estudo ativo');

    if (subrail && subrail.parentNode) subrail.insertAdjacentElement('afterend', atlasHeader);
    else card.insertBefore(atlasHeader, card.firstChild);

    atlasHeader.addEventListener('click', (ev) => {
      const btn = ev.target.closest('button[data-atlas-act]');
      if (!btn) return;
      const act = btn.dataset.atlasAct;
      if (act === 'menu') openSheet('study');
      else if (act === 'pin') {
        togglePin(getActiveAtlasId());
        lastAtlasHeaderKey = '';
        updateAtlasHeader();
        renderHome();
      } else if (act === 'search') {
        openCommandPalette();
      }
    });
    return atlasHeader;
  }

  function updateAtlasHeader() {
    syncAtlasNonLicoesClass();
    const head = ensureAtlasHeader();
    if (!head) return;
    const activeId = getActiveAtlasId();
    const item = STUDY_ITEMS.find((i) => i.atlas === activeId) || STUDY_ITEMS[0];
    const state = readAppState();
    const meta = getModuleMeta(activeId, state);
    const isPinned = getPins().includes(activeId);
    const key = `${activeId}|${meta?.text || ''}|${isPinned}`;
    if (key === lastAtlasHeaderKey) return;
    lastAtlasHeaderKey = key;

    const chipClass = meta ? (meta.tone === 'ok' ? 'chip ok' : meta.tone === 'teal' ? 'chip teal' : 'chip gold') : '';
    head.innerHTML = `
      <div class="hn-atlas-head-copy">
        <span class="hn-atlas-kicker">Módulo ativo</span>
        <span class="hn-atlas-title">${esc(item.title)}</span>
        <span class="hn-atlas-sub">${esc(item.sub)}</span>
      </div>
      <div class="hn-atlas-head-actions">
        ${meta ? `<span class="${chipClass}">${esc(meta.text)}</span>` : ''}
        <button type="button" class="hn-v3-pin-btn ${isPinned ? 'is-pinned' : ''}" data-atlas-act="pin" aria-pressed="${isPinned ? 'true' : 'false'}" title="${isPinned ? 'Remover da aba Hoje' : 'Fixar na aba Hoje'}" aria-label="Fixar módulo na aba Hoje">${ICONS.pin}</button>
        <button type="button" class="btn btn-sm" data-atlas-act="search" title="Busca rápida (Ctrl+K)" aria-label="Busca rápida">${ICONS.search}</button>
        <button type="button" class="btn btn-sm btn-primary" data-atlas-act="menu">Módulos</button>
      </div>
    `;
  }

  function openAtlasModule(atlasId) {
    const norm = normalizeAtlasId(atlasId);
    goToTab('estudo', true);

    // Procura botão na subrail (ou alias estudos-parte)
    const btn = $(`#tab-estudo .subrail [data-atlas="${norm}"]`)
      || (norm === 'estudos-aparte' ? $('#tab-estudo .subrail [data-atlas="estudos-parte"]') : null);
    if (btn) {
      btn.click();
    } else {
      // Fallback direto nos panes
      $$('#tab-estudo .atlas-pane').forEach((pane) => {
        const match = pane.id === `atlas-${norm}` || (norm === 'estudos-aparte' && pane.id === 'atlas-estudos-parte');
        pane.classList.toggle('hidden', !match);
      });
    }
    syncAtlasNonLicoesClass();
    lastAtlasHeaderKey = '';
    updateAtlasHeader();
    try { window.location.hash = `estudo:${norm}`; } catch (_) {}
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  /* ==================== ROTEAMENTO (HOJE + 6 ABAS) ==================== */
  function triggerOriginalTab(tabId) {
    const navBtn = $(`#nav-dock [data-tab="${tabId}"]`);
    if (navBtn) {
      navBtn.click();
      return;
    }
    ORIGINAL_TABS.forEach((id) => {
      const sec = $(`#tab-${id}`);
      if (sec) sec.classList.toggle('hidden', id !== tabId);
    });
  }

  function setQuizMode(modeId) {
    goToTab('quiz', true);
    const btn = $(`#tab-quiz [data-qmode="${modeId}"]`);
    if (btn) btn.click();
    if (modeId === 'flash') {
      const fastSource = $('#tab-quiz [data-fcsource="fast"]');
      if (fastSource) fastSource.click();
    }
    syncFlashcardFocus();
    const anchor = $(`#quizMode-${modeId}`);
    if (anchor) anchor.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  function setGameMode(modeId) {
    goToTab('jogo', true);
    const btn = $(`#tab-jogo [data-gmode="${modeId}"]`);
    if (btn) btn.click();
  }

  function openLesson(id) {
    openAtlasModule('licoes');
    const lessonId = String(id || '');
    const btn = $$('#chaptersGrid [data-open-lesson]').find((el) => el.dataset.openLesson === lessonId);
    if (btn) btn.click();
  }

  function resetQuizFilters(favorites) {
    const chapter = $('#chapterFilter');
    if (chapter && chapter.value !== 'all') {
      chapter.value = 'all';
      chapter.dispatchEvent(new Event('change', { bubbles: true }));
    }
    try { window.ALTAR_APP?.setTrapMode?.(false, true); } catch (_) {}
    try { window.ALTAR_APP?.setFavMode?.(Boolean(favorites), true); } catch (_) {}
  }

  function openQuizAll() {
    resetQuizFilters(false);
    setQuizMode('mc');
  }

  function openQuizFavs() {
    resetQuizFilters(true);
    setQuizMode('mc');
  }

  function goToTab(tabId, skipHash) {
    const target = tabId === 'hoje' || ORIGINAL_TABS.includes(tabId) ? tabId : 'hoje';
    currentTab = target;
    savePrefs({ lastTab: target });

    if (!homeSection) buildHomeContainer();
    const isHoje = target === 'hoje';

    document.body.classList.toggle('tab-hoje-active', isHoje);
    if (isHoje) {
      ORIGINAL_TABS.forEach((id) => {
        const sec = $(`#tab-${id}`);
        if (sec) sec.classList.add('hidden');
      });
      if (homeSection) {
        homeSection.classList.remove('hidden');
        homeSection.classList.remove('is-entering');
        // Force reflow para reiniciar a entrada suave
        void homeSection.offsetWidth;
        homeSection.classList.add('is-entering');
      }
      renderHome();
    } else {
      if (homeSection) homeSection.classList.add('hidden');
      triggerOriginalTab(target);
      if (target === 'estudo') {
        lastAtlasHeaderKey = '';
        updateAtlasHeader();
      } else if (target === 'quiz') {
        syncFlashcardFocus();
      }
    }

    syncAtlasNonLicoesClass();
    updateBottomNavActive(target);
    if (!skipHash) {
      try {
        if (window.location.hash !== `#${target}`) window.location.hash = target;
      } catch (_) {}
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function handleHashNavigation() {
    const raw = String(window.location.hash || '').replace(/^#/, '').trim();
    if (!raw || raw === 'main-content') return false;
    const [head, sub] = raw.split(':');
    if (head === 'estudo' && sub) {
      openAtlasModule(sub);
      return true;
    }
    if (head === 'quiz' && sub && ['mc', 'short', 'flash'].includes(sub)) {
      setQuizMode(sub);
      return true;
    }
    if (head === 'jogo' && sub && ['pairs', 'chrono'].includes(sub)) {
      setGameMode(sub);
      return true;
    }
    if (head === 'hoje' || ORIGINAL_TABS.includes(head)) {
      goToTab(head, true);
      return true;
    }
    return false;
  }

  /* ==================== ABA "HOJE" EDITORIAL PRO ==================== */
  function buildHomeContainer() {
    const main = $('#main-content');
    if (!main) return null;
    homeSection = $('#tab-hoje');
    if (!homeSection) {
      homeSection = document.createElement('section');
      homeSection.id = 'tab-hoje';
      homeSection.setAttribute('role', 'tabpanel');
      homeSection.setAttribute('aria-label', 'Início e meta de hoje');
      main.insertBefore(homeSection, main.firstChild);
    }

    homeSection.addEventListener('click', (ev) => {
      const btn = ev.target.closest('[data-hn-action]');
      if (!btn) return;
      const act = btn.dataset.hnAction;
      if (act === 'cta') executeCoachAction(btn.dataset.kind, btn.dataset.lesson);
      else if (act === 'step') executeCoachAction(btn.dataset.kind, btn.dataset.lesson);
      else if (act === 'lesson') openLesson(btn.dataset.lesson);
      else if (act === 'search') openCommandPalette();
      else if (act === 'quiz') {
        if (btn.dataset.fav === '1') openQuizFavs();
        else openQuizAll();
      }
      else if (act === 'flash') setQuizMode('flash');
      else if (act === 'short') setQuizMode('short');
      else if (act === 'errors') goToTab('erros');
      else if (act === 'game') goToTab('jogo');
      else if (act === 'prova') goToTab('prova');
      else if (act === 'plano') goToTab('plano');
      else if (act === 'blitz') openBlitzModal(btn.dataset.mode || 'classic');
      else if (act === 'study-menu') openSheet('study');
      else if (act === 'atlas') openAtlasModule(btn.dataset.atlas || 'licoes');
      else if (act === 'backup') {
        goToTab('plano');
        window.setTimeout(() => $('#btnCopyBackup')?.scrollIntoView({ behavior: 'smooth', block: 'center' }), 120);
      } else if (act === 'theme') {
        applyTheme(btn.dataset.hnTheme);
      } else if (act === 'next-verse') {
        verseOffset += 1;
        renderHome();
      } else if (act === 'toggle-heat') {
        heatmapOpen = !heatmapOpen;
        savePrefs({ heatmapOpen });
        renderHome();
      } else if (act === 'toggle-note') {
        noteOpen = !noteOpen;
        savePrefs({ noteOpen });
        renderHome();
      } else if (act === 'clear-note') {
        safeStorageSet(V3_NOTE_KEY, '');
        showToast('Nota de véspera limpa.');
        renderHome();
      }
    });

    homeSection.addEventListener('input', (ev) => {
      if (ev.target && ev.target.id === 'hnV3NoteInput') {
        safeStorageSet(V3_NOTE_KEY, String(ev.target.value || '').slice(0, 1000));
      }
    });
    return homeSection;
  }

  function executeCoachAction(kind, lesson) {
    if (kind === 'resume-exam') {
      goToTab('prova');
      window.setTimeout(() => $('#btnResumeExam')?.click(), 60);
    } else if (kind === 'errors') {
      goToTab('erros');
    } else if (kind === 'flash') {
      setQuizMode('flash');
    } else if (kind === 'licoes') {
      openAtlasModule('licoes');
    } else if (kind === 'estudos-aparte') {
      openAtlasModule('estudos-aparte');
    } else if (kind === 'blitz') {
      openBlitzModal('classic');
    } else if (kind === 'blitz-sprint') {
      openBlitzModal('sprint');
    } else if (kind === 'quick-session') {
      if (typeof window.ALTAR_EXTRAS?.openQuickSession === 'function') window.ALTAR_EXTRAS.openQuickSession();
      else openQuizAll();
    } else if (kind === 'quiz-weak') {
      setQuizMode('mc');
      if (lesson && lesson !== 'all') {
        const sel = $('#chapterFilter');
        if (sel) {
          const match = Array.from(sel.options).find((o) => o.value.toUpperCase().includes(lesson.replace('L0', 'L').toUpperCase()) || o.text.toUpperCase().includes(lesson.toUpperCase()));
          if (match) {
            sel.value = match.value;
            sel.dispatchEvent(new Event('change', { bubbles: true }));
          }
        }
      }
    } else {
      goToTab('quiz');
    }
  }

  function renderHome() {
    if (!homeSection) buildHomeContainer();
    if (!homeSection) return;

    const state = readAppState();
    syncActivityFromState(state);
    const c = buildCoachSummary(state);
    const curTheme = getCurrentTheme();
    const verse = getDailyVerse();
    const pins = getPins();
    const noteText = safeStorageGet(V3_NOTE_KEY, '');

    const pct = clamp(Math.round((c.today / c.goal) * 100), 0, 100);
    const dashOffset = RING_CIRC * (1 - pct / 100);
    const doneGoal = c.today >= c.goal;
    const week = getLast7Days(c.goal);
    const heat = heatmapOpen ? getLast28Days(c.goal) : [];

    // Título e texto dinâmico da contagem regressiva
    let topRightPill = `<button type="button" class="hn-pill is-gold is-btn" data-hn-action="plano">Nív. ${c.xp.level} • ${esc(c.xp.rank)}</button>`;
    if (c.countdown) {
      const cdTxt = c.countdown.days > 0
        ? `Faltam ${c.countdown.days}d`
        : c.countdown.days === 0 ? 'É hoje!' : 'Concluída';
      topRightPill = `<button type="button" class="hn-pill is-gold is-btn" data-hn-action="plano">${ICONS.calendar}<span>${esc(cdTxt)}</span></button>`;
    }

    const trailHtml = LEVEL_TRAIL.map((step, i) => {
      const next = LEVEL_TRAIL[i + 1];
      const isDone = c.xp.level >= (next ? next.minLvl : 999);
      const isCurrent = c.xp.level >= step.minLvl && !isDone;
      const cls = isDone ? 'is-done' : isCurrent ? 'is-current' : '';
      return `<div class="hn-trail-step ${cls}"><strong>${esc(step.name)}</strong><span>${esc(step.label)}</span></div>`;
    }).join('');

    const weekHtml = week.map((d) => {
      const cls = [
        'hn-day',
        d.isToday ? 'is-today' : '',
        d.isHit ? 'is-hit' : d.isActive ? 'is-active' : ''
      ].filter(Boolean).join(' ');
      return `
        <div class="${cls}" title="${esc(d.key)}: ${d.count} ${d.count === 1 ? 'questão' : 'questões'}">
          <span class="hn-day-lbl">${esc(d.letter)}</span>
          <span class="hn-day-dot">${d.isHit ? '✓' : d.dayNum}</span>
        </div>
      `;
    }).join('');

    const heatHtml = heatmapOpen ? `
      <div class="hn-v3-stats-row">
        <div class="hn-v3-mini-stat"><span>Sequência</span><strong>${c.streaks.current}d</strong></div>
        <div class="hn-v3-mini-stat"><span>Recorde</span><strong>${c.streaks.best}d</strong></div>
        <div class="hn-v3-mini-stat"><span>Metas batidas</span><strong>${c.streaks.goalHits}d</strong></div>
      </div>
      <div class="hn-v3-heatmap" aria-label="Atividade dos últimos 28 dias">
        ${heat.map((d) => `<div class="hn-v3-heat-cell ${d.lvl ? `lv-${d.lvl}` : ''} ${d.isToday ? 'is-today' : ''}" title="${esc(d.key)}: ${d.count} questões">${d.dayNum}</div>`).join('')}
      </div>
    ` : '';

    const pinsHtml = pins.length ? `
      <div class="hn-v3-card">
        <div class="hn-v3-card-head">
          <span class="hn-v3-card-kicker">Seus fixados</span>
          <button type="button" class="hn-v3-inline-btn" data-hn-action="study-menu">Gerenciar</button>
        </div>
        <div class="hn-v3-pins">
          ${pins.map((id) => {
            const it = STUDY_ITEMS.find((x) => x.atlas === id);
            if (!it) return '';
            return `<button type="button" class="hn-v3-pin-chip" data-hn-action="atlas" data-atlas="${esc(id)}">${esc(it.title)}</button>`;
          }).join('')}
        </div>
      </div>
    ` : '';

    const backupBannerHtml = c.needsBackup ? `
      <div class="hn-backup-banner" role="alert">
        <div>
          <strong>Hora de proteger seu progresso</strong>
          <span>Você já respondeu ${c.totalAnswered} questões neste aparelho. Copie seu backup local para não perder a ofensiva.</span>
        </div>
        <button type="button" class="btn btn-sm btn-primary" data-hn-action="backup">Fazer backup</button>
      </div>
    ` : '';

    const lessonsHtml = c.lessons.map((l) => {
      const metaText = l.acc !== null ? `${l.acc}% (${l.ok}/${l.total})` : (l.read ? 'Lida' : 'Pendente');
      const tone = l.acc !== null ? (l.acc >= 80 ? 'is-done' : l.acc < 55 ? 'is-low' : '') : (l.read ? 'is-done' : '');
      const width = l.acc !== null ? l.acc : (l.read ? 30 : 0);
      return `
        <button type="button" class="hn-lesson-row" data-hn-action="lesson" data-lesson="${esc(l.id)}">
          <div class="hn-lesson-main">
            <div class="hn-lesson-top">
              <span class="hn-lesson-name">${esc(l.title)}</span>
              <span class="hn-lesson-meta ${tone}">${esc(metaText)}</span>
            </div>
            <div class="hn-mini-track"><div class="hn-mini-fill ${tone}" style="width:${clamp(width, 0, 100)}%;"></div></div>
          </div>
        </button>
      `;
    }).join('');

    const themeButtons = THEMES.map((t) => `
      <button type="button" class="hn-swatch ${t.id === curTheme ? 'is-active' : ''}" data-hn-action="theme" data-hn-theme="${esc(t.id)}" aria-pressed="${t.id === curTheme ? 'true' : 'false'}">
        <span class="hn-swatch-dot"></span><span>${esc(t.label)}</span>
      </button>
    `).join('');

    const expressHtml = c.expressSteps.map((s) => `
      <button type="button" class="hn-v3-step ${s.done ? 'is-done' : ''}" data-hn-action="step" data-kind="${esc(s.action)}">
        <span class="hn-v3-step-top"><span>${esc(s.time)}</span><span>${s.done ? 'Feito ✓' : 'Ir →'}</span></span>
        <strong>${esc(s.title)}</strong>
        <span>${esc(s.sub)}</span>
      </button>
    `).join('');

    const nextXpMissing = Math.max(0, 100 - c.xp.xpInLevel);
    const goalDesc = doneGoal
      ? 'Meta concluída hoje! Mantenha o ritmo com um Duelo Relâmpago ou revise favoritos.'
      : `Faltam ${c.remaining} ${c.remaining === 1 ? 'questão' : 'questões'} para fechar seu alvo diário.`;

    homeSection.innerHTML = `
      <div class="hn-home">
        <article class="hn-hero" aria-label="Resumo diário">
          <div class="hn-top-row">
            <span class="hn-pill">${ICONS.flame}<span>${c.streaks.current} ${c.streaks.current === 1 ? 'dia' : 'dias'}</span></span>
            ${topRightPill}
          </div>
          <div class="hn-main-goal">
            <div class="hn-ring-wrap">
              <svg class="hn-ring-svg" viewBox="0 0 90 90" aria-hidden="true">
                <circle class="hn-ring-track" cx="45" cy="45" r="${RING_RADIUS}"></circle>
                <circle class="hn-ring-fill ${doneGoal ? 'is-done' : ''}" cx="45" cy="45" r="${RING_RADIUS}" stroke-dasharray="${RING_CIRC.toFixed(2)}" stroke-dashoffset="${dashOffset.toFixed(2)}"></circle>
              </svg>
              <div class="hn-ring-center">
                <span class="hn-ring-val">${c.today}/${c.goal}</span>
                <span class="hn-ring-sub ${doneGoal ? 'is-done' : ''}">${doneGoal ? 'Batida' : 'Hoje'}</span>
              </div>
            </div>
            <div class="hn-goal-info">
              <h1>${esc(getGreeting())}</h1>
              <p class="hn-goal-desc">${esc(goalDesc)}</p>
              <div class="hn-xp-line">
                <span><strong>${c.xp.xp} XP</strong> • Prontidão ${c.avgReadiness}%</span>
                <span>+${nextXpMissing} p/ nív. ${c.xp.level + 1}</span>
              </div>
            </div>
          </div>
          <div class="hn-trail" aria-label="Trilha de níveis">${trailHtml}</div>
          <div class="hn-recovered-bar">
            <span>Erros ativos: <strong>${c.errors}</strong> • Recuperados: <strong>${c.recovered}</strong></span>
            <button type="button" class="hn-v3-inline-btn" data-hn-action="toggle-heat">${heatmapOpen ? 'Ocultar 28d' : 'Ver 28 dias'}</button>
          </div>
          <div class="hn-week" aria-label="Últimos 7 dias">${weekHtml}</div>
          ${heatHtml}
        </article>

        ${backupBannerHtml}

        <button type="button" class="hn-cta-primary" data-hn-action="cta" data-kind="${esc(c.cta.action)}" data-lesson="${esc(c.cta.lesson || 'all')}">
          <span class="hn-cta-copy">
            <span class="hn-cta-title">${esc(c.cta.title)}</span>
            <span class="hn-cta-sub">${esc(c.cta.sub)}</span>
          </span>
          <span class="hn-cta-arrow" aria-hidden="true">→</span>
        </button>

        <button type="button" class="hn-v3-search-btn" data-hn-action="search" aria-label="Abrir busca rápida">
          <span class="hn-v3-search-left">${ICONS.search}<span>Buscar lição, módulo, termo ou ação…</span></span>
          <span class="hn-v3-kbd">Ctrl+K</span>
        </button>

        ${pinsHtml}

        <section class="hn-v3-card" aria-label="Plano express de 5 minutos">
          <div class="hn-v3-card-head">
            <div>
              <span class="hn-v3-card-kicker">Sessão rápida</span>
              <h2 class="hn-v3-card-title">Plano Express de 5 minutos</h2>
            </div>
            <span class="chip gold">${c.expressSteps.filter((x) => x.done).length}/3</span>
          </div>
          <div class="hn-v3-express">${expressHtml}</div>
        </section>

        <div class="hn-quick-grid" aria-label="Atalhos principais">
          <button type="button" class="hn-quick" data-hn-action="blitz" data-mode="classic">
            <span class="hn-quick-ico">${ICONS.bolt}</span>
            <span class="hn-quick-copy">
              <span class="hn-quick-title">Duelo 60s</span>
              <span class="hn-quick-sub">Recorde: ${getBlitzBest('classic')} pts</span>
            </span>
          </button>
          <button type="button" class="hn-quick" data-hn-action="study-menu">
            <span class="hn-quick-ico is-teal">${ICONS.book}</span>
            <span class="hn-quick-copy">
              <span class="hn-quick-title">Estudar</span>
              <span class="hn-quick-sub">${c.readCount}/${c.lessons.length} lições • ${c.ep.count}/${c.ep.total} extras</span>
            </span>
          </button>
          <button type="button" class="hn-quick" data-hn-action="prova">
            <span class="hn-quick-ico is-ok">${ICONS.timer}</span>
            <span class="hn-quick-copy">
              <span class="hn-quick-title">Simulado</span>
              <span class="hn-quick-sub">${c.resumeVisible ? 'Em andamento' : '10, 20 ou 30q'}</span>
            </span>
          </button>
          <button type="button" class="hn-quick" data-hn-action="errors">
            <span class="hn-quick-ico is-bad">${ICONS.alert}</span>
            <span class="hn-quick-copy">
              <span class="hn-quick-title">Caderno</span>
              <span class="hn-quick-sub">${c.errors} ${c.errors === 1 ? 'erro ativo' : 'erros ativos'}</span>
            </span>
          </button>
          <button type="button" class="hn-quick" data-hn-action="game">
            <span class="hn-quick-ico is-teal">${ICONS.game}</span>
            <span class="hn-quick-copy">
              <span class="hn-quick-title">Jogos</span>
              <span class="hn-quick-sub">Pares e cronologia</span>
            </span>
          </button>
          <button type="button" class="hn-quick" data-hn-action="quiz" data-fav="1">
            <span class="hn-quick-ico">${ICONS.star}</span>
            <span class="hn-quick-copy">
              <span class="hn-quick-title">Favoritas</span>
              <span class="hn-quick-sub">${c.favs} ${c.favs === 1 ? 'salva' : 'salvas'}</span>
            </span>
          </button>
        </div>

        <article class="hn-srs-card" aria-label="Revisão espaçada">
          <div class="hn-srs-copy">
            <span class="hn-srs-kicker">Revisão Espaçada (SRS)</span>
            <span class="hn-srs-title">${c.dueSrs > 0 ? `${c.dueSrs} cards prontos para hoje` : 'Memória em dia!'}</span>
            <span class="hn-srs-sub">Toque para virar ou deslize para a esquerda/direita no celular.</span>
          </div>
          <button type="button" class="btn btn-teal btn-sm" data-hn-action="flash">Revisar</button>
        </article>

        <section class="hn-v3-card" aria-label="Prontidão por lição">
          <div class="hn-readiness-head hn-v3-card-head">
            <div>
              <span class="hn-v3-card-kicker">Raio-X das 4 Lições</span>
              <h2 class="hn-v3-card-title">Prontidão Geral: ${c.avgReadiness}%</h2>
            </div>
            <button type="button" class="hn-v3-inline-btn" data-hn-action="errors">Ver tudo</button>
          </div>
          <div class="hn-mini-track hn-readiness-track"><div class="hn-mini-fill ${c.avgReadiness >= 80 ? 'is-done' : ''}" style="width:${c.avgReadiness}%;"></div></div>
          <div class="hn-lessons">${lessonsHtml}</div>
        </section>

        <section class="hn-v3-card" aria-label="Nota rápida de véspera">
          <div class="hn-v3-card-head">
            <div>
              <span class="hn-v3-card-kicker">Anotações locais</span>
              <h2 class="hn-v3-card-title">Cola rápida de véspera</h2>
            </div>
            <button type="button" class="hn-v3-inline-btn" data-hn-action="toggle-note">${noteOpen ? 'Recolher' : (noteText ? 'Ver nota' : 'Anotar')}</button>
          </div>
          ${noteOpen ? `
            <textarea id="hnV3NoteInput" class="hn-v3-note-ta" maxlength="1000" placeholder="Anote datas, termos em hebraico ou versículos para revisar antes da prova…">${esc(noteText)}</textarea>
            <div class="hn-v3-verse-foot">
              <span class="hn-v3-verse-tip">Salvo automaticamente neste aparelho.</span>
              ${noteText ? '<button type="button" class="hn-v3-inline-btn" data-hn-action="clear-note">Limpar</button>' : ''}
            </div>
          ` : ''}
        </section>

        <article class="hn-verse-card" aria-label="Versículo do dia">
          <p class="hn-daily-quote">${esc(verse.text)}</p>
          <div class="hn-v3-verse-foot">
            <span class="hn-daily-ref">${esc(verse.ref)}</span>
            <button type="button" class="hn-v3-inline-btn" data-hn-action="next-verse">Outro versículo</button>
          </div>
          ${verse.tip ? `<span class="hn-v3-verse-tip">${esc(verse.tip)}</span>` : ''}
        </article>

        <div class="hn-theme-strip" role="group" aria-label="Trocar tema">
          <span class="hn-theme-lbl">Aparência</span>
          <div class="hn-theme-swatches">${themeButtons}</div>
        </div>
      </div>
    `;
  }

  /* ==================== NAVEGAÇÃO INFERIOR (5 ABAS) ==================== */
  function buildBottomNav() {
    const legacyDock = $('#nav-dock');
    const existing = $('#hnBottomNav');
    if (existing) {
      bottomNav = existing;
      if (legacyDock && bottomNav.isConnected) {
        legacyDock.classList.add('hn-hidden-legacy');
      }
      return bottomNav;
    }

    bottomNav = document.createElement('nav');
    bottomNav.id = 'hnBottomNav';
    bottomNav.className = 'hn-bottom-nav';
    bottomNav.setAttribute('aria-label', 'Navegação principal');

    const tabs = [
      { id: 'hoje', label: 'Hoje', icon: 'home' },
      { id: 'estudo', label: 'Estudar', icon: 'book' },
      { id: 'quiz', label: 'Quiz', icon: 'quiz' },
      { id: 'prova', label: 'Prova', icon: 'prova' },
      { id: 'mais', label: 'Mais', icon: 'more' }
    ];

    bottomNav.innerHTML = tabs.map((t) => `
      <button type="button" class="hn-nav-btn" data-hn-nav="${t.id}" aria-label="${esc(t.label)}">
        ${ICONS[t.icon]}
        <span>${esc(t.label)}</span>
        ${t.id === 'mais' ? '<span class="hn-nav-badge hidden" id="hnMoreBadge">0</span>' : ''}
      </button>
    `).join('');

    // Usa o pai real do #main-content; não presume que seja a primeira .wrap.
    const main = $('#main-content');
    if (main && main.parentNode) {
      main.parentNode.insertBefore(bottomNav, main);
    } else {
      document.body.appendChild(bottomNav);
    }

    // Só oculta a navegação legada depois de confirmar a inserção da nova barra.
    if (legacyDock && bottomNav.isConnected) {
      legacyDock.classList.add('hn-hidden-legacy');
    }

    bottomNav.addEventListener('click', (ev) => {
      const btn = ev.target.closest('[data-hn-nav]');
      if (!btn) return;
      const id = btn.dataset.hnNav;
      if (id === 'mais') openSheet('more');
      else if (id === 'estudo' && currentTab === 'estudo') openSheet('study');
      else goToTab(id);
    });
    return bottomNav;
  }

  function updateBottomNavActive(tabId) {
    if (!bottomNav) return;
    const mapped = ['erros', 'jogo', 'plano'].includes(tabId) ? 'mais' : tabId;
    $$('[data-hn-nav]', bottomNav).forEach((btn) => {
      const active = btn.dataset.hnNav === mapped;
      if (active) btn.setAttribute('aria-current', 'page');
      else btn.removeAttribute('aria-current');
    });
  }

  function updateMoreBadge() {
    const badge = $('#hnMoreBadge');
    if (!badge) return;
    const errs = getActiveErrorsCount(readAppState());
    if (errs === lastMoreBadgeVal) return;
    lastMoreBadgeVal = errs;
    if (errs > 0) {
      badge.textContent = errs > 99 ? '99+' : String(errs);
      badge.classList.remove('hidden');
      badge.setAttribute('aria-label', `${errs} erros ativos`);
    } else {
      badge.textContent = '0';
      badge.classList.add('hidden');
    }
  }

  function syncModalScrollLock() {
    const anyOpen = Boolean(
      sheetBackdrop?.classList.contains('is-open')
      || blitzBackdrop?.classList.contains('is-open')
      || cmdBackdrop?.classList.contains('is-open')
    );
    document.body.classList.toggle('hn-modal-open', anyOpen);
  }

  /* ==================== BOTTOM SHEET (MAIS & ESTUDAR) ==================== */
  function buildSheet() {
    if ($('#hnSheetBackdrop')) {
      sheetBackdrop = $('#hnSheetBackdrop');
      sheetPanel = $('.hn-sheet', sheetBackdrop);
      sheetTitle = $('#hnSheetTitle', sheetBackdrop);
      sheetList = $('#hnSheetList', sheetBackdrop);
      sheetPrefs = $('#hnSheetPrefs', sheetBackdrop);
      return sheetBackdrop;
    }

    sheetBackdrop = document.createElement('div');
    sheetBackdrop.id = 'hnSheetBackdrop';
    sheetBackdrop.className = 'hn-sheet-backdrop';
    sheetBackdrop.setAttribute('aria-hidden', 'true');
    sheetBackdrop.innerHTML = `
      <div class="hn-sheet" role="dialog" aria-modal="true" aria-labelledby="hnSheetTitle">
        <div class="hn-sheet-handle" aria-hidden="true"></div>
        <div class="hn-sheet-head">
          <h3 id="hnSheetTitle">Menu</h3>
          <button type="button" class="icon-btn" id="hnSheetClose" aria-label="Fechar menu">✕</button>
        </div>
        <div class="hn-sheet-list" id="hnSheetList"></div>
        <div class="hn-sheet-prefs" id="hnSheetPrefs"></div>
      </div>
    `;
    document.body.appendChild(sheetBackdrop);

    sheetPanel = $('.hn-sheet', sheetBackdrop);
    sheetTitle = $('#hnSheetTitle', sheetBackdrop);
    sheetList = $('#hnSheetList', sheetBackdrop);
    sheetPrefs = $('#hnSheetPrefs', sheetBackdrop);

    sheetBackdrop.addEventListener('click', (ev) => {
      if (ev.target === sheetBackdrop || ev.target.closest('#hnSheetClose')) {
        closeSheet();
        return;
      }
      const themeBtn = ev.target.closest('[data-hn-theme]');
      if (themeBtn) {
        applyTheme(themeBtn.dataset.hnTheme);
        return;
      }
      const fontBtn = ev.target.closest('[data-hn-font-act]');
      if (fontBtn) {
        const act = fontBtn.dataset.hnFontAct;
        if (act === 'dec') $('#btnFontDec')?.click();
        else if (act === 'inc') $('#btnFontInc')?.click();
        else if (act === 'toggle') $('#btnFontToggle')?.click();
        else if (act === 'share') {
          closeSheet();
          ($('#btnShareApp') || $('#btnShareApp2'))?.click();
        }
        return;
      }
      const pinBtn = ev.target.closest('[data-sheet-pin]');
      if (pinBtn) {
        togglePin(pinBtn.dataset.sheetPin);
        openSheet('study');
        renderHome();
        return;
      }
      const item = ev.target.closest('[data-sheet-act]');
      if (!item) return;
      const act = item.dataset.sheetAct;
      const arg = item.dataset.sheetArg || '';
      closeSheet();
      if (act === 'href' && arg) window.location.href = arg;
      else if (act === 'atlas') openAtlasModule(arg);
      else if (act === 'quick-session') executeCoachAction('quick-session');
      else if (act === 'favorites') openQuizFavs();
      else if (act === 'tab') goToTab(arg);
      else if (act === 'blitz') openBlitzModal(arg || 'classic');
      else if (act === 'search') openCommandPalette();
      else if (act === 'flash') setQuizMode('flash');
      else if (act === 'short') setQuizMode('short');
      else if (act === 'share') ($('#btnShareApp') || $('#btnShareApp2'))?.click();
      else if (act === 'account') $('#btnAccount')?.click();
    });

    // Gesto de arrastar para baixo no mobile fecha a sheet
    let startY = 0;
    let deltaY = 0;
    let dragging = false;
    sheetPanel.addEventListener('touchstart', (ev) => {
      if (sheetPanel.scrollTop > 0) return;
      startY = ev.touches[0].clientY;
      deltaY = 0;
      dragging = true;
    }, { passive: true });
    sheetPanel.addEventListener('touchmove', (ev) => {
      if (!dragging) return;
      deltaY = Math.max(0, ev.touches[0].clientY - startY);
      if (deltaY > 6) sheetPanel.style.transform = `translateY(${deltaY}px)`;
    }, { passive: true });
    sheetPanel.addEventListener('touchend', () => {
      if (!dragging) return;
      dragging = false;
      sheetPanel.style.transform = '';
      if (deltaY > 95) closeSheet();
    });

    return sheetBackdrop;
  }

  function renderSheetPrefs() {
    if (!sheetPrefs) return;
    const cur = getCurrentTheme();
    sheetPrefs.innerHTML = `
      <div class="hn-sheet-prefs-head">
        <span>Aparência & Leitura</span>
        <span>${esc(THEMES.find((t) => t.id === cur)?.label || 'Safira')}</span>
      </div>
      <div class="hn-theme-swatches">
        ${THEMES.map((t) => `
          <button type="button" class="hn-swatch ${t.id === cur ? 'is-active' : ''}" data-hn-theme="${esc(t.id)}" aria-pressed="${t.id === cur ? 'true' : 'false'}">
            <span class="hn-swatch-dot"></span><span>${esc(t.label)}</span>
          </button>
        `).join('')}
      </div>
      <div class="hn-font-row">
        <button type="button" class="btn btn-sm" data-hn-font-act="dec" aria-label="Diminuir fonte">A−</button>
        <button type="button" class="btn btn-sm" data-hn-font-act="inc" aria-label="Aumentar fonte">A+</button>
        <button type="button" class="btn btn-sm" data-hn-font-act="toggle" aria-label="Alternar tipografia">Aa</button>
        <button type="button" class="btn btn-sm" data-hn-font-act="share" aria-label="Compartilhar">Enviar</button>
      </div>
    `;
  }

  function openSheet(mode) {
    if (!sheetBackdrop) buildSheet();
    lastFocusedEl = document.activeElement;
    const state = readAppState();

    if (mode === 'study') {
      sheetTitle.textContent = 'Estudar — Módulos';
      const activeAtlas = getActiveAtlasId();
      const pins = new Set(getPins());
      sheetList.innerHTML = STUDY_ITEMS.map((item) => {
        const meta = getModuleMeta(item.atlas, state);
        const isActive = isEstudoVisible() && item.atlas === activeAtlas;
        const pinned = pins.has(item.atlas);
        return `
          <div class="hn-v3-sheet-item-wrap">
            <button type="button" class="hn-sheet-item ${isActive ? 'is-active' : ''}" data-sheet-act="atlas" data-sheet-arg="${esc(item.atlas)}">
              <span class="hn-quick-ico ${esc(item.tone)}">${ICONS[item.icon] || ICONS.book}</span>
              <span class="hn-sheet-item-copy">
                <span class="hn-sheet-item-title">${esc(item.title)}</span>
                <span class="hn-sheet-item-sub">${esc(meta ? `${item.sub} • ${meta.text}` : item.sub)}</span>
              </span>
              <span class="hn-sheet-arrow" aria-hidden="true">›</span>
            </button>
            <button type="button" class="hn-v3-pin-btn ${pinned ? 'is-pinned' : ''}" data-sheet-pin="${esc(item.atlas)}" aria-label="${pinned ? 'Desafixar' : 'Fixar'} ${esc(item.title)} na aba Hoje" title="${pinned ? 'Desafixar de Hoje' : 'Fixar em Hoje'}">${ICONS.pin}</button>
          </div>
        `;
      }).join('');
      sheetPrefs.classList.add('hidden');
    } else {
      sheetTitle.textContent = 'Mais recursos';
      const errs = getActiveErrorsCount(state);
      const due = getDueSrsCount(state);
      const ep = getEpDoneStats();
      const entries = [
        { act: 'quick-session', arg: '', icon: 'timer', tone: 'is-teal', title: 'Sessão Rápida (5 min)', sub: 'Sessão integrada: questões + flashcards' },
        { act: 'favorites', arg: '', icon: 'star', tone: '', title: 'Favoritas / Dúvidas', sub: `${getFavoritesCount(state)} questões salvas` },
        { act: 'tab', arg: 'erros', icon: 'alert', tone: 'is-bad', title: 'Desempenho & Erros', sub: `${errs} ${errs === 1 ? 'erro ativo' : 'erros ativos'} no caderno` },
        { act: 'tab', arg: 'jogo', icon: 'game', tone: 'is-teal', title: 'Jogos de Fixação', sub: 'Associação de pares e cronologia' },
        { act: 'href', arg: './jogos/lacunas/index.html', icon: 'note', tone: 'is-teal', title: 'Completar Lacunas', sub: 'Preencha termos-chave da apostila e versículos' },
        { act: 'href', arg: './jogos/referencias/index.html', icon: 'compass', tone: 'is-teal', title: 'Batalha de Referências', sub: 'Acerte livro, capítulo e versículo' },
        { act: 'blitz', arg: 'classic', icon: 'bolt', tone: '', title: 'Duelo Relâmpago (60s)', sub: `3 modos • Recorde: ${getBlitzBest('classic')} pts` },
        { act: 'flash', arg: '', icon: 'layers', tone: 'is-teal', title: 'Flashcards SRS', sub: `${due} pendentes para revisão hoje` },
        { act: 'href', arg: './modulos/banca/index.html', icon: 'shield', tone: 'is-bad', title: 'Detetive da Banca', sub: 'Caça às pegadinhas e alertas editoriais' },
        { act: 'href', arg: './modulos/leitura/index.html', icon: 'book', tone: 'is-teal', title: 'Leitura ARC', sub: 'Leitura bíblica guiada de Levítico & Malaquias' },
        { act: 'href', arg: './modulos/vespera/index.html', icon: 'timer', tone: '', title: 'Modo Véspera', sub: 'Revisão turbo de reta final para a prova' },
        { act: 'atlas', arg: 'estudos-aparte', icon: 'fileText', tone: 'is-teal', title: 'Estudos à parte', sub: `${ep.count}/${ep.total} módulos concluídos` },
        { act: 'search', arg: '', icon: 'search', tone: '', title: 'Busca Rápida', sub: 'Ir direto para módulos ou ações (Ctrl+K)' },
        { act: 'tab', arg: 'plano', icon: 'calendar', tone: 'is-ok', title: 'Plano, Backup & App', sub: 'Cronograma, metas e diagnóstico PWA' },
        { act: 'account', arg: '', icon: 'user', tone: '', title: 'Perfil Local', sub: 'Resumo da conta e progresso offline' }
      ];
      sheetList.innerHTML = entries.map((e) => `
        <button type="button" class="hn-sheet-item" data-sheet-act="${esc(e.act)}" data-sheet-arg="${esc(e.arg)}">
          <span class="hn-quick-ico ${esc(e.tone)}">${ICONS[e.icon]}</span>
          <span class="hn-sheet-item-copy">
            <span class="hn-sheet-item-title">${esc(e.title)}</span>
            <span class="hn-sheet-item-sub">${esc(e.sub)}</span>
          </span>
          <span class="hn-sheet-arrow" aria-hidden="true">›</span>
        </button>
      `).join('');
      sheetPrefs.classList.remove('hidden');
      renderSheetPrefs();
    }

    sheetBackdrop.classList.add('is-open');
    sheetBackdrop.setAttribute('aria-hidden', 'false');
    syncModalScrollLock();
    $('#hnSheetClose', sheetBackdrop)?.focus({ preventScroll: true });
  }

  function closeSheet() {
    if (!sheetBackdrop || !sheetBackdrop.classList.contains('is-open')) return;
    sheetBackdrop.classList.remove('is-open');
    sheetBackdrop.setAttribute('aria-hidden', 'true');
    syncModalScrollLock();
    if (lastFocusedEl && typeof lastFocusedEl.focus === 'function') {
      lastFocusedEl.focus({ preventScroll: true });
    }
  }

  /* ==================== FLASHCARDS LIMPOS & SWIPE TOUCH ==================== */
  function syncFlashcardFocus() {
    const tabQuiz = $('#tab-quiz');
    const flashPane = $('#quizMode-flash');
    if (!tabQuiz || !flashPane) return;
    const isFlash = !flashPane.classList.contains('hidden');
    tabQuiz.classList.toggle('hn-flash-focus', isFlash);
    if (isFlash) ensureFlashControls();
  }

  function ensureFlashControls() {
    const stage = $('#quizMode-flash .fc-stage');
    const fcCard = $('#fcCard');
    const failBtn = $('#btnFcFail');
    const hardBtn = $('#btnFcHard');
    const okBtn = $('#btnFcOk');
    if (!stage || !fcCard || !failBtn || !hardBtn || !okBtn) return;

    // Cria botão "Mostrar resposta" + wrapper .hn-srs-row apenas uma vez
    let revealBtn = $('#hnFcRevealBtn');
    let srsRow = $('#hnSrsRow');
    if (!srsRow) {
      srsRow = failBtn.parentElement;
      if (srsRow) {
        srsRow.id = 'hnSrsRow';
        srsRow.classList.add('hn-srs-row');
      }
    }
    if (!revealBtn && srsRow) {
      revealBtn = document.createElement('button');
      revealBtn.id = 'hnFcRevealBtn';
      revealBtn.type = 'button';
      revealBtn.className = 'btn btn-primary hn-fc-reveal-btn';
      revealBtn.textContent = 'Mostrar resposta';
      revealBtn.addEventListener('click', () => {
        fcCard.click();
        window.setTimeout(updateFlashRevealState, 30);
      });
      srsRow.parentNode.insertBefore(revealBtn, srsRow);
    }

    // Observa virada do card (compatível com clique, espaço e app.js)
    if (!fcCardObs) {
      fcCardObs = new MutationObserver(() => updateFlashRevealState());
      fcCardObs.observe(fcCard, { attributes: true, attributeFilter: ['class'] });

      // Gestos swipe touch no mobile (Esquerda = Errei | Direita = Lembrei)
      let startX = 0;
      let startY = 0;
      fcCard.addEventListener('touchstart', (ev) => {
        startX = ev.touches[0].clientX;
        startY = ev.touches[0].clientY;
      }, { passive: true });
      fcCard.addEventListener('touchend', (ev) => {
        if (!isFlashcardFlipped()) return;
        const dx = ev.changedTouches[0].clientX - startX;
        const dy = ev.changedTouches[0].clientY - startY;
        if (Math.abs(dx) < 65 || Math.abs(dy) > 55) return;
        if (dx > 0) {
          playTone('hit');
          okBtn.click();
        } else {
          playTone('miss');
          failBtn.click();
        }
        window.setTimeout(updateFlashRevealState, 40);
      }, { passive: true });
    }
    updateFlashRevealState();
  }

  function isFlashcardFlipped() {
    const fcCard = $('#fcCard');
    if (!fcCard) return false;
    return fcCard.classList.contains('is-flipped')
      || fcCard.classList.contains('flipped')
      || fcCard.getAttribute('aria-pressed') === 'true';
  }

  function updateFlashRevealState() {
    const revealBtn = $('#hnFcRevealBtn');
    const srsRow = $('#hnSrsRow');
    if (!revealBtn || !srsRow) return;
    const flipped = isFlashcardFlipped();
    revealBtn.classList.toggle('hidden', flipped);
    srsRow.classList.toggle('is-revealed', flipped);
  }

  /* ==================== DUELO RELÂMPAGO PRO ==================== */
  function buildBlitzModal() {
    if ($('#hnBlitzBackdrop')) {
      blitzBackdrop = $('#hnBlitzBackdrop');
      return blitzBackdrop;
    }
    blitzBackdrop = document.createElement('div');
    blitzBackdrop.id = 'hnBlitzBackdrop';
    blitzBackdrop.className = 'hn-v3-modal-backdrop';
    blitzBackdrop.setAttribute('aria-hidden', 'true');
    blitzBackdrop.innerHTML = `
      <div class="hn-v3-modal" role="dialog" aria-modal="true" aria-labelledby="hnBlitzTitle">
        <div class="hn-sheet-head">
          <div>
            <span class="hn-v3-card-kicker">Arena Rápida • Offline</span>
            <h3 id="hnBlitzTitle">Duelo Relâmpago</h3>
          </div>
          <button type="button" class="icon-btn" id="hnBlitzClose" aria-label="Fechar duelo">✕</button>
        </div>
        <div id="hnBlitzBody"></div>
      </div>
    `;
    document.body.appendChild(blitzBackdrop);

    blitzBackdrop.addEventListener('click', (ev) => {
      if (ev.target === blitzBackdrop || ev.target.closest('#hnBlitzClose')) {
        closeBlitzModal();
        return;
      }
      const modeBtn = ev.target.closest('[data-blitz-mode]');
      if (modeBtn) {
        const sel = $('#hnBlitzLesson', blitzBackdrop);
        const trapChk = $('#hnBlitzTraps', blitzBackdrop);
        if (sel) blitzState.lesson = sel.value;
        if (trapChk) blitzState.trapsOnly = Boolean(trapChk.checked);
        blitzState.mode = modeBtn.dataset.blitzMode;
        renderBlitzLobby();
        return;
      }
      const startBtn = ev.target.closest('[data-blitz-start]');
      if (startBtn) {
        const sel = $('#hnBlitzLesson', blitzBackdrop);
        const trapChk = $('#hnBlitzTraps', blitzBackdrop);
        blitzState.lesson = sel ? sel.value : 'all';
        blitzState.trapsOnly = Boolean(trapChk && trapChk.checked);
        startBlitzRound();
        return;
      }
      const optBtn = ev.target.closest('[data-blitz-opt]');
      if (optBtn) {
        answerBlitzOption(Number(optBtn.dataset.blitzOpt));
        return;
      }
      if (ev.target.closest('[data-blitz-lobby]')) {
        stopBlitzTimer();
        renderBlitzLobby();
      }
    });
    return blitzBackdrop;
  }

  function openBlitzModal(defaultMode) {
    buildBlitzModal();
    stopBlitzTimer();
    if (defaultMode && BLITZ_MODES.some((m) => m.id === defaultMode)) blitzState.mode = defaultMode;
    lastFocusedEl = document.activeElement;
    renderBlitzLobby();
    blitzBackdrop.classList.add('is-open');
    blitzBackdrop.setAttribute('aria-hidden', 'false');
    syncModalScrollLock();
    $('#hnBlitzClose', blitzBackdrop)?.focus({ preventScroll: true });
  }

  function closeBlitzModal() {
    stopBlitzTimer();
    blitzState.active = false;
    if (!blitzBackdrop) return;
    blitzBackdrop.classList.remove('is-open');
    blitzBackdrop.setAttribute('aria-hidden', 'true');
    syncModalScrollLock();
    scheduleRefresh();
    if (lastFocusedEl && typeof lastFocusedEl.focus === 'function') {
      lastFocusedEl.focus({ preventScroll: true });
    }
  }

  function stopBlitzTimer() {
    if (blitzInterval) {
      window.clearInterval(blitzInterval);
      blitzInterval = null;
    }
  }

  function renderBlitzLobby() {
    const body = $('#hnBlitzBody', blitzBackdrop);
    if (!body) return;
    const poolCount = normalizeQuestionPool('all', false).length;
    const cards = BLITZ_MODES.map((m) => `
      <button type="button" class="hn-v3-mode-card ${m.id === blitzState.mode ? 'is-active' : ''}" data-blitz-mode="${esc(m.id)}">
        <strong>${esc(m.label)}</strong>
        <span>${esc(m.desc)}</span>
        <span style="color:var(--gold-bright);font-weight:700;">Rec: ${getBlitzBest(m.id)}</span>
      </button>
    `).join('');

    body.innerHTML = `
      <p class="section-lead" style="margin-bottom:8px;">Acerte em sequência para multiplicar pontos (<strong>×2</strong> em 3 seguidas, <strong>×3</strong> em 6!). Banco carregado: <strong>${poolCount}</strong> questões.</p>
      <div class="hn-v3-blitz-modes">${cards}</div>
      <div class="hn-v3-row" style="margin:10px 0 12px;">
        <select id="hnBlitzLesson" aria-label="Filtrar lição no duelo" style="flex:1 1 160px;">
          <option value="all"${blitzState.lesson === 'all' ? ' selected' : ''}>Todas as lições (01–04)</option>
          <option value="L1"${blitzState.lesson === 'L1' ? ' selected' : ''}>Lição 01 — Levítico</option>
          <option value="L2"${blitzState.lesson === 'L2' ? ' selected' : ''}>Lição 02 — Culto &amp; Ofertas</option>
          <option value="L3"${blitzState.lesson === 'L3' ? ' selected' : ''}>Lição 03 — Família</option>
          <option value="L4"${blitzState.lesson === 'L4' ? ' selected' : ''}>Lição 04 — Malaquias</option>
        </select>
        <label class="chip" style="cursor:pointer;">
          <input type="checkbox" id="hnBlitzTraps" ${blitzState.trapsOnly ? 'checked' : ''} style="width:15px;height:15px;min-width:15px;min-height:15px;">
          <span>Só pegadinhas</span>
        </label>
      </div>
      <button type="button" class="btn btn-primary" data-blitz-start="1" style="width:100%;min-height:44px;" ${poolCount === 0 ? 'disabled' : ''}>
        ${poolCount === 0 ? 'Banco de questões indisponível' : 'Começar Duelo'}
      </button>
    `;
  }

  function startBlitzRound() {
    const modeDef = BLITZ_MODES.find((m) => m.id === blitzState.mode) || BLITZ_MODES[1];
    let pool = normalizeQuestionPool(blitzState.lesson, blitzState.trapsOnly);
    if (pool.length === 0 && blitzState.trapsOnly) {
      showToast('Sem pegadinhas nesse filtro; usando todas as questões.');
      pool = normalizeQuestionPool(blitzState.lesson, false);
    }
    if (pool.length === 0) pool = normalizeQuestionPool('all', false);
    if (pool.length === 0) {
      renderBlitzLobby();
      return;
    }

    blitzState.active = true;
    blitzState.pool = shuffleArray(pool);
    blitzState.index = 0;
    blitzState.score = 0;
    blitzState.hits = 0;
    blitzState.total = 0;
    blitzState.combo = 0;
    blitzState.maxCombo = 0;
    blitzState.lives = modeDef.lives;
    blitzState.timeLeft = modeDef.seconds;
    blitzState.maxTime = modeDef.seconds;
    blitzState.locked = false;
    blitzState.missed = [];
    blitzState.startedAt = Date.now();

    renderBlitzQuestion();
    stopBlitzTimer();
    blitzInterval = window.setInterval(() => {
      if (!blitzState.active) return stopBlitzTimer();
      blitzState.timeLeft -= 0.25;
      updateBlitzTimerBar();
      if (blitzState.timeLeft <= 0) {
        blitzState.timeLeft = 0;
        finishBlitzRound('Tempo esgotado!');
      }
    }, 250);
  }

  function updateBlitzTimerBar() {
    const fill = $('#hnBlitzTimerFill', blitzBackdrop);
    const label = $('#hnBlitzTimeLbl', blitzBackdrop);
    const pct = clamp((blitzState.timeLeft / blitzState.maxTime) * 100, 0, 100);
    if (fill) {
      fill.style.width = `${pct.toFixed(1)}%`;
      fill.style.backgroundColor = pct > 45 ? 'var(--ok)' : pct > 20 ? 'var(--warn)' : 'var(--bad)';
    }
    if (label) label.textContent = `${Math.ceil(blitzState.timeLeft)}s`;
  }

  function renderBlitzQuestion() {
    const body = $('#hnBlitzBody', blitzBackdrop);
    if (!body) return;
    if (blitzState.index >= blitzState.pool.length) {
      blitzState.pool = shuffleArray(blitzState.pool);
      blitzState.index = 0;
    }
    const q = blitzState.pool[blitzState.index];
    const mult = blitzState.combo >= 6 ? 3 : blitzState.combo >= 3 ? 2 : 1;
    const livesHtml = blitzState.lives > 0
      ? `<span class="hn-v3-lives">${'♥'.repeat(blitzState.lives)}</span>`
      : '';
    const pct = clamp((blitzState.timeLeft / blitzState.maxTime) * 100, 0, 100);

    body.innerHTML = `
      <div class="hn-v3-blitz-hud">
        <div class="hn-v3-row">
          <span class="chip gold">${blitzState.score} pts</span>
          <span class="chip teal" id="hnBlitzTimeLbl">${Math.ceil(blitzState.timeLeft)}s</span>
          ${mult > 1 ? `<span class="hn-v3-combo">Combo ×${mult}</span>` : ''}
          ${livesHtml}
        </div>
        <span class="chip">${esc(q.lesson)}</span>
      </div>
      <div class="hn-blitz-timer"><div class="hn-blitz-timer-fill" id="hnBlitzTimerFill" style="width:${pct.toFixed(1)}%;"></div></div>
      <p class="readable" style="margin-bottom:10px;font-weight:600;">${esc(q.text)}</p>
      <div class="opts-list">
        ${q.options.map((opt, idx) => `
          <button type="button" class="opt-btn" data-blitz-opt="${idx}">
            <span class="opt-letter">${String.fromCharCode(65 + idx)}</span>
            <span class="opt-text">${esc(opt)}</span>
          </button>
        `).join('')}
      </div>
      <div class="hn-v3-row" style="margin-top:10px;justify-content:space-between;">
        <span class="muted" style="font-size:0.75rem;">${blitzState.hits}/${blitzState.total} acertos</span>
        <button type="button" class="hn-v3-inline-btn" data-blitz-lobby="1">Encerrar</button>
      </div>
    `;
  }

  function answerBlitzOption(chosenIdx) {
    if (!blitzState.active || blitzState.locked) return;
    blitzState.locked = true;
    const q = blitzState.pool[blitzState.index];
    const isHit = chosenIdx === q.correctIdx;
    blitzState.total += 1;

    $$('[data-blitz-opt]', blitzBackdrop).forEach((btn) => {
      const idx = Number(btn.dataset.blitzOpt);
      btn.disabled = true;
      if (idx === q.correctIdx) btn.classList.add('correct');
      else if (idx === chosenIdx && !isHit) btn.classList.add('wrong');
    });

    if (isHit) {
      blitzState.hits += 1;
      blitzState.combo += 1;
      if (blitzState.combo > blitzState.maxCombo) blitzState.maxCombo = blitzState.combo;
      const mult = blitzState.combo >= 6 ? 3 : blitzState.combo >= 3 ? 2 : 1;
      blitzState.score += 10 * mult;
      playTone(blitzState.combo === 3 || blitzState.combo === 6 ? 'combo' : 'hit');
      vibrate(15);
    } else {
      blitzState.combo = 0;
      blitzState.missed.push({
        text: q.text,
        right: q.options[q.correctIdx],
        explain: q.explain
      });
      playTone('miss');
      vibrate([25, 30, 25]);
      if (blitzState.lives > 0) {
        blitzState.lives -= 1;
        if (blitzState.lives <= 0) {
          window.setTimeout(() => finishBlitzRound('Vidas esgotadas!'), 520);
          return;
        }
      }
    }

    window.setTimeout(() => {
      if (!blitzState.active) return;
      blitzState.index += 1;
      blitzState.locked = false;
      renderBlitzQuestion();
    }, isHit ? 280 : 680);
  }

  function finishBlitzRound(reason) {
    stopBlitzTimer();
    blitzState.active = false;
    const body = $('#hnBlitzBody', blitzBackdrop);
    if (!body) return;

    const isRecord = setBlitzBest(blitzState.mode, blitzState.score);
    const elapsedSec = Math.max(1, Math.round((Date.now() - blitzState.startedAt) / 1000));
    const acc = blitzState.total > 0 ? Math.round((blitzState.hits / blitzState.total) * 100) : 0;

    // Atualiza ofensiva e histórico de sessões
    recordDayActivity(blitzState.total, readAppState());
    logSession({
      kind: `blitz-${blitzState.mode}`,
      score: blitzState.score,
      hits: blitzState.hits,
      total: blitzState.total,
      sec: elapsedSec
    });
    playTone('finish');

    const missedHtml = blitzState.missed.length ? `
      <div class="hn-v3-miss-list" aria-label="Questões para revisar">
        ${blitzState.missed.slice(0, 8).map((m) => `
          <div class="hn-v3-miss-item">
            <strong>${esc(m.text)}</strong>
            <span>Resposta certa: ${esc(m.right)}</span>
          </div>
        `).join('')}
      </div>
    ` : '<p class="muted" style="margin-top:8px;font-size:0.83rem;">Nenhum erro nesta rodada! Excelente domínio!</p>';

    body.innerHTML = `
      <div class="hn-v3-card" style="background:var(--surface-2);margin-bottom:10px;">
        <div class="hn-v3-card-head">
          <div>
            <span class="hn-v3-card-kicker">${esc(reason)}</span>
            <h4 class="hn-v3-card-title" style="font-size:1.35rem;">${blitzState.score} pontos</h4>
          </div>
          ${isRecord ? '<span class="chip ok">Novo Recorde!</span>' : `<span class="chip gold">Rec: ${getBlitzBest(blitzState.mode)}</span>`}
        </div>
        <div class="hn-v3-stats-row">
          <div class="hn-v3-mini-stat"><span>Acertos</span><strong>${blitzState.hits}/${blitzState.total}</strong></div>
          <div class="hn-v3-mini-stat"><span>Precisão</span><strong>${acc}%</strong></div>
          <div class="hn-v3-mini-stat"><span>Maior combo</span><strong>${blitzState.maxCombo}×</strong></div>
        </div>
      </div>
      <span class="hn-v3-card-kicker">Revisão rápida dos erros (${blitzState.missed.length})</span>
      ${missedHtml}
      <div class="hn-v3-row" style="margin-top:12px;">
        <button type="button" class="btn btn-primary" data-blitz-start="1" style="flex:1 1 140px;">Jogar novamente</button>
        <button type="button" class="btn" data-blitz-lobby="1">Trocar modo</button>
      </div>
    `;
    renderHome();
  }

  /* ==================== COMMAND PALETTE (CTRL+K) ==================== */
  function buildCommandPalette() {
    if ($('#hnCmdBackdrop')) {
      cmdBackdrop = $('#hnCmdBackdrop');
      return cmdBackdrop;
    }
    cmdBackdrop = document.createElement('div');
    cmdBackdrop.id = 'hnCmdBackdrop';
    cmdBackdrop.className = 'hn-v3-modal-backdrop';
    cmdBackdrop.setAttribute('aria-hidden', 'true');
    cmdBackdrop.innerHTML = `
      <div class="hn-v3-modal" role="dialog" aria-modal="true" aria-labelledby="hnCmdTitle">
        <div class="hn-sheet-head">
          <h3 id="hnCmdTitle">Ir rapidamente…</h3>
          <button type="button" class="icon-btn" id="hnCmdClose" aria-label="Fechar busca">✕</button>
        </div>
        <input type="search" id="hnCmdInput" class="hn-v3-cmd-input" placeholder="Digite: altar, malaquias, duelo, tema oled, backup, erros…" autocomplete="off">
        <div class="hn-v3-cmd-list" id="hnCmdList"></div>
      </div>
    `;
    document.body.appendChild(cmdBackdrop);

    const input = $('#hnCmdInput', cmdBackdrop);
    input.addEventListener('input', debounce(() => {
      cmdState.query = input.value;
      cmdState.activeIndex = 0;
      renderCommandResults();
    }, 60));

    input.addEventListener('keydown', (ev) => {
      if (ev.key === 'ArrowDown') {
        ev.preventDefault();
        if (cmdState.items.length) {
          cmdState.activeIndex = (cmdState.activeIndex + 1) % cmdState.items.length;
          renderCommandResults();
        }
      } else if (ev.key === 'ArrowUp') {
        ev.preventDefault();
        if (cmdState.items.length) {
          cmdState.activeIndex = (cmdState.activeIndex - 1 + cmdState.items.length) % cmdState.items.length;
          renderCommandResults();
        }
      } else if (ev.key === 'Enter' && cmdState.items[cmdState.activeIndex]) {
        ev.preventDefault();
        const chosen = cmdState.items[cmdState.activeIndex];
        closeCommandPalette();
        chosen.run();
      }
    });

    cmdBackdrop.addEventListener('click', (ev) => {
      if (ev.target === cmdBackdrop || ev.target.closest('#hnCmdClose')) {
        closeCommandPalette();
        return;
      }
      const btn = ev.target.closest('[data-cmd-idx]');
      if (!btn) return;
      const chosen = cmdState.items[Number(btn.dataset.cmdIdx)];
      if (chosen) {
        closeCommandPalette();
        chosen.run();
      }
    });
    return cmdBackdrop;
  }

  function getAllCommandItems() {
    const base = [
      { title: 'Hoje — Painel Diário', sub: 'Meta, ofensiva, prontidão e plano express', tag: 'Aba', run: () => goToTab('hoje') },
      { title: 'Quiz — Múltipla Escolha', sub: 'Questões ME, VF e MS das lições 01–04', tag: 'Quiz', run: () => openQuizAll() },
      { title: 'Favoritas / Dúvidas', sub: 'Questões salvas para revisão', tag: 'Quiz', run: () => openQuizFavs() },
      { title: 'Sessão Rápida (5 min)', sub: 'Questões e flashcards integrados', tag: 'Ação', run: () => executeCoachAction('quick-session') },
      { title: 'Quiz — Resposta Curta', sub: 'Treino de memória ativa', tag: 'Quiz', run: () => setQuizMode('short') },
      { title: 'Flashcards SRS', sub: 'Revisão espaçada com gestos', tag: 'Quiz', run: () => setQuizMode('flash') },
      { title: 'Duelo Relâmpago (60s)', sub: 'Modo clássico com recorde', tag: 'Ação', run: () => openBlitzModal('classic') },
      { title: 'Duelo Sprint (30s)', sub: 'Tiro curto de véspera', tag: 'Ação', run: () => openBlitzModal('sprint') },
      { title: 'Duelo Arena (90s • 3 vidas)', sub: 'Sobrevivência com combo ×3', tag: 'Ação', run: () => openBlitzModal('survival') },
      { title: 'Simulado Cronometrado', sub: '10, 20 ou 30 questões com nota 0–10', tag: 'Aba', run: () => goToTab('prova') },
      { title: 'Jogos — Associação (Pares)', sub: 'Ligar termos, ofertas e referências', tag: 'Jogo', run: () => setGameMode('pairs') },
      { title: 'Jogos — Ordem Cronológica', sub: 'Organizar fatos e princípios', tag: 'Jogo', run: () => setGameMode('chrono') },
      { title: 'Jogos — Completar Lacunas', sub: 'Preencher termos-chave da apostila', tag: 'Jogo', run: () => { window.location.href = './jogos/lacunas/index.html'; } },
      { title: 'Jogos — Batalha de Referências', sub: 'Desafio de referências bíblicas', tag: 'Jogo', run: () => { window.location.href = './jogos/referencias/index.html'; } },
      { title: 'Detetive da Banca', sub: 'Treino focado em pegadinhas e alertas', tag: 'Módulo', run: () => { window.location.href = './modulos/banca/index.html'; } },
      { title: 'Leitura ARC', sub: 'Leitura bíblica guiada offline', tag: 'Módulo', run: () => { window.location.href = './modulos/leitura/index.html'; } },
      { title: 'Modo Véspera', sub: 'Revisão intensiva de reta final', tag: 'Módulo', run: () => { window.location.href = './modulos/vespera/index.html'; } },
      { title: 'Caderno de Erros', sub: 'Revisar questões erradas ativas', tag: 'Aba', run: () => goToTab('erros') },
      { title: 'Plano, Backup & Diagnóstico', sub: 'Preferências e exportação JSON', tag: 'Aba', run: () => goToTab('plano') },
      { title: 'Imprimir Cola de Revisão (PDF)', sub: 'Resumo pronto para impressão', tag: 'Ação', run: () => $('#btnPrintCheatSheet')?.click() }
    ];

    STUDY_ITEMS.forEach((s) => {
      base.push({
        title: s.title,
        sub: s.sub,
        tag: 'Estudo',
        run: () => openAtlasModule(s.atlas)
      });
    });

    THEMES.forEach((t) => {
      base.push({
        title: `Tema: ${t.full}`,
        sub: 'Alternar aparência visual imediatamente',
        tag: 'Tema',
        run: () => applyTheme(t.id)
      });
    });

    return base;
  }

  function renderCommandResults() {
    const listEl = $('#hnCmdList', cmdBackdrop);
    if (!listEl) return;
    const needle = normText(cmdState.query);
    const all = getAllCommandItems();
    const filtered = needle
      ? all.filter((it) => normText(`${it.title} ${it.sub} ${it.tag}`).includes(needle))
      : all;

    cmdState.items = filtered.slice(0, 20);
    if (cmdState.activeIndex >= cmdState.items.length) cmdState.activeIndex = 0;

    if (!cmdState.items.length) {
      listEl.innerHTML = '<p class="muted" style="text-align:center;padding:16px 8px;font-size:0.84rem;">Nenhum atalho encontrado para essa busca.</p>';
      return;
    }

    listEl.innerHTML = cmdState.items.map((it, idx) => `
      <button type="button" class="hn-v3-cmd-item ${idx === cmdState.activeIndex ? 'is-active' : ''}" data-cmd-idx="${idx}">
        <div>
          <strong>${esc(it.title)}</strong>
          <span>${esc(it.sub)}</span>
        </div>
        <span class="hn-v3-cmd-tag">${esc(it.tag)}</span>
      </button>
    `).join('');
  }

  function openCommandPalette() {
    buildCommandPalette();
    closeSheet();
    lastFocusedEl = document.activeElement;
    cmdState.open = true;
    cmdState.query = '';
    cmdState.activeIndex = 0;
    const input = $('#hnCmdInput', cmdBackdrop);
    if (input) input.value = '';
    renderCommandResults();
    cmdBackdrop.classList.add('is-open');
    cmdBackdrop.setAttribute('aria-hidden', 'false');
    syncModalScrollLock();
    window.setTimeout(() => input?.focus({ preventScroll: true }), 40);
  }

  function closeCommandPalette() {
    if (!cmdBackdrop || !cmdBackdrop.classList.contains('is-open')) return;
    cmdState.open = false;
    cmdBackdrop.classList.remove('is-open');
    cmdBackdrop.setAttribute('aria-hidden', 'true');
    syncModalScrollLock();
    if (lastFocusedEl && typeof lastFocusedEl.focus === 'function') {
      lastFocusedEl.focus({ preventScroll: true });
    }
  }

  /* ==================== OBSERVERS & EVENTOS GLOBAIS ==================== */
  function attachAtlasPaneObserver(pane) {
    if (!pane || observedAtlasPanes.has(pane)) return;
    observedAtlasPanes.add(pane);
    if (!atlasClassObs) {
      atlasClassObs = new MutationObserver(() => {
        if (ignoringObserver) return;
        scheduleRefresh();
      });
    }
    atlasClassObs.observe(pane, { attributes: true, attributeFilter: ['class'] });
  }

  function observeStudyArea() {
    const tabEstudo = $('#tab-estudo');
    if (!tabEstudo) return;
    $$('.atlas-pane', tabEstudo).forEach(attachAtlasPaneObserver);
    atlasClassObs?.observe(tabEstudo, { attributes: true, attributeFilter: ['class'] });

    // Captura panes criados dinamicamente depois (ex.: estudos-aparte.js)
    if (!atlasHostObs) {
      atlasHostObs = new MutationObserver((muts) => {
        let found = false;
        muts.forEach((m) => {
          m.addedNodes.forEach((node) => {
            if (!(node instanceof Element)) return;
            if (node.classList?.contains('atlas-pane')) {
              attachAtlasPaneObserver(node);
              found = true;
            }
            $$('.atlas-pane', node).forEach((p) => {
              attachAtlasPaneObserver(p);
              found = true;
            });
          });
        });
        if (found) scheduleRefresh();
      });
      atlasHostObs.observe(tabEstudo, { childList: true, subtree: true });
    }
  }

  function bindGlobalEvents() {
    // Atalhos de teclado: Ctrl+K (Command Palette), Esc (fechar modais), 1/2/3 (Flashcards)
    document.addEventListener('keydown', (ev) => {
      if ((ev.ctrlKey || ev.metaKey) && ev.key.toLowerCase() === 'k') {
        ev.preventDefault();
        if (cmdState.open) closeCommandPalette();
        else openCommandPalette();
        return;
      }
      if (ev.key === 'Escape') {
        if (cmdBackdrop?.classList.contains('is-open')) { closeCommandPalette(); return; }
        if (blitzBackdrop?.classList.contains('is-open')) { closeBlitzModal(); return; }
        if (sheetBackdrop?.classList.contains('is-open')) { closeSheet(); return; }
      }
      if (!isEditableTarget(ev.target) && currentTab === 'quiz' && !$('#quizMode-flash')?.classList.contains('hidden')) {
        if (isFlashcardFlipped()) {
          if (ev.key === '1') { $('#btnFcFail')?.click(); window.setTimeout(updateFlashRevealState, 40); }
          else if (ev.key === '2') { $('#btnFcHard')?.click(); window.setTimeout(updateFlashRevealState, 40); }
          else if (ev.key === '3') { $('#btnFcOk')?.click(); window.setTimeout(updateFlashRevealState, 40); }
        }
      }
    });

    // Sincroniza cliques nos botões hero, temas, modos do Quiz e backup
    document.addEventListener('click', (ev) => {
      const heroPill = ev.target.closest('[data-hn-hero]');
      if (heroPill) {
        const dest = heroPill.dataset.hnHero;
        if (dest === 'quiz') goToTab('quiz');
        else openAtlasModule(dest);
        return;
      }
      const duelBtn = ev.target.closest('#btnOpenDuelFromQuiz');
      if (duelBtn) {
        ev.preventDefault();
        ev.stopPropagation();
        openBlitzModal('classic');
        return;
      }
      const themePill = ev.target.closest('#tab-plano [data-hn-theme]');
      if (themePill) {
        applyTheme(themePill.dataset.hnTheme);
        return;
      }
      // O backup só é marcado após confirmação real do módulo exportador.
      // O exportador deve disparar altar:backup-success ou chamar markBackupDone().
      if (ev.target.closest('#btnCopyBackup, #btnExport')) return;
      if (ev.target.closest('#tab-quiz [data-qmode], #fcCard, #btnFcFail, #btnFcHard, #btnFcOk, #btnFcNext, #btnFcPrev')) {
        window.setTimeout(() => {
          syncFlashcardFocus();
          scheduleRefresh();
        }, 45);
        return;
      }
      if (ev.target.closest('#tab-estudo .subrail [data-atlas]')) {
        window.setTimeout(() => {
          lastAtlasHeaderKey = '';
          updateAtlasHeader();
        }, 30);
      }
    });

    // Atualiza swatches quando #themeSelect ou #dailyGoalSelect mudam
    document.addEventListener('change', (ev) => {
      const id = ev.target?.id;
      if (id === 'themeSelect') syncThemeSwatches(ev.target.value);
      if (id === 'dailyGoalSelect' || id === 'examDateInput') scheduleRefresh();
    });

    window.addEventListener('altar:backup-success', markBackupDone);
    window.addEventListener('altar:export-success', markBackupDone);
    window.addEventListener('altar:progress-reset', clearActivityHistory);
    window.addEventListener('hashchange', () => handleHashNavigation());
    window.addEventListener('storage', (ev) => {
      if (ev.key === MAIN_STORAGE_KEY || ev.key === DAYS_KEY || ev.key === EP_DONE_KEY) scheduleRefresh();
    });

    // Atualiza contagem silenciosamente a cada 6s quando usuário está no Quiz/Prova
    quizSyncTimer = window.setInterval(() => {
      if (document.hidden) return;
      if (currentTab === 'quiz' || currentTab === 'prova' || currentTab === 'hoje') {
        syncActivityFromState(readAppState());
        updateMoreBadge();
      }
    }, 6000);
  }

  function scheduleRefresh() {
    if (rafQueued) return;
    rafQueued = true;
    window.requestAnimationFrame(() => {
      rafQueued = false;
      ignoringObserver = true;
      try {
        syncAtlasNonLicoesClass();
        updateMoreBadge();
        syncThemeSwatches();
        if (currentTab === 'estudo') updateAtlasHeader();
        if (currentTab === 'quiz') syncFlashcardFocus();
        if (currentTab === 'hoje') renderHome();
      } finally {
        ignoringObserver = false;
      }
    });
  }

  /* ==================== INICIALIZAÇÃO ==================== */
  function observeExternalTabChanges() {
    const observer = new MutationObserver(() => {
      if (ignoringObserver) return;
      const visible = ORIGINAL_TABS.find((id) => {
        const section = $(`#tab-${id}`);
        return section && !section.classList.contains('hidden');
      });
      if (!visible) return;
      currentTab = visible;
      if (homeSection) homeSection.classList.add('hidden');
      document.body.classList.remove('tab-hoje-active');
      updateBottomNavActive(visible);
      if (visible === 'estudo') updateAtlasHeader();
      if (visible === 'quiz') syncFlashcardFocus();
      syncAtlasNonLicoesClass();
    });
    ORIGINAL_TABS.forEach((id) => {
      const section = $(`#tab-${id}`);
      if (section) observer.observe(section, { attributes: true, attributeFilter: ['class'] });
    });
  }

  function init() {
    try {
      injectEnhancedStyles();
      buildHomeContainer();
      buildBottomNav();
      buildSheet();
      observeStudyArea();
      observeExternalTabChanges();
      bindGlobalEvents();

      const prefs = getPrefs();
      heatmapOpen = prefs.heatmapOpen;
      noteOpen = prefs.noteOpen;

      // Aplica sincronia inicial do tema e metadados
      syncThemeSwatches();
      updateMoreBadge();
      syncActivityFromState(readAppState());

      // Se não houver hash específico, inicia em "Hoje"
      if (!handleHashNavigation()) {
        goToTab('hoje', true);
      }

      // Re-sincroniza após scripts posteriores (extras-v23, estudos-aparte, modulos-pro)
      window.setTimeout(() => {
        observeStudyArea();
        scheduleRefresh();
      }, 220);
    } catch (err) {
      console.error('[hoje-nav] Falha ao inicializar:', err);
      // Mantém a navegação antiga disponível caso qualquer etapa da inicialização falhe.
      $('#nav-dock')?.classList.remove('hn-hidden-legacy');
    }
  }

  // API pública para integração com outros módulos da Arena do Altar
  window.ALTAR_HOJE_NAV = {
    version: VERSION,
    refresh: scheduleRefresh,
    goToTab,
    openAtlas: openAtlasModule,
    openSheet,
    closeSheet,
    openBlitz: openBlitzModal,
    closeBlitz: closeBlitzModal,
    openCommandPalette,
    closeCommandPalette,
    openQuickSession: () => executeCoachAction('quick-session'),
    applyTheme,
    togglePin,
    markBackupDone,
    clearActivityHistory,
    clearNote: () => {
      safeStorageSet(V3_NOTE_KEY, '');
      renderHome();
    },
    getStats: () => buildCoachSummary(readAppState()),
    getPins,
    getSessions: getSessionLogs,
    destroyTimer: () => {
      stopBlitzTimer();
      window.clearInterval(quizSyncTimer);
    }
  };

  // API legada preservada para app.js, extras e módulos externos da v2.9.2.
  window.ALTAR_HOJE = {
    render: scheduleRefresh,
    getBlitzBest: () => getBlitzBest('classic'),
    openDuel: () => {
      if (typeof window.ALTAR_APP?.openDuelDirect === 'function') window.ALTAR_APP.openDuelDirect();
      else if (typeof window.ALTAR_EXTRAS?.openDuel === 'function') window.ALTAR_EXTRAS.openDuel();
      else openBlitzModal('classic');
    },
    openQuickSession: () => executeCoachAction('quick-session'),
    openAtlas: openAtlasModule,
    syncAtlas: updateAtlasHeader
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init, { once: true });
  } else {
    init();
  }
})(); Editorial Pro + Motor Adaptativo
   Arquivo: ./js/hoje-nav.js (100% offline-first, CSP-safe, zero deps)
   Compatível com: index.html v2.9.3+, css/hoje-nav.css v2.9.2+,
                   safira (dark), pergaminho (light), esmeralda, ônix (oled)
   Inclui:
     - Roteamento unificado (Hoje + 5 abas + deep-links por hash)
     - Cabeçalho dinâmico do módulo ativo (#hnAtlasHeader) + atlas-non-licoes
     - Dashboard Editorial "Hoje": anel de meta, trilha de níveis, ofensiva
       backup-safe, streak recorde, heatmap de 28 dias e plano express de 5 min
     - Motor Adaptativo (SmartCoach): detecta lição mais fraca, erros ativos,
       cards SRS vencidos e simulado salvo para montar a melhor próxima ação
     - Busca Rápida / Command Palette (Ctrl+K / Cmd+K) com filtro sem acentos
     - Duelo Relâmpago Pro (30s / 60s / 90s com combo, vidas, filtros e revisão)
     - Flashcards Limpos v3 (botão revelar, linha SRS e swipe touch / teclas)
     - Nota rápida de véspera + banner inteligente de backup + áudio WebAudio
     - API pública em window.ALTAR_HOJE_NAV
   ===================================================================== */
(function () {
  'use strict';

  if (window.__ALTAR_HOJE_NAV_V3_BOOTED__) return;

  const U = window.ALTAR_UTILS;
  const D = window.ALTAR_DATA;
  const S = window.ALTAR_STORAGE;
  if (!U || !D || !S) return;

  window.__ALTAR_HOJE_NAV_V3_BOOTED__ = true;

  /* ==================== CONSTANTES & CHAVES ==================== */
  const VERSION = '3.0.3';

  // Chaves preservadas da v2.9.2 (compatibilidade total com progresso existente)
  const DAYS_KEY = 'arena_do_altar_days_v1';
  const BLITZ_BEST_KEY = 'arena_do_altar_blitz_best_v1';
  const DUEL_BEST_KEY = 'arena_do_altar_duel_best_v1';
  const EP_DONE_KEY = 'arena_do_altar_ep_done_v1';

  // Chaves aditivas da v3.0.0 (isoladas, nunca interferem no backup legado)
  const V3_PREFS_KEY = 'arena_do_altar_hn_v3_prefs';
  const V3_SESSIONS_KEY = 'arena_do_altar_hn_v3_sessions';
  const V3_PINS_KEY = 'arena_do_altar_hn_v3_pins';
  const V3_NOTE_KEY = 'arena_do_altar_hn_v3_note';
  const V3_BACKUP_KEY = 'arena_do_altar_hn_v3_backup_meta';
  const V3_BLITZ_MODES_KEY = 'arena_do_altar_hn_v3_blitz_modes';

  const MAIN_STORAGE_KEY = 'arena_do_altar_v1';
  const RING_RADIUS = 38;
  const RING_CIRC = 2 * Math.PI * RING_RADIUS;
  const ORIGINAL_TABS = ['estudo', 'quiz', 'jogo', 'prova', 'erros', 'plano'];
  const WEEK_LETTERS = ['D', 'S', 'T', 'Q', 'Q', 'S', 'S'];
  const BACKUP_WARN_DAYS = 7;
  const BACKUP_MIN_ANSWERS = 10;
  const MAX_SESSION_LOGS = 60;
  const MAX_PINS = 4;

  const LEVEL_TRAIL = [
    { name: 'Átrio', minLvl: 1, label: 'Nív. 1+' },
    { name: 'Altar', minLvl: 3, label: 'Nív. 3+' },
    { name: 'Santo Lugar', minLvl: 6, label: 'Nív. 6+' },
    { name: 'Santos', minLvl: 10, label: 'Nív. 10+' }
  ];

  const THEMES = [
    { id: 'dark', label: 'Safira', full: 'Safira & Ouro', meta: '#080E1B' },
    { id: 'light', label: 'Pergaminho', full: 'Pergaminho Claro', meta: '#F5EFE3' },
    { id: 'emerald', label: 'Esmeralda', full: 'Esmeralda & Ouro', meta: '#07120F' },
    { id: 'oled', label: 'Ônix', full: 'Ônix OLED', meta: '#000000' }
  ];

  const DAILY_VERSES = [
    {
      text: '“Santos sereis, porque eu, o Senhor, vosso Deus, sou santo.”',
      ref: 'Levítico 19.2',
      tip: 'Tema central de santidade prática em Levítico.'
    },
    {
      text: '“O fogo arderá continuamente sobre o altar; não se apagará.”',
      ref: 'Levítico 6.13',
      tip: 'Constância no culto: base simbólica da vida de oração.'
    },
    {
      text: '“Mas para vós que temeis o meu nome nascerá o sol da justiça e salvação trará debaixo das suas asas.”',
      ref: 'Malaquias 4.2',
      tip: 'Promessa messiânica de encerramento do Antigo Testamento.'
    },
    {
      text: '“Trazei todos os dízimos à casa do tesouro, para que haja mantimento na minha casa.”',
      ref: 'Malaquias 3.10',
      tip: 'Fidelidade material vinculada à confiança no Senhor.'
    },
    {
      text: '“Porque eu, o Senhor, não mudo; por isso, vós, ó filhos de Jacó, não sois consumidos.”',
      ref: 'Malaquias 3.6',
      tip: 'Imutabilidade de Deus como garantia da aliança.'
    },
    {
      text: '“O filho honra o pai, e o servo, o seu senhor; se eu sou pai, onde está a minha honra?”',
      ref: 'Malaquias 1.6',
      tip: 'Repreensão aos sacerdotes por ofertas defeituosas.'
    },
    {
      text: '“Eu sou o Senhor, que vos faço subir da terra do Egito, para que eu seja vosso Deus.”',
      ref: 'Levítico 11.45',
      tip: 'A libertação precede e fundamenta a chamada à santificação.'
    },
    {
      text: '“Guardai os meus estatutos e cumpri-os. Eu sou o Senhor, que vos santifico.”',
      ref: 'Levítico 20.8',
      tip: 'A santificação vem de Deus e se expressa na obediência.'
    },
    {
      text: '“Porque a vida da carne está no sangue, pelo que vo-lo tenho dado sobre o altar, para fazer expiação.”',
      ref: 'Levítico 17.11',
      tip: 'Texto-chave sobre o princípio bíblico da expiação.'
    },
    {
      text: '“Porque naquele dia se fará expiação por vós, para purificar-vos; e sereis purificados de todos os vossos pecados.”',
      ref: 'Levítico 16.30',
      tip: 'Contexto de Yom Kippur (Dia da Expiação).'
    },
    {
      text: '“E andarei no meio de vós, e eu vos serei por Deus, e vós me sereis por povo.”',
      ref: 'Levítico 26.12',
      tip: 'Clímax da aliança: a presença de Deus no meio do povo.'
    },
    {
      text: '“Ninguém seja infiel para com a mulher da sua mocidade.”',
      ref: 'Malaquias 2.15',
      tip: 'Fidelidade conjugal e sacralidade da família na Lição 03.'
    },
    {
      text: '“Então, aqueles que temem ao Senhor falaram cada um com o seu companheiro.”',
      ref: 'Malaquias 3.16',
      tip: 'O remanescente fiel registrado no memorial diante de Deus.'
    },
    {
      text: '“E converterá o coração dos pais aos filhos e o coração dos filhos a seus pais.”',
      ref: 'Malaquias 4.6',
      tip: 'Restauração familiar antes do dia grande e terrível do Senhor.'
    },
    {
      text: '“Serei santificado naqueles que se cheguem a mim, e serei glorificado diante de todo o povo.”',
      ref: 'Levítico 10.3',
      tip: 'Reverência no culto após o episódio de Nadabe e Abiú.'
    },
    {
      text: '“Não profanareis o meu santo nome, para que eu seja santificado no meio dos filhos de Israel.”',
      ref: 'Levítico 22.32',
      tip: 'Zelo pela honra do nome divino nas ofertas.'
    }
  ];

  const ICONS = {
    home: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 10.5 12 3l9 7.5"/><path d="M5 9.5V20a1 1 0 0 0 1 1h4.5v-6h3v6H18a1 1 0 0 0 1-1V9.5"/></svg>',
    book: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>',
    fileText: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6M8 13h8M8 17h6"/></svg>',
    quiz: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><circle cx="12" cy="17" r=".6" fill="currentColor"/></svg>',
    prova: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="13" r="8"/><path d="M12 9v4l2.5 2.5M9 2h6M12 2v3"/></svg>',
    more: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="4" y="4" width="6.5" height="6.5" rx="1.6"/><rect x="13.5" y="4" width="6.5" height="6.5" rx="1.6"/><rect x="4" y="13.5" width="6.5" height="6.5" rx="1.6"/><rect x="13.5" y="13.5" width="6.5" height="6.5" rx="1.6"/></svg>',
    alert: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 9v4M12 17h.01"/><path d="M10.29 3.86 1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/></svg>',
    game: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="2" y="6" width="20" height="12" rx="4"/><path d="M6 12h4M8 10v4"/><circle cx="15.5" cy="10.5" r=".7" fill="currentColor"/><circle cx="18" cy="13" r=".7" fill="currentColor"/></svg>',
    calendar: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18M9 16l2 2 4-4"/></svg>',
    headphones: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 14v-2a9 9 0 0 1 18 0v2"/><rect x="3" y="14" width="4" height="6" rx="1.5"/><rect x="17" y="14" width="4" height="6" rx="1.5"/></svg>',
    layers: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m12 3 9 4.5-9 4.5-9-4.5Z"/><path d="m3 12 9 4.5 9-4.5"/><path d="m3 16.5 9 4.5 9-4.5"/></svg>',
    spark: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3v4M12 17v4M3 12h4M17 12h4M5.6 5.6l2.8 2.8M15.6 15.6l2.8 2.8M18.4 5.6l-2.8 2.8M8.4 15.6l-2.8 2.8"/></svg>',
    scale: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3v18M5 7h14"/><path d="m5 7-3 7h6Z"/><path d="m19 7-3 7h6Z"/></svg>',
    clock: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>',
    type: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7V4h16v3M9 20h6M12 4v16"/></svg>',
    users: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="9" cy="8" r="3.5"/><path d="M2 20c0-3.5 3-6 7-6s7 2.5 7 6"/><path d="M16 5a3 3 0 0 1 0 6M22 20c0-2.8-1.8-5-4.5-5.7"/></svg>',
    user: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="8" r="4"/><path d="M4 20c0-4 3.6-7 8-7s8 3 8 7"/></svg>',
    bolt: '<svg viewBox="0 0 24 24" aria-hidden="true"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>',
    flame: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 22c4 0 7-2.8 7-7 0-3-2-5.5-3.5-7.5C14.4 6 13.5 4.2 13 2c-2.5 2-4 4.7-4 7 0 .8.1 1.5.3 2.1A4.3 4.3 0 0 1 7 8c-1.3 1.7-2 4.1-2 7 0 4.2 3 7 7 7Z"/></svg>',
    star: '<svg viewBox="0 0 24 24" aria-hidden="true"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>',
    timer: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="13" r="8"/><path d="M12 9v4l2 2M10 2h4"/></svg>',
    search: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>',
    pin: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 17v5M5 17h14v-1.8a2 2 0 0 0-.8-1.6L16 12V6a1 1 0 0 1 1-1V3H7v2a1 1 0 0 1 1 1v6l-2.2 1.6a2 2 0 0 0-.8 1.6V17Z"/></svg>',
    note: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20h9M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4 12.5-12.5Z"/></svg>',
    trophy: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 9H4a2 2 0 0 1-2-2V5h4M18 9h2a2 2 0 0 0 2-2V5h-4"/><path d="M6 5h12v5a6 6 0 0 1-12 0V5Z"/><path d="M12 16v4M8 20h8"/></svg>',
    shield: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3 4 6v6c0 5 3.5 8.5 8 10 4.5-1.5 8-5 8-10V6l-8-3Z"/><path d="m9 12 2 2 4-4"/></svg>',
    refresh: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 12a9 9 0 0 1 15.3-6.4L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-15.3 6.4L3 16"/><path d="M8 16H3v5"/></svg>',
    share: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="M8.6 13.5 15.4 17.5M15.4 6.5 8.6 10.5"/></svg>',
    close: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M18 6 6 18M6 6l12 12"/></svg>',
    check: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg>',
    compass: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><polygon points="16 8 14 14 8 16 10 10 16 8"/></svg>'
  };

  const STUDY_ITEMS = [
    { atlas: 'licoes', title: 'Lições (01–04)', sub: 'Resumo, alertas de banca e leitura', icon: 'book', tone: '' },
    { atlas: 'midia', title: 'Textos & Áudio TTS', sub: 'Leitura guiada por voz offline', icon: 'headphones', tone: 'is-teal' },
    { atlas: 'estudos-aparte', title: 'Estudos à parte', sub: '4 módulos complementares das lições 01–04', icon: 'fileText', tone: 'is-teal' },
    { atlas: 'altar', title: 'Altar & Ofertas', sub: 'Diagrama do Tabernáculo e tabela', icon: 'layers', tone: '' },
    { atlas: 'tipologia', title: 'Tipologia em Cristo', sub: 'Animais e elementos de Manjares', icon: 'spark', tone: '' },
    { atlas: 'adoracao', title: '6×4 Adoração (L2×L4)', sub: 'Comparação Levítico × Malaquias', icon: 'scale', tone: 'is-teal' },
    { atlas: 'timeline', title: 'Linha do Tempo', sub: 'Levítico e período pós-exílio', icon: 'clock', tone: 'is-teal' },
    { atlas: 'glossario', title: 'Glossário (Heb/Gr)', sub: 'Wayyiqra, Olah, Malakhyah…', icon: 'type', tone: '' },
    { atlas: 'autores', title: 'Autores & Refs', sub: 'Comentaristas citados na apostila', icon: 'users', tone: '' },
    { atlas: 'alertas', title: 'Alertas de Banca', sub: 'Pegadinhas e conferências', icon: 'alert', tone: 'is-bad' }
  ];

  const BLITZ_MODES = [
    { id: 'sprint', label: 'Sprint 30s', seconds: 30, lives: 0, desc: 'Tiro curto de véspera' },
    { id: 'classic', label: 'Clássico 60s', seconds: 60, lives: 0, desc: 'Recorde oficial 60s' },
    { id: 'survival', label: 'Arena 90s', seconds: 90, lives: 3, desc: '3 vidas + combo ×3' }
  ];

  /* ==================== ESTADO INTERNO ==================== */
  let ignoringObserver = false;
  let rafQueued = false;
  let lastMoreBadgeVal = null;
  let lastAtlasHeaderKey = '';
  let verseOffset = 0;
  let heatmapOpen = false;
  let noteOpen = false;
  let currentTab = 'hoje';

  // Referências de DOM reutilizadas
  let homeSection = null;
  let bottomNav = null;
  let sheetBackdrop = null;
  let sheetPanel = null;
  let sheetTitle = null;
  let sheetList = null;
  let sheetPrefs = null;
  let atlasHeader = null;
  let blitzBackdrop = null;
  let cmdBackdrop = null;
  let lastFocusedEl = null;

  // Observers e timers
  let atlasClassObs = null;
  let atlasHostObs = null;
  let fcCardObs = null;
  let quizSyncTimer = null;
  let blitzInterval = null;
  let lastSyncedAnswered = -1;
  let lastSyncedToday = -1;
  const observedAtlasPanes = new WeakSet();

  // Estado do Duelo Relâmpago Pro
  const blitzState = {
    active: false,
    mode: 'classic',
    lesson: 'all',
    trapsOnly: false,
    pool: [],
    index: 0,
    score: 0,
    hits: 0,
    total: 0,
    combo: 0,
    maxCombo: 0,
    lives: 0,
    timeLeft: 60,
    maxTime: 60,
    locked: false,
    missed: [],
    startedAt: 0
  };

  // Estado do Command Palette
  const cmdState = {
    open: false,
    query: '',
    items: [],
    activeIndex: 0
  };

  /* ==================== UTILITÁRIOS SEGUROS ==================== */
  const $ = (sel, root) => (typeof U.$ === 'function' ? U.$(sel, root) : (root || document).querySelector(sel));
  const $$ = (sel, root) => (typeof U.$$ === 'function' ? U.$$(sel, root) : Array.from((root || document).querySelectorAll(sel)));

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

  function clamp(num, min, max) {
    const n = Number(num);
    if (!Number.isFinite(n)) return min;
    return Math.min(max, Math.max(min, n));
  }

  function safeStorageGet(key, fallback) {
    try {
      const val = window.localStorage.getItem(key);
      return val === null ? fallback : val;
    } catch (_) {
      return fallback;
    }
  }

  function safeStorageSet(key, value) {
    try {
      window.localStorage.setItem(key, value);
      return true;
    } catch (_) {
      return false;
    }
  }

  function safeReadJSON(key, fallback) {
    const raw = safeStorageGet(key, '');
    if (!raw) return fallback;
    try {
      const parsed = JSON.parse(raw);
      return parsed !== null && parsed !== undefined ? parsed : fallback;
    } catch (_) {
      return fallback;
    }
  }

  function safeWriteJSON(key, data) {
    try {
      return safeStorageSet(key, JSON.stringify(data));
    } catch (_) {
      return false;
    }
  }

  function dateKeyFromDate(d) {
    const dt = d instanceof Date ? d : new Date();
    return `${dt.getFullYear()}-${String(dt.getMonth() + 1).padStart(2, '0')}-${String(dt.getDate()).padStart(2, '0')}`;
  }

  function parseDateKey(key) {
    const parts = String(key || '').split('-').map(Number);
    if (parts.length !== 3 || parts.some((n) => !Number.isFinite(n))) return null;
    return new Date(parts[0], parts[1] - 1, parts[2]);
  }

  function daysBetween(dateA, dateB) {
    const a = new Date(dateA.getFullYear(), dateA.getMonth(), dateA.getDate()).getTime();
    const b = new Date(dateB.getFullYear(), dateB.getMonth(), dateB.getDate()).getTime();
    return Math.round((b - a) / 86400000);
  }

  function getGreeting() {
    const h = new Date().getHours();
    return h < 12 ? 'Bom dia' : h < 18 ? 'Boa tarde' : 'Boa noite';
  }

  function getDailyVerse() {
    const now = new Date();
    const dayOfYear = Math.floor((now - new Date(now.getFullYear(), 0, 0)) / 86400000);
    const idx = Math.abs(dayOfYear + verseOffset) % DAILY_VERSES.length;
    return DAILY_VERSES[idx];
  }

  function formatDuration(sec) {
    const s = Math.max(0, Math.floor(sec));
    const m = Math.floor(s / 60);
    const r = s % 60;
    return `${String(m).padStart(2, '0')}:${String(r).padStart(2, '0')}`;
  }

  function formatShortBrDate(iso) {
    const d = iso instanceof Date ? iso : new Date(iso);
    if (Number.isNaN(d.getTime())) return '—';
    return `${String(d.getDate()).padStart(2, '0')}/${String(d.getMonth() + 1).padStart(2, '0')}`;
  }

  function showToast(msg, ms) {
    if (typeof U.toast === 'function') U.toast(msg, ms || 2200);
  }

  function hideToast() {
    if (typeof U.hideToast === 'function') U.hideToast();
    else $('#toast')?.classList.remove('show');
  }

  function shuffleArray(arr) {
    const copy = arr.slice();
    for (let i = copy.length - 1; i > 0; i -= 1) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function isEditableTarget(target) {
    if (!target || !target.tagName) return false;
    const tag = target.tagName.toLowerCase();
    return tag === 'input' || tag === 'textarea' || tag === 'select' || Boolean(target.isContentEditable);
  }

  function debounce(fn, wait) {
    let t = null;
    return function debounced(...args) {
      window.clearTimeout(t);
      t = window.setTimeout(() => fn.apply(this, args), wait);
    };
  }

  /* ==================== FEEDBACK SONORO & HÁPTICO (OFFLINE) ==================== */
  let audioCtx = null;

  function playTone(kind) {
    const soundEl = $('#prefSound');
    if (soundEl && !soundEl.checked) return;
    try {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (!Ctx) return;
      if (!audioCtx) audioCtx = new Ctx();
      if (audioCtx.state === 'suspended') audioCtx.resume().catch(() => {});

      const now = audioCtx.currentTime;
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.connect(gain);
      gain.connect(audioCtx.destination);

      if (kind === 'hit') {
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(523.25, now);
        osc.frequency.exponentialRampToValueAtTime(783.99, now + 0.09);
        gain.gain.setValueAtTime(0.06, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.16);
        osc.start(now);
        osc.stop(now + 0.17);
      } else if (kind === 'miss') {
        osc.type = 'sine';
        osc.frequency.setValueAtTime(220, now);
        osc.frequency.exponentialRampToValueAtTime(145, now + 0.15);
        gain.gain.setValueAtTime(0.065, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.2);
        osc.start(now);
        osc.stop(now + 0.21);
      } else if (kind === 'combo') {
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(587.33, now);
        osc.frequency.setValueAtTime(739.99, now + 0.06);
        osc.frequency.setValueAtTime(987.77, now + 0.12);
        gain.gain.setValueAtTime(0.06, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.26);
        osc.start(now);
        osc.stop(now + 0.27);
      } else if (kind === 'finish') {
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(523.25, now);
        osc.frequency.setValueAtTime(659.25, now + 0.09);
        osc.frequency.setValueAtTime(783.99, now + 0.18);
        osc.frequency.setValueAtTime(1046.5, now + 0.28);
        gain.gain.setValueAtTime(0.06, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.45);
        osc.start(now);
        osc.stop(now + 0.46);
      }
    } catch (_) {
      // Dispositivo sem suporte ou autoplay bloqueado
    }
  }

  function vibrate(pattern) {
    const vibEl = $('#prefVibrate');
    if (vibEl && !vibEl.checked) return;
    try {
      if (typeof navigator.vibrate === 'function') navigator.vibrate(pattern);
    } catch (_) {}
  }

  /* ==================== ESTILOS COMPLEMENTARES V3 (CSP-SAFE) ==================== */
  function injectEnhancedStyles() {
    if ($('#hnV3Styles')) return;
    const style = document.createElement('style');
    style.id = 'hnV3Styles';
    style.textContent = `
      /* Arena do Altar — Extensões Visuais v3.0 (herda tokens dos 4 temas) */
      .hn-v3-row { display: flex; align-items: center; gap: 8px; flex-wrap: wrap; }
      .hn-v3-search-btn {
        display: flex; align-items: center; justify-content: space-between; gap: 10px;
        width: 100%; padding: 10px 13px; border-radius: var(--radius-md);
        background: var(--surface); border: 1px solid var(--border);
        color: var(--muted); font-size: 0.82rem; font-weight: 600;
        cursor: pointer; transition: border-color 0.15s var(--ease), background 0.15s var(--ease);
      }
      .hn-v3-search-btn:hover { background: var(--surface-2); border-color: var(--border-gold); color: var(--text); }
      .hn-v3-search-left { display: inline-flex; align-items: center; gap: 8px; min-width: 0; }
      .hn-v3-search-left svg { width: 15px; height: 15px; stroke: currentColor; fill: none; stroke-width: 2.2; flex-shrink: 0; }
      .hn-v3-kbd {
        padding: 2px 7px; border-radius: 6px; font-family: var(--font-mono);
        font-size: 0.68rem; font-weight: 700; color: var(--muted);
        background: var(--surface-2); border: 1px solid var(--border-strong);
      }
      /* Plano express de 5 minutos */
      .hn-v3-card {
        display: flex; flex-direction: column; gap: 9px;
        padding: 13px 14px; border-radius: var(--radius-lg);
        background: var(--surface); border: 1px solid var(--border);
        box-shadow: var(--shadow-sm), var(--surface-rim);
      }
      .hn-v3-card-head { display: flex; align-items: center; justify-content: space-between; gap: 8px; }
      .hn-v3-card-kicker {
        font-size: 0.66rem; font-weight: 800; letter-spacing: 0.085em;
        text-transform: uppercase; color: var(--gold-bright);
      }
      .hn-v3-card-title { font-family: var(--font-display); font-size: 1rem; color: var(--text); }
      .hn-v3-express { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 7px; }
      @media (max-width: 580px) { .hn-v3-express { grid-template-columns: 1fr; } }
      .hn-v3-step {
        display: flex; flex-direction: column; gap: 3px; text-align: left;
        padding: 10px 11px; border-radius: var(--radius-md);
        background: var(--surface-2); border: 1px solid var(--border);
        cursor: pointer; transition: border-color 0.15s var(--ease), transform 0.12s var(--ease);
      }
      .hn-v3-step:hover { border-color: var(--border-gold); background: var(--surface-hover); }
      .hn-v3-step:active { transform: scale(0.98); }
      .hn-v3-step.is-done { border-color: var(--ok-border); background: var(--ok-bg); }
      .hn-v3-step-top { display: flex; align-items: center; justify-content: space-between; gap: 6px; font-size: 0.66rem; font-weight: 800; color: var(--gold-bright); text-transform: uppercase; }
      .hn-v3-step.is-done .hn-v3-step-top { color: var(--ok); }
      .hn-v3-step strong { font-size: 0.83rem; color: var(--text); line-height: 1.25; }
      .hn-v3-step span { font-size: 0.72rem; color: var(--muted); line-height: 1.25; }
      /* Heatmap de 28 dias */
      .hn-v3-heatmap { display: grid; grid-template-columns: repeat(7, minmax(0, 1fr)); gap: 5px; margin-top: 6px; }
      .hn-v3-heat-cell {
        aspect-ratio: 1 / 1; min-height: 28px; border-radius: 7px;
        display: flex; align-items: center; justify-content: center;
        font-size: 0.66rem; font-weight: 700; font-variant-numeric: tabular-nums;
        background: var(--surface-2); border: 1px solid var(--border); color: var(--muted);
      }
      .hn-v3-heat-cell.lv-1 { background: var(--gold-bg); border-color: var(--border-gold); color: var(--gold-bright); }
      .hn-v3-heat-cell.lv-2 { background: var(--gold-bg-strong); border-color: var(--gold); color: var(--gold-bright); }
      .hn-v3-heat-cell.lv-3 { background: var(--ok-bg); border-color: var(--ok-border); color: var(--ok); }
      .hn-v3-heat-cell.lv-4 { background: var(--ok); border-color: var(--ok); color: var(--ok-ink); }
      .hn-v3-heat-cell.is-today { box-shadow: 0 0 0 2px var(--gold-bright); }
      .hn-v3-stats-row { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 7px; }
      .hn-v3-mini-stat {
        padding: 8px 9px; border-radius: var(--radius-sm);
        background: var(--surface-2); border: 1px solid var(--border);
        display: flex; flex-direction: column; gap: 2px;
      }
      .hn-v3-mini-stat span { font-size: 0.66rem; text-transform: uppercase; font-weight: 700; color: var(--muted); }
      .hn-v3-mini-stat strong { font-size: 0.96rem; font-variant-numeric: tabular-nums; color: var(--text); }
      /* Módulos fixados */
      .hn-v3-pins { display: flex; flex-wrap: wrap; gap: 6px; }
      .hn-v3-pin-chip {
        display: inline-flex; align-items: center; gap: 6px; padding: 6px 11px;
        border-radius: var(--radius-pill); background: var(--surface-2);
        border: 1px solid var(--border-gold); color: var(--gold-bright);
        font-size: 0.76rem; font-weight: 700; cursor: pointer;
      }
      .hn-v3-pin-chip:hover { background: var(--gold-bg-strong); }
      .hn-v3-pin-btn {
        display: inline-flex; align-items: center; justify-content: center;
        min-width: 34px; min-height: 34px; padding: 0 8px; border-radius: var(--radius-sm);
        background: var(--surface); border: 1px solid var(--border-strong); color: var(--muted);
        cursor: pointer; transition: color 0.14s ease, border-color 0.14s ease, background 0.14s ease;
      }
      .hn-v3-pin-btn.is-pinned { background: var(--gold-bg-strong); border-color: var(--border-gold); color: var(--gold-bright); }
      .hn-v3-pin-btn svg, .hn-atlas-head-actions .btn svg { width: 15px; height: 15px; stroke: currentColor; fill: none; stroke-width: 2.2; stroke-linecap: round; stroke-linejoin: round; display: block; }
      .hn-v3-card-title, .hn-goal-info h1 { margin: 0; }
      .hn-goal-info h1 { font-family: var(--font-display); font-size: clamp(1.18rem, 3.8vw, 1.42rem); line-height: 1.18; color: var(--text); }
      body.hn-modal-open { overflow: hidden; }
      /* Nota de véspera */
      .hn-v3-note-ta {
        width: 100%; min-height: 82px; resize: vertical; padding: 9px 11px;
        border-radius: var(--radius-sm); border: 1px solid var(--border-strong);
        background: var(--surface-2); color: var(--text); font: inherit; font-size: 0.84rem;
        line-height: 1.45;
      }
      .hn-v3-note-ta:focus { outline: none; border-color: var(--gold-bright); }
      /* Modal Duelo Relâmpago Pro */
      .hn-v3-modal-backdrop {
        position: fixed; inset: 0; z-index: 95;
        display: flex; align-items: center; justify-content: center; padding: 14px;
        background: var(--backdrop); backdrop-filter: blur(8px) saturate(135%);
        -webkit-backdrop-filter: blur(8px) saturate(135%);
        opacity: 0; pointer-events: none; transition: opacity 0.2s var(--ease);
      }
      .hn-v3-modal-backdrop.is-open { opacity: 1; pointer-events: auto; }
      .hn-v3-modal {
        width: min(100%, 560px); max-height: 90dvh; overflow-y: auto;
        background: var(--surface); color: var(--text);
        border: 1px solid var(--border-strong); border-radius: var(--radius-xl);
        padding: 16px; box-shadow: var(--shadow-lg), var(--surface-rim);
        transform: translateY(12px) scale(0.985); transition: transform 0.2s var(--ease);
      }
      .hn-v3-modal-backdrop.is-open .hn-v3-modal { transform: translateY(0) scale(1); }
      .hn-v3-blitz-modes { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 7px; margin: 10px 0; }
      .hn-v3-mode-card {
        display: flex; flex-direction: column; gap: 2px; padding: 9px 10px;
        border-radius: var(--radius-md); background: var(--surface-2); border: 1px solid var(--border);
        text-align: left; cursor: pointer;
      }
      .hn-v3-mode-card.is-active { background: var(--gold-bg-strong); border-color: var(--border-gold); }
      .hn-v3-mode-card strong { font-size: 0.82rem; color: var(--text); }
      .hn-v3-mode-card span { font-size: 0.68rem; color: var(--muted); }
      .hn-v3-blitz-hud { display: flex; align-items: center; justify-content: space-between; gap: 8px; flex-wrap: wrap; }
      .hn-v3-combo { color: var(--gold-bright); font-weight: 800; font-size: 0.82rem; }
      .hn-v3-lives { color: var(--bad); font-weight: 800; letter-spacing: 0.08em; }
      .hn-v3-miss-list { display: flex; flex-direction: column; gap: 7px; margin-top: 10px; max-height: 220px; overflow-y: auto; }
      .hn-v3-miss-item { padding: 8px 10px; border-radius: var(--radius-sm); background: var(--surface-2); border: 1px solid var(--border); font-size: 0.79rem; line-height: 1.38; }
      .hn-v3-miss-item strong { display: block; color: var(--text); margin-bottom: 2px; }
      .hn-v3-miss-item span { color: var(--ok); }
      /* Command Palette */
      .hn-v3-cmd-input {
        width: 100%; padding: 11px 13px; border-radius: var(--radius-md);
        background: var(--surface-2); border: 1px solid var(--border-gold);
        color: var(--text); font: inherit; font-size: 0.92rem; margin-bottom: 10px;
      }
      .hn-v3-cmd-input:focus { outline: none; box-shadow: 0 0 0 2px var(--gold-ring); }
      .hn-v3-cmd-list { display: flex; flex-direction: column; gap: 5px; max-height: 54dvh; overflow-y: auto; }
      .hn-v3-cmd-item {
        display: flex; align-items: center; justify-content: space-between; gap: 10px;
        width: 100%; padding: 9px 11px; border-radius: var(--radius-sm);
        background: var(--surface-2); border: 1px solid var(--border);
        text-align: left; cursor: pointer;
      }
      .hn-v3-cmd-item.is-active, .hn-v3-cmd-item:hover { background: var(--gold-bg); border-color: var(--border-gold); }
      .hn-v3-cmd-item strong { display: block; font-size: 0.86rem; color: var(--text); }
      .hn-v3-cmd-item span { display: block; font-size: 0.73rem; color: var(--muted); }
      .hn-v3-cmd-tag {
        flex-shrink: 0; font-size: 0.65rem; font-weight: 800; text-transform: uppercase;
        padding: 3px 7px; border-radius: var(--radius-pill);
        background: var(--surface); border: 1px solid var(--border-strong); color: var(--muted);
      }
      .hn-v3-sheet-item-wrap { display: flex; align-items: stretch; gap: 5px; }
      .hn-v3-sheet-item-wrap > .hn-sheet-item { flex: 1 1 auto; min-width: 0; }
      .hn-v3-verse-foot { display: flex; align-items: center; justify-content: space-between; gap: 8px; flex-wrap: wrap; }
      .hn-v3-verse-tip { font-size: 0.74rem; color: var(--muted); line-height: 1.3; }
      .hn-v3-inline-btn {
        background: transparent; border: 1px solid var(--border-strong); color: var(--text-soft);
        border-radius: var(--radius-pill); padding: 4px 10px; font-size: 0.71rem; font-weight: 700;
        cursor: pointer; transition: border-color 0.14s ease, color 0.14s ease;
      }
      .hn-v3-inline-btn:hover { border-color: var(--border-gold); color: var(--gold-bright); }
      @media (prefers-reduced-motion: reduce) {
        .hn-home.is-entering > *, .hn-v3-modal, .hn-sheet, .hn-ring-fill { animation: none !important; transition: none !important; }
      }
      @media print {
        #hnBlitzBackdrop, #hnCmdBackdrop { display: none !important; }
      }
    `;
    document.head.appendChild(style);
  }

  /* ==================== PONTE DE ESTADO & ARMAZENAMENTO ==================== */
  function readAppState() {
    let raw = null;
    try {
      if (typeof S.load === 'function') raw = S.load();
      else if (typeof S.getState === 'function') raw = S.getState();
      else if (S.state && typeof S.state === 'object') raw = S.state;
    } catch (_) {}
    if (!raw || typeof raw !== 'object') raw = safeReadJSON(MAIN_STORAGE_KEY, {});
    return raw && typeof raw === 'object' ? raw : {};
  }

  function getPrefs() {
    const p = safeReadJSON(V3_PREFS_KEY, {});
    return {
      lastTab: typeof p.lastTab === 'string' ? p.lastTab : 'hoje',
      heatmapOpen: Boolean(p.heatmapOpen),
      noteOpen: Boolean(p.noteOpen)
    };
  }

  function savePrefs(patch) {
    const next = Object.assign(getPrefs(), patch || {});
    safeWriteJSON(V3_PREFS_KEY, next);
    return next;
  }

  function getPins() {
    const list = safeReadJSON(V3_PINS_KEY, []);
    const valid = new Set(STUDY_ITEMS.map((i) => i.atlas));
    if (!Array.isArray(list)) return [];
    return list.filter((id) => valid.has(id)).slice(0, MAX_PINS);
  }

  function togglePin(atlasId) {
    const norm = normalizeAtlasId(atlasId);
    const pins = getPins();
    const idx = pins.indexOf(norm);
    let added = false;
    if (idx >= 0) {
      pins.splice(idx, 1);
    } else {
      if (pins.length >= MAX_PINS) pins.shift();
      pins.push(norm);
      added = true;
    }
    safeWriteJSON(V3_PINS_KEY, pins);
    showToast(added ? 'Módulo fixado na aba Hoje.' : 'Módulo removido dos fixados.');
    return added;
  }

  function readDaysMap() {
    const map = safeReadJSON(DAYS_KEY, {});
    return map && typeof map === 'object' && !Array.isArray(map) ? map : {};
  }

  function writeDaysMap(map) {
    // Mantém até os últimos 120 dias para manter o localStorage leve
    const keys = Object.keys(map).sort();
    if (keys.length > 120) {
      keys.slice(0, keys.length - 120).forEach((k) => delete map[k]);
    }
    safeWriteJSON(DAYS_KEY, map);
  }

  function recordDayActivity(deltaCount, state) {
    if (!Number.isFinite(deltaCount) || deltaCount <= 0) return;
    const map = readDaysMap();
    const today = dateKeyFromDate(new Date());
    const goal = getDailyGoal(state);
    const prev = Math.max(0, Number(map[today]) || 0);
    map[today] = prev + Math.round(deltaCount);
    writeDaysMap(map);
    if (prev < goal && map[today] >= goal) {
      showToast(`Meta diária atingida (${goal}/${goal})! Glória!`);
      playTone('finish');
      vibrate([30, 40, 60]);
    }
  }

  function syncActivityFromState(state) {
    const totalAnswered = getTotalAnswered(state);
    const todayVal = getTodayProgress(state);
    const todayKey = dateKeyFromDate(new Date());
    const map = readDaysMap();

    // Sincroniza valor diário sem sobrescrever para baixo (backup-safe).
    if (todayVal > (Number(map[todayKey]) || 0)) {
      map[todayKey] = todayVal;
      writeDaysMap(map);
    } else if (lastSyncedAnswered >= 0 && totalAnswered > lastSyncedAnswered) {
      const diff = totalAnswered - lastSyncedAnswered;
      if (diff > 0 && diff <= 50 && todayVal <= lastSyncedToday) recordDayActivity(diff, state);
    }
    lastSyncedAnswered = totalAnswered;
    lastSyncedToday = todayVal;
  }

  function clearActivityHistory() {
    safeWriteJSON(DAYS_KEY, {});
    lastSyncedAnswered = getTotalAnswered(readAppState());
    lastSyncedToday = 0;
    scheduleRefresh();
  }

  function getSessionLogs() {
    const list = safeReadJSON(V3_SESSIONS_KEY, []);
    return Array.isArray(list) ? list : [];
  }

  function logSession(entry) {
    const logs = getSessionLogs();
    logs.unshift({
      ts: Date.now(),
      kind: String(entry.kind || 'blitz'),
      score: Number(entry.score) || 0,
      hits: Number(entry.hits) || 0,
      total: Number(entry.total) || 0,
      sec: Number(entry.sec) || 0
    });
    safeWriteJSON(V3_SESSIONS_KEY, logs.slice(0, MAX_SESSION_LOGS));
  }

  function getBackupMeta() {
    const m = safeReadJSON(V3_BACKUP_KEY, {});
    let lastAt = Number(m.lastAt) || 0;
    if (!lastAt && typeof S.getDaysSinceBackup === 'function') {
      try {
        const rawDays = S.getDaysSinceBackup(readAppState());
        const days = Number(rawDays);
        if (rawDays !== null && rawDays !== undefined && rawDays !== '' && Number.isFinite(days) && days >= 0) {
          lastAt = Date.now() - days * 86400000;
        }
      } catch (_) {}
    }
    return { lastAt };
  }

  function markBackupDone() {
    safeWriteJSON(V3_BACKUP_KEY, { lastAt: Date.now() });
    showToast('Backup registrado! Aviso de segurança atualizado.');
    scheduleRefresh();
  }

  function getDailyGoal(state) {
    const sel = $('#dailyGoalSelect');
    const fromDom = sel ? Number(sel.value) : 0;
    const fromState = Number(state?.dailyGoal ?? state?.prefs?.dailyGoal ?? state?.goal) || 0;
    return clamp(fromState || fromDom || 10, 5, 200);
  }

  function getTodayProgress(state) {
    const todayKey = dateKeyFromDate(new Date());
    const fromDays = Number(readDaysMap()[todayKey]) || 0;
    const stateTodayDate = state?.todayDate || state?.daily?.date || state?.lastDay || '';
    const stateTodayCount = stateTodayDate === todayKey
      ? Number(state?.todayCount ?? state?.dailyCount ?? state?.daily?.count) || 0
      : 0;
    const kpiText = $('#kpiGoal')?.textContent || '';
    const match = kpiText.match(/(\d+)\s*\/\s*(\d+)/);
    const fromKpi = match ? Number(match[1]) : 0;
    return Math.max(fromDays, stateTodayCount, fromKpi, 0);
  }

  function getTotalAnswered(state) {
    if (Number.isFinite(Number(state?.totalAnswered))) return Number(state.totalAnswered);
    if (Number.isFinite(Number(state?.answered))) return Number(state.answered);
    const ok = Number(state?.correct ?? state?.totalCorrect ?? 0) || 0;
    const bad = Number(state?.wrong ?? state?.totalWrong ?? 0) || 0;
    if (ok + bad > 0) return ok + bad;
    const cs = state?.chapterStats || state?.byChapter || {};
    return Object.values(cs).reduce((acc, item) => {
      if (!item || typeof item !== 'object') return acc;
      return acc + (Number(item.total ?? item.answered ?? ((Number(item.ok || item.correct) || 0) + (Number(item.wrong) || 0))) || 0);
    }, 0);
  }

  function getActiveErrorsCount(state) {
    const errs = state?.errors || state?.wrongIds || state?.errorNotebook || [];
    if (Array.isArray(errs)) return errs.length;
    if (errs && typeof errs === 'object') return Object.keys(errs).length;
    const chipTxt = $('#errBadge')?.textContent || '';
    const parsed = parseInt(chipTxt, 10);
    return Number.isFinite(parsed) ? parsed : 0;
  }

  function getRecoveredErrorsCount(state) {
    if (Number.isFinite(Number(state?.recoveredErrors))) return Number(state.recoveredErrors);
    const hist = state?.resolvedErrors || state?.recovered || [];
    if (Array.isArray(hist)) return hist.length;
    if (hist && typeof hist === 'object') return Object.keys(hist).length;
    return 0;
  }

  function getDueSrsCount(state) {
    const chipText = $('#fcDueChip')?.textContent || '';
    const fromChip = parseInt(chipText, 10);
    if (Number.isFinite(fromChip) && fromChip >= 0) return fromChip;

    const primarySrs = state?.srs;
    const alternateSrs = state?.flashcards;
    const hasEntries = (value) => value && typeof value === 'object' && Object.keys(value).length > 0;
    const srs = hasEntries(primarySrs) ? primarySrs : (hasEntries(alternateSrs) ? alternateSrs : (primarySrs || alternateSrs || {}));
    const now = Date.now();
    const todayKey = dateKeyFromDate(new Date());

    const dueTime = (value) => {
      if (value instanceof Date) return value.getTime();
      if (typeof value === 'number' && Number.isFinite(value)) {
        // Aceita timestamps em segundos ou milissegundos.
        return value > 0 && value < 1e12 ? value * 1000 : value;
      }
      if (typeof value === 'string') {
        const trimmed = value.trim();
        if (!trimmed) return 0;
        if (/^\d{4}-\d{2}-\d{2}$/.test(trimmed)) {
          // O SRS legado considera o card vencido durante todo o dia indicado.
          return trimmed <= todayKey ? 1 : Number.POSITIVE_INFINITY;
        }
        const numeric = Number(trimmed);
        if (Number.isFinite(numeric)) return numeric > 0 && numeric < 1e12 ? numeric * 1000 : numeric;
        const parsed = Date.parse(trimmed);
        return Number.isFinite(parsed) ? parsed : 0;
      }
      return 0;
    };

    const isDue = (entry) => {
      // No formato antigo, um card sem registro ou sem due entrava na fila de revisão.
      if (entry === undefined || entry === null) return true;
      const rawDue = entry && typeof entry === 'object'
        ? (entry.due ?? entry.nextReview ?? entry.nextAt)
        : entry;
      if (rawDue === undefined || rawDue === null || rawDue === '' || rawDue === 0 || rawDue === false) return true;
      const due = dueTime(rawDue);
      return due > 0 && due <= now;
    };

    const fastCards = Array.isArray(D.FLASHCARDS) ? D.FLASHCARDS : [];
    const quizCards = Array.isArray(D.QUESTIONS) ? D.QUESTIONS : [];
    if (fastCards.length || quizCards.length) {
      const fastDue = fastCards.filter((card) => isDue(srs[card.id])).length;
      const quizDue = quizCards.filter((question) => isDue(srs[`QFC_${question.id}`])).length;
      return fastDue + quizDue;
    }

    return Object.values(srs).filter(isDue).length;
  }

  function getXpAndLevel(state) {
    const xpFromDom = parseInt($('#xpLabel')?.textContent || '', 10);
    const lvlFromDom = parseInt($('#xpLevel')?.textContent || '', 10);
    const xp = Math.max(0, Number(state?.xp) || (Number.isFinite(xpFromDom) ? xpFromDom : 0));
    let official = null;
    try {
      if (typeof S.getLevelInfo === 'function') official = S.getLevelInfo(xp);
    } catch (_) {}
    const level = Math.max(1, Number(official?.level) || Number(state?.level) || (Number.isFinite(lvlFromDom) ? lvlFromDom : Math.floor(xp / 100) + 1));
    const rank = String(official?.rank || state?.rank || $('#xpRank')?.textContent || 'Iniciante do Altar').trim();
    const officialPct = Number(official?.pct);
    const xpInLevel = Number.isFinite(officialPct) ? clamp(officialPct, 0, 100) : (xp % 100);
    const pctToNext = clamp(xpInLevel, 0, 100);
    return { xp, level, rank, xpInLevel, pctToNext };
  }

  function computeStreaks(goal) {
    const map = readDaysMap();
    const today = new Date();
    const todayKey = dateKeyFromDate(today);

    // Sequência atual (backup-safe: tolera se o usuário ainda não respondeu hoje mas respondeu ontem)
    let current = 0;
    const cursor = new Date(today.getFullYear(), today.getMonth(), today.getDate());
    if ((Number(map[todayKey]) || 0) <= 0) cursor.setDate(cursor.getDate() - 1);
    while (true) {
      const k = dateKeyFromDate(cursor);
      if ((Number(map[k]) || 0) > 0) {
        current += 1;
        cursor.setDate(cursor.getDate() - 1);
      } else {
        break;
      }
    }

    // Melhor sequência histórica registrada no mapa local
    const activeKeys = Object.keys(map).filter((k) => (Number(map[k]) || 0) > 0).sort();
    let best = 0;
    let run = 0;
    let prevDate = null;
    activeKeys.forEach((k) => {
      const d = parseDateKey(k);
      if (!d) return;
      if (prevDate && daysBetween(prevDate, d) === 1) run += 1;
      else run = 1;
      if (run > best) best = run;
      prevDate = d;
    });

    const goalHits = activeKeys.filter((k) => (Number(map[k]) || 0) >= goal).length;
    return { current, best: Math.max(best, current), goalHits, totalDays: activeKeys.length };
  }

  function getLast7Days(goal) {
    const map = readDaysMap();
    const today = new Date();
    const out = [];
    for (let i = 6; i >= 0; i -= 1) {
      const d = new Date(today.getFullYear(), today.getMonth(), today.getDate() - i);
      const key = dateKeyFromDate(d);
      const count = Math.max(0, Number(map[key]) || 0);
      out.push({
        key,
        letter: WEEK_LETTERS[d.getDay()],
        dayNum: d.getDate(),
        count,
        isToday: i === 0,
        isActive: count > 0,
        isHit: count >= goal
      });
    }
    return out;
  }

  function getLast28Days(goal) {
    const map = readDaysMap();
    const today = new Date();
    const out = [];
    for (let i = 27; i >= 0; i -= 1) {
      const d = new Date(today.getFullYear(), today.getMonth(), today.getDate() - i);
      const key = dateKeyFromDate(d);
      const count = Math.max(0, Number(map[key]) || 0);
      let lvl = 0;
      if (count >= goal) lvl = 4;
      else if (count >= Math.ceil(goal * 0.6)) lvl = 3;
      else if (count >= Math.ceil(goal * 0.25)) lvl = 2;
      else if (count > 0) lvl = 1;
      out.push({ key, dayNum: d.getDate(), count, lvl, isToday: i === 0 });
    }
    return out;
  }

  function getEpDoneStats() {
    try {
      const raw = safeReadJSON(EP_DONE_KEY, []);
      const doneSet = new Set(Array.isArray(raw) ? raw.map(String) : []);
      const list = window.ALTAR_ESTUDOS_APARTE?.getList?.() || D.ESTUDOS_PARTE || [];
      const total = Array.isArray(list) && list.length ? list.length : 4;
      const count = Array.isArray(list) && list.length
        ? list.filter((m) => doneSet.has(String(m.id))).length
        : Math.min(total, doneSet.size);
      return { count, total };
    } catch (_) {
      return { count: 0, total: 4 };
    }
  }

  function getLessonsInfo(state) {
    const lessons = Array.isArray(D.LESSONS) && D.LESSONS.length
      ? D.LESSONS
      : [
          { id: 'L1', title: 'Lição 01 — Adoração e serviço ao Senhor' },
          { id: 'L2', title: 'Lição 02 — A beleza e a glória do culto' },
          { id: 'L3', title: 'Lição 03 — Sacralidade da família' },
          { id: 'L4', title: 'Lição 04 — Verdadeira adoração (Malaquias)' }
        ];
    const readSet = new Set((state?.readLessons || []).map(String));
    const cs = state?.chapterStats || state?.byChapter || {};

    return lessons.map((l, idx) => {
      const id = String(l.id || `L${idx + 1}`);
      const title = String(l.title || l.name || `Lição 0${idx + 1}`);
      const bucket = cs[id] || cs[String(idx + 1)] || {};
      const ok = Number(bucket.ok ?? bucket.correct ?? 0) || 0;
      const total = Number(bucket.total ?? bucket.answered ?? (ok + (Number(bucket.wrong) || 0))) || 0;
      const acc = total > 0 ? Math.round((ok / total) * 100) : null;
      const read = readSet.has(id) || readSet.has(String(idx + 1));
      const readiness = acc !== null ? Math.round(acc * 0.75 + (read ? 25 : 0)) : (read ? 30 : 0);
      return { id, title, read, ok, total, acc, readiness };
    });
  }

  function getExamCountdown(state) {
    const raw = state?.examDate || state?.prefs?.examDate || $('#examDateInput')?.value || '';
    if (!raw) return null;
    const d = parseDateKey(raw);
    if (!d) return null;
    const days = daysBetween(new Date(), d);
    return { raw, date: d, days };
  }

  function getFavoritesCount(state) {
    const favs = state?.favorites || state?.favs || state?.starred || [];
    if (Array.isArray(favs)) return favs.length;
    if (favs && typeof favs === 'object') return Object.keys(favs).length;
    return 0;
  }

  function getBlitzBest(modeId) {
    if (modeId === 'classic' || !modeId) {
      const localBest = Math.max(
        Number(safeStorageGet(BLITZ_BEST_KEY, '0')) || 0,
        Number(safeStorageGet(DUEL_BEST_KEY, '0')) || 0
      );
      let extrasBest = 0;
      try {
        if (typeof window.ALTAR_EXTRAS?.getDuelBest === 'function') {
          extrasBest = Number(window.ALTAR_EXTRAS.getDuelBest()) || 0;
        }
      } catch (_) {}
      return Math.max(0, localBest, extrasBest);
    }
    const map = safeReadJSON(V3_BLITZ_MODES_KEY, {});
    return Number(map[modeId]) || 0;
  }

  function setBlitzBest(modeId, score) {
    const val = Math.max(0, Math.round(Number(score) || 0));
    if (modeId === 'classic' || !modeId) {
      const prev = getBlitzBest('classic');
      if (val > prev) {
        safeStorageSet(BLITZ_BEST_KEY, String(val));
        safeStorageSet(DUEL_BEST_KEY, String(Math.max(val, Number(safeStorageGet(DUEL_BEST_KEY, '0')) || 0)));
        return true;
      }
      // Harmoniza as chaves antigas sem reduzir nenhum recorde existente.
      const legacy = Math.max(val, prev, Number(safeStorageGet(DUEL_BEST_KEY, '0')) || 0);
      safeStorageSet(BLITZ_BEST_KEY, String(legacy));
      safeStorageSet(DUEL_BEST_KEY, String(legacy));
      return false;
    }
    const map = safeReadJSON(V3_BLITZ_MODES_KEY, {});
    const prev = Number(map[modeId]) || 0;
    if (val > prev) {
      map[modeId] = val;
      safeWriteJSON(V3_BLITZ_MODES_KEY, map);
      return true;
    }
    return false;
  }

  function normalizeQuestionPool(lessonFilter, trapsOnly) {
    const rawSources = [
      window.ALTAR_QUESTIONS,
      D.QUESTIONS,
      D.questions,
      D.QUIZ,
      window.QUESTOES,
      window.QUESTOES_EXTRAS
    ];
    let combined = [];
    rawSources.forEach((src) => {
      if (Array.isArray(src) && src.length) combined = combined.concat(src);
    });

    // Deduplica por id ou enunciado normalizado
    const seen = new Set();
    const out = [];
    combined.forEach((q) => {
      if (!q || typeof q !== 'object') return;
      const text = String(q.question || q.text || q.enunciado || q.prompt || q.q || '').trim();
      const rawOpts = q.options || q.opts || q.alternativas || [];
      if (!text || !Array.isArray(rawOpts) || rawOpts.length < 2) return;
      const type = String(q.type || 'ME').toUpperCase();
      if (type === 'MS') return; // Duelo Relâmpago usa apenas resposta única para agilidade

      const lesson = String(q.chapter || q.lesson || q.ch || q.licao || '').trim().toUpperCase();
      if (lessonFilter && lessonFilter !== 'all') {
        const needle = lessonFilter.replace('L0', 'L').toUpperCase();
        if (!lesson.replace('L0', 'L').includes(needle)) return;
      }
      const isTrap = Boolean(q.trap || q.isTrap || q.pegadinha || (q.tags && String(q.tags).toLowerCase().includes('pegadinha')));
      if (trapsOnly && !isTrap) return;

      const key = String(q.id || normText(text));
      if (seen.has(key)) return;
      seen.add(key);

      let correctIdx = -1;
      if (typeof q.answer === 'number') correctIdx = q.answer;
      else if (typeof q.correct === 'number') correctIdx = q.correct;
      else if (typeof q.ans === 'number') correctIdx = q.ans;
      else if (typeof q.gabarito === 'number') correctIdx = q.gabarito;
      else if (typeof q.answer === 'string' && /^[a-d]$/i.test(q.answer)) {
        correctIdx = q.answer.toUpperCase().charCodeAt(0) - 65;
      }
      if (correctIdx < 0 || correctIdx >= rawOpts.length) return;

      out.push({
        id: key,
        text,
        options: rawOpts.map((o) => String(typeof o === 'object' && o !== null ? (o.text || o.label || '') : o)),
        correctIdx,
        lesson: lesson || 'Geral',
        explain: String(q.explanation || q.explain || q.feedback || q.comentario || '').trim(),
        isTrap
      });
    });
    return out;
  }

  /* ==================== MOTOR ADAPTATIVO (SmartCoach) ==================== */
  function buildCoachSummary(state) {
    const goal = getDailyGoal(state);
    const today = getTodayProgress(state);
    const remaining = Math.max(0, goal - today);
    const errors = getActiveErrorsCount(state);
    const recovered = getRecoveredErrorsCount(state);
    const dueSrs = getDueSrsCount(state);
    const favs = getFavoritesCount(state);
    const lessons = getLessonsInfo(state);
    const ep = getEpDoneStats();
    const xp = getXpAndLevel(state);
    const streaks = computeStreaks(goal);
    const countdown = getExamCountdown(state);
    const backup = getBackupMeta();
    const totalAnswered = getTotalAnswered(state);

    const readCount = lessons.filter((l) => l.read).length;
    let avgReadiness = lessons.length
      ? Math.round(lessons.reduce((a, b) => a + b.readiness, 0) / lessons.length)
      : 0;
    try {
      const officialReadiness = typeof S.getReadiness === 'function'
        ? Number(S.getReadiness(state, lessons.length, (D.SCHEDULE_ITEMS || []).length))
        : NaN;
      if (Number.isFinite(officialReadiness)) avgReadiness = clamp(Math.round(officialReadiness), 0, 100);
    } catch (_) {}

    // Identifica lição prioritária (menor prontidão com questões ou não lida)
    const sortedWeak = lessons.slice().sort((a, b) => {
      if (a.total > 0 && b.total > 0) return (a.acc ?? 0) - (b.acc ?? 0);
      if (a.total > 0 && b.total === 0) return (a.acc ?? 0) < 75 ? -1 : 1;
      if (b.total > 0 && a.total === 0) return (b.acc ?? 0) < 75 ? 1 : -1;
      if (a.read !== b.read) return a.read ? 1 : -1;
      return 0;
    });
    const weakest = sortedWeak[0] || lessons[0];

    const resumeVisible = Boolean($('#btnResumeExam') && !$('#btnResumeExam').classList.contains('hidden'));
    const backupDays = backup.lastAt ? Math.floor((Date.now() - backup.lastAt) / 86400000) : 999;
    const needsBackup = (totalAnswered >= BACKUP_MIN_ANSWERS || readCount >= 1) && backupDays >= BACKUP_WARN_DAYS;

    let cta;
    if (resumeVisible) {
      cta = {
        action: 'resume-exam',
        title: 'Retomar simulado salvo',
        sub: 'Sua prova cronometrada está pausada esperando você'
      };
    } else if (errors >= 3) {
      cta = {
        action: 'errors',
        title: `Revisar ${errors} erros prioritários`,
        sub: 'Recuperar erros é o jeito mais rápido de subir a nota'
      };
    } else if (dueSrs >= 5) {
      cta = {
        action: 'flash',
        title: `Revisar ${dueSrs} flashcards pendentes`,
        sub: 'Repetição espaçada rápida para fixar termos e datas'
      };
    } else if (remaining > 0) {
      const targetName = weakest ? weakest.id : 'Geral';
      cta = {
        action: 'quiz-weak',
        lesson: weakest?.id || 'all',
        title: `Faltam ${remaining} ${remaining === 1 ? 'questão' : 'questões'} para a meta`,
        sub: weakest && weakest.acc !== null
          ? `Foco sugerido: ${targetName} (${weakest.acc}% de acerto)`
          : `Recomendação: praticar ${targetName} agora`
      };
    } else if (readCount < lessons.length) {
      const nextUnread = lessons.find((l) => !l.read) || lessons[0];
      cta = {
        action: 'licoes',
        title: `Ler ${nextUnread.id} e avançar na prontidão`,
        sub: `${readCount}/${lessons.length} lições marcadas como lidas`
      };
    } else {
      cta = {
        action: 'blitz',
        title: 'Jogar Duelo Relâmpago (60s)',
        sub: `Meta batida! Recorde atual: ${getBlitzBest('classic')} pts`
      };
    }

    // Plano Express de 5 minutos (3 micro-ações clicáveis)
    const expressSteps = [
      {
        id: 'read',
        time: '2 min',
        title: readCount < lessons.length ? `Revisar ${weakest?.id || 'L1'}` : 'Estudos à parte',
        sub: readCount < lessons.length ? 'Destaque os alertas de banca' : `${ep.count}/${ep.total} concluídos`,
        done: readCount >= lessons.length && ep.count >= ep.total,
        action: readCount < lessons.length ? 'licoes' : 'estudos-aparte'
      },
      {
        id: 'quiz',
        time: '2 min',
        title: errors > 0 ? `Treinar ${errors} ${errors === 1 ? 'erro' : 'erros'}` : 'Duelo Sprint 30s',
        sub: errors > 0 ? 'Zere seu caderno ativo' : `Recorde: ${getBlitzBest('sprint')} pts`,
        done: remaining === 0 && errors === 0,
        action: errors > 0 ? 'errors' : 'blitz-sprint'
      },
      {
        id: 'srs',
        time: '1 min',
        title: dueSrs > 0 ? `${dueSrs} cards p/ hoje` : 'Fixar com flashcards',
        sub: dueSrs > 0 ? 'Revisão espaçada relâmpago' : 'Fila em dia hoje',
        done: dueSrs === 0 && today > 0,
        action: 'flash'
      }
    ];

    return {
      goal, today, remaining, errors, recovered, dueSrs, favs,
      lessons, readCount, ep, avgReadiness, weakest, xp,
      streaks, countdown, needsBackup, backupDays, totalAnswered,
      cta, expressSteps, resumeVisible
    };
  }

  /* ==================== TEMAS & TIPOGRAFIA UNIFICADOS ==================== */
  function getCurrentTheme() {
    const t = document.documentElement.getAttribute('data-theme')
      || document.body.getAttribute('data-theme')
      || $('#themeSelect')?.value
      || 'dark';
    return THEMES.some((x) => x.id === t) ? t : 'dark';
  }

  function applyTheme(themeId, silent) {
    const found = THEMES.find((t) => t.id === themeId) || THEMES[0];
    document.documentElement.setAttribute('data-theme', found.id);
    document.body.setAttribute('data-theme', found.id);
    const meta = $('#metaThemeColor') || $('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', found.meta);

    const sel = $('#themeSelect');
    if (sel && sel.value !== found.id) {
      sel.value = found.id;
      sel.dispatchEvent(new Event('change', { bubbles: true }));
    }

    syncThemeSwatches(found.id);
    if (!silent) showToast(`Tema: ${found.full}`);
  }

  function syncThemeSwatches(activeId) {
    const cur = activeId || getCurrentTheme();
    $$('[data-hn-theme]').forEach((btn) => {
      const match = btn.dataset.hnTheme === cur;
      btn.classList.toggle('is-active', match);
      btn.setAttribute('aria-pressed', match ? 'true' : 'false');
    });
  }

  /* ==================== MÓDULOS DE ESTUDO & CABEÇALHO ==================== */
  function normalizeAtlasId(id) {
    return id === 'estudos-parte' ? 'estudos-aparte' : (id || 'licoes');
  }

  function isEstudoVisible() {
    const el = $('#tab-estudo');
    return Boolean(el && !el.classList.contains('hidden'));
  }

  function getActiveAtlasId() {
    const panes = $$('#tab-estudo .atlas-pane');
    const visible = panes.find((p) => !p.classList.contains('hidden'));
    if (visible && visible.id && visible.id.startsWith('atlas-')) {
      return normalizeAtlasId(visible.id.slice('atlas-'.length));
    }
    const activeBtn = $('#tab-estudo .subrail [data-atlas].active');
    return normalizeAtlasId(activeBtn ? activeBtn.dataset.atlas : 'licoes');
  }

  function getModuleMeta(atlasId, state) {
    if (atlasId === 'licoes') {
      const readCount = (state.readLessons || []).length;
      const total = (D.LESSONS || []).length || 4;
      return { text: `${readCount}/${total} lidas`, short: `${readCount}/${total}`, tone: readCount >= total && total > 0 ? 'ok' : 'gold' };
    }
    if (atlasId === 'estudos-aparte') {
      const ep = getEpDoneStats();
      return { text: `${ep.count}/${ep.total} concluídos`, short: `${ep.count}/${ep.total}`, tone: ep.count >= ep.total && ep.total > 0 ? 'ok' : 'teal' };
    }
    return null;
  }

  function syncAtlasNonLicoesClass() {
    const inEstudo = isEstudoVisible();
    const activeAtlas = getActiveAtlasId();
    document.body.classList.toggle('atlas-non-licoes', inEstudo && activeAtlas !== 'licoes');
  }

  function ensureAtlasHeader() {
    if (atlasHeader && atlasHeader.isConnected) return atlasHeader;
    const subrail = $('#tab-estudo .subrail');
    const card = subrail?.closest('.card') || $('#tab-estudo .card');
    if (!card) return null;

    atlasHeader = $('#hnAtlasHeader', card) || document.createElement('div');
    atlasHeader.id = 'hnAtlasHeader';
    atlasHeader.className = 'hn-atlas-header';
    atlasHeader.setAttribute('role', 'region');
    atlasHeader.setAttribute('aria-label', 'Módulo de estudo ativo');

    if (subrail && subrail.parentNode) subrail.insertAdjacentElement('afterend', atlasHeader);
    else card.insertBefore(atlasHeader, card.firstChild);

    atlasHeader.addEventListener('click', (ev) => {
      const btn = ev.target.closest('button[data-atlas-act]');
      if (!btn) return;
      const act = btn.dataset.atlasAct;
      if (act === 'menu') openSheet('study');
      else if (act === 'pin') {
        togglePin(getActiveAtlasId());
        lastAtlasHeaderKey = '';
        updateAtlasHeader();
        renderHome();
      } else if (act === 'search') {
        openCommandPalette();
      }
    });
    return atlasHeader;
  }

  function updateAtlasHeader() {
    syncAtlasNonLicoesClass();
    const head = ensureAtlasHeader();
    if (!head) return;
    const activeId = getActiveAtlasId();
    const item = STUDY_ITEMS.find((i) => i.atlas === activeId) || STUDY_ITEMS[0];
    const state = readAppState();
    const meta = getModuleMeta(activeId, state);
    const isPinned = getPins().includes(activeId);
    const key = `${activeId}|${meta?.text || ''}|${isPinned}`;
    if (key === lastAtlasHeaderKey) return;
    lastAtlasHeaderKey = key;

    const chipClass = meta ? (meta.tone === 'ok' ? 'chip ok' : meta.tone === 'teal' ? 'chip teal' : 'chip gold') : '';
    head.innerHTML = `
      <div class="hn-atlas-head-copy">
        <span class="hn-atlas-kicker">Módulo ativo</span>
        <span class="hn-atlas-title">${esc(item.title)}</span>
        <span class="hn-atlas-sub">${esc(item.sub)}</span>
      </div>
      <div class="hn-atlas-head-actions">
        ${meta ? `<span class="${chipClass}">${esc(meta.text)}</span>` : ''}
        <button type="button" class="hn-v3-pin-btn ${isPinned ? 'is-pinned' : ''}" data-atlas-act="pin" aria-pressed="${isPinned ? 'true' : 'false'}" title="${isPinned ? 'Remover da aba Hoje' : 'Fixar na aba Hoje'}" aria-label="Fixar módulo na aba Hoje">${ICONS.pin}</button>
        <button type="button" class="btn btn-sm" data-atlas-act="search" title="Busca rápida (Ctrl+K)" aria-label="Busca rápida">${ICONS.search}</button>
        <button type="button" class="btn btn-sm btn-primary" data-atlas-act="menu">Módulos</button>
      </div>
    `;
  }

  function openAtlasModule(atlasId) {
    const norm = normalizeAtlasId(atlasId);
    goToTab('estudo', true);

    // Procura botão na subrail (ou alias estudos-parte)
    const btn = $(`#tab-estudo .subrail [data-atlas="${norm}"]`)
      || (norm === 'estudos-aparte' ? $('#tab-estudo .subrail [data-atlas="estudos-parte"]') : null);
    if (btn) {
      btn.click();
    } else {
      // Fallback direto nos panes
      $$('#tab-estudo .atlas-pane').forEach((pane) => {
        const match = pane.id === `atlas-${norm}` || (norm === 'estudos-aparte' && pane.id === 'atlas-estudos-parte');
        pane.classList.toggle('hidden', !match);
      });
    }
    syncAtlasNonLicoesClass();
    lastAtlasHeaderKey = '';
    updateAtlasHeader();
    try { window.location.hash = `estudo:${norm}`; } catch (_) {}
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  /* ==================== ROTEAMENTO (HOJE + 6 ABAS) ==================== */
  function triggerOriginalTab(tabId) {
    const navBtn = $(`#nav-dock [data-tab="${tabId}"]`);
    if (navBtn) {
      navBtn.click();
      return;
    }
    ORIGINAL_TABS.forEach((id) => {
      const sec = $(`#tab-${id}`);
      if (sec) sec.classList.toggle('hidden', id !== tabId);
    });
  }

  function setQuizMode(modeId) {
    goToTab('quiz', true);
    const btn = $(`#tab-quiz [data-qmode="${modeId}"]`);
    if (btn) btn.click();
    if (modeId === 'flash') {
      const fastSource = $('#tab-quiz [data-fcsource="fast"]');
      if (fastSource) fastSource.click();
    }
    syncFlashcardFocus();
    const anchor = $(`#quizMode-${modeId}`);
    if (anchor) anchor.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  function setGameMode(modeId) {
    goToTab('jogo', true);
    const btn = $(`#tab-jogo [data-gmode="${modeId}"]`);
    if (btn) btn.click();
  }

  function openLesson(id) {
    openAtlasModule('licoes');
    const lessonId = String(id || '');
    const btn = $$('#chaptersGrid [data-open-lesson]').find((el) => el.dataset.openLesson === lessonId);
    if (btn) btn.click();
  }

  function resetQuizFilters(favorites) {
    const chapter = $('#chapterFilter');
    if (chapter && chapter.value !== 'all') {
      chapter.value = 'all';
      chapter.dispatchEvent(new Event('change', { bubbles: true }));
    }
    try { window.ALTAR_APP?.setTrapMode?.(false, true); } catch (_) {}
    try { window.ALTAR_APP?.setFavMode?.(Boolean(favorites), true); } catch (_) {}
  }

  function openQuizAll() {
    resetQuizFilters(false);
    setQuizMode('mc');
  }

  function openQuizFavs() {
    resetQuizFilters(true);
    setQuizMode('mc');
  }

  function goToTab(tabId, skipHash) {
    const target = tabId === 'hoje' || ORIGINAL_TABS.includes(tabId) ? tabId : 'hoje';
    currentTab = target;
    savePrefs({ lastTab: target });

    if (!homeSection) buildHomeContainer();
    const isHoje = target === 'hoje';

    document.body.classList.toggle('tab-hoje-active', isHoje);
    if (isHoje) {
      ORIGINAL_TABS.forEach((id) => {
        const sec = $(`#tab-${id}`);
        if (sec) sec.classList.add('hidden');
      });
      if (homeSection) {
        homeSection.classList.remove('hidden');
        homeSection.classList.remove('is-entering');
        // Force reflow para reiniciar a entrada suave
        void homeSection.offsetWidth;
        homeSection.classList.add('is-entering');
      }
      renderHome();
    } else {
      if (homeSection) homeSection.classList.add('hidden');
      triggerOriginalTab(target);
      if (target === 'estudo') {
        lastAtlasHeaderKey = '';
        updateAtlasHeader();
      } else if (target === 'quiz') {
        syncFlashcardFocus();
      }
    }

    syncAtlasNonLicoesClass();
    updateBottomNavActive(target);
    if (!skipHash) {
      try {
        if (window.location.hash !== `#${target}`) window.location.hash = target;
      } catch (_) {}
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function handleHashNavigation() {
    const raw = String(window.location.hash || '').replace(/^#/, '').trim();
    if (!raw || raw === 'main-content') return false;
    const [head, sub] = raw.split(':');
    if (head === 'estudo' && sub) {
      openAtlasModule(sub);
      return true;
    }
    if (head === 'quiz' && sub && ['mc', 'short', 'flash'].includes(sub)) {
      setQuizMode(sub);
      return true;
    }
    if (head === 'jogo' && sub && ['pairs', 'chrono'].includes(sub)) {
      setGameMode(sub);
      return true;
    }
    if (head === 'hoje' || ORIGINAL_TABS.includes(head)) {
      goToTab(head, true);
      return true;
    }
    return false;
  }

  /* ==================== ABA "HOJE" EDITORIAL PRO ==================== */
  function buildHomeContainer() {
    const main = $('#main-content');
    if (!main) return null;
    homeSection = $('#tab-hoje');
    if (!homeSection) {
      homeSection = document.createElement('section');
      homeSection.id = 'tab-hoje';
      homeSection.setAttribute('role', 'tabpanel');
      homeSection.setAttribute('aria-label', 'Início e meta de hoje');
      main.insertBefore(homeSection, main.firstChild);
    }

    homeSection.addEventListener('click', (ev) => {
      const btn = ev.target.closest('[data-hn-action]');
      if (!btn) return;
      const act = btn.dataset.hnAction;
      if (act === 'cta') executeCoachAction(btn.dataset.kind, btn.dataset.lesson);
      else if (act === 'step') executeCoachAction(btn.dataset.kind, btn.dataset.lesson);
      else if (act === 'lesson') openLesson(btn.dataset.lesson);
      else if (act === 'search') openCommandPalette();
      else if (act === 'quiz') {
        if (btn.dataset.fav === '1') openQuizFavs();
        else openQuizAll();
      }
      else if (act === 'flash') setQuizMode('flash');
      else if (act === 'short') setQuizMode('short');
      else if (act === 'errors') goToTab('erros');
      else if (act === 'game') goToTab('jogo');
      else if (act === 'prova') goToTab('prova');
      else if (act === 'plano') goToTab('plano');
      else if (act === 'blitz') openBlitzModal(btn.dataset.mode || 'classic');
      else if (act === 'study-menu') openSheet('study');
      else if (act === 'atlas') openAtlasModule(btn.dataset.atlas || 'licoes');
      else if (act === 'backup') {
        goToTab('plano');
        window.setTimeout(() => $('#btnCopyBackup')?.scrollIntoView({ behavior: 'smooth', block: 'center' }), 120);
      } else if (act === 'theme') {
        applyTheme(btn.dataset.hnTheme);
      } else if (act === 'next-verse') {
        verseOffset += 1;
        renderHome();
      } else if (act === 'toggle-heat') {
        heatmapOpen = !heatmapOpen;
        savePrefs({ heatmapOpen });
        renderHome();
      } else if (act === 'toggle-note') {
        noteOpen = !noteOpen;
        savePrefs({ noteOpen });
        renderHome();
      } else if (act === 'clear-note') {
        safeStorageSet(V3_NOTE_KEY, '');
        showToast('Nota de véspera limpa.');
        renderHome();
      }
    });

    homeSection.addEventListener('input', (ev) => {
      if (ev.target && ev.target.id === 'hnV3NoteInput') {
        safeStorageSet(V3_NOTE_KEY, String(ev.target.value || '').slice(0, 1000));
      }
    });
    return homeSection;
  }

  function executeCoachAction(kind, lesson) {
    if (kind === 'resume-exam') {
      goToTab('prova');
      window.setTimeout(() => $('#btnResumeExam')?.click(), 60);
    } else if (kind === 'errors') {
      goToTab('erros');
    } else if (kind === 'flash') {
      setQuizMode('flash');
    } else if (kind === 'licoes') {
      openAtlasModule('licoes');
    } else if (kind === 'estudos-aparte') {
      openAtlasModule('estudos-aparte');
    } else if (kind === 'blitz') {
      openBlitzModal('classic');
    } else if (kind === 'blitz-sprint') {
      openBlitzModal('sprint');
    } else if (kind === 'quick-session') {
      if (typeof window.ALTAR_EXTRAS?.openQuickSession === 'function') window.ALTAR_EXTRAS.openQuickSession();
      else openQuizAll();
    } else if (kind === 'quiz-weak') {
      setQuizMode('mc');
      if (lesson && lesson !== 'all') {
        const sel = $('#chapterFilter');
        if (sel) {
          const match = Array.from(sel.options).find((o) => o.value.toUpperCase().includes(lesson.replace('L0', 'L').toUpperCase()) || o.text.toUpperCase().includes(lesson.toUpperCase()));
          if (match) {
            sel.value = match.value;
            sel.dispatchEvent(new Event('change', { bubbles: true }));
          }
        }
      }
    } else {
      goToTab('quiz');
    }
  }

  function renderHome() {
    if (!homeSection) buildHomeContainer();
    if (!homeSection) return;

    const state = readAppState();
    syncActivityFromState(state);
    const c = buildCoachSummary(state);
    const curTheme = getCurrentTheme();
    const verse = getDailyVerse();
    const pins = getPins();
    const noteText = safeStorageGet(V3_NOTE_KEY, '');

    const pct = clamp(Math.round((c.today / c.goal) * 100), 0, 100);
    const dashOffset = RING_CIRC * (1 - pct / 100);
    const doneGoal = c.today >= c.goal;
    const week = getLast7Days(c.goal);
    const heat = heatmapOpen ? getLast28Days(c.goal) : [];

    // Título e texto dinâmico da contagem regressiva
    let topRightPill = `<button type="button" class="hn-pill is-gold is-btn" data-hn-action="plano">Nív. ${c.xp.level} • ${esc(c.xp.rank)}</button>`;
    if (c.countdown) {
      const cdTxt = c.countdown.days > 0
        ? `Faltam ${c.countdown.days}d`
        : c.countdown.days === 0 ? 'É hoje!' : 'Concluída';
      topRightPill = `<button type="button" class="hn-pill is-gold is-btn" data-hn-action="plano">${ICONS.calendar}<span>${esc(cdTxt)}</span></button>`;
    }

    const trailHtml = LEVEL_TRAIL.map((step, i) => {
      const next = LEVEL_TRAIL[i + 1];
      const isDone = c.xp.level >= (next ? next.minLvl : 999);
      const isCurrent = c.xp.level >= step.minLvl && !isDone;
      const cls = isDone ? 'is-done' : isCurrent ? 'is-current' : '';
      return `<div class="hn-trail-step ${cls}"><strong>${esc(step.name)}</strong><span>${esc(step.label)}</span></div>`;
    }).join('');

    const weekHtml = week.map((d) => {
      const cls = [
        'hn-day',
        d.isToday ? 'is-today' : '',
        d.isHit ? 'is-hit' : d.isActive ? 'is-active' : ''
      ].filter(Boolean).join(' ');
      return `
        <div class="${cls}" title="${esc(d.key)}: ${d.count} ${d.count === 1 ? 'questão' : 'questões'}">
          <span class="hn-day-lbl">${esc(d.letter)}</span>
          <span class="hn-day-dot">${d.isHit ? '✓' : d.dayNum}</span>
        </div>
      `;
    }).join('');

    const heatHtml = heatmapOpen ? `
      <div class="hn-v3-stats-row">
        <div class="hn-v3-mini-stat"><span>Sequência</span><strong>${c.streaks.current}d</strong></div>
        <div class="hn-v3-mini-stat"><span>Recorde</span><strong>${c.streaks.best}d</strong></div>
        <div class="hn-v3-mini-stat"><span>Metas batidas</span><strong>${c.streaks.goalHits}d</strong></div>
      </div>
      <div class="hn-v3-heatmap" aria-label="Atividade dos últimos 28 dias">
        ${heat.map((d) => `<div class="hn-v3-heat-cell ${d.lvl ? `lv-${d.lvl}` : ''} ${d.isToday ? 'is-today' : ''}" title="${esc(d.key)}: ${d.count} questões">${d.dayNum}</div>`).join('')}
      </div>
    ` : '';

    const pinsHtml = pins.length ? `
      <div class="hn-v3-card">
        <div class="hn-v3-card-head">
          <span class="hn-v3-card-kicker">Seus fixados</span>
          <button type="button" class="hn-v3-inline-btn" data-hn-action="study-menu">Gerenciar</button>
        </div>
        <div class="hn-v3-pins">
          ${pins.map((id) => {
            const it = STUDY_ITEMS.find((x) => x.atlas === id);
            if (!it) return '';
            return `<button type="button" class="hn-v3-pin-chip" data-hn-action="atlas" data-atlas="${esc(id)}">${esc(it.title)}</button>`;
          }).join('')}
        </div>
      </div>
    ` : '';

    const backupBannerHtml = c.needsBackup ? `
      <div class="hn-backup-banner" role="alert">
        <div>
          <strong>Hora de proteger seu progresso</strong>
          <span>Você já respondeu ${c.totalAnswered} questões neste aparelho. Copie seu backup local para não perder a ofensiva.</span>
        </div>
        <button type="button" class="btn btn-sm btn-primary" data-hn-action="backup">Fazer backup</button>
      </div>
    ` : '';

    const lessonsHtml = c.lessons.map((l) => {
      const metaText = l.acc !== null ? `${l.acc}% (${l.ok}/${l.total})` : (l.read ? 'Lida' : 'Pendente');
      const tone = l.acc !== null ? (l.acc >= 80 ? 'is-done' : l.acc < 55 ? 'is-low' : '') : (l.read ? 'is-done' : '');
      const width = l.acc !== null ? l.acc : (l.read ? 30 : 0);
      return `
        <button type="button" class="hn-lesson-row" data-hn-action="lesson" data-lesson="${esc(l.id)}">
          <div class="hn-lesson-main">
            <div class="hn-lesson-top">
              <span class="hn-lesson-name">${esc(l.title)}</span>
              <span class="hn-lesson-meta ${tone}">${esc(metaText)}</span>
            </div>
            <div class="hn-mini-track"><div class="hn-mini-fill ${tone}" style="width:${clamp(width, 0, 100)}%;"></div></div>
          </div>
        </button>
      `;
    }).join('');

    const themeButtons = THEMES.map((t) => `
      <button type="button" class="hn-swatch ${t.id === curTheme ? 'is-active' : ''}" data-hn-action="theme" data-hn-theme="${esc(t.id)}" aria-pressed="${t.id === curTheme ? 'true' : 'false'}">
        <span class="hn-swatch-dot"></span><span>${esc(t.label)}</span>
      </button>
    `).join('');

    const expressHtml = c.expressSteps.map((s) => `
      <button type="button" class="hn-v3-step ${s.done ? 'is-done' : ''}" data-hn-action="step" data-kind="${esc(s.action)}">
        <span class="hn-v3-step-top"><span>${esc(s.time)}</span><span>${s.done ? 'Feito ✓' : 'Ir →'}</span></span>
        <strong>${esc(s.title)}</strong>
        <span>${esc(s.sub)}</span>
      </button>
    `).join('');

    const nextXpMissing = Math.max(0, 100 - c.xp.xpInLevel);
    const goalDesc = doneGoal
      ? 'Meta concluída hoje! Mantenha o ritmo com um Duelo Relâmpago ou revise favoritos.'
      : `Faltam ${c.remaining} ${c.remaining === 1 ? 'questão' : 'questões'} para fechar seu alvo diário.`;

    homeSection.innerHTML = `
      <div class="hn-home">
        <article class="hn-hero" aria-label="Resumo diário">
          <div class="hn-top-row">
            <span class="hn-pill">${ICONS.flame}<span>${c.streaks.current} ${c.streaks.current === 1 ? 'dia' : 'dias'}</span></span>
            ${topRightPill}
          </div>
          <div class="hn-main-goal">
            <div class="hn-ring-wrap">
              <svg class="hn-ring-svg" viewBox="0 0 90 90" aria-hidden="true">
                <circle class="hn-ring-track" cx="45" cy="45" r="${RING_RADIUS}"></circle>
                <circle class="hn-ring-fill ${doneGoal ? 'is-done' : ''}" cx="45" cy="45" r="${RING_RADIUS}" stroke-dasharray="${RING_CIRC.toFixed(2)}" stroke-dashoffset="${dashOffset.toFixed(2)}"></circle>
              </svg>
              <div class="hn-ring-center">
                <span class="hn-ring-val">${c.today}/${c.goal}</span>
                <span class="hn-ring-sub ${doneGoal ? 'is-done' : ''}">${doneGoal ? 'Batida' : 'Hoje'}</span>
              </div>
            </div>
            <div class="hn-goal-info">
              <h1>${esc(getGreeting())}</h1>
              <p class="hn-goal-desc">${esc(goalDesc)}</p>
              <div class="hn-xp-line">
                <span><strong>${c.xp.xp} XP</strong> • Prontidão ${c.avgReadiness}%</span>
                <span>+${nextXpMissing} p/ nív. ${c.xp.level + 1}</span>
              </div>
            </div>
          </div>
          <div class="hn-trail" aria-label="Trilha de níveis">${trailHtml}</div>
          <div class="hn-recovered-bar">
            <span>Erros ativos: <strong>${c.errors}</strong> • Recuperados: <strong>${c.recovered}</strong></span>
            <button type="button" class="hn-v3-inline-btn" data-hn-action="toggle-heat">${heatmapOpen ? 'Ocultar 28d' : 'Ver 28 dias'}</button>
          </div>
          <div class="hn-week" aria-label="Últimos 7 dias">${weekHtml}</div>
          ${heatHtml}
        </article>

        ${backupBannerHtml}

        <button type="button" class="hn-cta-primary" data-hn-action="cta" data-kind="${esc(c.cta.action)}" data-lesson="${esc(c.cta.lesson || 'all')}">
          <span class="hn-cta-copy">
            <span class="hn-cta-title">${esc(c.cta.title)}</span>
            <span class="hn-cta-sub">${esc(c.cta.sub)}</span>
          </span>
          <span class="hn-cta-arrow" aria-hidden="true">→</span>
        </button>

        <button type="button" class="hn-v3-search-btn" data-hn-action="search" aria-label="Abrir busca rápida">
          <span class="hn-v3-search-left">${ICONS.search}<span>Buscar lição, módulo, termo ou ação…</span></span>
          <span class="hn-v3-kbd">Ctrl+K</span>
        </button>

        ${pinsHtml}

        <section class="hn-v3-card" aria-label="Plano express de 5 minutos">
          <div class="hn-v3-card-head">
            <div>
              <span class="hn-v3-card-kicker">Sessão rápida</span>
              <h2 class="hn-v3-card-title">Plano Express de 5 minutos</h2>
            </div>
            <span class="chip gold">${c.expressSteps.filter((x) => x.done).length}/3</span>
          </div>
          <div class="hn-v3-express">${expressHtml}</div>
        </section>

        <div class="hn-quick-grid" aria-label="Atalhos principais">
          <button type="button" class="hn-quick" data-hn-action="blitz" data-mode="classic">
            <span class="hn-quick-ico">${ICONS.bolt}</span>
            <span class="hn-quick-copy">
              <span class="hn-quick-title">Duelo 60s</span>
              <span class="hn-quick-sub">Recorde: ${getBlitzBest('classic')} pts</span>
            </span>
          </button>
          <button type="button" class="hn-quick" data-hn-action="study-menu">
            <span class="hn-quick-ico is-teal">${ICONS.book}</span>
            <span class="hn-quick-copy">
              <span class="hn-quick-title">Estudar</span>
              <span class="hn-quick-sub">${c.readCount}/${c.lessons.length} lições • ${c.ep.count}/${c.ep.total} extras</span>
            </span>
          </button>
          <button type="button" class="hn-quick" data-hn-action="prova">
            <span class="hn-quick-ico is-ok">${ICONS.timer}</span>
            <span class="hn-quick-copy">
              <span class="hn-quick-title">Simulado</span>
              <span class="hn-quick-sub">${c.resumeVisible ? 'Em andamento' : '10, 20 ou 30q'}</span>
            </span>
          </button>
          <button type="button" class="hn-quick" data-hn-action="errors">
            <span class="hn-quick-ico is-bad">${ICONS.alert}</span>
            <span class="hn-quick-copy">
              <span class="hn-quick-title">Caderno</span>
              <span class="hn-quick-sub">${c.errors} ${c.errors === 1 ? 'erro ativo' : 'erros ativos'}</span>
            </span>
          </button>
          <button type="button" class="hn-quick" data-hn-action="game">
            <span class="hn-quick-ico is-teal">${ICONS.game}</span>
            <span class="hn-quick-copy">
              <span class="hn-quick-title">Jogos</span>
              <span class="hn-quick-sub">Pares e cronologia</span>
            </span>
          </button>
          <button type="button" class="hn-quick" data-hn-action="quiz" data-fav="1">
            <span class="hn-quick-ico">${ICONS.star}</span>
            <span class="hn-quick-copy">
              <span class="hn-quick-title">Favoritas</span>
              <span class="hn-quick-sub">${c.favs} ${c.favs === 1 ? 'salva' : 'salvas'}</span>
            </span>
          </button>
        </div>

        <article class="hn-srs-card" aria-label="Revisão espaçada">
          <div class="hn-srs-copy">
            <span class="hn-srs-kicker">Revisão Espaçada (SRS)</span>
            <span class="hn-srs-title">${c.dueSrs > 0 ? `${c.dueSrs} cards prontos para hoje` : 'Memória em dia!'}</span>
            <span class="hn-srs-sub">Toque para virar ou deslize para a esquerda/direita no celular.</span>
          </div>
          <button type="button" class="btn btn-teal btn-sm" data-hn-action="flash">Revisar</button>
        </article>

        <section class="hn-v3-card" aria-label="Prontidão por lição">
          <div class="hn-readiness-head hn-v3-card-head">
            <div>
              <span class="hn-v3-card-kicker">Raio-X das 4 Lições</span>
              <h2 class="hn-v3-card-title">Prontidão Geral: ${c.avgReadiness}%</h2>
            </div>
            <button type="button" class="hn-v3-inline-btn" data-hn-action="errors">Ver tudo</button>
          </div>
          <div class="hn-mini-track hn-readiness-track"><div class="hn-mini-fill ${c.avgReadiness >= 80 ? 'is-done' : ''}" style="width:${c.avgReadiness}%;"></div></div>
          <div class="hn-lessons">${lessonsHtml}</div>
        </section>

        <section class="hn-v3-card" aria-label="Nota rápida de véspera">
          <div class="hn-v3-card-head">
            <div>
              <span class="hn-v3-card-kicker">Anotações locais</span>
              <h2 class="hn-v3-card-title">Cola rápida de véspera</h2>
            </div>
            <button type="button" class="hn-v3-inline-btn" data-hn-action="toggle-note">${noteOpen ? 'Recolher' : (noteText ? 'Ver nota' : 'Anotar')}</button>
          </div>
          ${noteOpen ? `
            <textarea id="hnV3NoteInput" class="hn-v3-note-ta" maxlength="1000" placeholder="Anote datas, termos em hebraico ou versículos para revisar antes da prova…">${esc(noteText)}</textarea>
            <div class="hn-v3-verse-foot">
              <span class="hn-v3-verse-tip">Salvo automaticamente neste aparelho.</span>
              ${noteText ? '<button type="button" class="hn-v3-inline-btn" data-hn-action="clear-note">Limpar</button>' : ''}
            </div>
          ` : ''}
        </section>

        <article class="hn-verse-card" aria-label="Versículo do dia">
          <p class="hn-daily-quote">${esc(verse.text)}</p>
          <div class="hn-v3-verse-foot">
            <span class="hn-daily-ref">${esc(verse.ref)}</span>
            <button type="button" class="hn-v3-inline-btn" data-hn-action="next-verse">Outro versículo</button>
          </div>
          ${verse.tip ? `<span class="hn-v3-verse-tip">${esc(verse.tip)}</span>` : ''}
        </article>

        <div class="hn-theme-strip" role="group" aria-label="Trocar tema">
          <span class="hn-theme-lbl">Aparência</span>
          <div class="hn-theme-swatches">${themeButtons}</div>
        </div>
      </div>
    `;
  }

  /* ==================== NAVEGAÇÃO INFERIOR (5 ABAS) ==================== */
  function buildBottomNav() {
    const legacyDock = $('#nav-dock');
    const existing = $('#hnBottomNav');
    if (existing) {
      bottomNav = existing;
      if (legacyDock && bottomNav.isConnected) {
        legacyDock.classList.add('hn-hidden-legacy');
      }
      return bottomNav;
    }

    bottomNav = document.createElement('nav');
    bottomNav.id = 'hnBottomNav';
    bottomNav.className = 'hn-bottom-nav';
    bottomNav.setAttribute('aria-label', 'Navegação principal');

    const tabs = [
      { id: 'hoje', label: 'Hoje', icon: 'home' },
      { id: 'estudo', label: 'Estudar', icon: 'book' },
      { id: 'quiz', label: 'Quiz', icon: 'quiz' },
      { id: 'prova', label: 'Prova', icon: 'prova' },
      { id: 'mais', label: 'Mais', icon: 'more' }
    ];

    bottomNav.innerHTML = tabs.map((t) => `
      <button type="button" class="hn-nav-btn" data-hn-nav="${t.id}" aria-label="${esc(t.label)}">
        ${ICONS[t.icon]}
        <span>${esc(t.label)}</span>
        ${t.id === 'mais' ? '<span class="hn-nav-badge hidden" id="hnMoreBadge">0</span>' : ''}
      </button>
    `).join('');

    // Usa o pai real do #main-content; não presume que seja a primeira .wrap.
    const main = $('#main-content');
    if (main && main.parentNode) {
      main.parentNode.insertBefore(bottomNav, main);
    } else {
      document.body.appendChild(bottomNav);
    }

    // Só oculta a navegação legada depois de confirmar a inserção da nova barra.
    if (legacyDock && bottomNav.isConnected) {
      legacyDock.classList.add('hn-hidden-legacy');
    }

    bottomNav.addEventListener('click', (ev) => {
      const btn = ev.target.closest('[data-hn-nav]');
      if (!btn) return;
      const id = btn.dataset.hnNav;
      if (id === 'mais') openSheet('more');
      else if (id === 'estudo' && currentTab === 'estudo') openSheet('study');
      else goToTab(id);
    });
    return bottomNav;
  }

  function updateBottomNavActive(tabId) {
    if (!bottomNav) return;
    const mapped = ['erros', 'jogo', 'plano'].includes(tabId) ? 'mais' : tabId;
    $$('[data-hn-nav]', bottomNav).forEach((btn) => {
      const active = btn.dataset.hnNav === mapped;
      if (active) btn.setAttribute('aria-current', 'page');
      else btn.removeAttribute('aria-current');
    });
  }

  function updateMoreBadge() {
    const badge = $('#hnMoreBadge');
    if (!badge) return;
    const errs = getActiveErrorsCount(readAppState());
    if (errs === lastMoreBadgeVal) return;
    lastMoreBadgeVal = errs;
    if (errs > 0) {
      badge.textContent = errs > 99 ? '99+' : String(errs);
      badge.classList.remove('hidden');
      badge.setAttribute('aria-label', `${errs} erros ativos`);
    } else {
      badge.textContent = '0';
      badge.classList.add('hidden');
    }
  }

  function syncModalScrollLock() {
    const anyOpen = Boolean(
      sheetBackdrop?.classList.contains('is-open')
      || blitzBackdrop?.classList.contains('is-open')
      || cmdBackdrop?.classList.contains('is-open')
    );
    document.body.classList.toggle('hn-modal-open', anyOpen);
  }

  /* ==================== BOTTOM SHEET (MAIS & ESTUDAR) ==================== */
  function buildSheet() {
    if ($('#hnSheetBackdrop')) {
      sheetBackdrop = $('#hnSheetBackdrop');
      sheetPanel = $('.hn-sheet', sheetBackdrop);
      sheetTitle = $('#hnSheetTitle', sheetBackdrop);
      sheetList = $('#hnSheetList', sheetBackdrop);
      sheetPrefs = $('#hnSheetPrefs', sheetBackdrop);
      return sheetBackdrop;
    }

    sheetBackdrop = document.createElement('div');
    sheetBackdrop.id = 'hnSheetBackdrop';
    sheetBackdrop.className = 'hn-sheet-backdrop';
    sheetBackdrop.setAttribute('aria-hidden', 'true');
    sheetBackdrop.innerHTML = `
      <div class="hn-sheet" role="dialog" aria-modal="true" aria-labelledby="hnSheetTitle">
        <div class="hn-sheet-handle" aria-hidden="true"></div>
        <div class="hn-sheet-head">
          <h3 id="hnSheetTitle">Menu</h3>
          <button type="button" class="icon-btn" id="hnSheetClose" aria-label="Fechar menu">✕</button>
        </div>
        <div class="hn-sheet-list" id="hnSheetList"></div>
        <div class="hn-sheet-prefs" id="hnSheetPrefs"></div>
      </div>
    `;
    document.body.appendChild(sheetBackdrop);

    sheetPanel = $('.hn-sheet', sheetBackdrop);
    sheetTitle = $('#hnSheetTitle', sheetBackdrop);
    sheetList = $('#hnSheetList', sheetBackdrop);
    sheetPrefs = $('#hnSheetPrefs', sheetBackdrop);

    sheetBackdrop.addEventListener('click', (ev) => {
      if (ev.target === sheetBackdrop || ev.target.closest('#hnSheetClose')) {
        closeSheet();
        return;
      }
      const themeBtn = ev.target.closest('[data-hn-theme]');
      if (themeBtn) {
        applyTheme(themeBtn.dataset.hnTheme);
        return;
      }
      const fontBtn = ev.target.closest('[data-hn-font-act]');
      if (fontBtn) {
        const act = fontBtn.dataset.hnFontAct;
        if (act === 'dec') $('#btnFontDec')?.click();
        else if (act === 'inc') $('#btnFontInc')?.click();
        else if (act === 'toggle') $('#btnFontToggle')?.click();
        else if (act === 'share') {
          closeSheet();
          ($('#btnShareApp') || $('#btnShareApp2'))?.click();
        }
        return;
      }
      const pinBtn = ev.target.closest('[data-sheet-pin]');
      if (pinBtn) {
        togglePin(pinBtn.dataset.sheetPin);
        openSheet('study');
        renderHome();
        return;
      }
      const item = ev.target.closest('[data-sheet-act]');
      if (!item) return;
      const act = item.dataset.sheetAct;
      const arg = item.dataset.sheetArg || '';
      closeSheet();
      if (act === 'href' && arg) window.location.href = arg;
      else if (act === 'atlas') openAtlasModule(arg);
      else if (act === 'quick-session') executeCoachAction('quick-session');
      else if (act === 'favorites') openQuizFavs();
      else if (act === 'tab') goToTab(arg);
      else if (act === 'blitz') openBlitzModal(arg || 'classic');
      else if (act === 'search') openCommandPalette();
      else if (act === 'flash') setQuizMode('flash');
      else if (act === 'short') setQuizMode('short');
      else if (act === 'share') ($('#btnShareApp') || $('#btnShareApp2'))?.click();
      else if (act === 'account') $('#btnAccount')?.click();
    });

    // Gesto de arrastar para baixo no mobile fecha a sheet
    let startY = 0;
    let deltaY = 0;
    let dragging = false;
    sheetPanel.addEventListener('touchstart', (ev) => {
      if (sheetPanel.scrollTop > 0) return;
      startY = ev.touches[0].clientY;
      deltaY = 0;
      dragging = true;
    }, { passive: true });
    sheetPanel.addEventListener('touchmove', (ev) => {
      if (!dragging) return;
      deltaY = Math.max(0, ev.touches[0].clientY - startY);
      if (deltaY > 6) sheetPanel.style.transform = `translateY(${deltaY}px)`;
    }, { passive: true });
    sheetPanel.addEventListener('touchend', () => {
      if (!dragging) return;
      dragging = false;
      sheetPanel.style.transform = '';
      if (deltaY > 95) closeSheet();
    });

    return sheetBackdrop;
  }

  function renderSheetPrefs() {
    if (!sheetPrefs) return;
    const cur = getCurrentTheme();
    sheetPrefs.innerHTML = `
      <div class="hn-sheet-prefs-head">
        <span>Aparência & Leitura</span>
        <span>${esc(THEMES.find((t) => t.id === cur)?.label || 'Safira')}</span>
      </div>
      <div class="hn-theme-swatches">
        ${THEMES.map((t) => `
          <button type="button" class="hn-swatch ${t.id === cur ? 'is-active' : ''}" data-hn-theme="${esc(t.id)}" aria-pressed="${t.id === cur ? 'true' : 'false'}">
            <span class="hn-swatch-dot"></span><span>${esc(t.label)}</span>
          </button>
        `).join('')}
      </div>
      <div class="hn-font-row">
        <button type="button" class="btn btn-sm" data-hn-font-act="dec" aria-label="Diminuir fonte">A−</button>
        <button type="button" class="btn btn-sm" data-hn-font-act="inc" aria-label="Aumentar fonte">A+</button>
        <button type="button" class="btn btn-sm" data-hn-font-act="toggle" aria-label="Alternar tipografia">Aa</button>
        <button type="button" class="btn btn-sm" data-hn-font-act="share" aria-label="Compartilhar">Enviar</button>
      </div>
    `;
  }

  function openSheet(mode) {
    if (!sheetBackdrop) buildSheet();
    lastFocusedEl = document.activeElement;
    const state = readAppState();

    if (mode === 'study') {
      sheetTitle.textContent = 'Estudar — Módulos';
      const activeAtlas = getActiveAtlasId();
      const pins = new Set(getPins());
      sheetList.innerHTML = STUDY_ITEMS.map((item) => {
        const meta = getModuleMeta(item.atlas, state);
        const isActive = isEstudoVisible() && item.atlas === activeAtlas;
        const pinned = pins.has(item.atlas);
        return `
          <div class="hn-v3-sheet-item-wrap">
            <button type="button" class="hn-sheet-item ${isActive ? 'is-active' : ''}" data-sheet-act="atlas" data-sheet-arg="${esc(item.atlas)}">
              <span class="hn-quick-ico ${esc(item.tone)}">${ICONS[item.icon] || ICONS.book}</span>
              <span class="hn-sheet-item-copy">
                <span class="hn-sheet-item-title">${esc(item.title)}</span>
                <span class="hn-sheet-item-sub">${esc(meta ? `${item.sub} • ${meta.text}` : item.sub)}</span>
              </span>
              <span class="hn-sheet-arrow" aria-hidden="true">›</span>
            </button>
            <button type="button" class="hn-v3-pin-btn ${pinned ? 'is-pinned' : ''}" data-sheet-pin="${esc(item.atlas)}" aria-label="${pinned ? 'Desafixar' : 'Fixar'} ${esc(item.title)} na aba Hoje" title="${pinned ? 'Desafixar de Hoje' : 'Fixar em Hoje'}">${ICONS.pin}</button>
          </div>
        `;
      }).join('');
      sheetPrefs.classList.add('hidden');
    } else {
      sheetTitle.textContent = 'Mais recursos';
      const errs = getActiveErrorsCount(state);
      const due = getDueSrsCount(state);
      const ep = getEpDoneStats();
      const entries = [
        { act: 'quick-session', arg: '', icon: 'timer', tone: 'is-teal', title: 'Sessão Rápida (5 min)', sub: 'Sessão integrada: questões + flashcards' },
        { act: 'favorites', arg: '', icon: 'star', tone: '', title: 'Favoritas / Dúvidas', sub: `${getFavoritesCount(state)} questões salvas` },
        { act: 'tab', arg: 'erros', icon: 'alert', tone: 'is-bad', title: 'Desempenho & Erros', sub: `${errs} ${errs === 1 ? 'erro ativo' : 'erros ativos'} no caderno` },
        { act: 'tab', arg: 'jogo', icon: 'game', tone: 'is-teal', title: 'Jogos de Fixação', sub: 'Associação de pares e cronologia' },
        { act: 'href', arg: './jogos/lacunas/index.html', icon: 'note', tone: 'is-teal', title: 'Completar Lacunas', sub: 'Preencha termos-chave da apostila e versículos' },
        { act: 'href', arg: './jogos/referencias/index.html', icon: 'compass', tone: 'is-teal', title: 'Batalha de Referências', sub: 'Acerte livro, capítulo e versículo' },
        { act: 'blitz', arg: 'classic', icon: 'bolt', tone: '', title: 'Duelo Relâmpago (60s)', sub: `3 modos • Recorde: ${getBlitzBest('classic')} pts` },
        { act: 'flash', arg: '', icon: 'layers', tone: 'is-teal', title: 'Flashcards SRS', sub: `${due} pendentes para revisão hoje` },
        { act: 'href', arg: './modulos/banca/index.html', icon: 'shield', tone: 'is-bad', title: 'Detetive da Banca', sub: 'Caça às pegadinhas e alertas editoriais' },
        { act: 'href', arg: './modulos/leitura/index.html', icon: 'book', tone: 'is-teal', title: 'Leitura ARC', sub: 'Leitura bíblica guiada de Levítico & Malaquias' },
        { act: 'href', arg: './modulos/vespera/index.html', icon: 'timer', tone: '', title: 'Modo Véspera', sub: 'Revisão turbo de reta final para a prova' },
        { act: 'atlas', arg: 'estudos-aparte', icon: 'fileText', tone: 'is-teal', title: 'Estudos à parte', sub: `${ep.count}/${ep.total} módulos concluídos` },
        { act: 'search', arg: '', icon: 'search', tone: '', title: 'Busca Rápida', sub: 'Ir direto para módulos ou ações (Ctrl+K)' },
        { act: 'tab', arg: 'plano', icon: 'calendar', tone: 'is-ok', title: 'Plano, Backup & App', sub: 'Cronograma, metas e diagnóstico PWA' },
        { act: 'account', arg: '', icon: 'user', tone: '', title: 'Perfil Local', sub: 'Resumo da conta e progresso offline' }
      ];
      sheetList.innerHTML = entries.map((e) => `
        <button type="button" class="hn-sheet-item" data-sheet-act="${esc(e.act)}" data-sheet-arg="${esc(e.arg)}">
          <span class="hn-quick-ico ${esc(e.tone)}">${ICONS[e.icon]}</span>
          <span class="hn-sheet-item-copy">
            <span class="hn-sheet-item-title">${esc(e.title)}</span>
            <span class="hn-sheet-item-sub">${esc(e.sub)}</span>
          </span>
          <span class="hn-sheet-arrow" aria-hidden="true">›</span>
        </button>
      `).join('');
      sheetPrefs.classList.remove('hidden');
      renderSheetPrefs();
    }

    sheetBackdrop.classList.add('is-open');
    sheetBackdrop.setAttribute('aria-hidden', 'false');
    syncModalScrollLock();
    $('#hnSheetClose', sheetBackdrop)?.focus({ preventScroll: true });
  }

  function closeSheet() {
    if (!sheetBackdrop || !sheetBackdrop.classList.contains('is-open')) return;
    sheetBackdrop.classList.remove('is-open');
    sheetBackdrop.setAttribute('aria-hidden', 'true');
    syncModalScrollLock();
    if (lastFocusedEl && typeof lastFocusedEl.focus === 'function') {
      lastFocusedEl.focus({ preventScroll: true });
    }
  }

  /* ==================== FLASHCARDS LIMPOS & SWIPE TOUCH ==================== */
  function syncFlashcardFocus() {
    const tabQuiz = $('#tab-quiz');
    const flashPane = $('#quizMode-flash');
    if (!tabQuiz || !flashPane) return;
    const isFlash = !flashPane.classList.contains('hidden');
    tabQuiz.classList.toggle('hn-flash-focus', isFlash);
    if (isFlash) ensureFlashControls();
  }

  function ensureFlashControls() {
    const stage = $('#quizMode-flash .fc-stage');
    const fcCard = $('#fcCard');
    const failBtn = $('#btnFcFail');
    const hardBtn = $('#btnFcHard');
    const okBtn = $('#btnFcOk');
    if (!stage || !fcCard || !failBtn || !hardBtn || !okBtn) return;

    // Cria botão "Mostrar resposta" + wrapper .hn-srs-row apenas uma vez
    let revealBtn = $('#hnFcRevealBtn');
    let srsRow = $('#hnSrsRow');
    if (!srsRow) {
      srsRow = failBtn.parentElement;
      if (srsRow) {
        srsRow.id = 'hnSrsRow';
        srsRow.classList.add('hn-srs-row');
      }
    }
    if (!revealBtn && srsRow) {
      revealBtn = document.createElement('button');
      revealBtn.id = 'hnFcRevealBtn';
      revealBtn.type = 'button';
      revealBtn.className = 'btn btn-primary hn-fc-reveal-btn';
      revealBtn.textContent = 'Mostrar resposta';
      revealBtn.addEventListener('click', () => {
        fcCard.click();
        window.setTimeout(updateFlashRevealState, 30);
      });
      srsRow.parentNode.insertBefore(revealBtn, srsRow);
    }

    // Observa virada do card (compatível com clique, espaço e app.js)
    if (!fcCardObs) {
      fcCardObs = new MutationObserver(() => updateFlashRevealState());
      fcCardObs.observe(fcCard, { attributes: true, attributeFilter: ['class'] });

      // Gestos swipe touch no mobile (Esquerda = Errei | Direita = Lembrei)
      let startX = 0;
      let startY = 0;
      fcCard.addEventListener('touchstart', (ev) => {
        startX = ev.touches[0].clientX;
        startY = ev.touches[0].clientY;
      }, { passive: true });
      fcCard.addEventListener('touchend', (ev) => {
        if (!isFlashcardFlipped()) return;
        const dx = ev.changedTouches[0].clientX - startX;
        const dy = ev.changedTouches[0].clientY - startY;
        if (Math.abs(dx) < 65 || Math.abs(dy) > 55) return;
        if (dx > 0) {
          playTone('hit');
          okBtn.click();
        } else {
          playTone('miss');
          failBtn.click();
        }
        window.setTimeout(updateFlashRevealState, 40);
      }, { passive: true });
    }
    updateFlashRevealState();
  }

  function isFlashcardFlipped() {
    const fcCard = $('#fcCard');
    if (!fcCard) return false;
    return fcCard.classList.contains('is-flipped')
      || fcCard.classList.contains('flipped')
      || fcCard.getAttribute('aria-pressed') === 'true';
  }

  function updateFlashRevealState() {
    const revealBtn = $('#hnFcRevealBtn');
    const srsRow = $('#hnSrsRow');
    if (!revealBtn || !srsRow) return;
    const flipped = isFlashcardFlipped();
    revealBtn.classList.toggle('hidden', flipped);
    srsRow.classList.toggle('is-revealed', flipped);
  }

  /* ==================== DUELO RELÂMPAGO PRO ==================== */
  function buildBlitzModal() {
    if ($('#hnBlitzBackdrop')) {
      blitzBackdrop = $('#hnBlitzBackdrop');
      return blitzBackdrop;
    }
    blitzBackdrop = document.createElement('div');
    blitzBackdrop.id = 'hnBlitzBackdrop';
    blitzBackdrop.className = 'hn-v3-modal-backdrop';
    blitzBackdrop.setAttribute('aria-hidden', 'true');
    blitzBackdrop.innerHTML = `
      <div class="hn-v3-modal" role="dialog" aria-modal="true" aria-labelledby="hnBlitzTitle">
        <div class="hn-sheet-head">
          <div>
            <span class="hn-v3-card-kicker">Arena Rápida • Offline</span>
            <h3 id="hnBlitzTitle">Duelo Relâmpago</h3>
          </div>
          <button type="button" class="icon-btn" id="hnBlitzClose" aria-label="Fechar duelo">✕</button>
        </div>
        <div id="hnBlitzBody"></div>
      </div>
    `;
    document.body.appendChild(blitzBackdrop);

    blitzBackdrop.addEventListener('click', (ev) => {
      if (ev.target === blitzBackdrop || ev.target.closest('#hnBlitzClose')) {
        closeBlitzModal();
        return;
      }
      const modeBtn = ev.target.closest('[data-blitz-mode]');
      if (modeBtn) {
        const sel = $('#hnBlitzLesson', blitzBackdrop);
        const trapChk = $('#hnBlitzTraps', blitzBackdrop);
        if (sel) blitzState.lesson = sel.value;
        if (trapChk) blitzState.trapsOnly = Boolean(trapChk.checked);
        blitzState.mode = modeBtn.dataset.blitzMode;
        renderBlitzLobby();
        return;
      }
      const startBtn = ev.target.closest('[data-blitz-start]');
      if (startBtn) {
        const sel = $('#hnBlitzLesson', blitzBackdrop);
        const trapChk = $('#hnBlitzTraps', blitzBackdrop);
        blitzState.lesson = sel ? sel.value : 'all';
        blitzState.trapsOnly = Boolean(trapChk && trapChk.checked);
        startBlitzRound();
        return;
      }
      const optBtn = ev.target.closest('[data-blitz-opt]');
      if (optBtn) {
        answerBlitzOption(Number(optBtn.dataset.blitzOpt));
        return;
      }
      if (ev.target.closest('[data-blitz-lobby]')) {
        stopBlitzTimer();
        renderBlitzLobby();
      }
    });
    return blitzBackdrop;
  }

  function openBlitzModal(defaultMode) {
    buildBlitzModal();
    stopBlitzTimer();
    if (defaultMode && BLITZ_MODES.some((m) => m.id === defaultMode)) blitzState.mode = defaultMode;
    lastFocusedEl = document.activeElement;
    renderBlitzLobby();
    blitzBackdrop.classList.add('is-open');
    blitzBackdrop.setAttribute('aria-hidden', 'false');
    syncModalScrollLock();
    $('#hnBlitzClose', blitzBackdrop)?.focus({ preventScroll: true });
  }

  function closeBlitzModal() {
    stopBlitzTimer();
    blitzState.active = false;
    if (!blitzBackdrop) return;
    blitzBackdrop.classList.remove('is-open');
    blitzBackdrop.setAttribute('aria-hidden', 'true');
    syncModalScrollLock();
    scheduleRefresh();
    if (lastFocusedEl && typeof lastFocusedEl.focus === 'function') {
      lastFocusedEl.focus({ preventScroll: true });
    }
  }

  function stopBlitzTimer() {
    if (blitzInterval) {
      window.clearInterval(blitzInterval);
      blitzInterval = null;
    }
  }

  function renderBlitzLobby() {
    const body = $('#hnBlitzBody', blitzBackdrop);
    if (!body) return;
    const poolCount = normalizeQuestionPool('all', false).length;
    const cards = BLITZ_MODES.map((m) => `
      <button type="button" class="hn-v3-mode-card ${m.id === blitzState.mode ? 'is-active' : ''}" data-blitz-mode="${esc(m.id)}">
        <strong>${esc(m.label)}</strong>
        <span>${esc(m.desc)}</span>
        <span style="color:var(--gold-bright);font-weight:700;">Rec: ${getBlitzBest(m.id)}</span>
      </button>
    `).join('');

    body.innerHTML = `
      <p class="section-lead" style="margin-bottom:8px;">Acerte em sequência para multiplicar pontos (<strong>×2</strong> em 3 seguidas, <strong>×3</strong> em 6!). Banco carregado: <strong>${poolCount}</strong> questões.</p>
      <div class="hn-v3-blitz-modes">${cards}</div>
      <div class="hn-v3-row" style="margin:10px 0 12px;">
        <select id="hnBlitzLesson" aria-label="Filtrar lição no duelo" style="flex:1 1 160px;">
          <option value="all"${blitzState.lesson === 'all' ? ' selected' : ''}>Todas as lições (01–04)</option>
          <option value="L1"${blitzState.lesson === 'L1' ? ' selected' : ''}>Lição 01 — Levítico</option>
          <option value="L2"${blitzState.lesson === 'L2' ? ' selected' : ''}>Lição 02 — Culto &amp; Ofertas</option>
          <option value="L3"${blitzState.lesson === 'L3' ? ' selected' : ''}>Lição 03 — Família</option>
          <option value="L4"${blitzState.lesson === 'L4' ? ' selected' : ''}>Lição 04 — Malaquias</option>
        </select>
        <label class="chip" style="cursor:pointer;">
          <input type="checkbox" id="hnBlitzTraps" ${blitzState.trapsOnly ? 'checked' : ''} style="width:15px;height:15px;min-width:15px;min-height:15px;">
          <span>Só pegadinhas</span>
        </label>
      </div>
      <button type="button" class="btn btn-primary" data-blitz-start="1" style="width:100%;min-height:44px;" ${poolCount === 0 ? 'disabled' : ''}>
        ${poolCount === 0 ? 'Banco de questões indisponível' : 'Começar Duelo'}
      </button>
    `;
  }

  function startBlitzRound() {
    const modeDef = BLITZ_MODES.find((m) => m.id === blitzState.mode) || BLITZ_MODES[1];
    let pool = normalizeQuestionPool(blitzState.lesson, blitzState.trapsOnly);
    if (pool.length === 0 && blitzState.trapsOnly) {
      showToast('Sem pegadinhas nesse filtro; usando todas as questões.');
      pool = normalizeQuestionPool(blitzState.lesson, false);
    }
    if (pool.length === 0) pool = normalizeQuestionPool('all', false);
    if (pool.length === 0) {
      renderBlitzLobby();
      return;
    }

    blitzState.active = true;
    blitzState.pool = shuffleArray(pool);
    blitzState.index = 0;
    blitzState.score = 0;
    blitzState.hits = 0;
    blitzState.total = 0;
    blitzState.combo = 0;
    blitzState.maxCombo = 0;
    blitzState.lives = modeDef.lives;
    blitzState.timeLeft = modeDef.seconds;
    blitzState.maxTime = modeDef.seconds;
    blitzState.locked = false;
    blitzState.missed = [];
    blitzState.startedAt = Date.now();

    renderBlitzQuestion();
    stopBlitzTimer();
    blitzInterval = window.setInterval(() => {
      if (!blitzState.active) return stopBlitzTimer();
      blitzState.timeLeft -= 0.25;
      updateBlitzTimerBar();
      if (blitzState.timeLeft <= 0) {
        blitzState.timeLeft = 0;
        finishBlitzRound('Tempo esgotado!');
      }
    }, 250);
  }

  function updateBlitzTimerBar() {
    const fill = $('#hnBlitzTimerFill', blitzBackdrop);
    const label = $('#hnBlitzTimeLbl', blitzBackdrop);
    const pct = clamp((blitzState.timeLeft / blitzState.maxTime) * 100, 0, 100);
    if (fill) {
      fill.style.width = `${pct.toFixed(1)}%`;
      fill.style.backgroundColor = pct > 45 ? 'var(--ok)' : pct > 20 ? 'var(--warn)' : 'var(--bad)';
    }
    if (label) label.textContent = `${Math.ceil(blitzState.timeLeft)}s`;
  }

  function renderBlitzQuestion() {
    const body = $('#hnBlitzBody', blitzBackdrop);
    if (!body) return;
    if (blitzState.index >= blitzState.pool.length) {
      blitzState.pool = shuffleArray(blitzState.pool);
      blitzState.index = 0;
    }
    const q = blitzState.pool[blitzState.index];
    const mult = blitzState.combo >= 6 ? 3 : blitzState.combo >= 3 ? 2 : 1;
    const livesHtml = blitzState.lives > 0
      ? `<span class="hn-v3-lives">${'♥'.repeat(blitzState.lives)}</span>`
      : '';
    const pct = clamp((blitzState.timeLeft / blitzState.maxTime) * 100, 0, 100);

    body.innerHTML = `
      <div class="hn-v3-blitz-hud">
        <div class="hn-v3-row">
          <span class="chip gold">${blitzState.score} pts</span>
          <span class="chip teal" id="hnBlitzTimeLbl">${Math.ceil(blitzState.timeLeft)}s</span>
          ${mult > 1 ? `<span class="hn-v3-combo">Combo ×${mult}</span>` : ''}
          ${livesHtml}
        </div>
        <span class="chip">${esc(q.lesson)}</span>
      </div>
      <div class="hn-blitz-timer"><div class="hn-blitz-timer-fill" id="hnBlitzTimerFill" style="width:${pct.toFixed(1)}%;"></div></div>
      <p class="readable" style="margin-bottom:10px;font-weight:600;">${esc(q.text)}</p>
      <div class="opts-list">
        ${q.options.map((opt, idx) => `
          <button type="button" class="opt-btn" data-blitz-opt="${idx}">
            <span class="opt-letter">${String.fromCharCode(65 + idx)}</span>
            <span class="opt-text">${esc(opt)}</span>
          </button>
        `).join('')}
      </div>
      <div class="hn-v3-row" style="margin-top:10px;justify-content:space-between;">
        <span class="muted" style="font-size:0.75rem;">${blitzState.hits}/${blitzState.total} acertos</span>
        <button type="button" class="hn-v3-inline-btn" data-blitz-lobby="1">Encerrar</button>
      </div>
    `;
  }

  function answerBlitzOption(chosenIdx) {
    if (!blitzState.active || blitzState.locked) return;
    blitzState.locked = true;
    const q = blitzState.pool[blitzState.index];
    const isHit = chosenIdx === q.correctIdx;
    blitzState.total += 1;

    $$('[data-blitz-opt]', blitzBackdrop).forEach((btn) => {
      const idx = Number(btn.dataset.blitzOpt);
      btn.disabled = true;
      if (idx === q.correctIdx) btn.classList.add('correct');
      else if (idx === chosenIdx && !isHit) btn.classList.add('wrong');
    });

    if (isHit) {
      blitzState.hits += 1;
      blitzState.combo += 1;
      if (blitzState.combo > blitzState.maxCombo) blitzState.maxCombo = blitzState.combo;
      const mult = blitzState.combo >= 6 ? 3 : blitzState.combo >= 3 ? 2 : 1;
      blitzState.score += 10 * mult;
      playTone(blitzState.combo === 3 || blitzState.combo === 6 ? 'combo' : 'hit');
      vibrate(15);
    } else {
      blitzState.combo = 0;
      blitzState.missed.push({
        text: q.text,
        right: q.options[q.correctIdx],
        explain: q.explain
      });
      playTone('miss');
      vibrate([25, 30, 25]);
      if (blitzState.lives > 0) {
        blitzState.lives -= 1;
        if (blitzState.lives <= 0) {
          window.setTimeout(() => finishBlitzRound('Vidas esgotadas!'), 520);
          return;
        }
      }
    }

    window.setTimeout(() => {
      if (!blitzState.active) return;
      blitzState.index += 1;
      blitzState.locked = false;
      renderBlitzQuestion();
    }, isHit ? 280 : 680);
  }

  function finishBlitzRound(reason) {
    stopBlitzTimer();
    blitzState.active = false;
    const body = $('#hnBlitzBody', blitzBackdrop);
    if (!body) return;

    const isRecord = setBlitzBest(blitzState.mode, blitzState.score);
    const elapsedSec = Math.max(1, Math.round((Date.now() - blitzState.startedAt) / 1000));
    const acc = blitzState.total > 0 ? Math.round((blitzState.hits / blitzState.total) * 100) : 0;

    // Atualiza ofensiva e histórico de sessões
    recordDayActivity(blitzState.total, readAppState());
    logSession({
      kind: `blitz-${blitzState.mode}`,
      score: blitzState.score,
      hits: blitzState.hits,
      total: blitzState.total,
      sec: elapsedSec
    });
    playTone('finish');

    const missedHtml = blitzState.missed.length ? `
      <div class="hn-v3-miss-list" aria-label="Questões para revisar">
        ${blitzState.missed.slice(0, 8).map((m) => `
          <div class="hn-v3-miss-item">
            <strong>${esc(m.text)}</strong>
            <span>Resposta certa: ${esc(m.right)}</span>
          </div>
        `).join('')}
      </div>
    ` : '<p class="muted" style="margin-top:8px;font-size:0.83rem;">Nenhum erro nesta rodada! Excelente domínio!</p>';

    body.innerHTML = `
      <div class="hn-v3-card" style="background:var(--surface-2);margin-bottom:10px;">
        <div class="hn-v3-card-head">
          <div>
            <span class="hn-v3-card-kicker">${esc(reason)}</span>
            <h4 class="hn-v3-card-title" style="font-size:1.35rem;">${blitzState.score} pontos</h4>
          </div>
          ${isRecord ? '<span class="chip ok">Novo Recorde!</span>' : `<span class="chip gold">Rec: ${getBlitzBest(blitzState.mode)}</span>`}
        </div>
        <div class="hn-v3-stats-row">
          <div class="hn-v3-mini-stat"><span>Acertos</span><strong>${blitzState.hits}/${blitzState.total}</strong></div>
          <div class="hn-v3-mini-stat"><span>Precisão</span><strong>${acc}%</strong></div>
          <div class="hn-v3-mini-stat"><span>Maior combo</span><strong>${blitzState.maxCombo}×</strong></div>
        </div>
      </div>
      <span class="hn-v3-card-kicker">Revisão rápida dos erros (${blitzState.missed.length})</span>
      ${missedHtml}
      <div class="hn-v3-row" style="margin-top:12px;">
        <button type="button" class="btn btn-primary" data-blitz-start="1" style="flex:1 1 140px;">Jogar novamente</button>
        <button type="button" class="btn" data-blitz-lobby="1">Trocar modo</button>
      </div>
    `;
    renderHome();
  }

  /* ==================== COMMAND PALETTE (CTRL+K) ==================== */
  function buildCommandPalette() {
    if ($('#hnCmdBackdrop')) {
      cmdBackdrop = $('#hnCmdBackdrop');
      return cmdBackdrop;
    }
    cmdBackdrop = document.createElement('div');
    cmdBackdrop.id = 'hnCmdBackdrop';
    cmdBackdrop.className = 'hn-v3-modal-backdrop';
    cmdBackdrop.setAttribute('aria-hidden', 'true');
    cmdBackdrop.innerHTML = `
      <div class="hn-v3-modal" role="dialog" aria-modal="true" aria-labelledby="hnCmdTitle">
        <div class="hn-sheet-head">
          <h3 id="hnCmdTitle">Ir rapidamente…</h3>
          <button type="button" class="icon-btn" id="hnCmdClose" aria-label="Fechar busca">✕</button>
        </div>
        <input type="search" id="hnCmdInput" class="hn-v3-cmd-input" placeholder="Digite: altar, malaquias, duelo, tema oled, backup, erros…" autocomplete="off">
        <div class="hn-v3-cmd-list" id="hnCmdList"></div>
      </div>
    `;
    document.body.appendChild(cmdBackdrop);

    const input = $('#hnCmdInput', cmdBackdrop);
    input.addEventListener('input', debounce(() => {
      cmdState.query = input.value;
      cmdState.activeIndex = 0;
      renderCommandResults();
    }, 60));

    input.addEventListener('keydown', (ev) => {
      if (ev.key === 'ArrowDown') {
        ev.preventDefault();
        if (cmdState.items.length) {
          cmdState.activeIndex = (cmdState.activeIndex + 1) % cmdState.items.length;
          renderCommandResults();
        }
      } else if (ev.key === 'ArrowUp') {
        ev.preventDefault();
        if (cmdState.items.length) {
          cmdState.activeIndex = (cmdState.activeIndex - 1 + cmdState.items.length) % cmdState.items.length;
          renderCommandResults();
        }
      } else if (ev.key === 'Enter' && cmdState.items[cmdState.activeIndex]) {
        ev.preventDefault();
        const chosen = cmdState.items[cmdState.activeIndex];
        closeCommandPalette();
        chosen.run();
      }
    });

    cmdBackdrop.addEventListener('click', (ev) => {
      if (ev.target === cmdBackdrop || ev.target.closest('#hnCmdClose')) {
        closeCommandPalette();
        return;
      }
      const btn = ev.target.closest('[data-cmd-idx]');
      if (!btn) return;
      const chosen = cmdState.items[Number(btn.dataset.cmdIdx)];
      if (chosen) {
        closeCommandPalette();
        chosen.run();
      }
    });
    return cmdBackdrop;
  }

  function getAllCommandItems() {
    const base = [
      { title: 'Hoje — Painel Diário', sub: 'Meta, ofensiva, prontidão e plano express', tag: 'Aba', run: () => goToTab('hoje') },
      { title: 'Quiz — Múltipla Escolha', sub: 'Questões ME, VF e MS das lições 01–04', tag: 'Quiz', run: () => openQuizAll() },
      { title: 'Favoritas / Dúvidas', sub: 'Questões salvas para revisão', tag: 'Quiz', run: () => openQuizFavs() },
      { title: 'Sessão Rápida (5 min)', sub: 'Questões e flashcards integrados', tag: 'Ação', run: () => executeCoachAction('quick-session') },
      { title: 'Quiz — Resposta Curta', sub: 'Treino de memória ativa', tag: 'Quiz', run: () => setQuizMode('short') },
      { title: 'Flashcards SRS', sub: 'Revisão espaçada com gestos', tag: 'Quiz', run: () => setQuizMode('flash') },
      { title: 'Duelo Relâmpago (60s)', sub: 'Modo clássico com recorde', tag: 'Ação', run: () => openBlitzModal('classic') },
      { title: 'Duelo Sprint (30s)', sub: 'Tiro curto de véspera', tag: 'Ação', run: () => openBlitzModal('sprint') },
      { title: 'Duelo Arena (90s • 3 vidas)', sub: 'Sobrevivência com combo ×3', tag: 'Ação', run: () => openBlitzModal('survival') },
      { title: 'Simulado Cronometrado', sub: '10, 20 ou 30 questões com nota 0–10', tag: 'Aba', run: () => goToTab('prova') },
      { title: 'Jogos — Associação (Pares)', sub: 'Ligar termos, ofertas e referências', tag: 'Jogo', run: () => setGameMode('pairs') },
      { title: 'Jogos — Ordem Cronológica', sub: 'Organizar fatos e princípios', tag: 'Jogo', run: () => setGameMode('chrono') },
      { title: 'Jogos — Completar Lacunas', sub: 'Preencher termos-chave da apostila', tag: 'Jogo', run: () => { window.location.href = './jogos/lacunas/index.html'; } },
      { title: 'Jogos — Batalha de Referências', sub: 'Desafio de referências bíblicas', tag: 'Jogo', run: () => { window.location.href = './jogos/referencias/index.html'; } },
      { title: 'Detetive da Banca', sub: 'Treino focado em pegadinhas e alertas', tag: 'Módulo', run: () => { window.location.href = './modulos/banca/index.html'; } },
      { title: 'Leitura ARC', sub: 'Leitura bíblica guiada offline', tag: 'Módulo', run: () => { window.location.href = './modulos/leitura/index.html'; } },
      { title: 'Modo Véspera', sub: 'Revisão intensiva de reta final', tag: 'Módulo', run: () => { window.location.href = './modulos/vespera/index.html'; } },
      { title: 'Caderno de Erros', sub: 'Revisar questões erradas ativas', tag: 'Aba', run: () => goToTab('erros') },
      { title: 'Plano, Backup & Diagnóstico', sub: 'Preferências e exportação JSON', tag: 'Aba', run: () => goToTab('plano') },
      { title: 'Imprimir Cola de Revisão (PDF)', sub: 'Resumo pronto para impressão', tag: 'Ação', run: () => $('#btnPrintCheatSheet')?.click() }
    ];

    STUDY_ITEMS.forEach((s) => {
      base.push({
        title: s.title,
        sub: s.sub,
        tag: 'Estudo',
        run: () => openAtlasModule(s.atlas)
      });
    });

    THEMES.forEach((t) => {
      base.push({
        title: `Tema: ${t.full}`,
        sub: 'Alternar aparência visual imediatamente',
        tag: 'Tema',
        run: () => applyTheme(t.id)
      });
    });

    return base;
  }

  function renderCommandResults() {
    const listEl = $('#hnCmdList', cmdBackdrop);
    if (!listEl) return;
    const needle = normText(cmdState.query);
    const all = getAllCommandItems();
    const filtered = needle
      ? all.filter((it) => normText(`${it.title} ${it.sub} ${it.tag}`).includes(needle))
      : all;

    cmdState.items = filtered.slice(0, 20);
    if (cmdState.activeIndex >= cmdState.items.length) cmdState.activeIndex = 0;

    if (!cmdState.items.length) {
      listEl.innerHTML = '<p class="muted" style="text-align:center;padding:16px 8px;font-size:0.84rem;">Nenhum atalho encontrado para essa busca.</p>';
      return;
    }

    listEl.innerHTML = cmdState.items.map((it, idx) => `
      <button type="button" class="hn-v3-cmd-item ${idx === cmdState.activeIndex ? 'is-active' : ''}" data-cmd-idx="${idx}">
        <div>
          <strong>${esc(it.title)}</strong>
          <span>${esc(it.sub)}</span>
        </div>
        <span class="hn-v3-cmd-tag">${esc(it.tag)}</span>
      </button>
    `).join('');
  }

  function openCommandPalette() {
    buildCommandPalette();
    closeSheet();
    lastFocusedEl = document.activeElement;
    cmdState.open = true;
    cmdState.query = '';
    cmdState.activeIndex = 0;
    const input = $('#hnCmdInput', cmdBackdrop);
    if (input) input.value = '';
    renderCommandResults();
    cmdBackdrop.classList.add('is-open');
    cmdBackdrop.setAttribute('aria-hidden', 'false');
    syncModalScrollLock();
    window.setTimeout(() => input?.focus({ preventScroll: true }), 40);
  }

  function closeCommandPalette() {
    if (!cmdBackdrop || !cmdBackdrop.classList.contains('is-open')) return;
    cmdState.open = false;
    cmdBackdrop.classList.remove('is-open');
    cmdBackdrop.setAttribute('aria-hidden', 'true');
    syncModalScrollLock();
    if (lastFocusedEl && typeof lastFocusedEl.focus === 'function') {
      lastFocusedEl.focus({ preventScroll: true });
    }
  }

  /* ==================== OBSERVERS & EVENTOS GLOBAIS ==================== */
  function attachAtlasPaneObserver(pane) {
    if (!pane || observedAtlasPanes.has(pane)) return;
    observedAtlasPanes.add(pane);
    if (!atlasClassObs) {
      atlasClassObs = new MutationObserver(() => {
        if (ignoringObserver) return;
        scheduleRefresh();
      });
    }
    atlasClassObs.observe(pane, { attributes: true, attributeFilter: ['class'] });
  }

  function observeStudyArea() {
    const tabEstudo = $('#tab-estudo');
    if (!tabEstudo) return;
    $$('.atlas-pane', tabEstudo).forEach(attachAtlasPaneObserver);
    atlasClassObs?.observe(tabEstudo, { attributes: true, attributeFilter: ['class'] });

    // Captura panes criados dinamicamente depois (ex.: estudos-aparte.js)
    if (!atlasHostObs) {
      atlasHostObs = new MutationObserver((muts) => {
        let found = false;
        muts.forEach((m) => {
          m.addedNodes.forEach((node) => {
            if (!(node instanceof Element)) return;
            if (node.classList?.contains('atlas-pane')) {
              attachAtlasPaneObserver(node);
              found = true;
            }
            $$('.atlas-pane', node).forEach((p) => {
              attachAtlasPaneObserver(p);
              found = true;
            });
          });
        });
        if (found) scheduleRefresh();
      });
      atlasHostObs.observe(tabEstudo, { childList: true, subtree: true });
    }
  }

  function bindGlobalEvents() {
    // Atalhos de teclado: Ctrl+K (Command Palette), Esc (fechar modais), 1/2/3 (Flashcards)
    document.addEventListener('keydown', (ev) => {
      if ((ev.ctrlKey || ev.metaKey) && ev.key.toLowerCase() === 'k') {
        ev.preventDefault();
        if (cmdState.open) closeCommandPalette();
        else openCommandPalette();
        return;
      }
      if (ev.key === 'Escape') {
        if (cmdBackdrop?.classList.contains('is-open')) { closeCommandPalette(); return; }
        if (blitzBackdrop?.classList.contains('is-open')) { closeBlitzModal(); return; }
        if (sheetBackdrop?.classList.contains('is-open')) { closeSheet(); return; }
      }
      if (!isEditableTarget(ev.target) && currentTab === 'quiz' && !$('#quizMode-flash')?.classList.contains('hidden')) {
        if (isFlashcardFlipped()) {
          if (ev.key === '1') { $('#btnFcFail')?.click(); window.setTimeout(updateFlashRevealState, 40); }
          else if (ev.key === '2') { $('#btnFcHard')?.click(); window.setTimeout(updateFlashRevealState, 40); }
          else if (ev.key === '3') { $('#btnFcOk')?.click(); window.setTimeout(updateFlashRevealState, 40); }
        }
      }
    });

    // Sincroniza cliques nos botões hero, temas, modos do Quiz e backup
    document.addEventListener('click', (ev) => {
      const heroPill = ev.target.closest('[data-hn-hero]');
      if (heroPill) {
        const dest = heroPill.dataset.hnHero;
        if (dest === 'quiz') goToTab('quiz');
        else openAtlasModule(dest);
        return;
      }
      const duelBtn = ev.target.closest('#btnOpenDuelFromQuiz');
      if (duelBtn) {
        ev.preventDefault();
        ev.stopPropagation();
        openBlitzModal('classic');
        return;
      }
      const themePill = ev.target.closest('#tab-plano [data-hn-theme]');
      if (themePill) {
        applyTheme(themePill.dataset.hnTheme);
        return;
      }
      // O backup só é marcado após confirmação real do módulo exportador.
      // O exportador deve disparar altar:backup-success ou chamar markBackupDone().
      if (ev.target.closest('#btnCopyBackup, #btnExport')) return;
      if (ev.target.closest('#tab-quiz [data-qmode], #fcCard, #btnFcFail, #btnFcHard, #btnFcOk, #btnFcNext, #btnFcPrev')) {
        window.setTimeout(() => {
          syncFlashcardFocus();
          scheduleRefresh();
        }, 45);
        return;
      }
      if (ev.target.closest('#tab-estudo .subrail [data-atlas]')) {
        window.setTimeout(() => {
          lastAtlasHeaderKey = '';
          updateAtlasHeader();
        }, 30);
      }
    });

    // Atualiza swatches quando #themeSelect ou #dailyGoalSelect mudam
    document.addEventListener('change', (ev) => {
      const id = ev.target?.id;
      if (id === 'themeSelect') syncThemeSwatches(ev.target.value);
      if (id === 'dailyGoalSelect' || id === 'examDateInput') scheduleRefresh();
    });

    window.addEventListener('altar:backup-success', markBackupDone);
    window.addEventListener('altar:export-success', markBackupDone);
    window.addEventListener('altar:progress-reset', clearActivityHistory);
    window.addEventListener('hashchange', () => handleHashNavigation());
    window.addEventListener('storage', (ev) => {
      if (ev.key === MAIN_STORAGE_KEY || ev.key === DAYS_KEY || ev.key === EP_DONE_KEY) scheduleRefresh();
    });

    // Atualiza contagem silenciosamente a cada 6s quando usuário está no Quiz/Prova
    quizSyncTimer = window.setInterval(() => {
      if (document.hidden) return;
      if (currentTab === 'quiz' || currentTab === 'prova' || currentTab === 'hoje') {
        syncActivityFromState(readAppState());
        updateMoreBadge();
      }
    }, 6000);
  }

  function scheduleRefresh() {
    if (rafQueued) return;
    rafQueued = true;
    window.requestAnimationFrame(() => {
      rafQueued = false;
      ignoringObserver = true;
      try {
        syncAtlasNonLicoesClass();
        updateMoreBadge();
        syncThemeSwatches();
        if (currentTab === 'estudo') updateAtlasHeader();
        if (currentTab === 'quiz') syncFlashcardFocus();
        if (currentTab === 'hoje') renderHome();
      } finally {
        ignoringObserver = false;
      }
    });
  }

  /* ==================== INICIALIZAÇÃO ==================== */
  function observeExternalTabChanges() {
    const observer = new MutationObserver(() => {
      if (ignoringObserver) return;
      const visible = ORIGINAL_TABS.find((id) => {
        const section = $(`#tab-${id}`);
        return section && !section.classList.contains('hidden');
      });
      if (!visible) return;
      currentTab = visible;
      if (homeSection) homeSection.classList.add('hidden');
      document.body.classList.remove('tab-hoje-active');
      updateBottomNavActive(visible);
      if (visible === 'estudo') updateAtlasHeader();
      if (visible === 'quiz') syncFlashcardFocus();
      syncAtlasNonLicoesClass();
    });
    ORIGINAL_TABS.forEach((id) => {
      const section = $(`#tab-${id}`);
      if (section) observer.observe(section, { attributes: true, attributeFilter: ['class'] });
    });
  }

  function init() {
    try {
      injectEnhancedStyles();
      buildHomeContainer();
      buildBottomNav();
      buildSheet();
      observeStudyArea();
      observeExternalTabChanges();
      bindGlobalEvents();

      const prefs = getPrefs();
      heatmapOpen = prefs.heatmapOpen;
      noteOpen = prefs.noteOpen;

      // Aplica sincronia inicial do tema e metadados
      syncThemeSwatches();
      updateMoreBadge();
      syncActivityFromState(readAppState());

      // Se não houver hash específico, inicia em "Hoje"
      if (!handleHashNavigation()) {
        goToTab('hoje', true);
      }

      // Re-sincroniza após scripts posteriores (extras-v23, estudos-aparte, modulos-pro)
      window.setTimeout(() => {
        observeStudyArea();
        scheduleRefresh();
      }, 220);
    } catch (err) {
      console.error('[hoje-nav] Falha ao inicializar:', err);
      // Mantém a navegação antiga disponível caso qualquer etapa da inicialização falhe.
      $('#nav-dock')?.classList.remove('hn-hidden-legacy');
    }
  }

  // API pública para integração com outros módulos da Arena do Altar
  window.ALTAR_HOJE_NAV = {
    version: VERSION,
    refresh: scheduleRefresh,
    goToTab,
    openAtlas: openAtlasModule,
    openSheet,
    closeSheet,
    openBlitz: openBlitzModal,
    closeBlitz: closeBlitzModal,
    openCommandPalette,
    closeCommandPalette,
    openQuickSession: () => executeCoachAction('quick-session'),
    applyTheme,
    togglePin,
    markBackupDone,
    clearActivityHistory,
    clearNote: () => {
      safeStorageSet(V3_NOTE_KEY, '');
      renderHome();
    },
    getStats: () => buildCoachSummary(readAppState()),
    getPins,
    getSessions: getSessionLogs,
    destroyTimer: () => {
      stopBlitzTimer();
      window.clearInterval(quizSyncTimer);
    }
  };

  // API legada preservada para app.js, extras e módulos externos da v2.9.2.
  window.ALTAR_HOJE = {
    render: scheduleRefresh,
    getBlitzBest: () => getBlitzBest('classic'),
    openDuel: () => {
      if (typeof window.ALTAR_APP?.openDuelDirect === 'function') window.ALTAR_APP.openDuelDirect();
      else if (typeof window.ALTAR_EXTRAS?.openDuel === 'function') window.ALTAR_EXTRAS.openDuel();
      else openBlitzModal('classic');
    },
    openQuickSession: () => executeCoachAction('quick-session'),
    openAtlas: openAtlasModule,
    syncAtlas: updateAtlasHeader
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init, { once: true });
  } else {
    init();
  }
})();
