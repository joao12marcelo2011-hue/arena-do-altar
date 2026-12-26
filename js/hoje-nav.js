/* =====================================================================
   Arena do Altar v2.9.2 — Hoje Editorial + Ofensiva Backup-Safe + Favoritas + 5 min + Aviso Backup + Estudos à parte
   Arquivo: ./js/hoje-nav.js (100% offline-first, CSP-safe)
   Inclui: cabeçalho do módulo ativo em Estudar, destaque no menu Estudar — Módulos
           e sincronização confiável de body.atlas-non-licoes.
   ===================================================================== */
(function () {
  'use strict';

  const U = window.ALTAR_UTILS;
  const D = window.ALTAR_DATA;
  const S = window.ALTAR_STORAGE;
  if (!U || !D || !S) return;

  const DAYS_KEY = 'arena_do_altar_days_v1';
  const BLITZ_BEST_KEY = 'arena_do_altar_blitz_best_v1';
  const DUEL_BEST_KEY = 'arena_do_altar_duel_best_v1';
  const EP_DONE_KEY = 'arena_do_altar_ep_done_v1';
  const RING_RADIUS = 38;
  const RING_CIRC = 2 * Math.PI * RING_RADIUS;
  const ORIGINAL_TABS = ['estudo', 'quiz', 'jogo', 'prova', 'erros', 'plano'];
  const WEEK_LETTERS = ['D', 'S', 'T', 'Q', 'Q', 'S', 'S'];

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
    timer: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="13" r="8"/><path d="M12 9v4l2 2M10 2h4"/></svg>'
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

  let ignoringObserver = false;
  let rafQueued = false;
  let lastMoreBadgeVal = null;
  let lastAtlasHeaderKey = '';
  let homeSection = null;
  let bottomNav = null;
  let sheetBackdrop = null;
  let sheetTitle = null;
  let sheetList = null;
  let sheetPrefs = null;
  let atlasHeader = null;
  let atlasClassObs = null;
  let atlasHostObs = null;
  const observedAtlasPanes = new WeakSet();

  function dateKeyFromDate(d) {
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  }
  function getGreeting() {
    const h = new Date().getHours();
    return h < 12 ? 'Bom dia' : h < 18 ? 'Boa tarde' : 'Boa noite';
  }
  function getDailyVerse() {
    const now = new Date();
    const dayOfYear = Math.floor((now - new Date(now.getFullYear(), 0, 0)) / 86400000);
    return DAILY_VERSES[dayOfYear % DAILY_VERSES.length];
  }
  function showToast(msg) { if (typeof U.toast === 'function') U.toast(msg, 2100); }
  function hideToast() { if (typeof U.hideToast === 'function') U.hideToast(); else U.$('#toast')?.classList.remove('show'); }

  function normalizeAtlasId(id) {
    return id === 'estudos-parte' ? 'estudos-aparte' : (id || 'licoes');
  }

  function isEstudoVisible() {
    const el = U.$('#tab-estudo');
    return Boolean(el && !el.classList.contains('hidden'));
  }

  function getActiveAtlasId() {
    const panes = U.$$('#tab-estudo .atlas-pane');
    const visible = panes.find((p) => !p.classList.contains('hidden'));
    if (visible && visible.id && visible.id.startsWith('atlas-')) {
      return normalizeAtlasId(visible.id.slice('atlas-'.length));
    }
    const activeBtn = U.$('#tab-estudo .subrail [data-atlas].active');
    return normalizeAtlasId(activeBtn ? activeBtn.dataset.atlas : 'licoes');
  }

  function getEpDoneStats() {
    try {
      const raw = JSON.parse(localStorage.getItem(EP_DONE_KEY) || '[]');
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

  function getModuleMeta(atlasId, state) {
    if (atlasId === 'licoes') {
      const readCount = (state.readLessons || []).length;
      const total = (D.LESSONS || []).length || 4;
      return {
        text: `${readCount}/${total} lidas`,
        short: `${readCount}/${total}`,
        tone: readCount >= total && total > 0 ? 'ok' : 'gold'
      };
    }
    if (atlasId === 'estudos-aparte') {
      const ep = getEpDoneStats();
      return {
        text: `${ep.count}/${ep.total} concluídos`,
        short: `${ep.count}/${ep.total}`,
        tone: ep.count >= ep.total && ep.total > 0 ? 'ok' : 'teal'
      };
    }
    return null;
  }

  function ensureAtlasHeader() {
    if (atlasHeader && atlasHeader.isConnected) return atlasHeader;
    const subrail = U.$('#tab-estudo .subrail');
    const card = subrail?.closest('.card') || U.$('#tab-estudo .card');
    if (!card) return null;

    atlasHeader = U.$('#hnAtlasHeader', card) || document.createElement('div');
    atlasHeader.id = 'hnAtlasHeader';
    atlasHeader.className = 'hn-atlas-header';
    atlasHeader.setAttribute('role', 'region');
    atlasHeader.setAttribute('aria-label', 'Módulo de estudo ativo');

    if (!atlasHeader.isConnected) {
      if (subrail && subrail.parentElement) {
        subrail.parentElement.insertBefore(atlasHeader, subrail);
      } else {
        const firstPane = U.$('#tab-estudo .atlas-pane');
        if (firstPane && firstPane.parentElement) firstPane.parentElement.insertBefore(atlasHeader, firstPane);
        else card.insertBefore(atlasHeader, card.firstChild);
      }
    }

    if (atlasHeader.dataset.hnBound !== '1') {
      atlasHeader.dataset.hnBound = '1';
      atlasHeader.addEventListener('click', (e) => {
        if (e.target.closest?.('#hnAtlasSwitchBtn')) openSheet('estudar');
      });
    }
    return atlasHeader;
  }

  function renderAtlasHeader(activeId) {
    const el = ensureAtlasHeader();
    if (!el) return;
    const item = STUDY_ITEMS.find((it) => normalizeAtlasId(it.atlas) === activeId) || STUDY_ITEMS[0];
    const meta = getModuleMeta(activeId, S.load());
    const key = `${activeId}|${meta ? `${meta.text}|${meta.tone}` : ''}`;
    if (key === lastAtlasHeaderKey && el.children.length > 0) return;
    lastAtlasHeaderKey = key;

    el.innerHTML = `
      <span class="hn-quick-ico ${U.escapeHtml(item.tone || '')}" aria-hidden="true">${ICONS[item.icon] || ICONS.book}</span>
      <div class="hn-atlas-head-copy">
        <span class="hn-atlas-kicker">Módulo ativo</span>
        <strong class="hn-atlas-title">${U.escapeHtml(item.title)}</strong>
        <span class="hn-atlas-sub">${U.escapeHtml(item.sub)}</span>
      </div>
      <div class="hn-atlas-head-actions">
        ${meta ? `<span class="chip ${U.escapeHtml(meta.tone)}">${U.escapeHtml(meta.text)}</span>` : ''}
        <button type="button" class="btn btn-sm btn-teal" id="hnAtlasSwitchBtn" aria-haspopup="dialog">Trocar</button>
      </div>
    `;
  }

  function syncAtlasState() {
    const studyVisible = isEstudoVisible();
    const activeId = getActiveAtlasId();
    const shouldFlagNonLicoes = studyVisible && activeId !== 'licoes';
    if (document.body.classList.contains('atlas-non-licoes') !== shouldFlagNonLicoes) {
      document.body.classList.toggle('atlas-non-licoes', shouldFlagNonLicoes);
    }
    renderAtlasHeader(activeId);
  }

  function observeNewAtlasPanes() {
    if (!atlasClassObs) return;
    U.$$('#tab-estudo .atlas-pane').forEach((pane) => {
      if (observedAtlasPanes.has(pane)) return;
      observedAtlasPanes.add(pane);
      atlasClassObs.observe(pane, { attributes: true, attributeFilter: ['class'] });
    });
  }

  function setupAtlasSync() {
    ensureAtlasHeader();

    const subrail = U.$('#tab-estudo .subrail');
    if (subrail && subrail.dataset.hnAtlasBound !== '1') {
      subrail.dataset.hnAtlasBound = '1';
      subrail.addEventListener('click', (e) => {
        if (!e.target.closest?.('[data-atlas]')) return;
        queueMicrotask(syncAtlasState);
      });
    }

    if (typeof MutationObserver !== 'undefined') {
      atlasClassObs = new MutationObserver(syncAtlasState);
      observeNewAtlasPanes();

      const host = U.$('#tab-estudo .atlas-pane')?.parentElement || U.$('#tab-estudo .card');
      if (host && !atlasHostObs) {
        atlasHostObs = new MutationObserver(() => {
          observeNewAtlasPanes();
          syncAtlasState();
        });
        atlasHostObs.observe(host, { childList: true });
      }
    }

    window.addEventListener('altar:atlas-change', syncAtlasState);
    window.addEventListener('altar:estudos-aparte-change', syncAtlasState);
    syncAtlasState();
  }

  function getSavedTheme() {
    if (window.ALTAR_THEME) return window.ALTAR_THEME.get();
    const attr = document.documentElement.getAttribute('data-theme');
    return THEMES.some((t) => t.id === attr) ? attr : 'dark';
  }

  function applyTheme(themeId, persist = true) {
    const t = THEMES.find((item) => item.id === themeId) || THEMES[0];
    if (window.ALTAR_THEME && persist) {
      window.ALTAR_THEME.set(t.id, false);
    } else {
      document.documentElement.setAttribute('data-theme', t.id);
      document.body.setAttribute('data-theme', t.id);
      U.$('#metaThemeColor')?.setAttribute('content', t.meta);
    }
    U.$$('[data-hn-theme]').forEach((btn) => btn.classList.toggle('is-active', btn.dataset.hnTheme === t.id));
  }

  function renderSwatchesHtml(currentTheme) {
    return `
      <div class="hn-theme-swatches" role="group" aria-label="Escolher tema visual">
        ${THEMES.map((t) => `
          <button type="button" class="hn-swatch${t.id === currentTheme ? ' is-active' : ''}" data-hn-theme="${t.id}">
            <span class="hn-swatch-dot" aria-hidden="true"></span>
            <span>${t.label}</span>
          </button>
        `).join('')}
      </div>
    `;
  }

  function bindSwatchClicks(root) {
    U.$$('[data-hn-theme]', root).forEach((btn) => {
      btn.addEventListener('click', () => {
        const next = THEMES.find((t) => t.id === btn.dataset.hnTheme);
        if (!next) return;
        applyTheme(next.id, true);
        showToast(`Tema: ${next.full}`);
      });
    });
  }

  function getBlitzBest() {
    if (window.ALTAR_EXTRAS && typeof window.ALTAR_EXTRAS.getDuelBest === 'function') {
      return window.ALTAR_EXTRAS.getDuelBest();
    }
    try {
      const a = Math.max(0, Number(localStorage.getItem(BLITZ_BEST_KEY)) || 0);
      const b = Math.max(0, Number(localStorage.getItem(DUEL_BEST_KEY)) || 0);
      return Math.max(a, b);
    } catch (_) { return 0; }
  }

  function syncDaysWithState(state) {
    const isFreshReset =
      state.xp === 0 && state.totalAnswered === 0 && state.goalDone === 0 &&
      (!state.readLessons || state.readLessons.length === 0) &&
      (!state.scheduleDone || state.scheduleDone.length === 0) &&
      (!state.examHistory || state.examHistory.length === 0) &&
      Object.keys(state.srs || {}).length === 0;
    if (isFreshReset) {
      try { localStorage.removeItem(DAYS_KEY); } catch (_) { /* noop */ }
      return {};
    }
    if (typeof S.syncStudyDay === 'function') {
      return S.syncStudyDay(state, state.goalDone || 0);
    }
    return state.studyDays || {};
  }

  function getDayStreak(state, days) {
    if (typeof S.getStudyStreak === 'function') return S.getStudyStreak({ studyDays: days });
    let streak = 0;
    const now = new Date();
    const startOffset = (days[dateKeyFromDate(now)] || 0) > 0 ? 0 : 1;
    for (let i = startOffset; i < 90; i++) {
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
      list.push({ key: dateKeyFromDate(d), dayNum: d.getDate(), letter: WEEK_LETTERS[d.getDay()], isToday: i === 0 });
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
    closeSheet(); hideToast();
    ignoringObserver = true;
    homeSection?.classList.add('hidden');
    document.body.classList.remove('tab-hoje-active');
    const legacyBtn = U.$(`#nav-dock .nav-btn[data-tab="${tabId}"]`);
    if (legacyBtn) legacyBtn.click();
    else ORIGINAL_TABS.forEach((name) => U.$(`#tab-${name}`)?.classList.toggle('hidden', name !== tabId));
    setBottomCurrent(mapOriginalTabToBottom(tabId));
    syncAtlasState();
    queueMicrotask(() => { ignoringObserver = false; syncQuizFlashFocus(); syncAtlasState(); });
  }

  function showHoje() {
    closeSheet(); hideToast();
    ignoringObserver = true;
    U.$('#nav-dock .nav-btn[data-tab="estudo"]')?.click();
    ORIGINAL_TABS.forEach((name) => U.$(`#tab-${name}`)?.classList.add('hidden'));
    homeSection?.classList.remove('hidden');
    document.body.classList.add('tab-hoje-active');
    document.body.classList.remove('atlas-non-licoes');
    setBottomCurrent('hoje');
    renderHoje();
    window.scrollTo({ top: 0, behavior: 'auto' });
    queueMicrotask(() => { ignoringObserver = false; });
  }

  function openAtlasModule(atlasId) {
    const targetId = normalizeAtlasId(atlasId);
    openOriginalTab('estudo');
    const subBtn = targetId === 'estudos-aparte'
      ? U.$('#tab-estudo .subrail [data-atlas="estudos-aparte"], #tab-estudo .subrail [data-atlas="estudos-parte"]')
      : U.$(`#tab-estudo .subrail [data-atlas="${targetId}"]`);
    if (subBtn) {
      subBtn.click();
      if (subBtn.offsetParent !== null) subBtn.scrollIntoView({ inline: 'center', behavior: 'smooth', block: 'nearest' });
    } else if (targetId === 'estudos-aparte' && typeof window.ALTAR_ESTUDOS_APARTE?.open === 'function') {
      window.ALTAR_ESTUDOS_APARTE.open();
    } else if (targetId === 'estudos-aparte') {
      showToast('Módulo Estudos à parte indisponível. Recarregue a página.');
    }
    syncAtlasState();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function openFlashSRS() {
    openOriginalTab('quiz');
    U.$('[data-qmode="flash"]')?.click();
    U.$('[data-fcsource="fast"]')?.click();
    syncQuizFlashFocus();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function openQuizAll() {
    const cf = U.$('#chapterFilter');
    if (cf && cf.value !== 'all') { cf.value = 'all'; cf.dispatchEvent(new Event('change')); }
    window.ALTAR_APP?.setTrapMode?.(false, true);
    window.ALTAR_APP?.setFavMode?.(false, true);
    openOriginalTab('quiz');
    U.$('[data-qmode="mc"]')?.click();
    syncQuizFlashFocus();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function openQuizFavs() {
    const cf = U.$('#chapterFilter');
    if (cf && cf.value !== 'all') { cf.value = 'all'; cf.dispatchEvent(new Event('change')); }
    window.ALTAR_APP?.setTrapMode?.(false, true);
    window.ALTAR_APP?.setFavMode?.(true, true);
    openOriginalTab('quiz');
    U.$('[data-qmode="mc"]')?.click();
    syncQuizFlashFocus();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function openLesson(id) {
    openAtlasModule('licoes');
    U.$$('#chaptersGrid [data-open-lesson]').find((el) => el.dataset.openLesson === id)?.click();
  }

  /* ==================== DUELO RELÂMPAGO & SESSÃO 5 MIN (UNIFICADO) ==================== */
  function startUnifiedDuel() {
    hideToast();
    if (window.ALTAR_APP && typeof window.ALTAR_APP.openDuelDirect === 'function') {
      window.ALTAR_APP.openDuelDirect();
      return;
    }
    if (window.ALTAR_EXTRAS && typeof window.ALTAR_EXTRAS.openDuel === 'function') {
      window.ALTAR_EXTRAS.openDuel();
      return;
    }
    showToast('Módulo do Duelo Relâmpago indisponível. Recarregue a página.');
  }

  function startQuickSession() {
    hideToast();
    if (window.ALTAR_EXTRAS && typeof window.ALTAR_EXTRAS.openQuickSession === 'function') {
      window.ALTAR_EXTRAS.openQuickSession();
    } else {
      openQuizAll();
    }
  }

  function syncMoreBadge(errCount) {
    const clean = Math.max(0, Number(errCount) || 0);
    if (lastMoreBadgeVal === clean) return;
    lastMoreBadgeVal = clean;
    const moreBadge = U.$('#hnMoreBadge');
    if (!moreBadge) return;
    moreBadge.textContent = clean > 99 ? '99+' : String(clean);
    moreBadge.classList.toggle('hidden', clean === 0);
  }

  /* ==================== FLASHCARDS PROGRESSIVOS ==================== */
  function formatFlashcardOptions() {
    const el = U.$('#fcFrontText'); if (!el) return;
    const txt = el.textContent || '';
    if (/\sB\)\s/.test(txt) && !txt.includes('\nB)')) el.textContent = txt.replace(/\s+(?=[A-E]\)\s)/g, '\n');
    el.classList.toggle('is-multiline', /\nB\)\s/.test(el.textContent || ''));
  }

  function syncQuizFlashFocus() {
    const quizTab = U.$('#tab-quiz'), flashPane = U.$('#quizMode-flash');
    if (!quizTab || !flashPane) return;
    quizTab.classList.toggle('hn-flash-focus', !flashPane.classList.contains('hidden'));
  }

  function setupFlashcardUX() {
    const fcCard = U.$('#fcCard'), failBtn = U.$('#btnFcFail');
    if (!fcCard || !failBtn) return;
    const srsRow = failBtn.parentElement;
    if (srsRow) {
      srsRow.classList.add('hn-srs-row');
      if (!U.$('#hnFcRevealBtn')) {
        const revealBtn = document.createElement('button');
        revealBtn.type = 'button'; revealBtn.id = 'hnFcRevealBtn';
        revealBtn.className = 'btn btn-primary hn-fc-reveal-btn';
        revealBtn.textContent = 'Mostrar resposta';
        revealBtn.addEventListener('click', () => fcCard.click());
        srsRow.parentNode.insertBefore(revealBtn, srsRow);
      }
    }
    const syncReveal = () => {
      const flipped = fcCard.classList.contains('flipped');
      srsRow?.classList.toggle('is-revealed', flipped);
      U.$('#hnFcRevealBtn')?.classList.toggle('hidden', flipped);
    };
    new MutationObserver(syncReveal).observe(fcCard, { attributes: true, attributeFilter: ['class'] });
    syncReveal();
    const flashPane = U.$('#quizMode-flash');
    if (flashPane) {
      new MutationObserver(syncQuizFlashFocus).observe(flashPane, { attributes: true, attributeFilter: ['class'] });
      syncQuizFlashFocus();
    }
  }

  /* ==================== BOTTOM SHEET ==================== */
  function openSheet(kind) {
    if (!sheetBackdrop || !sheetTitle || !sheetList || !sheetPrefs) return;
    hideToast();
    const state = S.load();
    const errCount = Object.keys(state.errors || {}).length;
    const favCount = Array.isArray(state.favorites) ? state.favorites.length : 0;
    const currentTheme = getSavedTheme();
    syncMoreBadge(errCount);

    let items = [];
    if (kind === 'estudar') {
      const activeAtlas = isEstudoVisible() ? getActiveAtlasId() : '';
      sheetTitle.textContent = 'Estudar — Módulos';
      items = STUDY_ITEMS.map((it) => {
        const norm = normalizeAtlasId(it.atlas);
        const isCurrent = Boolean(activeAtlas && norm === activeAtlas);
        const meta = getModuleMeta(norm, state);
        return {
          title: it.title,
          sub: it.sub,
          icon: it.icon,
          tone: it.tone,
          active: isCurrent,
          badge: isCurrent ? 'Atual' : (meta ? meta.short : ''),
          badgeTone: isCurrent ? 'gold' : (meta?.tone || 'teal'),
          run: () => openAtlasModule(it.atlas)
        };
      });
      sheetPrefs.innerHTML = ''; sheetPrefs.classList.add('hidden');
    } else {
      sheetTitle.textContent = 'Mais opções';
      items = [
        { title: 'Sessão Rápida (5 min)', sub: '5 questões + 3 flashcards express', icon: 'timer', tone: 'is-teal', badge: '', badgeTone: 'gold', run: () => { closeSheet(); startQuickSession(); } },
        { title: 'Duelo Relâmpago (60s)', sub: `Recorde local: ${getBlitzBest()} pts`, icon: 'bolt', tone: '', badge: '', badgeTone: 'gold', run: () => { closeSheet(); startUnifiedDuel(); } },
        { title: 'Favoritas / Dúvidas', sub: favCount ? `${favCount} questão${favCount === 1 ? '' : 'ões'} salva${favCount === 1 ? '' : 's'}` : 'Nenhuma marcada ainda', icon: 'star', tone: '', badge: favCount ? String(favCount) : '', badgeTone: 'gold', run: () => openQuizFavs() },
        { title: 'Caderno de Erros', sub: errCount ? `${errCount} erro${errCount === 1 ? '' : 's'} ativo${errCount === 1 ? '' : 's'} para revisar` : 'Nenhum erro ativo!', icon: 'alert', tone: errCount ? 'is-bad' : 'is-ok', badge: errCount ? String(errCount) : '', badgeTone: 'bad', run: () => openOriginalTab('erros') },
        { title: 'Jogos de Fixação', sub: 'Pares e Ordem Cronológica', icon: 'game', tone: 'is-teal', badge: '', badgeTone: 'gold', run: () => openOriginalTab('jogo') },
        { title: 'Plano, Medalhas & Backup', sub: 'Cronograma, histórico, JSON e PWA', icon: 'calendar', tone: '', badge: '', badgeTone: 'gold', run: () => openOriginalTab('plano') },
        { title: 'Seu Progresso Local', sub: 'Resumo rápido do perfil offline', icon: 'user', tone: '', badge: '', badgeTone: 'gold', run: () => { closeSheet(); U.$('#btnAccount')?.click(); } },
        { title: 'Modo Véspera (5 min)', sub: 'Cartões rápidos de números, datas e alertas', icon: 'flame', tone: '', badge: 'Novo', badgeTone: 'gold', run: () => { window.location.href = './modulos/vespera/index.html'; } },
        { title: 'Detetive da Banca', sub: 'Treine pegadinhas e divergências da apostila', icon: 'alert', tone: 'is-bad', badge: 'Novo', badgeTone: 'gold', run: () => { window.location.href = './modulos/banca/index.html'; } },
        { title: 'Batalha de Referências', sub: 'Rapid-fire 10s: onde está cada passagem?', icon: 'bolt', tone: 'is-teal', badge: 'Novo', badgeTone: 'teal', run: () => { window.location.href = './jogos/referencias/index.html'; } },
        { title: 'Completar Lacunas (Cloze)', sub: 'Fixe termos hebraicos, gregos e autores', icon: 'type', tone: '', badge: 'Novo', badgeTone: 'teal', run: () => { window.location.href = './jogos/lacunas/index.html'; } },
        { title: 'Leitura Bíblica ARC', sub: 'Checklist Lv 1–27, Ml 1–4 e notas offline', icon: 'book', tone: 'is-ok', badge: 'Novo', badgeTone: 'ok', run: () => { window.location.href = './modulos/leitura/index.html'; } }
      ];

      const isSerif = document.documentElement.getAttribute('data-font') === 'serif';
      sheetPrefs.classList.remove('hidden');
      sheetPrefs.innerHTML = `
        <div class="hn-sheet-prefs-head"><span>Aparência &amp; Leitura</span><span id="hnFontState">${isSerif ? 'Serif' : 'Sans'}</span></div>
        ${renderSwatchesHtml(currentTheme)}
        <div class="hn-font-row">
          <button type="button" class="btn btn-sm" id="hnFontDec" aria-label="Diminuir fonte">A−</button>
          <button type="button" class="btn btn-sm" id="hnFontInc" aria-label="Aumentar fonte">A+</button>
          <button type="button" class="btn btn-sm" id="hnFontToggle" aria-label="Alternar fonte Serif e Sans">Aa</button>
          <button type="button" class="btn btn-sm" id="hnShareBtn" aria-label="Compartilhar app">Compart.</button>
        </div>
      `;
      bindSwatchClicks(sheetPrefs);
      U.$('#hnFontDec', sheetPrefs)?.addEventListener('click', () => U.$('#btnFontDec')?.click());
      U.$('#hnFontInc', sheetPrefs)?.addEventListener('click', () => U.$('#btnFontInc')?.click());
      U.$('#hnFontToggle', sheetPrefs)?.addEventListener('click', () => {
        const legacyFontBtn = U.$('#btnFontToggle'); if (!legacyFontBtn) return;
        legacyFontBtn.click();
        queueMicrotask(() => { const st = U.$('#hnFontState', sheetPrefs); if (st) st.textContent = document.documentElement.getAttribute('data-font') === 'serif' ? 'Serif' : 'Sans'; });
      });
      U.$('#hnShareBtn', sheetPrefs)?.addEventListener('click', () => { closeSheet(); U.$('#btnShareApp')?.click(); });
    }

    sheetList.innerHTML = items.map((it, i) => `
      <button type="button" class="hn-sheet-item${it.active ? ' is-active' : ''}" data-hn-sheet="${i}"${it.active ? ' aria-current="true"' : ''}>
        <span class="hn-quick-ico ${it.tone}">${ICONS[it.icon] || ICONS.book}</span>
        <span class="hn-sheet-item-copy">
          <span class="hn-sheet-item-title">${U.escapeHtml(it.title)}</span>
          <span class="hn-sheet-item-sub">${U.escapeHtml(it.sub)}</span>
        </span>
        ${it.badge ? `<span class="chip ${U.escapeHtml(it.badgeTone || 'gold')}">${U.escapeHtml(it.badge)}</span>` : '<span class="hn-sheet-arrow" aria-hidden="true">›</span>'}
      </button>
    `).join('');

    U.$$('[data-hn-sheet]', sheetList).forEach((btn) => {
      btn.addEventListener('click', () => { const item = items[Number(btn.dataset.hnSheet)]; if (item) item.run(); });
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

  function getAppVersionLabel() {
    const v = window.ALTAR_EXTRAS && window.ALTAR_EXTRAS.version;
    return v ? `v${v}` : 'v2.9.2';
  }
  function syncVersionLabels() {
    const ver = getAppVersionLabel();
    const diag = U.$('#diagVersion');
    if (diag) diag.textContent = ver;
    const footerStrong = U.$('.site-footer strong');
    if (footerStrong) footerStrong.textContent = `Arena do Altar ${ver}`;
  }

  /* ==================== TELA HOJE ==================== */
  function renderHoje() {
    if (!homeSection) return;
    const state = S.load();
    const days = syncDaysWithState(state);
    const dayStreak = getDayStreak(state, days);
    const week = getLast7Days();
    const lessons = D.LESSONS || [];
    const sched = D.SCHEDULE_ITEMS || [];
    const totalQ = (D.QUESTIONS || []).length;
    const verse = getDailyVerse();
    const currentTheme = getSavedTheme();
    const blitzBest = getBlitzBest();

    const goal = Math.max(1, Number(state.prefs?.dailyGoal) || 10);
    const done = Math.max(0, Number(state.goalDone) || 0);
    const extra = Math.max(0, done - goal);
    const pct = Math.min(1, done / goal);
    const offset = (RING_CIRC * (1 - pct)).toFixed(2);
    const goalHit = done >= goal;

    const lvl = S.getLevelInfo(state.xp);
    const ready = S.getReadiness(state, lessons.length, sched.length);
    const errCount = Object.keys(state.errors || {}).length;
    const favCount = Array.isArray(state.favorites) ? state.favorites.length : 0;
    const recoveredCount = Math.max(0, Number(state.recoveredErrors) || 0);
    const readCount = (state.readLessons || []).length;
    const srsDue = countSrsDue(state);
    const cd = getCountdownText(state.prefs?.examDate);

    const daysSinceBackup = typeof S.getDaysSinceBackup === 'function' ? S.getDaysSinceBackup(state) : null;
    const showBackupWarn = (state.totalAnswered >= 10 || readCount >= 1) && (daysSinceBackup === null || daysSinceBackup >= 7);

    syncMoreBadge(errCount);

    const nextUnread = lessons.find((l) => !(state.readLessons || []).includes(l.id)) || lessons[0];
    const ctaTitle = readCount >= lessons.length && lessons.length > 0 ? 'Revisar lições' : 'Continuar estudo';
    const ctaSub = nextUnread ? `L${nextUnread.numero} • ${nextUnread.titulo} (${readCount}/${lessons.length} lidas)` : `${readCount}/${lessons.length} lidas`;
    const ringVal = goalHit ? `${goal}/${goal}` : `${done}/${goal}`;
    const ringSub = extra > 0 ? `+${extra} extra` : goalHit ? 'Meta ✓' : 'Hoje';
    const goalMsg = extra > 0
      ? `Meta batida! +${extra} quest${extra === 1 ? 'ão extra' : 'ões extras'} hoje.`
      : goalHit ? 'Meta diária concluída! Continue firme.' : `Faltam ${goal - done} quest${goal - done === 1 ? 'ão' : 'ões'} para a meta.`;

    const trailHtml = LEVEL_TRAIL.map((step, idx) => {
      const nextStep = LEVEL_TRAIL[idx + 1];
      const isDone = nextStep ? lvl.level >= nextStep.minLvl : lvl.level >= step.minLvl;
      const isCurrent = lvl.level >= step.minLvl && (!nextStep || lvl.level < nextStep.minLvl);
      const cls = ['hn-trail-step'];
      if (isCurrent) cls.push('is-current'); else if (isDone) cls.push('is-done');
      return `<div class="${cls.join(' ')}"><strong>${U.escapeHtml(step.name)}</strong><span>${U.escapeHtml(step.label)}</span></div>`;
    }).join('');

    homeSection.innerHTML = `
      <div class="hn-home">
        <div class="hn-hero">
          <div class="hn-top-row">
            <button type="button" class="hn-pill is-btn${cd.configured ? '' : ' is-gold'}" id="hnCountdownBtn">${U.escapeHtml(cd.text)}</button>
            <span class="hn-pill is-gold">${ICONS.flame}${dayStreak} ${dayStreak === 1 ? 'dia' : 'dias'}</span>
          </div>

          <div class="hn-main-goal">
            <div class="hn-ring-wrap" role="progressbar" aria-valuemin="0" aria-valuemax="${goal}" aria-valuenow="${Math.min(done, goal)}" aria-label="Progresso da meta diária">
              <svg class="hn-ring-svg" viewBox="0 0 92 92" aria-hidden="true">
                <circle class="hn-ring-track" cx="46" cy="46" r="${RING_RADIUS}"></circle>
                <circle class="hn-ring-fill${goalHit ? ' is-done' : ''}" cx="46" cy="46" r="${RING_RADIUS}" stroke-dasharray="${RING_CIRC.toFixed(2)}" stroke-dashoffset="${offset}"></circle>
              </svg>
              <div class="hn-ring-center">
                <span class="hn-ring-val">${ringVal}</span>
                <span class="hn-ring-sub${goalHit ? ' is-done' : ''}">${ringSub}</span>
              </div>
            </div>

            <div class="hn-goal-info">
              <h1>${getGreeting()}!</h1>
              <p class="hn-goal-desc">${U.escapeHtml(goalMsg)}</p>
              <div class="hn-xp-line"><strong>Nível ${lvl.level} • ${U.escapeHtml(lvl.rank)}</strong><span>${lvl.xp} XP</span></div>
              <div class="hn-mini-track" aria-hidden="true"><div class="hn-mini-fill${goalHit ? ' is-done' : ''}" id="hnXpBarFill"></div></div>
            </div>
          </div>

          <div class="hn-trail" aria-label="Trilha de níveis">${trailHtml}</div>

          <div class="hn-recovered-bar">
            <span><strong>Volta por cima:</strong> erros recuperados</span>
            <span class="chip ok">${recoveredCount}</span>
          </div>

          <div class="hn-week" aria-label="Atividade dos últimos 7 dias">
            ${week.map((w) => {
              const count = days[w.key] || 0;
              const cls = ['hn-day'];
              if (w.isToday) cls.push('is-today');
              if (count >= goal) cls.push('is-hit');
              else if (count > 0) cls.push('is-active');
              return `<div class="${cls.join(' ')}" title="${w.key}: ${count} questões"><span class="hn-day-lbl">${w.letter}</span><span class="hn-day-dot">${count >= goal ? '✓' : w.dayNum}</span></div>`;
            }).join('')}
          </div>
        </div>

        ${showBackupWarn ? `
          <div class="hn-backup-banner" role="status">
            <div>
              <strong>${daysSinceBackup === null ? 'Faça seu 1º backup' : `Último backup há ${daysSinceBackup} dias`}</strong>
              <span>Salve seu progresso, favoritas e ofensiva em .JSON.</span>
            </div>
            <button type="button" class="btn btn-sm btn-primary" id="hnQuickBackupBtn">Baixar</button>
          </div>
        ` : ''}

        <button type="button" class="hn-cta-primary" id="hnQuickStudy">
          <span class="hn-cta-copy">
            <span class="hn-cta-title">${ctaTitle}</span>
            <span class="hn-cta-sub">${U.escapeHtml(ctaSub)}</span>
          </span>
          <span class="hn-cta-arrow" aria-hidden="true">→</span>
        </button>

        <div class="hn-quick-grid">
          <button type="button" class="hn-quick" id="hnQuick5m">
            <span class="hn-quick-ico is-teal">${ICONS.timer}</span>
            <span class="hn-quick-copy">
              <span class="hn-quick-title">Sessão 5 min</span>
              <span class="hn-quick-sub">5q + 3 cards</span>
            </span>
          </button>

          <button type="button" class="hn-quick" id="hnBtnBlitz">
            <span class="hn-quick-ico">${ICONS.bolt}</span>
            <span class="hn-quick-copy">
              <span class="hn-quick-title">Duelo 60s</span>
              <span class="hn-quick-sub">Recorde: ${blitzBest}</span>
            </span>
          </button>

          <button type="button" class="hn-quick" id="hnQuickQuiz">
            <span class="hn-quick-ico is-teal">${ICONS.quiz}</span>
            <span class="hn-quick-copy">
              <span class="hn-quick-title">Praticar Quiz</span>
              <span class="hn-quick-sub">${totalQ} questões</span>
            </span>
          </button>

          <button type="button" class="hn-quick" id="hnQuickFavs">
            <span class="hn-quick-ico">${ICONS.star}</span>
            <span class="hn-quick-copy">
              <span class="hn-quick-title">Favoritas</span>
              <span class="hn-quick-sub">${favCount > 0 ? `${favCount} dúvida${favCount === 1 ? '' : 's'}` : 'Nenhuma ainda'}</span>
            </span>
          </button>

          <button type="button" class="hn-quick" id="hnQuickErrors">
            <span class="hn-quick-ico ${errCount > 0 ? 'is-bad' : 'is-ok'}">${ICONS.alert}</span>
            <span class="hn-quick-copy">
              <span class="hn-quick-title">Erros</span>
              <span class="hn-quick-sub">${errCount > 0 ? `${errCount} p/ revisar` : 'Zerado ✓'}</span>
            </span>
          </button>

          <button type="button" class="hn-quick" id="hnQuickExam">
            <span class="hn-quick-ico">${ICONS.prova}</span>
            <span class="hn-quick-copy">
              <span class="hn-quick-title">Simulado</span>
              <span class="hn-quick-sub">${state.savedExam ? 'Retomar salvo' : 'Personalizado'}</span>
            </span>
          </button>
        </div>

        <div class="hn-srs-card">
          <div class="hn-srs-copy">
            <span class="hn-srs-kicker">Revisão SRS (Leitner)</span>
            <span class="hn-srs-title">${srsDue.fast > 0 ? `${srsDue.fast} card${srsDue.fast === 1 ? '' : 's'} p/ hoje` : 'Cards rápidos em dia!'}</span>
            <span class="hn-srs-sub">${srsDue.quiz} ${srsDue.quiz === 1 ? 'questão' : 'questões'} do Quiz para revisar</span>
          </div>
          <button type="button" class="btn btn-teal btn-sm" id="hnBtnSrs">${srsDue.fast > 0 ? 'Revisar' : 'Abrir'}</button>
        </div>

        <div class="card">
          <div class="card-head hn-readiness-head">
            <div><h3>Prontidão para a Prova</h3><p class="section-lead">Levítico &amp; Malaquias • L01 a L04</p></div>
            <span class="chip ${ready >= 75 ? 'ok' : ready >= 40 ? 'gold' : 'teal'}">${ready}%</span>
          </div>
          <div class="progress-track hn-readiness-track"><div class="progress-fill" id="hnReadyFill"></div></div>
          <div class="hn-lessons">
            ${lessons.map((l) => {
              const isRead = (state.readLessons || []).includes(l.id);
              const st = (state.chapterStats || {})[l.id] || { answered: 0, correct: 0 };
              const acc = st.answered > 0 ? Math.round((st.correct / st.answered) * 100) : (isRead ? 100 : 0);
              let metaTxt = 'Não treinada', statusCls = '';
              if (st.answered > 0) {
                metaTxt = `${acc}% (${st.correct}/${st.answered})`;
                if (acc >= 75) statusCls = ' is-done'; else if (acc < 50) statusCls = ' is-low';
              } else if (isRead) { metaTxt = '✓ Lida'; statusCls = ' is-done'; }
              return `<button type="button" class="hn-lesson-row" data-hn-lesson="${U.escapeHtml(l.id)}"><span class="hn-lesson-main"><span class="hn-lesson-top"><span class="hn-lesson-name">L${U.escapeHtml(l.numero)} — ${U.escapeHtml(l.titulo)}</span><span class="hn-lesson-meta${statusCls}">${U.escapeHtml(metaTxt)}</span></span><span class="hn-mini-track"><span class="hn-mini-fill${statusCls}" data-hn-pct="${acc}"></span></span></span><span class="hn-sheet-arrow" aria-hidden="true">›</span></button>`;
            }).join('')}
          </div>
        </div>

        <div class="hn-verse-card">
          <span class="hn-daily-quote">${U.escapeHtml(verse.text)}</span>
          <span class="hn-daily-ref">Versículo do dia • ${U.escapeHtml(verse.ref)}</span>
        </div>

        <div class="hn-theme-strip">
          <span class="hn-theme-lbl">Tema</span>
          ${renderSwatchesHtml(currentTheme)}
        </div>
      </div>
    `;

    const xpFill = U.$('#hnXpBarFill', homeSection);
    if (xpFill) xpFill.style.width = `${lvl.pct}%`;
    const readyFill = U.$('#hnReadyFill', homeSection);
    if (readyFill) readyFill.style.width = `${ready}%`;
    U.$$('[data-hn-pct]', homeSection).forEach((el) => {
      el.style.width = `${Number(el.dataset.hnPct) || 0}%`;
    });

    U.$('#hnCountdownBtn', homeSection)?.addEventListener('click', () => {
      openOriginalTab('plano');
      setTimeout(() => { const el = U.$('#examDateInput'); if (el) { el.scrollIntoView({ behavior: 'smooth', block: 'center' }); el.focus(); } }, 180);
    });
    U.$('#hnQuickBackupBtn', homeSection)?.addEventListener('click', () => {
      if (window.ALTAR_APP?.exportJson) window.ALTAR_APP.exportJson();
      else openOriginalTab('plano');
    });
    U.$('#hnQuickStudy', homeSection)?.addEventListener('click', () => { if (nextUnread) openLesson(nextUnread.id); else openAtlasModule('licoes'); });
    U.$('#hnQuick5m', homeSection)?.addEventListener('click', startQuickSession);
    U.$('#hnBtnBlitz', homeSection)?.addEventListener('click', startUnifiedDuel);
    U.$('#hnQuickQuiz', homeSection)?.addEventListener('click', openQuizAll);
    U.$('#hnQuickFavs', homeSection)?.addEventListener('click', openQuizFavs);
    U.$('#hnQuickErrors', homeSection)?.addEventListener('click', () => openOriginalTab('erros'));
    U.$('#hnQuickExam', homeSection)?.addEventListener('click', () => { openOriginalTab('prova'); U.$('[data-pmode="exam"]')?.click(); });
    U.$('#hnBtnSrs', homeSection)?.addEventListener('click', openFlashSRS);
    U.$$('[data-hn-lesson]', homeSection).forEach((btn) => btn.addEventListener('click', () => openLesson(btn.dataset.hnLesson)));
    bindSwatchClicks(homeSection);
  }

  function scheduleRender() {
    if (rafQueued) return;
    rafQueued = true;
    requestAnimationFrame(() => {
      rafQueued = false;
      if (homeSection && !homeSection.classList.contains('hidden')) {
        renderHoje();
      } else {
        const state = S.load();
        syncMoreBadge(Object.keys(state.errors || {}).length);
        if (isEstudoVisible()) syncAtlasState();
      }
    });
  }

  window.ALTAR_HOJE = {
    render: scheduleRender,
    getBlitzBest,
    openDuel: startUnifiedDuel,
    openQuickSession: startQuickSession,
    openAtlas: openAtlasModule,
    syncAtlas: syncAtlasState
  };

  function mount() {
    const main = U.$('#main-content');
    const legacyNav = U.$('#nav-dock');
    if (!main || !legacyNav) return;

    applyTheme(getSavedTheme(), false);
    syncVersionLabels();

    homeSection = document.createElement('section');
    homeSection.id = 'tab-hoje';
    homeSection.setAttribute('role', 'tabpanel');
    homeSection.setAttribute('aria-label', 'Resumo de hoje');
    main.insertBefore(homeSection, main.firstChild);

    legacyNav.classList.add('hn-hidden-legacy');

    bottomNav = document.createElement('nav');
    bottomNav.id = 'hnBottomNav'; bottomNav.className = 'hn-bottom-nav';
    bottomNav.setAttribute('aria-label', 'Navegação principal');
    bottomNav.innerHTML = `
      <button type="button" class="hn-nav-btn" data-hn="hoje" aria-current="page">${ICONS.home}<span>Hoje</span></button>
      <button type="button" class="hn-nav-btn" data-hn="estudar" aria-haspopup="dialog">${ICONS.book}<span>Estudar</span></button>
      <button type="button" class="hn-nav-btn" data-hn="quiz">${ICONS.quiz}<span>Quiz</span></button>
      <button type="button" class="hn-nav-btn" data-hn="prova">${ICONS.prova}<span>Prova</span></button>
      <button type="button" class="hn-nav-btn" data-hn="mais" aria-haspopup="dialog">${ICONS.more}<span>Mais</span><span class="hn-nav-badge hidden" id="hnMoreBadge">0</span></button>
    `;
    legacyNav.parentNode.insertBefore(bottomNav, legacyNav.nextSibling);

    sheetBackdrop = document.createElement('div');
    sheetBackdrop.id = 'hnSheetBackdrop'; sheetBackdrop.className = 'hn-sheet-backdrop';
    sheetBackdrop.setAttribute('role', 'dialog'); sheetBackdrop.setAttribute('aria-modal', 'true');
    sheetBackdrop.setAttribute('aria-hidden', 'true'); sheetBackdrop.setAttribute('aria-labelledby', 'hnSheetTitle');
    sheetBackdrop.innerHTML = `<div class="hn-sheet"><div class="hn-sheet-handle" aria-hidden="true"></div><div class="hn-sheet-head"><h3 id="hnSheetTitle">Menu</h3><button type="button" class="icon-btn" id="hnSheetClose" aria-label="Fechar menu">✕</button></div><div class="hn-sheet-list" id="hnSheetList"></div><div class="hn-sheet-prefs hidden" id="hnSheetPrefs"></div></div>`;
    document.body.appendChild(sheetBackdrop);
    sheetTitle = U.$('#hnSheetTitle', sheetBackdrop);
    sheetList = U.$('#hnSheetList', sheetBackdrop);
    sheetPrefs = U.$('#hnSheetPrefs', sheetBackdrop);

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
    sheetBackdrop.addEventListener('click', (e) => { if (e.target === sheetBackdrop) closeSheet(); });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && sheetBackdrop.classList.contains('is-open')) {
        e.stopPropagation();
        closeSheet();
      }
    }, true);

    ['#btnNextQ', '#btnPrevQ'].forEach((sel) => {
      U.$(sel)?.addEventListener('click', () => {
        setTimeout(() => U.$('#quizMode-mc')?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 40);
      });
    });

    setupAtlasSync();

    // Atalhos clicáveis da .hero-quick-bar (CSP-safe)
    U.$$('[data-hn-hero]').forEach((btn) => {
      if (btn.dataset.hnHeroBound === '1') return;
      btn.dataset.hnHeroBound = '1';
      btn.addEventListener('click', () => {
        const act = btn.dataset.hnHero;
        if (act === 'altar') openAtlasModule('altar');
        else if (act === 'quiz') openQuizAll();
        else if (act === 'estudos-aparte') openAtlasModule('estudos-aparte');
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
        if (visible === 'quiz') syncQuizFlashFocus();
        syncAtlasState();
      }
    });
    ORIGINAL_TABS.forEach((name) => { const el = U.$(`#tab-${name}`); if (el) tabObserver.observe(el, { attributes: true, attributeFilter: ['class'] }); });

    const fcFront = U.$('#fcFrontText');
    if (fcFront) {
      new MutationObserver(formatFlashcardOptions).observe(fcFront, { childList: true, characterData: true, subtree: true });
      formatFlashcardOptions();
    }
    setupFlashcardUX();

    // Observa apenas mudanças de texto/filhos para evitar loop com classes do badge
    const kpiObserver = new MutationObserver(scheduleRender);
    ['#kpiGoal', '#xpLabel', '#errBadge', '#readCountChip', '#countdownPill'].forEach((sel) => {
      const el = U.$(sel);
      if (el) kpiObserver.observe(el, { childList: true, characterData: true, subtree: true });
    });

    document.addEventListener('altar:duel-updated', scheduleRender);
    document.addEventListener('visibilitychange', () => { if (!document.hidden) scheduleRender(); });
    window.addEventListener('focus', scheduleRender);
    window.addEventListener('load', scheduleRender, { once: true });
    setTimeout(scheduleRender, 180);

    showHoje();
    const inner = homeSection.querySelector('.hn-home');
    if (inner) { inner.classList.add('is-entering'); setTimeout(() => inner.classList.remove('is-entering'), 550); }
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mount);
  else mount();
})();
