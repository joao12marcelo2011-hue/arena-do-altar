/* =====================================================================
   Arena do Altar v2.0.1 — Hoje + 5 Abas + 4 Temas + Duelo Relâmpago (60s)
   Arquivo: ./js/hoje-nav.js (100% offline-first, CSP-safe)
   ===================================================================== */
(function () {
  'use strict';

  const U = window.ALTAR_UTILS;
  const D = window.ALTAR_DATA;
  const S = window.ALTAR_STORAGE;
  if (!U || !D || !S) return;

  const DAYS_KEY = 'arena_do_altar_days_v1';
  const THEME_KEY = 'arena_do_altar_theme_v1';
  const BLITZ_BEST_KEY = 'arena_do_altar_blitz_best_v1';
  const RING_RADIUS = 44;
  const RING_CIRC = 2 * Math.PI * RING_RADIUS;
  const ORIGINAL_TABS = ['estudo', 'quiz', 'jogo', 'prova', 'erros', 'plano'];
  const WEEK_LETTERS = ['D', 'S', 'T', 'Q', 'Q', 'S', 'S'];

  const THEMES = [
    { id: 'dark', label: 'Safira', dot: '#132242', meta: '#0B1324' },
    { id: 'light', label: 'Pergaminho', dot: '#f5efe1', meta: '#f5efe1' },
    { id: 'emerald', label: 'Esmeralda', dot: '#123129', meta: '#071612' },
    { id: 'oled', label: 'Ônix OLED', dot: '#000000', meta: '#000000' }
  ];

  const DAILY_VERSES = [
    { text: '“Santos sereis, porque eu, o Senhor, vosso Deus, sou santo.”', ref: 'Levítico 19.2' },
    { text: '“O fogo arderá continuamente sobre o altar; não se apagará.”', ref: 'Levítico 6.13' },
    { text: '“Mas para vós que temeis o meu nome nascerá o sol da justiça e salvação trará debaixo das suas asas.”', ref: 'Malaquias 4.2' },
    { text: '“Trazei todos os dízimos à casa do tesouro, para que haja mantimento na minha casa.”', ref: 'Malaquias 3.10' },
    { text: '“Porque eu, o Senhor, não mudo; por isso, vós, ó filhos de Jacó, não sois consumidos.”', ref: 'Malaquias 3.6' },
    { text: '“O filho honra o pai, e o servo, o seu senhor; se eu sou pai, onde está a minha honra?”', ref: 'Malaquias 1.6' },
    { text: '“Eu sou o Senhor, que vos faço subir da terra do Egito, para que eu seja vosso Deus.”', ref: 'Levítico 11.45' },
    { text: '“Guardai os meus estatutos e cumpri-os. Eu sou o Senhor, que vos santifico.”', ref: 'Levítico 20.8' }
  ];

  const ICONS = {
    home: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 10.5 12 3l9 7.5"/><path d="M5 9.5V20a1 1 0 0 0 1 1h4.5v-6h3v6H18a1 1 0 0 0 1-1V9.5"/></svg>',
    book: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>',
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
    bolt: '<svg viewBox="0 0 24 24" aria-hidden="true"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>'
  };

  const STUDY_ITEMS = [
    { atlas: 'licoes', title: 'Lições (01–04)', sub: 'Resumo, alertas de banca e leitura', icon: 'book', tone: '' },
    { atlas: 'midia', title: 'Textos & Áudio TTS', sub: 'Leitura guiada por voz offline', icon: 'headphones', tone: 'is-teal' },
    { atlas: 'altar', title: 'Altar & Ofertas', sub: 'Diagrama do Tabernáculo e tabela', icon: 'layers', tone: '' },
    { atlas: 'tipologia', title: 'Tipologia em Cristo', sub: 'Animais e elementos de Manjares', icon: 'spark', tone: '' },
    { atlas: 'adoracao', title: '6×4 Adoração (L2×L4)', sub: 'Comparação Levítico × Malaquias', icon: 'scale', tone: 'is-teal' },
    { atlas: 'timeline', title: 'Linha do Tempo', sub: 'Levítico e período pós-exílio', icon: 'clock', tone: 'is-teal' },
    { atlas: 'glossario', title: 'Glossário (Heb/Gr)', sub: 'Wayyiqra, Olah, Malakhyah…', icon: 'type', tone: '' },
    { atlas: 'autores', title: 'Autores & Refs', sub: 'Comentaristas citados na apostila', icon: 'users', tone: '' },
    { atlas: 'alertas', title: 'Alertas de Banca', sub: 'Pegadinhas e conferências', icon: 'alert', tone: 'is-bad' }
  ];

  let activeBottomKey = 'hoje';
  let ignoringObserver = false;
  let syncingTheme = false;
  let rafQueued = false;
  let homeSection = null;
  let bottomNav = null;
  let sheetBackdrop = null;
  let sheetTitle = null;
  let sheetList = null;

  // Estado do Duelo Relâmpago (60s)
  let blitzBackdrop = null;
  let blitzTimerId = null;
  let blitzAdvanceId = null;
  let blitzState = null;

  function dateKeyFromDate(d) {
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${y}-${m}-${day}`;
  }

  function getGreeting() {
    const h = new Date().getHours();
    if (h < 12) return 'Bom dia';
    if (h < 18) return 'Boa tarde';
    return 'Boa noite';
  }

  function getDailyVerse() {
    const now = new Date();
    const start = new Date(now.getFullYear(), 0, 0);
    const dayOfYear = Math.floor((now - start) / 86400000);
    return DAILY_VERSES[dayOfYear % DAILY_VERSES.length];
  }

  function getSavedTheme() {
    try {
      const saved = localStorage.getItem(THEME_KEY);
      if (saved && THEMES.some((t) => t.id === saved)) return saved;
    } catch (_) { /* noop */ }
    return document.documentElement.getAttribute('data-theme') || 'dark';
  }

  function applyTheme(themeId, persist = true) {
    const t = THEMES.find((item) => item.id === themeId) || THEMES[0];
    syncingTheme = true;
    document.documentElement.setAttribute('data-theme', t.id);
    document.body.setAttribute('data-theme', t.id);
    const meta = U.$('#metaThemeColor');
    if (meta) meta.setAttribute('content', t.meta);
    if (persist) {
      try { localStorage.setItem(THEME_KEY, t.id); } catch (_) { /* noop */ }
    }
    if (homeSection) {
      U.$$('[data-hn-theme]', homeSection).forEach((btn) => {
        btn.classList.toggle('is-active', btn.dataset.hnTheme === t.id);
      });
    }
    queueMicrotask(() => { syncingTheme = false; });
  }

  function getBlitzBest() {
    try {
      return Math.max(0, Number(localStorage.getItem(BLITZ_BEST_KEY)) || 0);
    } catch (_) {
      return 0;
    }
  }

  function setBlitzBest(score) {
    try {
      if (score > getBlitzBest()) {
        localStorage.setItem(BLITZ_BEST_KEY, String(score));
        return true;
      }
    } catch (_) { /* noop */ }
    return false;
  }

  function loadDays() {
    try {
      const raw = JSON.parse(localStorage.getItem(DAYS_KEY) || '{}');
      return raw && typeof raw === 'object' ? raw : {};
    } catch (_) {
      return {};
    }
  }

  function saveDays(days) {
    try {
      const cutoff = new Date();
      cutoff.setDate(cutoff.getDate() - 35);
      const minKey = dateKeyFromDate(cutoff);
      const clean = {};
      Object.keys(days).forEach((k) => {
        if (/^\d{4}-\d{2}-\d{2}$/.test(k) && k >= minKey) {
          clean[k] = Math.max(0, Math.floor(Number(days[k]) || 0));
        }
      });
      localStorage.setItem(DAYS_KEY, JSON.stringify(clean));
    } catch (_) { /* noop */ }
  }

  function syncDaysWithState(state) {
    const today = U.todayKey();
    const days = loadDays();

    const isFreshReset =
      state.xp === 0 &&
      state.totalAnswered === 0 &&
      state.goalDone === 0 &&
      (!state.readLessons || state.readLessons.length === 0) &&
      (!state.scheduleDone || state.scheduleDone.length === 0) &&
      (!state.examHistory || state.examHistory.length === 0) &&
      Object.keys(state.srs || {}).length === 0;

    if (isFreshReset) {
      try { localStorage.removeItem(DAYS_KEY); } catch (_) { /* noop */ }
      return {};
    }

    const doneToday = Math.max(0, Number(state.goalDone) || 0);
    if (doneToday > 0 || (days[today] || 0) > 0) {
      days[today] = Math.max(days[today] || 0, doneToday);
      saveDays(days);
    }
    return days;
  }

  function getDayStreak(days) {
    let streak = 0;
    const now = new Date();
    const todayKey = dateKeyFromDate(now);
    const startOffset = (days[todayKey] || 0) > 0 ? 0 : 1;

    for (let i = startOffset; i < 36; i++) {
      const d = new Date(now.getFullYear(), now.getMonth(), now.getDate() - i);
      if ((days[dateKeyFromDate(d)] || 0) > 0) streak += 1;
      else break;
    }
    return streak;
  }

  function getLast7Days() {
    const list = [];
    const now = new Date();
    for (let i = 6; i >= 0; i--) {
      const d = new Date(now.getFullYear(), now.getMonth(), now.getDate() - i);
      list.push({
        key: dateKeyFromDate(d),
        dayNum: d.getDate(),
        letter: WEEK_LETTERS[d.getDay()],
        isToday: i === 0
      });
    }
    return list;
  }

  function getCountdownText(rawDate) {
    const m = String(rawDate || '').match(/^(\d{4})-(\d{2})-(\d{2})$/);
    if (!m) return { text: 'Definir data da prova', configured: false };
    const targetDay = new Date(Number(m[1]), Number(m[2]) - 1, Number(m[3]));
    const now = new Date();
    const todayDay = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const diffDays = Math.round((targetDay.getTime() - todayDay.getTime()) / 86400000);
    if (diffDays > 1) return { text: `Faltam ${diffDays} dias`, configured: true };
    if (diffDays === 1) return { text: 'Falta 1 dia!', configured: true };
    if (diffDays === 0) return { text: 'Dia da prova!', configured: true };
    return { text: 'Prova realizada', configured: true };
  }

  function countSrsDue(state) {
    const today = U.todayKey();
    const srs = state.srs || {};
    const fast = (D.FLASHCARDS || []).filter((c) => (srs[c.id]?.due || today) <= today).length;
    const quiz = (D.QUESTIONS || []).filter((q) => (srs[`QFC_${q.id}`]?.due || today) <= today).length;
    return { fast, quiz };
  }

  function setBottomCurrent(key) {
    activeBottomKey = key;
    if (!bottomNav) return;
    U.$$('.hn-nav-btn[data-hn]', bottomNav).forEach((btn) => {
      if (btn.dataset.hn === key) btn.setAttribute('aria-current', 'page');
      else btn.removeAttribute('aria-current');
    });
  }

  function mapOriginalTabToBottom(tabId) {
    if (tabId === 'estudo') return 'estudar';
    if (tabId === 'quiz') return 'quiz';
    if (tabId === 'prova') return 'prova';
    return 'mais';
  }

  function openOriginalTab(tabId) {
    closeSheet();
    ignoringObserver = true;
    if (homeSection) homeSection.classList.add('hidden');
    document.body.classList.remove('tab-hoje-active');

    const legacyBtn = U.$(`#nav-dock .nav-btn[data-tab="${tabId}"]`);
    if (legacyBtn) {
      legacyBtn.click();
    } else {
      ORIGINAL_TABS.forEach((name) => {
        U.$(`#tab-${name}`)?.classList.toggle('hidden', name !== tabId);
      });
    }
    setBottomCurrent(mapOriginalTabToBottom(tabId));
    queueMicrotask(() => { ignoringObserver = false; });
  }

  function showHoje() {
    closeSheet();
    ignoringObserver = true;

    const safeBtn = U.$('#nav-dock .nav-btn[data-tab="estudo"]');
    if (safeBtn) safeBtn.click();

    ORIGINAL_TABS.forEach((name) => {
      U.$(`#tab-${name}`)?.classList.add('hidden');
    });
    if (homeSection) homeSection.classList.remove('hidden');
    document.body.classList.add('tab-hoje-active');
    setBottomCurrent('hoje');
    renderHoje();
    window.scrollTo({ top: 0, behavior: 'smooth' });
    queueMicrotask(() => { ignoringObserver = false; });
  }

  function openAtlasModule(atlasId) {
    openOriginalTab('estudo');
    const subBtn = U.$(`.subrail [data-atlas="${atlasId}"]`);
    if (subBtn) {
      subBtn.click();
      subBtn.scrollIntoView({ inline: 'center', behavior: 'smooth', block: 'nearest' });
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function openFlashSRS() {
    openOriginalTab('quiz');
    U.$('[data-qmode="flash"]')?.click();
    U.$('[data-fcsource="fast"]')?.click();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function openQuizAll() {
    const cf = U.$('#chapterFilter');
    if (cf && cf.value !== 'all') {
      cf.value = 'all';
      cf.dispatchEvent(new Event('change'));
    }
    openOriginalTab('quiz');
    U.$('[data-qmode="mc"]')?.click();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function openLesson(id) {
    openAtlasModule('licoes');
    const btn = U.$(`#chaptersGrid [data-open-lesson="${id}"]`);
    if (btn) btn.click();
  }

  /* ==================== DUELO RELÂMPAGO (60s) ==================== */
  function stopBlitzTimer() {
    if (blitzTimerId) {
      clearInterval(blitzTimerId);
      blitzTimerId = null;
    }
    if (blitzAdvanceId) {
      clearTimeout(blitzAdvanceId);
      blitzAdvanceId = null;
    }
  }

  function closeBlitz() {
    if (blitzState) setBlitzBest(blitzState.score);
    stopBlitzTimer();
    blitzState = null;
    if (blitzBackdrop) blitzBackdrop.classList.add('hidden');
    renderHoje();
  }

  function shuffleArray(arr) {
    const copy = arr.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function startBlitz() {
    const pool = (D.QUESTIONS || []).filter(
      (q) => q && (q.type === 'ME' || q.type === 'VF') &&
        Array.isArray(q.opts) && Array.isArray(q.ans) && q.ans.length === 1
    );
    if (pool.length === 0) return;

    stopBlitzTimer();
    blitzState = {
      pool: shuffleArray(pool),
      idx: 0,
      timeLeft: 60,
      score: 0,
      correct: 0,
      wrong: 0,
      combo: 0,
      maxCombo: 0,
      brokeRecord: false,
      locked: false,
      currentOpts: []
    };

    if (!blitzBackdrop) {
      blitzBackdrop = document.createElement('div');
      blitzBackdrop.id = 'hnBlitzBackdrop';
      blitzBackdrop.className = 'modal-backdrop hidden';
      blitzBackdrop.setAttribute('role', 'dialog');
      blitzBackdrop.setAttribute('aria-modal', 'true');
      blitzBackdrop.setAttribute('aria-label', 'Duelo Relâmpago 60 segundos');
      blitzBackdrop.innerHTML = `
        <div class="modal-sheet">
          <div class="card-head">
            <div>
              <span class="kicker">Duelo Relâmpago • 60s</span>
              <h3 id="hnBlitzTitle">Responda rápido!</h3>
            </div>
            <button type="button" class="icon-btn" id="hnBlitzClose" aria-label="Fechar duelo">✕</button>
          </div>
          <div id="hnBlitzBody"></div>
        </div>
      `;
      document.body.appendChild(blitzBackdrop);
      U.$('#hnBlitzClose', blitzBackdrop)?.addEventListener('click', closeBlitz);
      blitzBackdrop.addEventListener('click', (e) => {
        if (e.target === blitzBackdrop) closeBlitz();
      });
    }

    U.$('#hnBlitzTitle', blitzBackdrop).textContent = 'Responda rápido!';
    blitzBackdrop.classList.remove('hidden');
    renderBlitzQuestion();

    blitzTimerId = setInterval(() => {
      if (!blitzState) return stopBlitzTimer();
      blitzState.timeLeft -= 1;
      const pct = Math.max(0, (blitzState.timeLeft / 60) * 100);
      const fill = U.$('#hnBlitzFill', blitzBackdrop);
      const timeEl = U.$('#hnBlitzTime', blitzBackdrop);
      if (fill) {
        fill.style.width = `${pct}%`;
        fill.style.background =
          blitzState.timeLeft <= 10 ? 'var(--bad)' :
          blitzState.timeLeft <= 25 ? 'var(--gold-bright)' : 'var(--ok)';
      }
      if (timeEl) {
        timeEl.textContent = `${Math.max(0, blitzState.timeLeft)}s`;
        timeEl.className = `chip ${blitzState.timeLeft <= 10 ? 'bad' : blitzState.timeLeft <= 25 ? 'gold' : 'ok'}`;
      }
      if (blitzState.timeLeft <= 0) {
        stopBlitzTimer();
        renderBlitzSummary();
      }
    }, 1000);
  }

  function renderBlitzQuestion() {
    if (!blitzState || !blitzBackdrop) return;
    const q = blitzState.pool[blitzState.idx % blitzState.pool.length];
    const body = U.$('#hnBlitzBody', blitzBackdrop);
    const pct = Math.max(0, (blitzState.timeLeft / 60) * 100);
    const barColor =
      blitzState.timeLeft <= 10 ? 'var(--bad)' :
      blitzState.timeLeft <= 25 ? 'var(--gold-bright)' : 'var(--ok)';

    // Embaralha as alternativas (mantém Verdadeiro/Falso na ordem natural)
    const rawOpts = q.opts.map((label, origIdx) => ({
      label,
      isCorrect: origIdx === q.ans[0]
    }));
    const opts = q.type === 'VF' ? rawOpts : shuffleArray(rawOpts);
    blitzState.currentOpts = opts;

    const comboBadge = blitzState.combo >= 2
      ? `<span class="chip teal">Combo ×${Math.min(4, blitzState.combo)}</span>`
      : blitzState.combo === 1
        ? '<span class="chip">1 seguida</span>'
        : '';

    body.innerHTML = `
      <div class="quiz-head" style="margin-bottom:4px;">
        <div class="btn-row">
          <span class="chip gold" id="hnBlitzScore">${blitzState.score} pts</span>
          ${comboBadge}
          ${blitzState.brokeRecord ? '<span class="chip ok">Recorde!</span>' : ''}
        </div>
        <span class="chip ${blitzState.timeLeft <= 10 ? 'bad' : blitzState.timeLeft <= 25 ? 'gold' : 'ok'}" id="hnBlitzTime">${blitzState.timeLeft}s</span>
      </div>
      <div class="hn-blitz-timer"><div class="hn-blitz-timer-fill" id="hnBlitzFill" style="width:${pct}%;background:${barColor};"></div></div>
      <p class="readable" style="margin-bottom:10px;font-weight:600;">${U.escapeHtml(q.q)}</p>
      <div class="opts-list">
        ${opts.map((opt, i) => `
          <button type="button" class="opt-btn" data-blitz-opt="${i}">${U.escapeHtml(opt.label)}</button>
        `).join('')}
      </div>
    `;

    U.$$('[data-blitz-opt]', body).forEach((btn) => {
      btn.addEventListener('click', () => {
        if (!blitzState || blitzState.locked || blitzState.timeLeft <= 0) return;
        blitzState.locked = true;
        const chosenIdx = Number(btn.dataset.blitzOpt);
        const chosen = blitzState.currentOpts[chosenIdx];
        const rightIdx = blitzState.currentOpts.findIndex((o) => o.isCorrect);
        const isRight = Boolean(chosen && chosen.isCorrect);

        if (isRight) {
          blitzState.correct += 1;
          blitzState.combo += 1;
          blitzState.maxCombo = Math.max(blitzState.maxCombo, blitzState.combo);
          const mult = Math.min(4, blitzState.combo);
          blitzState.score += 10 * mult;
          if (setBlitzBest(blitzState.score)) blitzState.brokeRecord = true;
          btn.classList.add('correct');
        } else {
          blitzState.wrong += 1;
          blitzState.combo = 0;
          btn.classList.add('wrong');
          const rightBtn = U.$(`[data-blitz-opt="${rightIdx}"]`, body);
          if (rightBtn) rightBtn.classList.add('correct');
        }

        const scoreEl = U.$('#hnBlitzScore', blitzBackdrop);
        if (scoreEl) scoreEl.textContent = `${blitzState.score} pts`;

        if (blitzAdvanceId) clearTimeout(blitzAdvanceId);
        blitzAdvanceId = setTimeout(() => {
          blitzAdvanceId = null;
          if (!blitzState || blitzState.timeLeft <= 0) return;
          blitzState.idx += 1;
          blitzState.locked = false;
          renderBlitzQuestion();
        }, isRight ? 380 : 950);
      });
    });
  }

  function renderBlitzSummary() {
    if (!blitzState || !blitzBackdrop) return;
    if (setBlitzBest(blitzState.score)) blitzState.brokeRecord = true;
    const best = getBlitzBest();
    const body = U.$('#hnBlitzBody', blitzBackdrop);
    U.$('#hnBlitzTitle', blitzBackdrop).textContent = blitzState.brokeRecord ? 'Novo Recorde!' : 'Tempo esgotado!';

    body.innerHTML = `
      <div class="card card-gold" style="margin-bottom:12px;">
        <div class="kpi-row">
          <div class="kpi"><span class="kpi-lbl">Pontos</span><span class="kpi-val gold">${blitzState.score}</span></div>
          <div class="kpi"><span class="kpi-lbl">Acertos</span><span class="kpi-val ok">${blitzState.correct}</span></div>
          <div class="kpi"><span class="kpi-lbl">Erros</span><span class="kpi-val" style="color:var(--bad);">${blitzState.wrong}</span></div>
          <div class="kpi"><span class="kpi-lbl">Recorde</span><span class="kpi-val">${best}</span></div>
        </div>
      </div>
      <div class="btn-row">
        <button type="button" class="btn btn-primary" id="hnBlitzAgain">Jogar novamente</button>
        <button type="button" class="btn" id="hnBlitzDone">Voltar para Hoje</button>
      </div>
    `;

    U.$('#hnBlitzAgain', body)?.addEventListener('click', startBlitz);
    U.$('#hnBlitzDone', body)?.addEventListener('click', closeBlitz);
  }

  /* ==================== BOTTOM SHEET ==================== */
  function openSheet(kind) {
    if (!sheetBackdrop || !sheetTitle || !sheetList) return;
    U.$('.toast')?.classList.remove('show');
    const state = S.load();
    const errCount = Object.keys(state.errors || {}).length;

    let items = [];
    if (kind === 'estudar') {
      sheetTitle.textContent = 'Estudar — Módulos';
      items = STUDY_ITEMS.map((it) => ({
        title: it.title,
        sub: it.sub,
        icon: it.icon,
        tone: it.tone,
        badge: '',
        run: () => openAtlasModule(it.atlas)
      }));
    } else {
      sheetTitle.textContent = 'Mais opções';
      items = [
        {
          title: 'Duelo Relâmpago (60s)',
          sub: `Recorde local: ${getBlitzBest()} pts`,
          icon: 'bolt',
          tone: '',
          badge: 'Novo',
          run: () => {
            closeSheet();
            startBlitz();
          }
        },
        {
          title: 'Caderno de Erros',
          sub: errCount ? `${errCount} erro${errCount === 1 ? '' : 's'} ativo${errCount === 1 ? '' : 's'} para revisar` : 'Nenhum erro ativo — ótimo trabalho!',
          icon: 'alert',
          tone: errCount ? 'is-bad' : 'is-ok',
          badge: errCount ? String(errCount) : '',
          run: () => openOriginalTab('erros')
        },
        {
          title: 'Jogos de Fixação',
          sub: 'Associação de Pares e Ordem Cronológica',
          icon: 'game',
          tone: 'is-teal',
          badge: '',
          run: () => openOriginalTab('jogo')
        },
        {
          title: 'Plano, Medalhas & Backup',
          sub: 'Cronograma, JSON e diagnóstico PWA',
          icon: 'calendar',
          tone: '',
          badge: '',
          run: () => openOriginalTab('plano')
        },
        {
          title: 'Seu Progresso Local',
          sub: 'Resumo rápido do perfil offline',
          icon: 'user',
          tone: '',
          badge: '',
          run: () => {
            closeSheet();
            U.$('#btnAccount')?.click();
          }
        }
      ];
    }

    sheetList.innerHTML = items.map((it, i) => `
      <button type="button" class="hn-sheet-item" data-hn-sheet="${i}">
        <span class="hn-quick-ico ${it.tone}">${ICONS[it.icon] || ICONS.book}</span>
        <span class="hn-sheet-item-copy">
          <span class="hn-sheet-item-title">${U.escapeHtml(it.title)}</span>
          <span class="hn-sheet-item-sub">${U.escapeHtml(it.sub)}</span>
        </span>
        ${it.badge ? `<span class="chip ${it.badge === 'Novo' ? 'gold' : 'bad'}">${U.escapeHtml(it.badge)}</span>` : '<span class="hn-sheet-arrow" aria-hidden="true">›</span>'}
      </button>
    `).join('');

    U.$$('[data-hn-sheet]', sheetList).forEach((btn) => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.dataset.hnSheet);
        if (items[idx]) items[idx].run();
      });
    });

    sheetBackdrop.classList.add('is-open');
    sheetBackdrop.setAttribute('aria-hidden', 'false');
    U.$('#hnSheetClose')?.focus();
  }

  function closeSheet() {
    if (!sheetBackdrop) return;
    sheetBackdrop.classList.remove('is-open');
    sheetBackdrop.setAttribute('aria-hidden', 'true');
  }

  function formatFlashcardOptions() {
    const el = U.$('#fcFrontText');
    if (!el) return;
    const txt = el.textContent || '';
    if (/\sB\)\s/.test(txt) && !txt.includes('\nB)')) {
      el.textContent = txt.replace(/\s+(?=[A-D]\)\s)/g, '\n');
    }
  }

  function syncVersionLabels() {
    const diag = U.$('#diagVersion');
    if (diag) diag.textContent = 'v2.0.1 Santuário';
    const footerStrong = U.$('.site-footer strong');
    if (footerStrong) footerStrong.textContent = 'Arena do Altar v2.0.1';
  }

  function renderHoje() {
    if (!homeSection) return;
    const state = S.load();
    const days = syncDaysWithState(state);
    const dayStreak = getDayStreak(days);
    const week = getLast7Days();
    const lessons = D.LESSONS || [];
    const sched = D.SCHEDULE_ITEMS || [];
    const totalQ = (D.QUESTIONS || []).length;
    const verse = getDailyVerse();
    const htmlTheme = document.documentElement.getAttribute('data-theme');
    const currentTheme = THEMES.some((t) => t.id === htmlTheme) ? htmlTheme : getSavedTheme();
    const blitzBest = getBlitzBest();

    const goal = Math.max(1, Number(state.prefs?.dailyGoal) || 10);
    const done = Math.max(0, Number(state.goalDone) || 0);
    const pct = Math.min(1, done / goal);
    const offset = (RING_CIRC * (1 - pct)).toFixed(2);
    const goalHit = done >= goal;

    const lvl = S.getLevelInfo(state.xp);
    const ready = S.getReadiness(state, lessons.length, sched.length);
    const errCount = Object.keys(state.errors || {}).length;
    const readCount = (state.readLessons || []).length;
    const srsDue = countSrsDue(state);
    const cd = getCountdownText(state.prefs?.examDate);

    const moreBadge = U.$('#hnMoreBadge');
    if (moreBadge) {
      moreBadge.textContent = String(errCount);
      moreBadge.classList.toggle('hidden', errCount === 0);
    }

    const nextUnread = lessons.find((l) => !(state.readLessons || []).includes(l.id)) || lessons[0];
    const studySub = readCount >= lessons.length && lessons.length > 0
      ? `${readCount}/${lessons.length} lidas ✓`
      : `${readCount}/${lessons.length} lidas • L${nextUnread ? nextUnread.numero : '01'}`;

    const goalMsg = goalHit
      ? 'Meta diária concluída! Continue firme para o vestibular.'
      : `Faltam ${goal - done} quest${goal - done === 1 ? 'ão' : 'ões'} para bater a meta de hoje.`;

    homeSection.innerHTML = `
      <div class="hn-home">
        <div class="hn-hero">
          <div class="hn-top-row">
            <button type="button" class="hn-pill is-btn${cd.configured ? '' : ' is-gold'}" id="hnCountdownBtn">
              ${U.escapeHtml(cd.text)}
            </button>
            <span class="hn-pill is-gold">Ofensiva: ${dayStreak} ${dayStreak === 1 ? 'dia' : 'dias'}</span>
          </div>

          <div class="hn-main-goal">
            <div class="hn-ring-wrap" role="progressbar" aria-valuemin="0" aria-valuemax="${goal}" aria-valuenow="${Math.min(done, goal)}" aria-label="Progresso da meta diária">
              <svg class="hn-ring-svg" viewBox="0 0 108 108" aria-hidden="true">
                <circle class="hn-ring-track" cx="54" cy="54" r="${RING_RADIUS}"></circle>
                <circle class="hn-ring-fill${goalHit ? ' is-done' : ''}" cx="54" cy="54" r="${RING_RADIUS}"
                  stroke-dasharray="${RING_CIRC.toFixed(2)}"
                  stroke-dashoffset="${offset}"></circle>
              </svg>
              <div class="hn-ring-center">
                <span class="hn-ring-val">${done}/${goal}</span>
                <span class="hn-ring-sub">${goalHit ? 'Meta ✓' : 'Hoje'}</span>
              </div>
            </div>

            <div class="hn-goal-info">
              <h1>${getGreeting()}!</h1>
              <p class="hn-goal-desc">${U.escapeHtml(goalMsg)}</p>
              <div class="hn-xp-line">
                <strong>Nível ${lvl.level} • ${U.escapeHtml(lvl.rank)}</strong>
                <span>${lvl.xp} XP</span>
              </div>
              <div class="hn-mini-track" aria-hidden="true">
                <div class="hn-mini-fill${goalHit ? ' is-done' : ''}" style="width:${lvl.pct}%;"></div>
              </div>
            </div>
          </div>

          <div class="hn-week" aria-label="Atividade dos últimos 7 dias">
            ${week.map((w) => {
              const count = days[w.key] || 0;
              const cls = ['hn-day'];
              if (w.isToday) cls.push('is-today');
              if (count >= goal) cls.push('is-hit');
              else if (count > 0) cls.push('is-active');
              return `
                <div class="${cls.join(' ')}" title="${w.key}: ${count} questões">
                  <span class="hn-day-lbl">${w.letter}</span>
                  <span class="hn-day-dot">${count >= goal ? '✓' : w.dayNum}</span>
                </div>
              `;
            }).join('')}
          </div>
        </div>

        <div class="hn-daily-strip">
          <span class="hn-daily-quote">${U.escapeHtml(verse.text)}</span>
          <span class="hn-daily-ref">Versículo do dia • ${U.escapeHtml(verse.ref)}</span>
          <div class="hn-theme-swatches" role="group" aria-label="Escolher tema visual">
            ${THEMES.map((t) => `
              <button type="button" class="hn-swatch${t.id === currentTheme ? ' is-active' : ''}" data-hn-theme="${t.id}">
                <span class="hn-swatch-dot" style="background:${t.dot};"></span>
                <span>${t.label}</span>
              </button>
            `).join('')}
          </div>
        </div>

        <div class="hn-blitz-card">
          <div class="hn-srs-copy">
            <span class="hn-srs-kicker" style="color:var(--gold-bright);">Duelo Relâmpago • 60s</span>
            <span class="hn-srs-title">Teste sua velocidade e combo!</span>
            <span class="hn-srs-sub">Seu recorde atual: <strong>${blitzBest} pts</strong></span>
          </div>
          <button type="button" class="btn btn-primary btn-sm" id="hnBtnBlitz">Jogar agora</button>
        </div>

        <div class="hn-srs-card">
          <div class="hn-srs-copy">
            <span class="hn-srs-kicker">Revisão SRS (Leitner)</span>
            <span class="hn-srs-title">${srsDue.fast > 0 ? `${srsDue.fast} card${srsDue.fast === 1 ? '' : 's'} rápido${srsDue.fast === 1 ? '' : 's'} p/ hoje` : 'Cards rápidos em dia!'}</span>
            <span class="hn-srs-sub">${srsDue.quiz} ${srsDue.quiz === 1 ? 'questão do Quiz pendente' : 'questões do Quiz pendentes'} para revisão.</span>
          </div>
          <button type="button" class="btn btn-teal btn-sm" id="hnBtnSrs">${srsDue.fast > 0 ? 'Revisar agora →' : 'Abrir cards'}</button>
        </div>

        <div class="hn-quick-grid">
          <button type="button" class="hn-quick" id="hnQuickStudy">
            <span class="hn-quick-ico">${ICONS.book}</span>
            <span class="hn-quick-title">Continuar estudo</span>
            <span class="hn-quick-sub">${U.escapeHtml(studySub)}</span>
          </button>

          <button type="button" class="hn-quick" id="hnQuickQuiz">
            <span class="hn-quick-ico is-teal">${ICONS.quiz}</span>
            <span class="hn-quick-title">Praticar Quiz</span>
            <span class="hn-quick-sub">${totalQ} questões (L01–04)</span>
          </button>

          <button type="button" class="hn-quick" id="hnQuickErrors">
            <span class="hn-quick-ico ${errCount > 0 ? 'is-bad' : 'is-ok'}">${ICONS.alert}</span>
            <span class="hn-quick-title">Caderno de Erros</span>
            <span class="hn-quick-sub">${errCount > 0 ? `${errCount} p/ corrigir` : 'Zerado ✓'}</span>
          </button>

          <button type="button" class="hn-quick" id="hnQuickExam">
            <span class="hn-quick-ico">${ICONS.prova}</span>
            <span class="hn-quick-title">Simulado</span>
            <span class="hn-quick-sub">${state.savedExam ? 'Retomar salvo' : '10, 20 ou 30 questões'}</span>
          </button>
        </div>

        <div class="card">
          <div class="card-head" style="margin-bottom:6px;">
            <div>
              <h3>Prontidão para a Prova</h3>
              <p class="section-lead">Levítico &amp; Malaquias • Lições 01 a 04</p>
            </div>
            <span class="chip ${ready >= 75 ? 'ok' : ready >= 40 ? 'gold' : 'teal'}">${ready}% pronto</span>
          </div>
          <div class="progress-track" style="margin-bottom:6px;">
            <div class="progress-fill" style="width:${ready}%;"></div>
          </div>
          <div class="hn-lessons">
            ${lessons.map((l) => {
              const isRead = (state.readLessons || []).includes(l.id);
              const st = (state.chapterStats || {})[l.id] || { answered: 0, correct: 0 };
              const acc = st.answered > 0 ? Math.round((st.correct / st.answered) * 100) : (isRead ? 100 : 0);
              let metaTxt = 'Não treinada';
              let statusCls = '';
              if (st.answered > 0) {
                metaTxt = `${acc}% (${st.correct}/${st.answered})`;
                if (acc >= 75) statusCls = ' is-done';
                else if (acc < 50) statusCls = ' is-low';
              } else if (isRead) {
                metaTxt = '✓ Lida';
                statusCls = ' is-done';
              }
              return `
                <button type="button" class="hn-lesson-row" data-hn-lesson="${U.escapeHtml(l.id)}">
                  <span class="hn-lesson-main">
                    <span class="hn-lesson-top">
                      <span class="hn-lesson-name">L${U.escapeHtml(l.numero)} — ${U.escapeHtml(l.titulo)}</span>
                      <span class="hn-lesson-meta${statusCls}">${U.escapeHtml(metaTxt)}</span>
                    </span>
                    <span class="hn-mini-track">
                      <span class="hn-mini-fill${statusCls}" style="width:${acc}%;"></span>
                    </span>
                  </span>
                  <span class="hn-sheet-arrow" aria-hidden="true">›</span>
                </button>
              `;
            }).join('')}
          </div>
        </div>
      </div>
    `;

    U.$('#hnCountdownBtn', homeSection)?.addEventListener('click', () => {
      openOriginalTab('plano');
      setTimeout(() => {
        const el = U.$('#examDateInput');
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'center' });
          el.focus();
        }
      }, 180);
    });
    U.$$('[data-hn-theme]', homeSection).forEach((btn) => {
      btn.addEventListener('click', () => applyTheme(btn.dataset.hnTheme));
    });
    U.$('#hnBtnBlitz', homeSection)?.addEventListener('click', startBlitz);
    U.$('#hnBtnSrs', homeSection)?.addEventListener('click', openFlashSRS);
    U.$('#hnQuickStudy', homeSection)?.addEventListener('click', () => {
      if (nextUnread) openLesson(nextUnread.id);
      else openAtlasModule('licoes');
    });
    U.$('#hnQuickQuiz', homeSection)?.addEventListener('click', openQuizAll);
    U.$('#hnQuickErrors', homeSection)?.addEventListener('click', () => openOriginalTab('erros'));
    U.$('#hnQuickExam', homeSection)?.addEventListener('click', () => {
      openOriginalTab('prova');
      U.$('[data-pmode="exam"]')?.click();
    });
    U.$$('[data-hn-lesson]', homeSection).forEach((btn) => {
      btn.addEventListener('click', () => openLesson(btn.dataset.hnLesson));
    });
  }

  function scheduleRender() {
    if (rafQueued) return;
    rafQueued = true;
    requestAnimationFrame(() => {
      rafQueued = false;
      renderHoje();
    });
  }

  function mount() {
    const main = U.$('#main-content');
    const legacyNav = U.$('#nav-dock');
    if (!main || !legacyNav) return;

    applyTheme(getSavedTheme());
    syncVersionLabels();

    homeSection = document.createElement('section');
    homeSection.id = 'tab-hoje';
    homeSection.setAttribute('role', 'tabpanel');
    homeSection.setAttribute('aria-label', 'Resumo de hoje');
    main.insertBefore(homeSection, main.firstChild);

    legacyNav.classList.add('hn-hidden-legacy');

    bottomNav = document.createElement('nav');
    bottomNav.id = 'hnBottomNav';
    bottomNav.className = 'hn-bottom-nav';
    bottomNav.setAttribute('aria-label', 'Navegação principal');
    bottomNav.innerHTML = `
      <button type="button" class="hn-nav-btn" data-hn="hoje" aria-current="page">
        ${ICONS.home}<span>Hoje</span>
      </button>
      <button type="button" class="hn-nav-btn" data-hn="estudar" aria-haspopup="dialog">
        ${ICONS.book}<span>Estudar</span>
      </button>
      <button type="button" class="hn-nav-btn" data-hn="quiz">
        ${ICONS.quiz}<span>Quiz</span>
      </button>
      <button type="button" class="hn-nav-btn" data-hn="prova">
        ${ICONS.prova}<span>Prova</span>
      </button>
      <button type="button" class="hn-nav-btn" data-hn="mais" aria-haspopup="dialog">
        ${ICONS.more}<span>Mais</span>
        <span class="hn-nav-badge hidden" id="hnMoreBadge">0</span>
      </button>
    `;
    legacyNav.parentNode.insertBefore(bottomNav, legacyNav.nextSibling);

    sheetBackdrop = document.createElement('div');
    sheetBackdrop.id = 'hnSheetBackdrop';
    sheetBackdrop.className = 'hn-sheet-backdrop';
    sheetBackdrop.setAttribute('role', 'dialog');
    sheetBackdrop.setAttribute('aria-modal', 'true');
    sheetBackdrop.setAttribute('aria-hidden', 'true');
    sheetBackdrop.setAttribute('aria-labelledby', 'hnSheetTitle');
    sheetBackdrop.innerHTML = `
      <div class="hn-sheet">
        <div class="hn-sheet-handle" aria-hidden="true"></div>
        <div class="hn-sheet-head">
          <h3 id="hnSheetTitle">Menu</h3>
          <button type="button" class="icon-btn" id="hnSheetClose" aria-label="Fechar menu">✕</button>
        </div>
        <div class="hn-sheet-list" id="hnSheetList"></div>
      </div>
    `;
    document.body.appendChild(sheetBackdrop);
    sheetTitle = U.$('#hnSheetTitle', sheetBackdrop);
    sheetList = U.$('#hnSheetList', sheetBackdrop);

    U.$$('.hn-nav-btn[data-hn]', bottomNav).forEach((btn) => {
      btn.addEventListener('click', () => {
        const key = btn.dataset.hn;
        if (key === 'hoje') showHoje();
        else if (key === 'estudar') openSheet('estudar');
        else if (key === 'quiz') openOriginalTab('quiz');
        else if (key === 'prova') openOriginalTab('prova');
        else if (key === 'mais') openSheet('mais');
      });
    });

    U.$('#hnSheetClose', sheetBackdrop)?.addEventListener('click', closeSheet);
    sheetBackdrop.addEventListener('click', (e) => {
      if (e.target === sheetBackdrop) closeSheet();
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        if (sheetBackdrop.classList.contains('is-open')) {
          e.stopPropagation();
          closeSheet();
        } else if (blitzBackdrop && !blitzBackdrop.classList.contains('hidden')) {
          e.stopPropagation();
          closeBlitz();
        }
      }
    }, true);

    ['#btnNextQ', '#btnPrevQ'].forEach((sel) => {
      U.$(sel)?.addEventListener('click', () => {
        setTimeout(() => {
          U.$('#quizMode-mc')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 40);
      });
    });

    const tabObserver = new MutationObserver(() => {
      if (ignoringObserver) return;
      const visible = ORIGINAL_TABS.find((name) => {
        const el = U.$(`#tab-${name}`);
        return el && !el.classList.contains('hidden');
      });
      if (visible) {
        homeSection.classList.add('hidden');
        document.body.classList.remove('tab-hoje-active');
        closeSheet();
        setBottomCurrent(mapOriginalTabToBottom(visible));
      }
    });
    ORIGINAL_TABS.forEach((name) => {
      const el = U.$(`#tab-${name}`);
      if (el) tabObserver.observe(el, { attributes: true, attributeFilter: ['class'] });
    });

    const fcFront = U.$('#fcFrontText');
    if (fcFront) {
      const fcObserver = new MutationObserver(formatFlashcardOptions);
      fcObserver.observe(fcFront, { childList: true, characterData: true, subtree: true });
      formatFlashcardOptions();
    }

    const kpiObserver = new MutationObserver(scheduleRender);
    ['#kpiGoal', '#xpLabel', '#errBadge', '#readCountChip', '#countdownPill'].forEach((sel) => {
      const el = U.$(sel);
      if (el) kpiObserver.observe(el, { childList: true, characterData: true, subtree: true, attributes: true });
    });

    // Mantém os 4 botões de tema sincronizados se o usuário clicar no ícone do topo
    const themeObserver = new MutationObserver(() => {
      if (syncingTheme) return;
      const htmlTheme = document.documentElement.getAttribute('data-theme');
      if (htmlTheme && THEMES.some((t) => t.id === htmlTheme)) {
        applyTheme(htmlTheme, true);
      }
    });
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['data-theme']
    });

    document.addEventListener('visibilitychange', () => {
      if (!document.hidden) scheduleRender();
    });
    window.addEventListener('focus', scheduleRender);

    // Garante que o badge vermelho de erros apareça logo na abertura
    window.addEventListener('load', scheduleRender, { once: true });
    setTimeout(scheduleRender, 180);

    showHoje();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', mount);
  } else {
    mount();
  }
})();
