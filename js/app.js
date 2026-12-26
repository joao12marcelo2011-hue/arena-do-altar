/* =====================================================================
 * Arena do Altar v3.0.0 — Controlador Principal (100% Offline-First)
 *  - Favoritas / Dúvidas com filtro dedicado (#btnFavFilter + ★ no Quiz/Gabarito)
 *  - Diagnóstico offline estruturado no feedback (Sua escolha × Correta, pegadinha, Lição XX, suporte a wrongReasons)
 *  - Alerta de ritmo e tempo médio por questão (Quiz & Simulado)
 *  - Atalhos de teclado no desktop (1–4 / A–D, V/F, Enter, Espaço, ←/→, F)
 *  - Simulado personalizado por Lição, Tipo, Pegadinhas, Favoritas, Negativas, Erros e Ritmo
 *  - Revisão completa de simulados antigos (#modalExamReview)
 *  - Micro-barra de Meta Hoje no Hero (#kpiGoalBarFill)
 *  - Aviso de último backup ("hoje / há X dias / nunca")
 *  - Preserva 100% dos recursos v2.4 (riscar opções, Explicar na IA, Volta por cima, Trap, TTS)
 *  - Integração completa com Estudos à parte (busca global, render na aba e reset)
 *  - Patch v2.5: Cola de Revisão PDF (2 col.), Análise Tempo×Acerto, Modo Prova Real e Desafio Offline com Código
 *  - v2.6:
 *    (3) Duelo Relâmpago (4 modos: 60s, Hardcore, Sobrevivência, Criativo; recorde por modo/lição)
 *    (4) Mapa de Confiança (Certeza vs. Chutei + filtro ? Chutes no Quiz)
 *    (5) Anotações Pessoais por Lição ("Meu Resumo de Bolso", integrado à Cola PDF)
 *  - v2.7:
 *    (1) Modo "Reta Final / Revisão de Véspera" (15 min: 5 erros + 3 fav + 4 pegadinhas + 3 números)
 *    (2) Gráfico de Evolução das notas (SVG) & Mapa de Calor 12 semanas (estilo GitHub)
 *    (6) Comparador de "Termos que a Banca Confunde" + mini-quiz de 1 clique
 *  - v2.8:
 *    (3+) Duelo Relâmpago em destaque no topo de Jogos + atalhos em Estudo/Quiz +
 *         barra de tempo animada, Combo/bônus, feedback curto e resumo final.
 *  - NOVO v3.0.0:
 *    • Filtro & destaque visual de Questões Negativas (EXCETO, INCORRETO, NÃO, FALSA)
 *    • Simulados 60 e 97 questões com autosave leve (arena_exam_session_v1) e banner Retomar
 *    • Cartão de Navegação do Simulado (FAB + modal filtrável: Todas / Em branco / Marcadas)
 *    • Carregamento opcional de config-edicao.json e bancos externos
 *    • Auto-injeção de #btnFavFilter, #btnNegativeFilter e #btnGuessFilter
 *    • Correções: timer residual do Duelo no Escape/fechamento, --muted e persistência em visibilitychange
 * ===================================================================== */
(function () {
  'use strict';

  const U = window.ALTAR_UTILS;
  const D = window.ALTAR_DATA;
  const S = window.ALTAR_STORAGE;
  const A = window.ALTAR_AUTH;

  const THEME_KEY = 'arena_do_altar_theme_v1';
  const LESSON_NOTES_KEY = 'arena_do_altar_lesson_notes_v1';
  const GUESSES_KEY = 'arena_do_altar_guesses_v1';
  const DUEL_BEST_KEY = 'arena_do_altar_duel_best_v1';

  const THEMES = [
    {
      id: 'dark', label: 'Safira', full: 'Safira & Ouro', meta: '#080E1B',
      icon: '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>'
    },
    {
      id: 'light', label: 'Pergaminho', full: 'Pergaminho Claro', meta: '#F5EFE3',
      icon: '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/></svg>'
    },
    {
      id: 'emerald', label: 'Esmeralda', full: 'Esmeralda & Ouro', meta: '#07120F',
      icon: '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z"/><path d="M2 21c0-3.18 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"/></svg>'
    },
    {
      id: 'oled', label: 'Ônix', full: 'Ônix OLED', meta: '#000000',
      icon: '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M12 3v18a9 9 0 0 0 0-18Z" fill="currentColor" stroke="none"/></svg>'
    }
  ];

  // (6) Banco do Comparador "Termos que a Banca Confunde"
  const CONFUSION_PAIRS = [
    {
      id: 'cf_holo_pac',
      tag: 'Ofertas (L01)',
      aTitle: 'Holocausto (Olah)',
      aDesc: 'Oferta inteiramente queimada no altar. Simboliza entrega total, consagração plena e propiciação pelo pecado.',
      bTitle: 'Oferta Pacífica (Shelem)',
      bDesc: 'Apenas parte (gordura) era queimada; o restante era partilhado entre sacerdote e ofertante em comunhão.',
      tip: 'Na banca: "queimada totalmente" = Holocausto; "refeição de comunhão / paz" = Pacífica.',
      quizQ: 'Qual oferta levítica era caracterizada pela refeição de comunhão entre o ofertante e o sacerdote?',
      quizAns: 'B'
    },
    {
      id: 'cf_pec_cul',
      tag: 'Expiação (L01)',
      aTitle: 'Oferta pelo Pecado (Chattat)',
      aDesc: 'Foca na purificação e expiação da natureza pecaminosa e de pecados não intencionais que contaminam o santuário.',
      bTitle: 'Oferta pela Culpa (Asham)',
      bDesc: 'Exige reparação/restituição material do dano causado (com acréscimo de 1/5 quando envolvia bens ou o sagrado).',
      tip: 'Na banca: falou em restituição + quinto (20%) = Oferta pela Culpa (Asham).',
      quizQ: 'Qual oferta exigia reparação/restituição do dano causado (frequentemente com acréscimo da quinta parte)?',
      quizAns: 'B'
    },
    {
      id: 'cf_heb_gre',
      tag: 'Idiomas Bíblicos',
      aTitle: 'Hebraico (Antigo Testamento)',
      aDesc: 'Idioma original de Levítico e Malaquias (ex.: Olah, Minchah, Shelem, Chattat, Asham, Qodesh).',
      bTitle: 'Grego (LXX / Novo Testamento)',
      bDesc: 'Usado na Septuaginta e no NT (ex.: latreia, proskuneo, holokautoma, hilasterion).',
      tip: 'Cuidado quando a questão troca um termo hebraico de Levítico por seu equivalente grego no NT.',
      quizQ: 'Em qual idioma original foram escritos os livros de Levítico e Malaquias?',
      quizAns: 'A'
    },
    {
      id: 'cf_lv_ml',
      tag: 'Contexto Histórico',
      aTitle: 'Levítico (Sinai)',
      aDesc: 'Período do êxodo no deserto (c. 1445 a.C.). Institui o culto, sacerdócio levítico e leis de santidade.',
      bTitle: 'Malaquias (Pós-Exílio)',
      bDesc: 'Século V a.C., após o retorno da Babilônia e reconstrução do templo. Confronta o culto frio e formalista.',
      tip: 'Levítico estabelece o padrão no Sinai; Malaquias cobra esse padrão no pós-exílio.',
      quizQ: 'Qual livro foi escrito no período pós-exílico para confrontar sacerdotes e povo por ofertas defeituosas?',
      quizAns: 'B'
    },
    {
      id: 'cf_man_lib',
      tag: 'Ofertas (L01)',
      aTitle: 'Oferta de Manjares (Minchah)',
      aDesc: 'Oferta incruenta (sem sangue): flor de farinha, azeite, incenso e sal. Fermento e mel eram proibidos no altar.',
      bTitle: 'Libação (Nesek)',
      bDesc: 'Oferta líquida (vinho) derramada junto ao altar em acompanhamento a outras ofertas.',
      tip: 'Incruenta de grãos/farinha com sal e azeite (sem fermento) = Manjares; oferta líquida = Libação.',
      quizQ: 'Em qual oferta eram proibidos fermento e mel, mas obrigatórios sal e azeite?',
      quizAns: 'A'
    },
    {
      id: 'cf_diz_ofe',
      tag: 'Malaquias 3 (L04)',
      aTitle: 'Dízimos',
      aDesc: 'Décima parte separada como reconhecimento de que tudo pertence a Deus (dever pactual na casa do tesouro).',
      bTitle: 'Ofertas',
      bDesc: 'Contribuição voluntária e generosa além do dízimo, expressando gratidão e devoção espontânea.',
      tip: 'Em Malaquias 3:8, o profeta denuncia o roubo tanto nos dízimos quanto nas ofertas.',
      quizQ: 'Em Malaquias 3, qual termo representa especificamente a décima parte devida na casa do tesouro?',
      quizAns: 'A'
    }
  ];

  let state = S.load();
  let storageWarned = false;

  // Quiz state
  let currentQuizMode = 'mc';
  let mcQueue = [];
  let mcIdx = 0;
  let mcAnsweredMap = {};
  let mcOptionOrder = {};
  let mcPendingMS = new Set();
  let mcEliminated = {};
  let mcSessionTimes = [];
  let practiceErrorsOnly = false;
  let trapOnly = false;
  let favOnly = false;
  let guessOnly = false;
  let negativeOnly = false;
  let examCardFilter = 'all'; // 'all' | 'blank' | 'flagged'
  let editionConfig = {
    appName: 'Arena do Altar',
    edition: '2025-molde',
    bibleVersion: 'ARC',
    examDate: '',
    examSizes: [10, 15, 20, 30, 60, 97],
    defaultMinutesPerQuestion: 1.5,
    questionBanks: []
  };
  let finalSprintActive = false; // v2.7 (1)

  // Per-question timer state
  let qTimerId = null;
  let qTimerQid = null;
  let qElapsedSec = 0;

  // Short answer state
  let shortQueue = [];
  let shortIdx = 0;
  let shortAnsweredSet = new Set();
  let shortRevealedSet = new Set();
  let shortAttempts = {};

  // Flashcards state
  let fcSource = 'fast';
  let fcQueue = [];
  let fcIdx = 0;
  let fcResetRaf1 = null;
  let fcResetRaf2 = null;

  // Pairs game state
  let pairRound = 0;
  let pairSelLeft = null;
  let pairSelRight = null;
  let pairMatched = new Set();
  let pairMistakes = 0;
  let pairElapsed = 0;
  let pairTimerId = null;

  // Chrono game state
  let chronoRound = 0;
  let chronoOrder = [];

  // Duelo Relâmpago state — v2.8 (4 modos + Combo + Barra Visual + Atalho)
  const DUEL_MODES = {
    timed60:  { id: 'timed60',  label: '⏱ Duelo 60s',     short: '60s',           kicker: '60s contínuos • Erros livres',              lives: Infinity, timerPerQ: false, totalSec: 60 },
    hardcore: { id: 'hardcore', label: '💀 Hardcore',      short: 'Hardcore',      kicker: '1 erro = fim • 15s por questão',            lives: 1,        timerPerQ: true,  totalSec: 15 },
    survival: { id: 'survival', label: '❤️ Sobrevivência', short: 'Sobrevivência', kicker: '3 vidas • 15s por questão',                 lives: 3,        timerPerQ: true,  totalSec: 15 },
    creative: { id: 'creative', label: '∞ Criativo',       short: 'Criativo',      kicker: 'Erros ilimitados • Sem cronômetro • Livre', lives: Infinity, timerPerQ: false, totalSec: 0 }
  };

  let duelMode = 'survival';
  let duelLesson = 'all';
  let duelActive = false;
  let duelLives = 3;
  let duelScore = 0;
  let duelCombo = 0;
  let duelBestCombo = 0;
  let duelHits = 0;
  let duelMisses = 0;
  let duelQueue = [];
  let duelIdx = 0;
  let duelTimeLeft = 15;
  let duelMaxTime = 15;
  let duelTimerId = null;
  let duelNextTimeoutId = null;
  let duelLocked = false;

  // Confusion mini-quiz state — v2.7 (6)
  let confQuizIdx = 0;
  let confQuizScore = 0;
  let confQuizAnswered = false;
  let confQuizOrder = [];

  // Exam state + custom filters
  let examLen = 10;
  let examCustom = {
    lessons: new Set(),
    types: new Set(['ME', 'VF', 'MS']),
    trapOnly: false,
    favOnly: false,
    negOnly: false,
    prioritizeErrors: false,
    paceSec: 90,
    realMode: false
  };
  let exam = null;
  let examEliminated = {};
  let examTimerId = null;
  let lastExamResult = null;
  let gabFilter = 'all';
  let realExamActive = false;

  // Review old exam modal state
  let reviewExamData = null;
  let reviewFilter = 'all';

  // Free timer state
  let freePresetSec = 3600;
  let freeRemainSec = 3600;
  let freeTimerId = null;
  let freeRunning = false;

  // Confirm modal state
  let confirmResolver = null;

  // PWA state
  let deferredInstallPrompt = null;
  let swRegistration = null;

  // ==================== STORAGE HELPERS (Notas, Chutes, Duelo) ====================
  function readJsonLS(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      if (!raw) return fallback;
      const parsed = JSON.parse(raw);
      return parsed ?? fallback;
    } catch (_) {
      return fallback;
    }
  }

  function writeJsonLS(key, value) {
    try { localStorage.setItem(key, JSON.stringify(value)); } catch (_) { /* noop */ }
  }

  function getLessonNotes() {
    const obj = readJsonLS(LESSON_NOTES_KEY, {});
    return (obj && typeof obj === 'object') ? obj : {};
  }

  function getLessonNote(lessonId) {
    const notes = getLessonNotes();
    return typeof notes[lessonId] === 'string' ? notes[lessonId] : '';
  }

  function setLessonNote(lessonId, text) {
    const notes = getLessonNotes();
    const clean = String(text || '');
    if (clean.trim()) notes[lessonId] = clean;
    else delete notes[lessonId];
    writeJsonLS(LESSON_NOTES_KEY, notes);
  }

  function getGuessIds() {
    const arr = readJsonLS(GUESSES_KEY, []);
    return Array.isArray(arr) ? arr.map(String) : [];
  }

  function isGuess(qid) {
    return getGuessIds().includes(String(qid));
  }

  function setGuess(qid, asGuess) {
    const id = String(qid);
    const list = getGuessIds().filter((x) => x !== id);
    if (asGuess) list.unshift(id);
    writeJsonLS(GUESSES_KEY, list);
    syncGuessFilterButton();
  }

  function getDuelBests() {
    const obj = readJsonLS(DUEL_BEST_KEY, {});
    return (obj && typeof obj === 'object') ? obj : {};
  }

  function saveDuelBest(lessonId, score) {
    const bests = getDuelBests();
    const cur = Number(bests[lessonId]) || 0;
    if (score > cur) {
      bests[lessonId] = score;
      writeJsonLS(DUEL_BEST_KEY, bests);
      return true;
    }
    return false;
  }

  function getValidTheme(raw) {
    return THEMES.some((t) => t.id === raw) ? raw : 'dark';
  }

  function syncInitialTheme() {
    let saved = null;
    try { saved = localStorage.getItem(THEME_KEY); } catch (_) { /* noop */ }
    if (saved && THEMES.some((t) => t.id === saved)) {
      state.prefs.theme = saved;
    } else {
      state.prefs.theme = getValidTheme(state.prefs.theme);
      try { localStorage.setItem(THEME_KEY, state.prefs.theme); } catch (_) { /* noop */ }
    }
  }

  function setTheme(themeId, persistSave = true, showFeedback = false) {
    const id = getValidTheme(themeId);
    state.prefs.theme = id;
    if (persistSave) {
      try { localStorage.setItem(THEME_KEY, id); } catch (_) { /* noop */ }
      safeSave();
    }
    applyPrefs();
    if (showFeedback) {
      const t = THEMES.find((x) => x.id === id);
      if (t) U.toast(`Tema: ${t.label}`);
    }
  }

  function cycleTheme() {
    const cur = getValidTheme(state.prefs.theme);
    const idx = THEMES.findIndex((t) => t.id === cur);
    const next = THEMES[(idx + 1) % THEMES.length];
    setTheme(next.id, true, true);
  }

  window.ALTAR_THEME = {
    get: () => getValidTheme(state.prefs.theme),
    set: (id, feedback = false) => setTheme(id, true, feedback),
    cycle: cycleTheme
  };

  function isQuizMcVisible() {
    const quizTab = U.$('#tab-quiz');
    return Boolean(quizTab && !quizTab.classList.contains('hidden') && currentQuizMode === 'mc');
  }

  // ==================== (1) RETA FINAL / REVISÃO DE VÉSPERA ====================
  function isKeyNumberQuestion(q) {
    if (!q) return false;
    const text = `${q.q || ''} ${(q.opts || []).join(' ')}`;
    return /\b(\d{1,4}|primeir[oa]|segund[oa]|terceir[oa]|quart[oa]|quint[oa]|d[eé]cim[oa]|sete|doze|quarenta|cinquenta|cem)\b/i.test(text);
  }

  function startFinalSprint() {
    const allQ = Array.isArray(D.QUESTIONS) ? D.QUESTIONS : [];
    if (!allQ.length) { U.toast('Nenhuma questão disponível.'); return; }

    const usedIds = new Set();
    const picked = [];
    const counts = { err: 0, fav: 0, trap: 0, num: 0, fill: 0 };

    const addIfNew = (q, bucket) => {
      if (!q || usedIds.has(String(q.id))) return false;
      usedIds.add(String(q.id));
      picked.push(q);
      counts[bucket] += 1;
      return true;
    };

    const errEntries = Object.entries(state.errors || {})
      .sort((a, b) => new Date(a[1]?.last || 0).getTime() - new Date(b[1]?.last || 0).getTime());
    for (const [id] of errEntries) {
      if (counts.err >= 5) break;
      const q = allQ.find((x) => String(x.id) === String(id));
      addIfNew(q, 'err');
    }

    const favList = Array.isArray(state.favorites) ? U.shuffle(state.favorites.slice()) : [];
    for (const id of favList) {
      if (counts.fav >= 3) break;
      const q = allQ.find((x) => String(x.id) === String(id));
      addIfNew(q, 'fav');
    }

    const trapList = U.shuffle(allQ.filter((q) => isTrapQuestion(q)));
    for (const q of trapList) {
      if (counts.trap >= 4) break;
      addIfNew(q, 'trap');
    }

    const numList = U.shuffle(allQ.filter((q) => isKeyNumberQuestion(q)));
    for (const q of numList) {
      if (counts.num >= 3) break;
      addIfNew(q, 'num');
    }

    if (picked.length < 15) {
      const rest = U.shuffle(allQ.filter((q) => !usedIds.has(String(q.id))));
      for (const q of rest) {
        if (picked.length >= 15) break;
        addIfNew(q, 'fill');
      }
    }

    picked.forEach((q) => {
      delete mcAnsweredMap[q.id];
      delete mcEliminated[q.id];
      delete mcOptionOrder[q.id];
    });

    practiceErrorsOnly = false;
    trapOnly = false;
    favOnly = false;
    guessOnly = false;
    negativeOnly = false;
    finalSprintActive = true;
    syncTrapButton();
    syncFavFilterButton();
    syncNegativeFilterButton();
    syncGuessFilterButton();

    mcQueue = U.shuffle(picked);
    mcIdx = 0;
    mcPendingMS.clear();
    qTimerQid = null;
    qElapsedSec = 0;

    switchTab('quiz');
    switchQuizMode('mc');

    const parts = [];
    if (counts.err) parts.push(`${counts.err} erro${counts.err > 1 ? 's' : ''}`);
    if (counts.fav) parts.push(`${counts.fav} fav`);
    if (counts.trap) parts.push(`${counts.trap} pegadinha${counts.trap > 1 ? 's' : ''}`);
    if (counts.num) parts.push(`${counts.num} número${counts.num > 1 ? 's' : ''}`);
    if (counts.fill) parts.push(`+${counts.fill} revisão`);
    U.toast(`🔥 Reta Final (15 min): ${parts.join(' • ')}`);
  }

  function ensureFinalSprintBanner() {
    const estudoTab = U.$('#tab-estudo');
    if (!estudoTab || U.$('#finalSprintBanner')) return;
    const banner = document.createElement('div');
    banner.id = 'finalSprintBanner';
    banner.className = 'card';
    banner.style.cssText = 'margin-bottom:14px;display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;border-color:var(--warn-border);';
    banner.innerHTML = `
      <div style="min-width:0;flex:1;">
        <span class="kicker" style="color:var(--gold);">Revisão de Véspera • 15 min</span>
        <strong style="display:block;font-size:0.98rem;">🔥 Modo Reta Final</strong>
        <span class="muted" style="font-size:0.81rem;">5 erros mais antigos + 3 favoritas + 4 pegadinhas + 3 números-chave em 1 clique.</span>
      </div>
      <button type="button" class="btn btn-primary btn-sm" id="btnStartFinalSprint">Iniciar agora</button>
    `;
    estudoTab.insertBefore(banner, estudoTab.firstChild);
    U.$('#btnStartFinalSprint', banner)?.addEventListener('click', startFinalSprint);
  }

  // ==================== (2) GRÁFICO DE EVOLUÇÃO & MAPA DE CALOR (SVG) ====================
  function renderEvolutionAndHeatmap() {
    const planoTab = U.$('#tab-plano');
    if (!planoTab) return;
    let card = U.$('#evolutionHeatmapCard');
    if (!card) {
      card = document.createElement('div');
      card.id = 'evolutionHeatmapCard';
      card.className = 'card';
      card.style.marginTop = '14px';
      const histCard = U.$('#examHistory')?.closest('.card');
      if (histCard && histCard.nextSibling) planoTab.insertBefore(card, histCard.nextSibling);
      else planoTab.appendChild(card);
    }

    const hist = (Array.isArray(state.examHistory) ? state.examHistory : []).slice().reverse().slice(-12);
    let chartHtml = '';
    if (hist.length < 2) {
      chartHtml = `<p class="muted" style="font-size:0.84rem;margin:6px 0 12px;">Entregue pelo menos 2 simulados para ver a curva de evolução das suas notas.</p>`;
    } else {
      const W = 520;
      const H = 150;
      const padL = 28;
      const padR = 14;
      const padT = 16;
      const padB = 26;
      const plotW = W - padL - padR;
      const plotH = H - padT - padB;

      const pts = hist.map((h, i) => {
        const g = Math.max(0, Math.min(10, Number(h.grade) || 0));
        const x = padL + (hist.length === 1 ? plotW / 2 : (i / (hist.length - 1)) * plotW);
        const y = padT + (1 - g / 10) * plotH;
        const lbl = U.formatDateBR(h.date).slice(0, 5);
        return { x, y, g, lbl };
      });

      const linePath = pts.map((p, i) => `${i === 0 ? 'M' : 'L'}${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' ');
      const areaPath = `${linePath} L${pts[pts.length - 1].x.toFixed(1)},${(padT + plotH).toFixed(1)} L${pts[0].x.toFixed(1)},${(padT + plotH).toFixed(1)} Z`;

      const gridLines = [0, 5, 10].map((val) => {
        const y = padT + (1 - val / 10) * plotH;
        return `
          <line x1="${padL}" y1="${y}" x2="${W - padR}" y2="${y}" stroke="var(--border)" stroke-dasharray="${val === 5 ? '4 4' : ''}" stroke-width="1"/>
          <text x="${padL - 6}" y="${y + 4}" text-anchor="end" font-size="10" fill="var(--muted)">${val}</text>
        `;
      }).join('');

      const dots = pts.map((p) => `
        <circle cx="${p.x.toFixed(1)}" cy="${p.y.toFixed(1)}" r="4" fill="var(--gold)" stroke="var(--bg)" stroke-width="1.5"/>
        <text x="${p.x.toFixed(1)}" y="${Math.max(10, p.y - 8).toFixed(1)}" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--text)">${p.g.toFixed(1).replace('.', ',')}</text>
        <text x="${p.x.toFixed(1)}" y="${H - 6}" text-anchor="middle" font-size="9" fill="var(--muted)">${p.lbl}</text>
      `).join('');

      chartHtml = `
        <div style="width:100%;overflow-x:auto;margin:6px 0 14px;">
          <svg viewBox="0 0 ${W} ${H}" style="width:100%;min-width:280px;height:auto;display:block;" role="img" aria-label="Gráfico de evolução das notas dos simulados">
            ${gridLines}
            <path d="${areaPath}" fill="var(--teal)" fill-opacity="0.16"/>
            <path d="${linePath}" fill="none" stroke="var(--teal)" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"/>
            ${dots}
          </svg>
        </div>
      `;
    }

    const goal = Math.max(1, Number(state.prefs.dailyGoal) || 10);
    const daysMap = (state.studyDays && typeof state.studyDays === 'object') ? { ...state.studyDays } : {};
    if (state.goalDate && state.goalDone > 0) {
      daysMap[state.goalDate] = Math.max(Number(daysMap[state.goalDate]) || 0, state.goalDone);
    }

    const totalDays = 84;
    const today = new Date();
    const cells = [];
    let metCount = 0;

    for (let i = totalDays - 1; i >= 0; i--) {
      const d = new Date(today.getFullYear(), today.getMonth(), today.getDate() - i);
      const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
      const val = Number(daysMap[key]) || 0;
      if (val >= goal) metCount += 1;

      let bg = 'var(--surface-2, rgba(128,128,128,0.16))';
      let border = 'var(--border)';
      if (val > 0 && val < goal) {
        bg = 'rgba(20, 184, 166, 0.38)';
        border = 'rgba(20, 184, 166, 0.55)';
      } else if (val >= goal && val < goal * 1.5) {
        bg = 'var(--ok, #22c55e)';
        border = 'var(--ok, #22c55e)';
      } else if (val >= goal * 1.5) {
        bg = 'var(--gold, #eab308)';
        border = 'var(--gold, #eab308)';
      }

      const label = `${String(d.getDate()).padStart(2, '0')}/${String(d.getMonth() + 1).padStart(2, '0')}: ${val} quest.`;
      cells.push(`<span title="${U.escapeHtml(label)}" style="display:block;width:13px;height:13px;border-radius:3px;background:${bg};border:1px solid ${border};"></span>`);
    }

    card.innerHTML = `
      <div class="card-head">
        <div>
          <span class="kicker">Progresso Visual • 100% Offline</span>
          <h3>Evolução & Mapa de Calor</h3>
        </div>
        <span class="chip ok">${metCount} dia${metCount === 1 ? '' : 's'} na meta</span>
      </div>
      <div class="study-block" style="margin-bottom:12px;">
        <h4 style="margin-bottom:4px;">Curva de Notas (Simulados)</h4>
        ${chartHtml}
      </div>
      <div class="study-block" style="margin-bottom:0;">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:8px;">
          <h4 style="margin:0;">Consistência (últimas 12 semanas)</h4>
          <div style="display:flex;align-items:center;gap:4px;font-size:0.72rem;color:var(--muted);">
            <span>Menos</span>
            <span style="width:10px;height:10px;border-radius:2px;background:var(--surface-2, rgba(128,128,128,0.16));border:1px solid var(--border);display:inline-block;"></span>
            <span style="width:10px;height:10px;border-radius:2px;background:rgba(20,184,166,0.38);display:inline-block;"></span>
            <span style="width:10px;height:10px;border-radius:2px;background:var(--ok,#22c55e);display:inline-block;"></span>
            <span style="width:10px;height:10px;border-radius:2px;background:var(--gold,#eab308);display:inline-block;"></span>
            <span>Mais</span>
          </div>
        </div>
        <div style="display:grid;grid-auto-flow:column;grid-template-rows:repeat(7, 13px);gap:4px;overflow-x:auto;padding-bottom:4px;">
          ${cells.join('')}
        </div>
      </div>
    `;
  }

  // ==================== (6) COMPARADOR DE TERMOS QUE A BANCA CONFUNDE ====================
  function ensureConfusionComparatorUI() {
    const targetParent = U.$('#atlas-licoes') || U.$('#tab-estudo');
    if (!targetParent || U.$('#confusionComparatorCard')) return;

    const card = document.createElement('div');
    card.id = 'confusionComparatorCard';
    card.className = 'card';
    card.style.marginTop = '16px';

    const pairsHtml = CONFUSION_PAIRS.map((p) => `
      <div class="study-block" style="margin-bottom:10px;">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:6px;flex-wrap:wrap;">
          <span class="chip gold" style="font-size:0.72rem;">${U.escapeHtml(p.tag)}</span>
        </div>
        <div style="display:grid;grid-template-columns:repeat(auto-fit, minmax(210px, 1fr));gap:8px;">
          <div style="padding:9px;border-radius:10px;border:1px solid var(--border);background:var(--bg);">
            <strong style="font-size:0.86rem;display:block;margin-bottom:3px;color:var(--teal);">${U.escapeHtml(p.aTitle)}</strong>
            <span class="muted" style="font-size:0.81rem;line-height:1.4;">${U.escapeHtml(p.aDesc)}</span>
          </div>
          <div style="padding:9px;border-radius:10px;border:1px solid var(--border);background:var(--bg);">
            <strong style="font-size:0.86rem;display:block;margin-bottom:3px;color:var(--gold);">${U.escapeHtml(p.bTitle)}</strong>
            <span class="muted" style="font-size:0.81rem;line-height:1.4;">${U.escapeHtml(p.bDesc)}</span>
          </div>
        </div>
        <p style="font-size:0.79rem;margin-top:6px;opacity:0.9;"><strong>Dica de banca:</strong> ${U.escapeHtml(p.tip)}</p>
      </div>
    `).join('');

    card.innerHTML = `
      <div class="card-head">
        <div>
          <span class="kicker">Fixação Visual • Lado a Lado</span>
          <h3>Termos que a Banca Confunde</h3>
        </div>
        <button type="button" class="btn btn-teal btn-sm" id="btnStartConfQuiz">Mini-quiz (${CONFUSION_PAIRS.length})</button>
      </div>
      <div id="confQuizBox" class="hidden" style="margin-bottom:14px;padding:12px;border-radius:12px;border:1px solid var(--teal);background:var(--bg);"></div>
      <div id="confPairsList">${pairsHtml}</div>
    `;

    targetParent.appendChild(card);
    U.$('#btnStartConfQuiz', card)?.addEventListener('click', startConfusionQuiz);
  }

  function startConfusionQuiz() {
    confQuizOrder = U.shuffle(CONFUSION_PAIRS.slice());
    confQuizIdx = 0;
    confQuizScore = 0;
    confQuizAnswered = false;
    const box = U.$('#confQuizBox');
    if (box) box.classList.remove('hidden');
    renderConfusionQuizStep();
  }

  function renderConfusionQuizStep() {
    const box = U.$('#confQuizBox');
    if (!box) return;
    if (confQuizIdx >= confQuizOrder.length) {
      box.innerHTML = `
        <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">
          <strong>✓ Fim do mini-quiz: ${confQuizScore}/${confQuizOrder.length} acertos!</strong>
          <div class="btn-row">
            <button type="button" class="btn btn-primary btn-sm" id="btnConfRetry">Refazer</button>
            <button type="button" class="btn btn-sm" id="btnConfClose">Fechar</button>
          </div>
        </div>
      `;
      U.$('#btnConfRetry', box)?.addEventListener('click', startConfusionQuiz);
      U.$('#btnConfClose', box)?.addEventListener('click', () => box.classList.add('hidden'));
      return;
    }

    const item = confQuizOrder[confQuizIdx];
    confQuizAnswered = false;
    box.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:8px;">
        <span class="chip teal">${confQuizIdx + 1} / ${confQuizOrder.length} • ${U.escapeHtml(item.tag)}</span>
        <span class="chip gold">${confQuizScore} pts</span>
      </div>
      <p style="font-weight:700;font-size:0.92rem;margin-bottom:10px;">${U.escapeHtml(item.quizQ)}</p>
      <div style="display:grid;grid-template-columns:repeat(auto-fit, minmax(180px, 1fr));gap:8px;">
        <button type="button" class="opt-btn" data-cans="A"><span class="opt-key">A</span><span class="opt-text">${U.escapeHtml(item.aTitle)}</span></button>
        <button type="button" class="opt-btn" data-cans="B"><span class="opt-key">B</span><span class="opt-text">${U.escapeHtml(item.bTitle)}</span></button>
      </div>
      <div id="confQuizFb" class="hidden" style="margin-top:10px;font-size:0.84rem;"></div>
      <div class="btn-row" style="margin-top:10px;justify-content:flex-end;">
        <button type="button" class="btn btn-sm" id="btnConfQuit">Fechar</button>
        <button type="button" class="btn btn-primary btn-sm hidden" id="btnConfNext">Próxima →</button>
      </div>
    `;

    U.$('#btnConfQuit', box)?.addEventListener('click', () => box.classList.add('hidden'));
    U.$('#btnConfNext', box)?.addEventListener('click', () => {
      confQuizIdx += 1;
      renderConfusionQuizStep();
    });

    U.$$('[data-cans]', box).forEach((btn) => {
      btn.addEventListener('click', () => {
        if (confQuizAnswered) return;
        confQuizAnswered = true;
        const pick = btn.dataset.cans;
        const ok = pick === item.quizAns;
        let earnedXp = 0;
        if (ok) {
          confQuizScore += 1;
          ensureToday();
          if (!Array.isArray(state.claimed.confusionPaid)) state.claimed.confusionPaid = [];
          if (!state.claimed.confusionPaid.includes(item.id)) {
            state.claimed.confusionPaid.push(item.id);
            state.xp += 5;
            earnedXp = 5;
          }
          persist();
          window.ALTAR_SFX?.play('correct');
        } else {
          window.ALTAR_SFX?.play('wrong');
        }
        U.$$('[data-cans]', box).forEach((b) => {
          b.disabled = true;
          if (b.dataset.cans === item.quizAns) b.classList.add('correct');
          else if (b === btn) b.classList.add('wrong');
        });
        const fb = U.$('#confQuizFb', box);
        if (fb) {
          fb.classList.remove('hidden');
          fb.innerHTML = ok
            ? `<strong style="color:var(--ok);">✓ Exato!${earnedXp ? ` (+${earnedXp} XP)` : ' (já pontuado)'}</strong> ${U.escapeHtml(item.tip)}`
            : `<strong style="color:var(--bad);">✕ Quase!</strong> ${U.escapeHtml(item.tip)}`;
        }
        U.$('#btnConfNext', box)?.classList.remove('hidden');
      });
    });
  }

  // ==================== HELPERS DE IA, RITMO & TEMPO ====================
  function buildAiPrompt(qObj, selectedOrigIndices) {
    const letters = ['A', 'B', 'C', 'D', 'E'];
    const les = D.LESSONS.find((l) => l.id === qObj.ch);
    const lesLabel = les ? `Lição ${les.numero} (${les.livro} - ${les.titulo})` : qObj.ch;
    const optsTxt = (qObj.opts || []).map((opt, i) => {
      const lbl = qObj.type === 'VF' ? (i === 0 ? 'V' : 'F') : (letters[i] || String(i + 1));
      return `${lbl}) ${opt}`;
    }).join('\n');
    const pickedTxt = (selectedOrigIndices || []).map((i) => qObj.opts[i]).filter(Boolean).join(' / ') || 'nenhuma';
    const ansTxt = (qObj.ans || []).map((i) => qObj.opts[i]).filter(Boolean).join(' / ');
    return [
      `Estou estudando ${lesLabel} para o Vestibular Bíblico 2027 (IEADPE).`,
      `Me explique de forma clara e objetiva esta questão, por que a resposta correta está certa e por que as outras (ou minha escolha) estão erradas:`,
      ``,
      `Questão: ${qObj.q}`,
      optsTxt,
      ``,
      `O que eu marquei: ${pickedTxt}`,
      `Gabarito oficial: ${ansTxt}`,
      qObj.exp ? `Resumo da apostila: ${qObj.exp}` : ''
    ].filter(Boolean).join('\n');
  }

  async function copyAndOpenAi(promptText, target) {
    try {
      await navigator.clipboard.writeText(promptText);
      U.toast('Prompt copiado! Cole na IA.');
    } catch (_) {
      window.prompt('Copie o prompt abaixo e cole na IA:', promptText);
    }
    if (target === 'chatgpt') {
      window.open('https://chatgpt.com/', '_blank', 'noopener');
    } else if (target === 'gemini') {
      window.open('https://gemini.google.com/', '_blank', 'noopener');
    }
  }

  function timerChipClass(sec) {
    if (sec >= 90) return 'chip bad q-timer-chip';
    if (sec >= 45) return 'chip warn q-timer-chip';
    return 'chip q-timer-chip';
  }

  function timerChipLabel(sec) {
    if (sec >= 90) return `⏱ ${sec}s • ritmo!`;
    return `⏱ ${sec}s`;
  }

  function getSessionAvgSec() {
    if (!mcSessionTimes.length) return 0;
    const sum = mcSessionTimes.reduce((a, b) => a + b, 0);
    return Math.round(sum / mcSessionTimes.length);
  }

  function stopQuestionTimer() {
    if (qTimerId) {
      clearInterval(qTimerId);
      qTimerId = null;
    }
  }

  function startQuestionTimer(qid, alreadyAnswered) {
    stopQuestionTimer();
    if (alreadyAnswered || !isQuizMcVisible()) {
      qTimerQid = qid;
      return;
    }
    if (qTimerQid !== qid) {
      qTimerQid = qid;
      qElapsedSec = 0;
    }
    qTimerId = setInterval(() => {
      if (!isQuizMcVisible()) {
        stopQuestionTimer();
        return;
      }
      qElapsedSec += 1;
      const el = U.$('#mcQTimer');
      if (el) {
        el.className = timerChipClass(qElapsedSec);
        el.textContent = timerChipLabel(qElapsedSec);
      }
    }, 1000);
  }

  // ==================== ANÁLISE DE TEMPO VS. ACERTO ====================
  function recordAnswerTime(qObj, ok, sec) {
    if (!qObj || typeof sec !== 'number' || Number.isNaN(sec)) return;
    if (!Array.isArray(state.answerTimes)) state.answerTimes = [];
    state.answerTimes.unshift({
      id: String(qObj.id),
      ch: qObj.ch,
      ok: Boolean(ok),
      sec: Math.max(0, Math.round(sec)),
      ts: Date.now()
    });
    if (state.answerTimes.length > 400) state.answerTimes = state.answerTimes.slice(0, 400);
  }

  function renderTimeAnalysis() {
    const errorsTab = U.$('#tab-erros');
    if (!errorsTab) return;
    let card = U.$('#timeAnalysisCard');
    if (!card) {
      card = document.createElement('div');
      card.id = 'timeAnalysisCard';
      card.className = 'card';
      const firstCard = errorsTab.querySelector('.card');
      if (firstCard && firstCard.nextSibling) {
        errorsTab.insertBefore(card, firstCard.nextSibling);
      } else {
        errorsTab.appendChild(card);
      }
    }

    const log = Array.isArray(state.answerTimes) ? state.answerTimes : [];
    const total = log.length;
    if (!total) {
      card.innerHTML = `
        <div class="card-head">
          <div>
            <span class="kicker">Ritmo de Prova</span>
            <h3>Análise Tempo × Acerto</h3>
          </div>
          <button type="button" class="btn btn-sm" id="btnCheatFromErrors">Cola PDF</button>
        </div>
        <p class="muted" style="font-size:0.86rem;">Responda questões no Quiz para detectar chutes rápidos (≤8s) e travas (≥90s).</p>
      `;
      U.$('#btnCheatFromErrors', card)?.addEventListener('click', openPrintCheatSheet);
      return;
    }

    const avg = Math.round(log.reduce((s, r) => s + r.sec, 0) / total);
    const guesses = log.filter((r) => r.sec <= 8);
    const stuck = log.filter((r) => r.sec >= 90);
    const ideal = log.filter((r) => r.sec > 8 && r.sec < 90);
    const idealAcc = ideal.length ? Math.round((ideal.filter((r) => r.ok).length / ideal.length) * 100) : 0;
    const alerts = log.filter((r) => r.sec <= 8 || r.sec >= 90).slice(0, 6);

    const rowsHtml = alerts.length
      ? alerts.map((r) => {
          const q = (D.QUESTIONS || []).find((x) => String(x.id) === String(r.id));
          const isGuessQ = r.sec <= 8;
          const les = D.LESSONS.find((l) => l.id === r.ch);
          return `
            <div class="ta-row ${isGuessQ ? 'is-guess' : 'is-stuck'}">
              <div style="min-width:0;flex:1;">
                <strong>${isGuessQ ? 'Chute rápido' : 'Trava / Demora'} • ${r.sec}s</strong>
                <span class="chip ${r.ok ? 'ok' : 'bad'}" style="margin-left:6px;">${r.ok ? 'Acerto' : 'Erro'}</span>
                <p class="muted" style="font-size:0.81rem;margin-top:3px;">${U.escapeHtml(q ? q.q.slice(0, 95) + (q.q.length > 95 ? '…' : '') : r.id)}</p>
              </div>
              ${les ? `<button type="button" class="btn btn-sm" data-ta-lesson="${U.escapeHtml(r.ch)}">L${U.escapeHtml(les.numero)}</button>` : ''}
            </div>
          `;
        }).join('')
      : `<p class="muted" style="font-size:0.84rem;">Ótimo equilíbrio! Nenhum chute rápido ou trava registrada nas últimas ${total} questões.</p>`;

    card.innerHTML = `
      <div class="card-head">
        <div>
          <span class="kicker">Ritmo de Prova (${total} registradas)</span>
          <h3>Análise Tempo × Acerto</h3>
        </div>
        <button type="button" class="btn btn-sm" id="btnCheatFromErrors">Cola PDF</button>
      </div>
      <div class="ta-grid">
        <div class="ta-box">
          <span class="kpi-lbl">Média geral</span>
          <span class="kpi-val teal">${avg}s</span>
        </div>
        <div class="ta-box ${guesses.length >= 3 ? 'is-warn' : ''}">
          <span class="kpi-lbl">Chutes (≤8s)</span>
          <span class="kpi-val gold">${guesses.length}</span>
        </div>
        <div class="ta-box ${stuck.length >= 2 ? 'is-bad' : ''}">
          <span class="kpi-lbl">Travas (≥90s)</span>
          <span class="kpi-val">${stuck.length}</span>
        </div>
        <div class="ta-box is-ok">
          <span class="kpi-lbl">Precisão ideal</span>
          <span class="kpi-val ok">${ideal.length ? `${idealAcc}%` : '—'}</span>
        </div>
      </div>
      <div class="ta-list">${rowsHtml}</div>
    `;
    U.$('#btnCheatFromErrors', card)?.addEventListener('click', openPrintCheatSheet);
    U.$$('[data-ta-lesson]', card).forEach((btn) => {
      btn.addEventListener('click', () => openLessonModal(btn.dataset.taLesson));
    });
  }

  // ==================== COLA DE REVISÃO PDF (2 COLUNAS + NOTAS) ====================
  function ensurePrintCheatSheetEl() {
    let el = U.$('#printCheatSheet');
    if (!el) {
      el = document.createElement('section');
      el.id = 'printCheatSheet';
      el.className = 'print-cheat-sheet';
      el.setAttribute('aria-hidden', 'true');
      document.body.appendChild(el);
    }
    return el;
  }

  function buildPrintCheatSheet() {
    const el = ensurePrintCheatSheetEl();
    const nums = (D.KEY_NUMBERS || []).map((n) => `
      <div class="pcs-num-box"><b>${U.escapeHtml(n.val)}</b>${U.escapeHtml(n.lbl)}</div>
    `).join('');

    const errIds = Object.keys(state.errors || {});
    const errItems = errIds.slice(0, 14).map((id) => {
      const q = (D.QUESTIONS || []).find((x) => String(x.id) === String(id));
      if (!q) return '';
      const ans = (q.ans || []).map((i) => q.opts[i]).join(' / ');
      const note = state.errors[id]?.note ? ` | Nota: ${state.errors[id].note}` : '';
      return `
        <div class="pcs-item is-err">
          <strong>${U.escapeHtml(q.ch)} — ${U.escapeHtml(q.q.slice(0, 120))}</strong>
          <p>Gabarito: ${U.escapeHtml(ans)}${U.escapeHtml(note)}</p>
        </div>
      `;
    }).join('') || `<div class="pcs-item"><p>Nenhum erro ativo no momento.</p></div>`;

    const favIds = Array.isArray(state.favorites) ? state.favorites : [];
    const favItems = favIds.slice(0, 12).map((id) => {
      const q = (D.QUESTIONS || []).find((x) => String(x.id) === String(id));
      if (!q) return '';
      const ans = (q.ans || []).map((i) => q.opts[i]).join(' / ');
      return `
        <div class="pcs-item">
          <strong>★ ${U.escapeHtml(q.ch)} — ${U.escapeHtml(q.q.slice(0, 120))}</strong>
          <p>${U.escapeHtml(ans)}</p>
        </div>
      `;
    }).join('');

    const lessonNotes = getLessonNotes();
    const noteItems = (D.LESSONS || [])
      .filter((l) => lessonNotes[l.id] && String(lessonNotes[l.id]).trim())
      .map((l) => `
        <div class="pcs-item">
          <strong>Lição ${U.escapeHtml(l.numero)} — ${U.escapeHtml(l.livro)}</strong>
          <p>${U.escapeHtml(lessonNotes[l.id]).replace(/\n/g, '<br>')}</p>
        </div>
      `).join('');

    const alertItems = (D.ALERTS || []).slice(0, 8).map((a) => `
      <div class="pcs-item is-alert">
        <strong>${U.escapeHtml(a.titulo)} (${U.escapeHtml(a.gravidade)})</strong>
        <p>${U.escapeHtml(a.texto)}</p>
      </div>
    `).join('');

    el.innerHTML = `
      <div class="pcs-header">
        <h1>Arena do Altar — Cola de Revisão</h1>
        <span class="pcs-meta">Vestibular Bíblico 2027 • ${U.formatDateBR(new Date().toISOString())}</span>
      </div>
      <div class="pcs-nums">${nums}</div>
      <div class="pcs-columns">
        ${noteItems ? `<div class="pcs-section"><h2>Meu Resumo de Bolso</h2>${noteItems}</div>` : ''}
        <div class="pcs-section">
          <h2>Erros Ativos (${errIds.length})</h2>
          ${errItems}
        </div>
        ${favItems ? `<div class="pcs-section"><h2>Favoritas / Dúvidas (${favIds.length})</h2>${favItems}</div>` : ''}
        <div class="pcs-section">
          <h2>Alertas & Pegadinhas de Banca</h2>
          ${alertItems}
        </div>
      </div>
    `;
  }

  function openPrintCheatSheet() {
    buildPrintCheatSheet();
    document.body.classList.add('is-printing-cheat');
    const cleanup = () => {
      document.body.classList.remove('is-printing-cheat');
      window.removeEventListener('afterprint', cleanup);
    };
    window.addEventListener('afterprint', cleanup);
    requestAnimationFrame(() => {
      setTimeout(() => { window.print(); }, 120);
    });
  }

  function injectCheatSheetButtonInPlano() {
    const planoTab = U.$('#tab-plano');
    if (!planoTab || U.$('#btnCheatFromPlano')) return;
    const targetCard = U.$('#btnExport')?.closest('.card') || planoTab.querySelector('.card');
    if (!targetCard) return;
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.id = 'btnCheatFromPlano';
    btn.className = 'btn btn-sm btn-teal';
    btn.textContent = 'Imprimir Cola PDF (2 col.)';
    btn.addEventListener('click', openPrintCheatSheet);
    const row = U.$('#btnExport')?.parentElement;
    if (row) row.appendChild(btn);
    else targetCard.appendChild(btn);
  }

  // ==================== MODO PROVA REAL (TELA CHEIA) ====================
  function setRealExamMode(on) {
    realExamActive = Boolean(on);
    document.body.classList.toggle('is-real-exam', realExamActive);
    const btn = U.$('#btnToggleRealExam');
    if (btn) {
      btn.textContent = realExamActive ? 'Sair tela cheia' : 'Modo Prova Real';
      btn.setAttribute('aria-pressed', realExamActive ? 'true' : 'false');
    }
    const exitBtn = U.$('#btnExitRealExam');
    if (exitBtn) exitBtn.classList.toggle('hidden', !realExamActive);
    const chk = U.$('#chkRealExamMode');
    if (chk) chk.checked = realExamActive;
    const ecBtn = U.$('#ecRealMode');
    if (ecBtn) ecBtn.classList.toggle('active', examCustom.realMode);
  }

  function ensureRealExamActiveButton() {
    const activeBox = U.$('#examActive');
    if (!activeBox || U.$('#btnToggleRealExam')) return;
    const flagBtn = U.$('#btnExamFlag');
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.id = 'btnToggleRealExam';
    btn.className = 'btn btn-sm';
    btn.textContent = realExamActive ? 'Sair tela cheia' : 'Modo Prova Real';
    btn.setAttribute('aria-pressed', realExamActive ? 'true' : 'false');
    btn.addEventListener('click', () => setRealExamMode(!realExamActive));
    if (flagBtn && flagBtn.parentElement) flagBtn.parentElement.appendChild(btn);
    else activeBox.prepend(btn);
  }

  // ==================== DESAFIO OFFLINE COM CÓDIGO ====================
  function encodeChallengeCode(qIds, paceSec) {
    const compact = `${paceSec}|${qIds.join(',')}`;
    const bytes = new TextEncoder().encode(compact);
    let bin = '';
    for (let i = 0; i < bytes.length; i += 1) bin += String.fromCharCode(bytes[i]);
    const b64 = btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
    return `ALTAR1:${b64}`;
  }

  function decodeChallengeCode(raw) {
    const clean = String(raw || '').trim();
    if (!clean.startsWith('ALTAR1:')) throw new Error('Prefixo inválido');
    const b64 = clean.slice(7).replace(/-/g, '+').replace(/_/g, '/');
    const padded = b64 + '==='.slice((b64.length + 3) % 4);
    const bin = atob(padded);
    const bytes = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i += 1) bytes[i] = bin.charCodeAt(i);
    const decoded = new TextDecoder().decode(bytes);
    const parts = decoded.split('|');
    if (parts.length !== 2) throw new Error('Formato inválido');
    const paceSec = Math.max(0, Number(parts[0]) || 0);
    const ids = parts[1].split(',').map((s) => s.trim()).filter(Boolean);
    const questions = ids
      .map((id) => (D.QUESTIONS || []).find((q) => String(q.id) === String(id)))
      .filter(Boolean);
    if (!questions.length) throw new Error('Nenhuma questão encontrada');
    return { questions, paceSec };
  }

  function startChallengeFromQuestions(questions, paceSec) {
    const orders = {};
    questions.forEach((q) => {
      const idxs = q.opts.map((_, i) => i);
      orders[q.id] = q.type === 'VF' ? idxs : U.shuffle(idxs.slice());
    });
    const totalSec = paceSec === 0 ? 0 : questions.length * paceSec;
    startExam({
      questions,
      optOrders: orders,
      answers: {},
      flags: [],
      cur: 0,
      remainSec: totalSec,
      totalSec,
      elapsedSec: 0,
      paceTargetSec: paceSec,
      filters: { challenge: true }
    });
    U.toast(`Desafio iniciado: ${questions.length} questões!`);
  }

  function ensureChallengeUI() {
    const setup = U.$('#examSetup');
    if (!setup || U.$('#challengeOfflineBox')) return;
    const box = document.createElement('div');
    box.id = 'challengeOfflineBox';
    box.className = 'study-block';
    box.style.marginTop = '12px';
    box.innerHTML = `
      <h4>Desafio Offline com Código</h4>
      <p class="muted" style="font-size:0.82rem;margin-bottom:8px;">Gere um código com as questões do seu simulado atual e mande para um colega treinar as mesmas questões offline.</p>
      <div class="btn-row" style="margin-bottom:8px;">
        <button type="button" class="btn btn-sm btn-teal" id="btnGenChallenge">Gerar código</button>
        <button type="button" class="btn btn-sm hidden" id="btnCopyChallenge">Copiar código</button>
      </div>
      <div id="challengeCodeOut" class="challenge-code-box hidden"></div>
      <div class="search-row" style="margin-top:8px;">
        <input type="text" id="challengeCodeInput" placeholder="Cole aqui um código ALTAR1:…">
        <button type="button" class="btn btn-sm btn-primary" id="btnStartChallenge">Abrir desafio</button>
      </div>
    `;
    setup.appendChild(box);

    U.$('#btnGenChallenge', box)?.addEventListener('click', () => {
      const pool = getFilteredExamPool().slice(0, Math.min(examLen, 30));
      if (!pool.length) { U.toast('Sem questões para gerar desafio.'); return; }
      const code = encodeChallengeCode(pool.map((q) => q.id), examCustom.paceSec);
      const out = U.$('#challengeCodeOut', box);
      if (out) { out.textContent = code; out.classList.remove('hidden'); }
      U.$('#btnCopyChallenge', box)?.classList.remove('hidden');
      U.toast('Código gerado!');
    });

    U.$('#btnCopyChallenge', box)?.addEventListener('click', async () => {
      const code = U.$('#challengeCodeOut', box)?.textContent || '';
      if (!code) return;
      try { await navigator.clipboard.writeText(code); U.toast('Código copiado!'); }
      catch (_) { window.prompt('Copie o código abaixo:', code); }
    });

    U.$('#btnStartChallenge', box)?.addEventListener('click', () => {
      const raw = U.$('#challengeCodeInput', box)?.value || '';
      try {
        const { questions, paceSec } = decodeChallengeCode(raw);
        startChallengeFromQuestions(questions, paceSec);
      } catch (_) {
        U.toast('Código inválido. Confira se copiou completo (ALTAR1:…).');
      }
    });
  }

  function ensureConfirmModal() {
    let el = U.$('#modalConfirm');
    if (el) return el;
    el = document.createElement('div');
    el.id = 'modalConfirm';
    el.className = 'modal-backdrop hidden';
    el.setAttribute('role', 'alertdialog');
    el.setAttribute('aria-modal', 'true');
    el.setAttribute('aria-labelledby', 'confirmTitle');
    el.setAttribute('aria-describedby', 'confirmMessage');
    el.innerHTML = `
      <div class="modal-sheet" style="max-width:440px;">
        <div class="card-head">
          <div>
            <span class="kicker" id="confirmKicker">Confirmação</span>
            <h3 id="confirmTitle">Confirmar ação</h3>
          </div>
          <button type="button" class="icon-btn" id="btnCloseConfirm" aria-label="Cancelar">✕</button>
        </div>
        <p id="confirmMessage" class="readable" style="color:var(--text-soft);margin-bottom:16px;"></p>
        <div class="btn-row" style="justify-content:flex-end;">
          <button type="button" class="btn btn-sm" id="btnCancelConfirm">Cancelar</button>
          <button type="button" class="btn btn-primary btn-sm" id="btnOkConfirm">Confirmar</button>
        </div>
      </div>
    `;
    document.body.appendChild(el);
    U.$('#btnCloseConfirm', el)?.addEventListener('click', () => resolveConfirm(false));
    U.$('#btnCancelConfirm', el)?.addEventListener('click', () => resolveConfirm(false));
    U.$('#btnOkConfirm', el)?.addEventListener('click', () => resolveConfirm(true));
    el.addEventListener('click', (e) => {
      if (e.target === el) resolveConfirm(false);
    });
    return el;
  }

  function resolveConfirm(result) {
    if (U.$('#modalConfirm')) U.closeModal('#modalConfirm');
    if (confirmResolver) {
      const fn = confirmResolver;
      confirmResolver = null;
      fn(Boolean(result));
    }
  }

  function confirmDialog({
    kicker = 'Confirmação',
    title = 'Confirmar ação',
    message = '',
    confirmLabel = 'Confirmar',
    cancelLabel = 'Cancelar',
    danger = false
  } = {}) {
    if (confirmResolver) resolveConfirm(false);
    const el = ensureConfirmModal();
    U.$('#confirmKicker', el).textContent = kicker;
    U.$('#confirmTitle', el).textContent = title;
    U.$('#confirmMessage', el).textContent = message;
    U.$('#btnCancelConfirm', el).textContent = cancelLabel;
    const okBtn = U.$('#btnOkConfirm', el);
    okBtn.textContent = confirmLabel;
    okBtn.classList.toggle('btn-danger', Boolean(danger));
    okBtn.classList.toggle('btn-primary', !danger);
    U.openModal('#modalConfirm');
    setTimeout(() => { if (confirmResolver) okBtn.focus(); }, 20);
    return new Promise((resolve) => {
      confirmResolver = resolve;
    });
  }

  function ensureToday() {
    const today = U.todayKey();
    if (state.goalDate !== today) {
      state.goalDate = today;
      state.goalDone = 0;
    }
    if (typeof state.recoveredErrors !== 'number') state.recoveredErrors = 0;
    if (!Array.isArray(state.favorites)) state.favorites = [];
    if (!Array.isArray(state.answerTimes)) state.answerTimes = [];
    if (!state.studyDays || typeof state.studyDays !== 'object') state.studyDays = {};
    if (typeof state.lastBackupAt !== 'string') state.lastBackupAt = '';
    if (!state.claimed || typeof state.claimed !== 'object') {
      state.claimed = {
        lessons: [], schedule: [], quizFirst: [], confusionPaid: [], dailyDate: today,
        pairRounds: [], chronoRounds: [], shortPaid: [], flashPaid: []
      };
    } else if (state.claimed.dailyDate !== today) {
      state.claimed.dailyDate = today;
      state.claimed.pairRounds = [];
      state.claimed.chronoRounds = [];
      state.claimed.shortPaid = [];
      state.claimed.flashPaid = [];
      if (!Array.isArray(state.claimed.confusionPaid)) state.claimed.confusionPaid = [];
    } else {
      if (!Array.isArray(state.claimed.flashPaid)) state.claimed.flashPaid = [];
      if (!Array.isArray(state.claimed.confusionPaid)) state.claimed.confusionPaid = [];
    }
  }

  function safeSave() {
    const ok = S.save(state);
    if (!ok && !storageWarned) {
      storageWarned = true;
      U.toast('Armazenamento local cheio.');
    }
    return ok;
  }

  function persist() {
    ensureToday();
    if (typeof S.syncStudyDay === 'function') S.syncStudyDay(state, state.goalDone);
    safeSave();
    renderHeaderKPIs();
    updateDiagnostics();
    renderBackupStatus();
  }

  function getLessonReadLabel(id) {
    ensureToday();
    const isRead = state.readLessons.includes(id);
    const alreadyClaimed = state.claimed.lessons.includes(id);
    if (isRead) return '✓ Já concluída';
    return alreadyClaimed ? 'Marcar como lida' : 'Marcar como lida (+25 XP)';
  }

  function normalizeRefKey(raw) {
    return String(raw || '').replace(/[–—−]/g, '-').replace(/\s+/g, '').toLowerCase();
  }

  function getShortId(s) {
    if (s && s.id) return String(s.id);
    const slug = U.normalizeText(`${s?.ch || ''}_${s?.q || ''}`).slice(0, 48);
    return `SH_${slug}`;
  }

  function normalizeShortInput(raw) {
    const cleaned = String(raw || '')
      .replace(/(\d)\.(\d{3})(?!\d)/g, '$1$2')
      .replace(/\ba\s*\.\s*c\s*\.?/gi, 'ac')
      .replace(/\bd\s*\.\s*c\s*\.?/gi, 'dc')
      .replace(/[:.,;–—−-]+/g, ' ')
      .trim();
    return U.normalizeText(cleaned);
  }

  function isShortMatch(raw, acceptedList) {
    const norm = normalizeShortInput(raw);
    if (!norm) return false;
    return (acceptedList || []).some((acc) => {
      const aNorm = normalizeShortInput(acc);
      if (!aNorm) return false;
      if (norm === aNorm) return true;
      if (/\d/.test(aNorm)) return false;
      if (aNorm.length >= 4 && /[a-z]/.test(aNorm)) {
        return U.levenshtein(norm, aNorm) <= 1;
      }
      return false;
    });
  }

  function isTrapQuestion(q) {
    if (!q) return false;
    if (q.trap === true || q.pegadinha === true) return true;
    if (Array.isArray(q.tags) && q.tags.some((t) => /pegadinha|trap|alerta/i.test(String(t)))) return true;
    if (q.type === 'MS') return true;
    const text = U.normalizeText(`${q.q || ''} ${q.exp || ''}`);
    return /\b(exceto|incorret|nao e|nao faz|nao era|nao foi|pegadinha|cuidado|atencao|alerta|falso|errad|apenas|somente|nunca|jamais|ao contrario|diferente de|inverte|confund|divergen|gralha)\b/.test(text);
  }

  // ==================== v3.0: ESTILOS ESCOPADOS + CONFIG + NEGATIVAS ====================
  function ensureV3Styles() {
    if (document.getElementById('altar-v3-styles')) return;
    const style = document.createElement('style');
    style.id = 'altar-v3-styles';
    style.textContent = `
      mark.neg-mark {
        background: var(--warn-bg);
        color: var(--warn);
        border: 1px solid var(--warn-border);
        border-radius: 4px;
        padding: 0 4px;
        font-weight: 800;
      }
      #btnNegativeFilter.is-active {
        background: var(--bad-bg);
        color: var(--bad);
        border-color: var(--bad-border);
      }
      .exam-resume-banner {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        justify-content: space-between;
        gap: 10px;
        padding: 12px 14px;
        margin-bottom: 12px;
        border-radius: 12px;
        border: 1px solid var(--teal-border);
        background: var(--teal-bg);
      }
      .exam-resume-banner strong {
        display: block;
        color: var(--text);
        font-size: 0.94rem;
      }
      .exam-resume-banner span {
        color: var(--muted);
        font-size: 0.8rem;
      }
      .exam-card-fab {
        position: fixed;
        right: 16px;
        bottom: calc(78px + env(safe-area-inset-bottom, 0px));
        z-index: 45;
        display: inline-flex;
        align-items: center;
        gap: 6px;
        padding: 10px 14px;
        border-radius: 999px;
        border: 1px solid var(--border-strong);
        background: var(--surface-2);
        color: var(--text);
        font-weight: 700;
        font-size: 0.86rem;
        box-shadow: 0 8px 24px rgba(0, 0, 0, 0.35);
        cursor: pointer;
      }
      .exam-card-fab.hidden {
        display: none;
      }
      body.is-real-exam .exam-card-fab {
        bottom: calc(18px + env(safe-area-inset-bottom, 0px));
      }
      .q-dots.is-compact {
        max-height: 92px;
        overflow-y: auto;
        padding: 4px 2px;
        border-radius: 10px;
        border: 1px solid var(--border);
        background: var(--bg);
      }
      .exam-card-stats {
        display: flex;
        flex-wrap: wrap;
        gap: 6px;
        margin-bottom: 10px;
      }
      .exam-card-filters {
        display: flex;
        flex-wrap: wrap;
        gap: 6px;
        margin-bottom: 12px;
      }
      .exam-grid {
        display: grid;
        grid-template-columns: repeat(auto-fill, minmax(42px, 1fr));
        gap: 6px;
        max-height: 50vh;
        overflow-y: auto;
        padding: 2px;
      }
      .exam-grid-btn {
        position: relative;
        min-height: 40px;
        border-radius: 8px;
        border: 1px solid var(--border-strong);
        background: var(--surface-2);
        color: var(--text);
        font-weight: 700;
        font-size: 0.84rem;
        cursor: pointer;
      }
      .exam-grid-btn.is-answered {
        background: var(--ok-bg);
        border-color: var(--ok-border);
        color: var(--ok);
      }
      .exam-grid-btn.is-flagged {
        border-color: var(--gold);
        box-shadow: inset 0 0 0 1px var(--gold);
      }
      .exam-grid-btn.is-flagged::after {
        content: '🚩';
        position: absolute;
        top: -5px;
        right: -4px;
        font-size: 0.68rem;
        line-height: 1;
      }
      .exam-grid-btn.is-current {
        outline: 2px solid var(--teal);
        outline-offset: 1px;
      }
    `;
    document.head.appendChild(style);
  }

  function escapeRegExpSafe(str) {
    return String(str || '').replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  }

  function detectNegativeInfo(q) {
    if (!q) return { isNeg: false, term: '' };
    if (q.isNegative === false) return { isNeg: false, term: '' };
    const stem = String(q.q || '');

    const findTerm = () => {
      const exc = stem.match(/(?:^|[^A-Za-zÀ-ÿ0-9])(exceto|a exce[cç][aã]o de)(?![A-Za-zÀ-ÿ0-9])/i);
      if (exc) return exc[1].toUpperCase();

      const inc = stem.match(/(?:^|[^A-Za-zÀ-ÿ0-9])(incorret[ao]s?)(?![A-Za-zÀ-ÿ0-9])/i);
      if (inc) return inc[1].toUpperCase();

      const fals = stem.match(/(?:^|[^A-Za-zÀ-ÿ0-9])((?:assinale a|marque a|alternativa|afirma[cç][aã]o|proposi[cç][aã]o|[eé])\s+(fals[ao]|errad[ao]))(?![A-Za-zÀ-ÿ0-9])/i);
      if (fals) return fals[2].toUpperCase();

      // Em V/F comuns, evita marcar toda frase falsa que contenha "não é"
      if (q.type !== 'VF') {
        const nao = stem.match(/(?:^|[^A-Za-zÀ-ÿ0-9])(n[aã]o\s+(?:[eé]|s[aã]o|faz(?:em)?|era(?:m)?|foi|foram|pode(?:m)?|podia(?:m)?|pertence(?:m)?|corresponde(?:m)?|constava(?:m)?|se\s+aplica(?:m)?|est[aá](?:o)?|deve(?:m)?|devia(?:m)?|ocorre(?:m)?|acontece(?:m)?|se\s+encontra(?:m)?|indica(?:m)?|representa(?:m)?|expressa(?:m)?|simboliza(?:m)?|menciona(?:m)?|cita(?:m)?|exige(?:m)?|permiti(?:a|u|do|da)?|existe(?:m)?|h[aá]|consta(?:m)?|se\s+trata))(?![A-Za-zÀ-ÿ0-9])/i);
        if (nao) return nao[1].toUpperCase();
      }
      return '';
    };

    if (q.isNegative === true) {
      return {
        isNeg: true,
        term: String(q.negativeTerm || findTerm() || 'NÃO').trim()
      };
    }
    const autoTerm = findTerm();
    return { isNeg: Boolean(autoTerm), term: autoTerm };
  }

  function isNegativeQuestion(q) {
    return detectNegativeInfo(q).isNeg;
  }

  function highlightNegativeHtml(text, term) {
    const safe = U.escapeHtml(String(text || ''));
    if (!term) return safe;
    const escapedTerm = escapeRegExpSafe(U.escapeHtml(term));
    const re = new RegExp(`(^|[^A-Za-zÀ-ÿ0-9])(${escapedTerm})(?![A-Za-zÀ-ÿ0-9])`, 'gi');
    return safe.replace(re, (_, pre, hit) => `${pre}<mark class="neg-mark">${hit}</mark>`);
  }

  function normalizeBankQuestion(raw, fallbackLesson = 'L01') {
    if (!raw || typeof raw !== 'object' || !raw.id) return null;
    if (raw.type === 'cloze' || raw.type === 'find-error') return { __extraMode: true, item: raw };
    const opts = Array.isArray(raw.opts) ? raw.opts : (Array.isArray(raw.alternativas) ? raw.alternativas : []);
    if (!opts.length) return null;
    let ans = [];
    if (Array.isArray(raw.ans)) ans = raw.ans.map(Number).filter(Number.isFinite);
    else if (typeof raw.answer === 'number') ans = [raw.answer];
    else if (Array.isArray(raw.answer)) ans = raw.answer.map(Number).filter(Number.isFinite);
    if (!ans.length) return null;
    return {
      ...raw,
      id: String(raw.id),
      ch: String(raw.ch || raw.licao || fallbackLesson),
      type: raw.type || (opts.length === 2 ? 'VF' : (ans.length > 1 ? 'MS' : 'ME')),
      q: String(raw.q || raw.enunciado || ''),
      opts,
      ans,
      exp: String(raw.exp || raw.explicacao || '')
    };
  }

  async function loadEditionConfigAndBanks() {
    try {
      const res = await fetch('./config-edicao.json', { cache: 'no-cache' });
      if (!res.ok) return;
      const cfg = await res.json();
      if (!cfg || typeof cfg !== 'object') return;
      editionConfig = {
        ...editionConfig,
        ...cfg,
        examSizes: Array.isArray(cfg.examSizes) && cfg.examSizes.length
          ? cfg.examSizes.map((n) => Math.max(1, Math.floor(Number(n)))).filter(Number.isFinite)
          : editionConfig.examSizes
      };
      window.ALTAR_EDITION_CONFIG = editionConfig;
      updateCountdown();
      ensureExamSizeButtons();
      updateExamAvailability();

      if (Array.isArray(cfg.questionBanks) && cfg.questionBanks.length) {
        const results = await Promise.allSettled(
          cfg.questionBanks.map((p) => fetch(p, { cache: 'no-cache' }).then((r) => (r.ok ? r.json() : [])))
        );
        const byId = new Map((D.QUESTIONS || []).map((q) => [String(q.id), q]));
        const extras = [];
        let changed = false;
        results.forEach((r) => {
          if (r.status !== 'fulfilled' || !Array.isArray(r.value)) return;
          r.value.forEach((item) => {
            const norm = normalizeBankQuestion(item);
            if (!norm) return;
            if (norm.__extraMode) extras.push(norm.item);
            else { byId.set(String(norm.id), norm); changed = true; }
          });
        });
        if (extras.length) window.ALTAR_EXTRA_MODES = extras;
        if (changed) {
          D.QUESTIONS = Array.from(byId.values());
          syncNegativeFilterButton();
          rebuildMcQueue(false);
          rebuildShortQueue(false);
          rebuildFlashQueue(false);
          updateExamAvailability();
          renderExamResumeBanner();
        }
      }
    } catch (_) {
      /* file:// ou ausência de config-edicao.json: mantém defaults */
    }
  }
  // ==================== FAVORITAS / DÚVIDAS ====================
  function isFavorite(qid) {
    return Array.isArray(state.favorites) && state.favorites.includes(String(qid));
  }

  function toggleFavorite(qid) {
    const id = String(qid);
    if (!Array.isArray(state.favorites)) state.favorites = [];
    const idx = state.favorites.indexOf(id);
    let added = false;
    if (idx >= 0) {
      state.favorites.splice(idx, 1);
      U.toast('Removida das favoritas.');
    } else {
      state.favorites.push(id);
      added = true;
      U.toast('★ Salva nas favoritas / dúvidas.');
    }
    persist();
    syncFavFilterButton();
    return added;
  }

  function ensureFilterBarButtons() {
    const quizControls = U.$('#btnTrapOnly')?.parentElement
      || U.$('#btnPracticeErrors')?.parentElement
      || U.$('#mcQuizControls');
    if (!quizControls) return;

    if (!U.$('#btnFavFilter')) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.id = 'btnFavFilter';
      btn.className = 'btn btn-sm';
      btn.setAttribute('aria-pressed', 'false');
      btn.textContent = '★ Fav (0)';
      btn.addEventListener('click', () => {
        favOnly = !favOnly;
        if (favOnly) {
          practiceErrorsOnly = false;
          trapOnly = false;
          guessOnly = false;
          negativeOnly = false;
          finalSprintActive = false;
          syncTrapButton();
          syncNegativeFilterButton();
          syncGuessFilterButton();
        }
        syncFavFilterButton();
        rebuildMcQueue(true);
      });
      quizControls.appendChild(btn);
    }

    if (!U.$('#btnNegativeFilter')) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.id = 'btnNegativeFilter';
      btn.className = 'btn btn-sm';
      btn.setAttribute('aria-pressed', 'false');
      btn.textContent = '⊘ Negativas (0)';
      btn.title = 'Filtrar questões com EXCETO, INCORRETO, NÃO ou FALSA';
      btn.addEventListener('click', () => {
        negativeOnly = !negativeOnly;
        if (negativeOnly) {
          practiceErrorsOnly = false;
          trapOnly = false;
          favOnly = false;
          guessOnly = false;
          finalSprintActive = false;
          syncTrapButton();
          syncFavFilterButton();
          syncGuessFilterButton();
        }
        syncNegativeFilterButton();
        rebuildMcQueue(true);
      });
      quizControls.appendChild(btn);
    }

    if (!U.$('#btnGuessFilter')) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.id = 'btnGuessFilter';
      btn.className = 'btn btn-sm';
      btn.setAttribute('aria-pressed', 'false');
      btn.textContent = '? Chutes (0)';
      btn.title = 'Treinar apenas questões que você marcou como Chutei';
      btn.addEventListener('click', () => {
        guessOnly = !guessOnly;
        if (guessOnly) {
          practiceErrorsOnly = false;
          trapOnly = false;
          favOnly = false;
          negativeOnly = false;
          finalSprintActive = false;
          syncTrapButton();
          syncFavFilterButton();
          syncNegativeFilterButton();
        }
        syncGuessFilterButton();
        rebuildMcQueue(true);
      });
      quizControls.appendChild(btn);
    }

    syncFavFilterButton();
    syncNegativeFilterButton();
    syncGuessFilterButton();
  }

  function syncFavFilterButton() {
    const btn = U.$('#btnFavFilter');
    if (!btn) return;
    const count = Array.isArray(state.favorites) ? state.favorites.length : 0;
    btn.classList.toggle('is-active', favOnly);
    btn.setAttribute('aria-pressed', favOnly ? 'true' : 'false');
    btn.textContent = `★ Fav (${count})`;
  }

  function syncNegativeFilterButton() {
    const btn = U.$('#btnNegativeFilter');
    if (!btn) return;
    const count = (D.QUESTIONS || []).filter((q) => isNegativeQuestion(q)).length;
    btn.classList.toggle('is-active', negativeOnly);
    btn.setAttribute('aria-pressed', negativeOnly ? 'true' : 'false');
    btn.textContent = `⊘ Negativas (${count})`;
  }

  function syncGuessFilterButton() {
    const btn = U.$('#btnGuessFilter');
    if (!btn) return;
    const count = getGuessIds().length;
    btn.classList.toggle('is-active', guessOnly);
    btn.setAttribute('aria-pressed', guessOnly ? 'true' : 'false');
    btn.textContent = `? Chutes (${count})`;
  }

  function syncTrapButton() {
    const btn = U.$('#btnTrapOnly');
    if (!btn) return;
    btn.classList.toggle('is-active', trapOnly);
    btn.setAttribute('aria-pressed', trapOnly ? 'true' : 'false');
    btn.textContent = trapOnly ? '⚠ Pegadinhas: ON' : '⚠ Pegadinhas';
  }

  // ==================== HEADER & KPIs ====================
  function renderHeaderKPIs() {
    ensureToday();
    const acc = S.accuracy(state);
    const readCount = state.readLessons.length;
    const totalLessons = D.LESSONS.length;
    const errCount = Object.keys(state.errors || {}).length;
    const goal = Math.max(1, Number(state.prefs.dailyGoal) || 10);
    const goalPct = Math.min(100, Math.round((state.goalDone / goal) * 100));

    if (U.$('#kpiXP')) U.$('#kpiXP').textContent = state.xp;
    if (U.$('#kpiRank')) U.$('#kpiRank').textContent = S.getRank(state.xp);
    if (U.$('#kpiStreak')) U.$('#kpiStreak').textContent = `${state.streak} dia${state.streak === 1 ? '' : 's'}`;
    if (U.$('#kpiBest')) U.$('#kpiBest').textContent = `Recorde: ${state.bestStreak || state.streak}`;
    if (U.$('#kpiAcc')) U.$('#kpiAcc').textContent = `${acc}%`;
    if (U.$('#kpiHits')) U.$('#kpiHits').textContent = `${state.totalHits}/${state.totalAttempts} acertos`;
    if (U.$('#kpiRead')) U.$('#kpiRead').textContent = `${readCount}/${totalLessons}`;
    if (U.$('#kpiReadPct')) U.$('#kpiReadPct').textContent = `${totalLessons ? Math.round((readCount / totalLessons) * 100) : 0}% do edital`;
    if (U.$('#kpiGoal')) U.$('#kpiGoal').textContent = `${state.goalDone}/${goal}`;
    if (U.$('#kpiGoalPct')) U.$('#kpiGoalPct').textContent = state.goalDone >= goal ? 'Meta batida! ✓' : `${goalPct}% hoje`;
    if (U.$('#kpiGoalBarFill')) U.$('#kpiGoalBarFill').style.width = `${goalPct}%`;
    if (U.$('#kpiErrors')) U.$('#kpiErrors').textContent = errCount;
    if (U.$('#kpiRecovered')) U.$('#kpiRecovered').textContent = `${state.recoveredErrors || 0} recuperados`;

    const badge = U.$('#errBadge');
    if (badge) {
      badge.textContent = errCount;
      badge.classList.toggle('hidden', errCount === 0);
    }

    syncFavFilterButton();
    syncNegativeFilterButton();
    syncGuessFilterButton();
  }

  function updateCountdown() {
    const el = U.$('#examCountdown');
    if (!el) return;
    const rawDate = (editionConfig && editionConfig.examDate) || '';
    if (!rawDate) {
      el.textContent = 'Vestibular Bíblico 2027 • data a confirmar';
      return;
    }
    const target = new Date(`${rawDate}T08:00:00`);
    if (Number.isNaN(target.getTime())) {
      el.textContent = `Edição ${editionConfig.edition || '2027'}`;
      return;
    }
    const diffDays = Math.ceil((target.getTime() - Date.now()) / 86400000);
    if (diffDays > 0) el.textContent = `Faltam ${diffDays} dia${diffDays === 1 ? '' : 's'} para a prova`;
    else if (diffDays === 0) el.textContent = 'É hoje! Boa prova!';
    else el.textContent = `Prova realizada (${U.formatDateBR(rawDate)})`;
  }

  function applyPrefs() {
    const themeId = getValidTheme(state.prefs.theme);
    document.documentElement.setAttribute('data-theme', themeId);
    const activeTheme = THEMES.find((t) => t.id === themeId) || THEMES[0];
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) metaTheme.setAttribute('content', activeTheme.meta);

    document.documentElement.setAttribute('data-font', state.prefs.fontScale || 'md');
    const themeBtn = U.$('#btnTheme');
    if (themeBtn) {
      themeBtn.innerHTML = activeTheme.icon;
      themeBtn.title = `Tema: ${activeTheme.full} (clique para alternar)`;
      themeBtn.setAttribute('aria-label', `Tema atual: ${activeTheme.full}. Clique para alternar`);
    }
    const fontBtn = U.$('#btnFont');
    if (fontBtn) {
      const fMap = { sm: 'A-', md: 'A', lg: 'A+' };
      fontBtn.textContent = fMap[state.prefs.fontScale || 'md'] || 'A';
    }
    const soundBtn = U.$('#btnSound');
    if (soundBtn) {
      const on = Boolean(state.prefs.sound);
      soundBtn.classList.toggle('is-active', on);
      soundBtn.setAttribute('aria-pressed', on ? 'true' : 'false');
    }
    const goalInp = U.$('#prefGoal');
    if (goalInp && document.activeElement !== goalInp) {
      goalInp.value = state.prefs.dailyGoal || 10;
    }
    U.$$('#themePicker .theme-opt').forEach((btn) => {
      const isActive = btn.dataset.themeChoice === themeId;
      btn.classList.toggle('is-active', isActive);
      btn.setAttribute('aria-pressed', isActive ? 'true' : 'false');
    });
  }

  function switchTab(tabId) {
    U.$$('.tab-panel').forEach((p) => p.classList.toggle('hidden', p.id !== `tab-${tabId}`));
    U.$$('.nav-btn').forEach((b) => {
      const active = b.dataset.tab === tabId;
      b.classList.toggle('active', active);
      b.setAttribute('aria-current', active ? 'page' : 'false');
    });
    if (tabId === 'quiz' && currentQuizMode === 'mc') {
      const q = mcQueue[mcIdx];
      if (q) startQuestionTimer(q.id, Boolean(mcAnsweredMap[q.id]));
    } else {
      stopQuestionTimer();
    }
    if (tabId === 'erros') {
      renderErrors();
      renderTimeAnalysis();
    }
    if (tabId === 'revisao') renderReview();
    if (tabId === 'plano') {
      renderPlano();
      renderEvolutionAndHeatmap();
      injectCheatSheetButtonInPlano();
    }
    if (tabId === 'simulado') {
      updateExamAvailability();
      renderExamResumeBanner();
      ensureChallengeUI();
      ensureRealExamActiveButton();
    }
    if (tabId === 'estudo') {
      ensureFinalSprintBanner();
      ensureConfusionComparatorUI();
    }
    if (tabId === 'jogos') {
      ensureDuelBannerInJogos();
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  // ==================== ABA ESTUDO ====================
  function renderStudy() {
    ensureFinalSprintBanner();
    const numsBox = U.$('#keyNumbers');
    if (numsBox) {
      numsBox.innerHTML = (D.KEY_NUMBERS || []).map((n) => `
        <div class="num-card">
          <div class="num-val">${U.escapeHtml(n.val)}</div>
          <div class="num-lbl">${U.escapeHtml(n.lbl)}</div>
        </div>
      `).join('');
    }

    const alertsBox = U.$('#alertsList');
    if (alertsBox) {
      alertsBox.innerHTML = (D.ALERTS || []).map((a) => `
        <article class="alert-card ${a.gravidade === 'CRÍTICO' ? 'is-crit' : ''}">
          <div class="alert-top">
            <span class="chip ${a.gravidade === 'CRÍTICO' ? 'bad' : 'warn'}">${U.escapeHtml(a.gravidade)}</span>
            <span class="chip">${U.escapeHtml(a.tipo)}</span>
          </div>
          <h4>${U.escapeHtml(a.titulo)}</h4>
          <p>${U.escapeHtml(a.texto)}</p>
        </article>
      `).join('');
    }

    const grid = U.$('#lessonsGrid');
    if (grid) {
      grid.innerHTML = (D.LESSONS || []).map((l) => {
        const read = state.readLessons.includes(l.id);
        const qCount = (D.QUESTIONS || []).filter((q) => q.ch === l.id).length;
        const hasNote = Boolean(getLessonNote(l.id).trim());
        return `
          <article class="lesson-card ${read ? 'is-read' : ''}" data-lesson="${U.escapeHtml(l.id)}">
            <div class="lesson-top">
              <span class="chip gold">Lição ${U.escapeHtml(l.numero)}</span>
              <span class="chip ${read ? 'ok' : ''}">${read ? '✓ Lida' : `${qCount} quest.`}</span>
            </div>
            <h3>${U.escapeHtml(l.titulo)}</h3>
            <p class="muted">${U.escapeHtml(l.livro)} • ${U.escapeHtml(l.referencia)}</p>
            <p class="lesson-sum">${U.escapeHtml(l.resumo)}</p>
            <div class="btn-row" style="margin-top:auto;">
              <button type="button" class="btn btn-sm btn-primary" data-open-lesson="${U.escapeHtml(l.id)}">Estudar</button>
              <button type="button" class="btn btn-sm" data-quiz-lesson="${U.escapeHtml(l.id)}">Quiz</button>
              <button type="button" class="btn btn-sm" data-duel-lesson="${U.escapeHtml(l.id)}" title="Duelo Relâmpago desta lição">⚡</button>
              ${hasNote ? `<span class="chip teal" style="font-size:0.7rem;" title="Possui resumo pessoal">📝</span>` : ''}
            </div>
          </article>
        `;
      }).join('');

      U.$$('[data-open-lesson]', grid).forEach((b) => {
        b.addEventListener('click', () => openLessonModal(b.dataset.openLesson));
      });
      U.$$('[data-quiz-lesson]', grid).forEach((b) => {
        b.addEventListener('click', () => {
          const sel = U.$('#quizFilter');
          if (sel) sel.value = b.dataset.quizLesson;
          practiceErrorsOnly = false;
          trapOnly = false;
          favOnly = false;
          guessOnly = false;
          negativeOnly = false;
          finalSprintActive = false;
          syncTrapButton();
          syncFavFilterButton();
          syncNegativeFilterButton();
          syncGuessFilterButton();
          rebuildMcQueue(true);
          switchTab('quiz');
          switchQuizMode('mc');
        });
      });
      U.$$('[data-duel-lesson]', grid).forEach((b) => {
        b.addEventListener('click', () => openDuelModal(b.dataset.duelLesson));
      });
    }

    ensureConfusionComparatorUI();
  }

  function openLessonModal(lessonId) {
    const l = (D.LESSONS || []).find((x) => x.id === lessonId);
    if (!l) return;
    U.$('#modalLessonKicker').textContent = `Lição ${l.numero} • ${l.livro} (${l.referencia})`;
    U.$('#modalLessonTitle').textContent = l.titulo;

    const pontosHtml = (l.pontosChave || []).map((p) => `<li>${U.escapeHtml(p)}</li>`).join('');
    const trapHtml = l.pegadinha
      ? `<div class="study-block" style="border-color:var(--warn-border);background:var(--warn-bg);">
          <h4>⚠ Pegadinha de Banca</h4>
          <p>${U.escapeHtml(l.pegadinha)}</p>
        </div>`
      : '';
    const noteVal = getLessonNote(l.id);

    U.$('#modalLessonBody').innerHTML = `
      <div class="study-block">
        <h4>Resumo da Lição</h4>
        <p>${U.escapeHtml(l.resumo)}</p>
      </div>
      ${pontosHtml ? `<div class="study-block"><h4>Pontos-chave</h4><ul>${pontosHtml}</ul></div>` : ''}
      ${trapHtml}
      <div class="study-block" style="border-color:var(--teal-border);">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:6px;flex-wrap:wrap;">
          <h4 style="margin:0;">📝 Meu Resumo de Bolso</h4>
          <span class="chip" id="lessonNoteStatus" style="font-size:0.72rem;">Salvo localmente</span>
        </div>
        <textarea id="lessonNoteInput" rows="3" placeholder="Anote macetes, versículos-chave ou pegadinhas desta lição... (entra automaticamente na Cola PDF)" style="width:100%;">${U.escapeHtml(noteVal)}</textarea>
      </div>
      <div class="btn-row" style="justify-content:space-between;flex-wrap:wrap;">
        <div class="btn-row">
          <button type="button" class="btn btn-sm" id="btnModalLessonQuiz">Treinar Quiz</button>
          <button type="button" class="btn btn-sm btn-teal" id="btnModalLessonDuel">⚡ Duelo</button>
          <button type="button" class="btn btn-sm" id="btnModalLessonTts">🔊 Ouvir</button>
        </div>
        <button type="button" class="btn btn-primary btn-sm" id="btnModalLessonRead">${getLessonReadLabel(l.id)}</button>
      </div>
    `;

    U.$('#lessonNoteInput')?.addEventListener('input', (e) => {
      setLessonNote(l.id, e.target.value);
      const st = U.$('#lessonNoteStatus');
      if (st) st.textContent = '✓ Salvo';
    });

    U.$('#btnModalLessonRead')?.addEventListener('click', () => {
      ensureToday();
      const idx = state.readLessons.indexOf(l.id);
      if (idx >= 0) {
        state.readLessons.splice(idx, 1);
        U.toast('Lição desmarcada.');
      } else {
        state.readLessons.push(l.id);
        if (!state.claimed.lessons.includes(l.id)) {
          state.claimed.lessons.push(l.id);
          state.xp += 25;
          U.toast('+25 XP! Lição concluída.');
        } else {
          U.toast('Lição marcada como lida.');
        }
      }
      persist();
      renderStudy();
      const btn = U.$('#btnModalLessonRead');
      if (btn) btn.textContent = getLessonReadLabel(l.id);
    });

    U.$('#btnModalLessonQuiz')?.addEventListener('click', () => {
      U.closeModal('#modalLesson');
      const sel = U.$('#quizFilter');
      if (sel) sel.value = l.id;
      practiceErrorsOnly = false;
      trapOnly = false;
      favOnly = false;
      guessOnly = false;
      negativeOnly = false;
      finalSprintActive = false;
      syncTrapButton();
      syncFavFilterButton();
      syncNegativeFilterButton();
      syncGuessFilterButton();
      rebuildMcQueue(true);
      switchTab('quiz');
      switchQuizMode('mc');
    });

    U.$('#btnModalLessonDuel')?.addEventListener('click', () => {
      U.closeModal('#modalLesson');
      openDuelModal(l.id);
    });

    U.$('#btnModalLessonTts')?.addEventListener('click', () => {
      const txt = `${l.titulo}. ${l.resumo}. ${(l.pontosChave || []).join('. ')}`;
      window.ALTAR_TTS?.speak(txt);
    });

    U.openModal('#modalLesson');
  }

  function runGlobalSearch() {
    const q = U.normalizeText(U.$('#globalSearch')?.value || '');
    const out = U.$('#searchResults');
    if (!out) return;
    if (q.length < 2) {
      out.classList.add('hidden');
      out.innerHTML = '';
      return;
    }

    const hits = [];
    (D.LESSONS || []).forEach((l) => {
      if (U.normalizeText(`${l.titulo} ${l.livro} ${l.resumo} ${(l.pontosChave || []).join(' ')}`).includes(q)) {
        hits.push({ kind: 'Lição', title: `Lição ${l.numero}: ${l.titulo}`, sub: l.resumo, action: () => openLessonModal(l.id) });
      }
    });
    (D.QUESTIONS || []).forEach((item) => {
      if (U.normalizeText(`${item.q} ${(item.opts || []).join(' ')} ${item.exp || ''}`).includes(q)) {
        hits.push({
          kind: 'Questão',
          title: item.q.slice(0, 88) + (item.q.length > 88 ? '…' : ''),
          sub: item.ch,
          action: () => {
            mcQueue = [item];
            mcIdx = 0;
            mcAnsweredMap = {};
            switchTab('quiz');
            switchQuizMode('mc');
          }
        });
      }
    });
    if (window.ALTAR_EXTRA_SEARCH && typeof window.ALTAR_EXTRA_SEARCH === 'function') {
      try {
        const extraHits = window.ALTAR_EXTRA_SEARCH(q) || [];
        extraHits.forEach((eh) => hits.push(eh));
      } catch (_) { /* noop */ }
    }

    if (!hits.length) {
      out.innerHTML = `<p class="muted" style="padding:10px;">Nenhum resultado para "${U.escapeHtml(q)}".</p>`;
    } else {
      out.innerHTML = hits.slice(0, 12).map((h, i) => `
        <button type="button" class="search-hit" data-hit-idx="${i}">
          <span class="chip">${U.escapeHtml(h.kind)}</span>
          <div style="text-align:left;min-width:0;">
            <strong>${U.escapeHtml(h.title)}</strong>
            <span class="muted" style="display:block;font-size:0.78rem;">${U.escapeHtml((h.sub || '').slice(0, 90))}</span>
          </div>
        </button>
      `).join('');
      U.$$('[data-hit-idx]', out).forEach((btn) => {
        btn.addEventListener('click', () => {
          const hit = hits[Number(btn.dataset.hitIdx)];
          if (hit && typeof hit.action === 'function') hit.action();
        });
      });
    }
    out.classList.remove('hidden');
  }

  // ==================== ABA QUIZ ====================
  function populateFilters() {
    const sel = U.$('#quizFilter');
    if (sel) {
      const cur = sel.value || 'all';
      sel.innerHTML = `<option value="all">Todas as lições (${(D.QUESTIONS || []).length})</option>` +
        (D.LESSONS || []).map((l) => {
          const cnt = (D.QUESTIONS || []).filter((q) => q.ch === l.id).length;
          return `<option value="${U.escapeHtml(l.id)}">Lição ${U.escapeHtml(l.numero)} — ${U.escapeHtml(l.livro)} (${cnt})</option>`;
        }).join('');
      if ([...sel.options].some((o) => o.value === cur)) sel.value = cur;
    }

    const ecLessons = U.$('#ecLessons');
    if (ecLessons && !ecLessons.children.length) {
      ecLessons.innerHTML = (D.LESSONS || []).map((l) => `
        <button type="button" class="chip-toggle" data-ec-lesson="${U.escapeHtml(l.id)}" aria-pressed="false">L${U.escapeHtml(l.numero)}</button>
      `).join('');
      U.$$('[data-ec-lesson]', ecLessons).forEach((btn) => {
        btn.addEventListener('click', () => {
          const id = btn.dataset.ecLesson;
          if (examCustom.lessons.has(id)) examCustom.lessons.delete(id);
          else examCustom.lessons.add(id);
          btn.classList.toggle('active', examCustom.lessons.has(id));
          btn.setAttribute('aria-pressed', examCustom.lessons.has(id) ? 'true' : 'false');
          updateExamAvailability();
        });
      });
    }
  }

  function switchQuizMode(mode) {
    currentQuizMode = mode;
    U.$$('[data-qmode]').forEach((b) => {
      const active = b.dataset.qmode === mode;
      b.classList.toggle('active', active);
      b.setAttribute('aria-pressed', active ? 'true' : 'false');
    });
    U.$('#quizModeMC')?.classList.toggle('hidden', mode !== 'mc');
    U.$('#quizModeShort')?.classList.toggle('hidden', mode !== 'short');
    U.$('#quizModeFlash')?.classList.toggle('hidden', mode !== 'flash');
    if (mode === 'mc') renderMcQuestion();
    else stopQuestionTimer();
    if (mode === 'short') renderShortQuestion();
    if (mode === 'flash') renderFlashcard();
  }

  function getOptionOrder(q) {
    if (!mcOptionOrder[q.id]) {
      const idxs = (q.opts || []).map((_, i) => i);
      mcOptionOrder[q.id] = q.type === 'VF' ? idxs : U.shuffle(idxs.slice());
    }
    return mcOptionOrder[q.id];
  }

  function rebuildMcQueue(resetIndex = true) {
    const ch = U.$('#quizFilter')?.value || 'all';
    const type = U.$('#quizTypeFilter')?.value || 'all';
    let list = (D.QUESTIONS || []).slice();

    if (practiceErrorsOnly) {
      const errIds = new Set(Object.keys(state.errors || {}));
      list = list.filter((q) => errIds.has(String(q.id)));
    } else if (favOnly) {
      const favIds = new Set((state.favorites || []).map(String));
      list = list.filter((q) => favIds.has(String(q.id)));
    } else if (guessOnly) {
      const gIds = new Set(getGuessIds());
      list = list.filter((q) => gIds.has(String(q.id)));
    } else if (negativeOnly) {
      list = list.filter((q) => isNegativeQuestion(q));
    } else {
      if (ch !== 'all') list = list.filter((q) => q.ch === ch);
      if (type !== 'all') list = list.filter((q) => q.type === type);
      if (trapOnly) list = list.filter((q) => isTrapQuestion(q));
    }

    mcQueue = list;
    if (resetIndex) {
      mcIdx = 0;
      mcPendingMS.clear();
      qTimerQid = null;
      qElapsedSec = 0;
    } else if (mcIdx >= mcQueue.length) {
      mcIdx = Math.max(0, mcQueue.length - 1);
    }
    renderMcQuestion();
  }

  function buildWrongDiagnosis(q, selectedOrig) {
    const letters = ['A', 'B', 'C', 'D', 'E'];
    const order = getOptionOrder(q);
    const chosenText = (selectedOrig || []).map((origIdx) => {
      const pos = order.indexOf(origIdx);
      const lbl = q.type === 'VF' ? (origIdx === 0 ? 'V' : 'F') : (letters[pos] || String(pos + 1));
      return `${lbl}) ${q.opts[origIdx]}`;
    }).join(' | ');
    const rightText = (q.ans || []).map((origIdx) => {
      const pos = order.indexOf(origIdx);
      const lbl = q.type === 'VF' ? (origIdx === 0 ? 'V' : 'F') : (letters[pos] || String(pos + 1));
      return `${lbl}) ${q.opts[origIdx]}`;
    }).join(' | ');

    let specificReason = '';
    if (q.wrongReasons && selectedOrig && selectedOrig.length === 1) {
      specificReason = q.wrongReasons[selectedOrig[0]] || '';
    }
    const les = (D.LESSONS || []).find((l) => l.id === q.ch);

    return `
      <div class="diag-box">
        <div class="diag-grid">
          <div class="diag-col is-wrong">
            <span>Sua escolha</span>
            <strong>${U.escapeHtml(chosenText || '—')}</strong>
          </div>
          <div class="diag-col is-right">
            <span>Correta</span>
            <strong>${U.escapeHtml(rightText || '—')}</strong>
          </div>
        </div>
        ${specificReason ? `<p class="diag-reason"><strong>Por que parece certa:</strong> ${U.escapeHtml(specificReason)}</p>` : ''}
        ${les ? `<p class="diag-meta">Revise em: <strong>Lição ${U.escapeHtml(les.numero)} — ${U.escapeHtml(les.titulo)}</strong></p>` : ''}
      </div>
    `;
  }

  function renderMcQuestion() {
    const box = U.$('#mcCard');
    if (!box) return;
    ensureFilterBarButtons();

    if (!mcQueue.length) {
      stopQuestionTimer();
      let emptyMsg = 'Nenhuma questão encontrada para este filtro.';
      if (practiceErrorsOnly) emptyMsg = 'Nenhum erro ativo! Você zerou o caderno de erros.';
      else if (favOnly) emptyMsg = 'Nenhuma questão favoritada ainda. Toque em ☆ nas questões para salvar dúvidas.';
      else if (guessOnly) emptyMsg = 'Nenhuma questão marcada como Chutei ainda.';
      else if (negativeOnly) emptyMsg = 'Nenhuma questão negativa (EXCETO / INCORRETO / NÃO / FALSA) encontrada.';
      box.innerHTML = `<div class="empty-state"><p>${emptyMsg}</p></div>`;
      return;
    }

    const q = mcQueue[mcIdx];
    const order = getOptionOrder(q);
    const ansState = mcAnsweredMap[q.id];
    const isAnswered = Boolean(ansState);
    const elimSet = mcEliminated[q.id] || new Set();
    const fav = isFavorite(q.id);
    const neg = detectNegativeInfo(q);
    const avg = getSessionAvgSec();
    const letters = ['A', 'B', 'C', 'D', 'E'];

    const qHtml = neg.isNeg ? highlightNegativeHtml(q.q, neg.term) : U.escapeHtml(q.q);
    const typeLabel = q.type === 'VF' ? 'V/F' : (q.type === 'MS' ? 'Múltipla Seleção' : 'Múltipla Escolha');
    const trapChip = isTrapQuestion(q) ? `<span class="chip warn">⚠ Pegadinha</span>` : '';
    const negChip = neg.isNeg ? `<span class="chip bad">⊘ ${U.escapeHtml(neg.term)}</span>` : '';
    const sprintChip = finalSprintActive ? `<span class="chip gold">🔥 Reta Final</span>` : '';

    const optsHtml = order.map((origIdx, displayIdx) => {
      const lbl = q.type === 'VF' ? (origIdx === 0 ? 'V' : 'F') : (letters[displayIdx] || String(displayIdx + 1));
      const isRight = (q.ans || []).includes(origIdx);
      const isPicked = isAnswered && (ansState.selected || []).includes(origIdx);
      const isPending = !isAnswered && q.type === 'MS' && mcPendingMS.has(origIdx);
      const isElim = !isAnswered && elimSet.has(origIdx);

      const cls = ['opt-btn'];
      if (isPending) cls.push('is-selected');
      if (isElim) cls.push('is-elim');
      if (isAnswered) {
        if (isRight) cls.push('correct');
        else if (isPicked) cls.push('wrong');
      }

      return `
        <div class="opt-row">
          <button type="button" class="${cls.join(' ')}" data-orig="${origIdx}" ${isAnswered ? 'disabled' : ''}>
            <span class="opt-key">${lbl}</span>
            <span class="opt-text">${U.escapeHtml(q.opts[origIdx])}</span>
          </button>
          ${!isAnswered ? `<button type="button" class="opt-elim-btn" data-elim="${origIdx}" title="Riscar alternativa" aria-label="Riscar alternativa ${lbl}">${isElim ? '↺' : '✕'}</button>` : ''}
        </div>
      `;
    }).join('');

    let fbHtml = '';
    if (isAnswered) {
      const ok = ansState.ok;
      const diag = !ok ? buildWrongDiagnosis(q, ansState.selected) : '';
      const guessedNow = isGuess(q.id);
      fbHtml = `
        <div class="feedback ${ok ? 'ok' : 'bad'}">
          <div class="fb-head">
            <strong>${ok ? '✓ Resposta correta!' : '✕ Resposta incorreta'}</strong>
            <span class="chip">${ansState.sec ?? 0}s${avg ? ` • média ${avg}s` : ''}</span>
          </div>
          ${diag}
          ${q.exp ? `<p class="readable" style="margin-top:8px;">${U.escapeHtml(q.exp)}</p>` : ''}
          <div class="btn-row" style="margin-top:10px;justify-content:space-between;flex-wrap:wrap;gap:6px;">
            <div class="btn-row">
              <button type="button" class="btn btn-sm ${guessedNow ? 'btn-primary' : ''}" id="btnMarkGuess">${guessedNow ? '? Marcada: Chutei' : '? Marcar: Chutei'}</button>
              <button type="button" class="btn btn-sm" id="btnExplainAi">Explicar na IA</button>
              <button type="button" class="btn btn-sm" id="btnOpenLessonFromFb">Ver Lição</button>
            </div>
            <button type="button" class="btn btn-sm" id="btnTtsFb">🔊 Ouvir</button>
          </div>
        </div>
      `;
    }

    box.innerHTML = `
      <div class="q-meta">
        <div class="chip-row">
          <span class="chip gold">${mcIdx + 1} / ${mcQueue.length}</span>
          <span class="chip">${U.escapeHtml(q.ch)}</span>
          <span class="chip teal">${typeLabel}</span>
          ${negChip}
          ${trapChip}
          ${sprintChip}
        </div>
        <div class="chip-row">
          <span class="${timerChipClass(isAnswered ? (ansState.sec || 0) : qElapsedSec)}" id="mcQTimer">${timerChipLabel(isAnswered ? (ansState.sec || 0) : qElapsedSec)}</span>
          <button type="button" class="btn btn-sm ${fav ? 'btn-primary' : ''}" id="btnFavCurrent" aria-pressed="${fav ? 'true' : 'false'}" title="Favoritar / Dúvida (atalho F)">${fav ? '★' : '☆'}</button>
          <button type="button" class="btn btn-sm" id="btnMcDuelShortcut" title="Abrir Duelo Relâmpago">⚡</button>
        </div>
      </div>
      <h3 class="q-stem readable">${qHtml}</h3>
      <div class="opts-list">${optsHtml}</div>
      ${(!isAnswered && q.type === 'MS') ? `<div class="btn-row" style="margin-top:10px;"><button type="button" class="btn btn-primary btn-sm" id="btnConfirmMS">Confirmar seleção (${mcPendingMS.size})</button></div>` : ''}
      ${fbHtml}
      <div class="q-nav">
        <button type="button" class="btn btn-sm" id="btnMcPrev" ${mcIdx === 0 ? 'disabled' : ''}>← Anterior</button>
        <span class="muted" style="font-size:0.78rem;">Atalhos: 1–4 / V/F • Enter • F</span>
        <button type="button" class="btn btn-primary btn-sm" id="btnMcNext" ${mcIdx >= mcQueue.length - 1 ? 'disabled' : ''}>Próxima →</button>
      </div>
    `;

    U.$$('[data-orig]', box).forEach((btn) => {
      btn.addEventListener('click', () => {
        if (isAnswered) return;
        const orig = Number(btn.dataset.orig);
        if (q.type === 'MS') {
          if (mcPendingMS.has(orig)) mcPendingMS.delete(orig);
          else mcPendingMS.add(orig);
          renderMcQuestion();
        } else {
          submitMcAnswer(q, [orig]);
        }
      });
    });

    U.$$('[data-elim]', box).forEach((btn) => {
      btn.addEventListener('click', () => {
        const orig = Number(btn.dataset.elim);
        if (!mcEliminated[q.id]) mcEliminated[q.id] = new Set();
        if (mcEliminated[q.id].has(orig)) mcEliminated[q.id].delete(orig);
        else mcEliminated[q.id].add(orig);
        renderMcQuestion();
      });
    });

    U.$('#btnConfirmMS', box)?.addEventListener('click', () => {
      if (!mcPendingMS.size) { U.toast('Selecione pelo menos uma opção.'); return; }
      submitMcAnswer(q, Array.from(mcPendingMS));
    });

    U.$('#btnFavCurrent', box)?.addEventListener('click', () => {
      toggleFavorite(q.id);
      renderMcQuestion();
    });

    U.$('#btnMcDuelShortcut', box)?.addEventListener('click', () => openDuelModal(q.ch || 'all'));
    U.$('#btnMcPrev', box)?.addEventListener('click', () => { if (mcIdx > 0) { mcIdx -= 1; renderMcQuestion(); } });
    U.$('#btnMcNext', box)?.addEventListener('click', () => { if (mcIdx < mcQueue.length - 1) { mcIdx += 1; renderMcQuestion(); } });

    U.$('#btnMarkGuess', box)?.addEventListener('click', () => {
      const now = !isGuess(q.id);
      setGuess(q.id, now);
      U.toast(now ? '? Marcada como Chutei.' : 'Removida dos Chutes.');
      renderMcQuestion();
    });

    U.$('#btnExplainAi', box)?.addEventListener('click', () => {
      const prompt = buildAiPrompt(q, ansState ? ansState.selected : []);
      copyAndOpenAi(prompt, 'chatgpt');
    });

    U.$('#btnOpenLessonFromFb', box)?.addEventListener('click', () => openLessonModal(q.ch));
    U.$('#btnTtsFb', box)?.addEventListener('click', () => {
      window.ALTAR_TTS?.speak(`${q.q}. ${q.exp || ''}`);
    });

    startQuestionTimer(q.id, isAnswered);
  }

  function submitMcAnswer(q, selectedOrig) {
    stopQuestionTimer();
    const sec = Math.max(1, qElapsedSec);
    const ansSorted = (q.ans || []).slice().sort((a, b) => a - b);
    const selSorted = (selectedOrig || []).slice().sort((a, b) => a - b);
    const ok = ansSorted.length === selSorted.length && ansSorted.every((v, i) => v === selSorted[i]);

    mcAnsweredMap[q.id] = { selected: selSorted, ok, sec };
    mcPendingMS.clear();
    mcSessionTimes.push(sec);
    recordAnswerTime(q, ok, sec);

    ensureToday();
    state.totalAttempts += 1;
    state.goalDone += 1;
    if (ok) {
      state.totalHits += 1;
      if (!state.claimed.quizFirst.includes(String(q.id))) {
        state.claimed.quizFirst.push(String(q.id));
        state.xp += 10;
      }
      if (state.errors && state.errors[q.id]) {
        delete state.errors[q.id];
        state.recoveredErrors = (state.recoveredErrors || 0) + 1;
        U.toast('✓ Volta por cima! Erro recuperado.');
      }
      window.ALTAR_SFX?.play('correct');
    } else {
      if (!state.errors) state.errors = {};
      const prev = state.errors[q.id] || { count: 0, note: '' };
      state.errors[q.id] = { count: (prev.count || 0) + 1, last: new Date().toISOString(), note: prev.note || '' };
      window.ALTAR_SFX?.play('wrong');
    }

    if (typeof S.bumpStreak === 'function') S.bumpStreak(state);
    persist();
    renderMcQuestion();
  }

  // ==================== RESPOSTA CURTA ====================
  function rebuildShortQueue(resetIndex = true) {
    const ch = U.$('#quizFilter')?.value || 'all';
    let list = (D.SHORT_QUESTIONS || []).slice();
    if (ch !== 'all') list = list.filter((s) => s.ch === ch);
    shortQueue = list;
    if (resetIndex) shortIdx = 0;
    else if (shortIdx >= shortQueue.length) shortIdx = Math.max(0, shortQueue.length - 1);
    renderShortQuestion();
  }

  function renderShortQuestion() {
    const box = U.$('#shortCard');
    if (!box) return;
    if (!shortQueue.length) {
      box.innerHTML = `<div class="empty-state"><p>Nenhuma pergunta de resposta curta para esta lição.</p></div>`;
      return;
    }
    const item = shortQueue[shortIdx];
    const sid = getShortId(item);
    const done = shortAnsweredSet.has(sid);
    const revealed = shortRevealedSet.has(sid);

    box.innerHTML = `
      <div class="q-meta">
        <span class="chip gold">${shortIdx + 1} / ${shortQueue.length}</span>
        <span class="chip">${U.escapeHtml(item.ch)}</span>
      </div>
      <h3 class="q-stem readable">${U.escapeHtml(item.q)}</h3>
      <div class="search-row" style="margin-top:10px;">
        <input type="text" id="shortInput" placeholder="Digite sua resposta..." ${done ? 'disabled' : ''}>
        <button type="button" class="btn btn-primary btn-sm" id="btnShortCheck" ${done ? 'disabled' : ''}>Conferir</button>
      </div>
      <div class="btn-row" style="margin-top:10px;">
        <button type="button" class="btn btn-sm" id="btnShortReveal">${revealed ? 'Ocultar resposta' : 'Ver resposta'}</button>
        <button type="button" class="btn btn-sm" id="btnShortPrev" ${shortIdx === 0 ? 'disabled' : ''}>← Anterior</button>
        <button type="button" class="btn btn-sm" id="btnShortNext" ${shortIdx >= shortQueue.length - 1 ? 'disabled' : ''}>Próxima →</button>
      </div>
      ${(done || revealed) ? `<div class="feedback ${done ? 'ok' : ''}" style="margin-top:10px;"><strong>Resposta esperada:</strong> ${U.escapeHtml((item.accept || [])[0] || item.ans || '')}${item.exp ? `<p style="margin-top:4px;">${U.escapeHtml(item.exp)}</p>` : ''}</div>` : ''}
    `;

    const check = () => {
      const val = U.$('#shortInput')?.value || '';
      const accept = Array.isArray(item.accept) ? item.accept : [item.ans];
      if (isShortMatch(val, accept)) {
        shortAnsweredSet.add(sid);
        ensureToday();
        if (!state.claimed.shortPaid.includes(sid)) {
          state.claimed.shortPaid.push(sid);
          state.xp += 8;
        }
        window.ALTAR_SFX?.play('correct');
        U.toast('✓ Correto!');
        persist();
        renderShortQuestion();
      } else {
        shortAttempts[sid] = (shortAttempts[sid] || 0) + 1;
        window.ALTAR_SFX?.play('wrong');
        U.toast('Tente novamente ou toque em "Ver resposta".');
      }
    };

    U.$('#btnShortCheck', box)?.addEventListener('click', check);
    U.$('#shortInput', box)?.addEventListener('keydown', (e) => { if (e.key === 'Enter') check(); });
    U.$('#btnShortReveal', box)?.addEventListener('click', () => {
      if (shortRevealedSet.has(sid)) shortRevealedSet.delete(sid);
      else shortRevealedSet.add(sid);
      renderShortQuestion();
    });
    U.$('#btnShortPrev', box)?.addEventListener('click', () => { if (shortIdx > 0) { shortIdx -= 1; renderShortQuestion(); } });
    U.$('#btnShortNext', box)?.addEventListener('click', () => { if (shortIdx < shortQueue.length - 1) { shortIdx += 1; renderShortQuestion(); } });
  }

  // ==================== FLASHCARDS ====================
  function rebuildFlashQueue(resetIndex = true) {
    const src = fcSource === 'all' ? (D.FLASHCARDS || []) : (D.FLASHCARDS || []).slice(0, 20);
    fcQueue = src.slice();
    if (resetIndex) fcIdx = 0;
    else if (fcIdx >= fcQueue.length) fcIdx = Math.max(0, fcQueue.length - 1);
    renderFlashcard();
  }

  function renderFlashcard() {
    const box = U.$('#flashBox');
    if (!box) return;
    if (!fcQueue.length) {
      box.innerHTML = `<div class="empty-state"><p>Nenhum flashcard disponível.</p></div>`;
      return;
    }
    const card = fcQueue[fcIdx];
    const cid = String(card.id || `${card.ch}_${fcIdx}`);

    box.innerHTML = `
      <div class="q-meta">
        <span class="chip gold">${fcIdx + 1} / ${fcQueue.length}</span>
        <span class="chip">${U.escapeHtml(card.ch || '')}</span>
      </div>
      <div class="flashcard" id="fcCard" tabindex="0" role="button" aria-label="Toque para virar o cartão">
        <div class="fc-inner">
          <div class="fc-front"><p>${U.escapeHtml(card.front)}</p><span class="muted">Toque para ver a resposta</span></div>
          <div class="fc-back"><p>${U.escapeHtml(card.back)}</p></div>
        </div>
      </div>
      <div class="btn-row" style="margin-top:12px;justify-content:center;">
        <button type="button" class="btn btn-sm" id="btnFcHard">Difícil</button>
        <button type="button" class="btn btn-sm btn-teal" id="btnFcGood">Dominei (+3 XP)</button>
        <button type="button" class="btn btn-sm" id="btnFcPrev" ${fcIdx === 0 ? 'disabled' : ''}>←</button>
        <button type="button" class="btn btn-sm btn-primary" id="btnFcNext" ${fcIdx >= fcQueue.length - 1 ? 'disabled' : ''}>→</button>
      </div>
    `;

    const fcEl = U.$('#fcCard', box);
    fcEl?.addEventListener('click', () => fcEl.classList.toggle('is-flipped'));
    U.$('#btnFcHard', box)?.addEventListener('click', () => {
      if (typeof S.reviewCard === 'function') S.reviewCard(state, cid, 2);
      persist();
      if (fcIdx < fcQueue.length - 1) { fcIdx += 1; renderFlashcard(); }
    });
    U.$('#btnFcGood', box)?.addEventListener('click', () => {
      ensureToday();
      if (!state.claimed.flashPaid.includes(cid)) {
        state.claimed.flashPaid.push(cid);
        state.xp += 3;
      }
      if (typeof S.reviewCard === 'function') S.reviewCard(state, cid, 4);
      persist();
      if (fcIdx < fcQueue.length - 1) { fcIdx += 1; renderFlashcard(); }
    });
    U.$('#btnFcPrev', box)?.addEventListener('click', () => { if (fcIdx > 0) { fcIdx -= 1; renderFlashcard(); } });
    U.$('#btnFcNext', box)?.addEventListener('click', () => { if (fcIdx < fcQueue.length - 1) { fcIdx += 1; renderFlashcard(); } });
  }

  // ==================== PONTE PARA MÓDULOS EXTERNOS ====================
  window.ALTAR_APP = {
    getState: () => state,
    save: persist,
    switchTab,
    openLessonModal,
    openDuelModal,
    isNegativeQuestion,
    highlightNegativeHtml,
    refreshStats: () => {
      renderHeaderKPIs();
      renderReview();
      renderPlano();
      renderEvolutionAndHeatmap();
      updateDiagnostics();
    },
    startCustomQuiz: (questions, title) => {
      if (!Array.isArray(questions) || !questions.length) {
        U.toast('Nenhuma questão encontrada.');
        return;
      }
      mcQueue = questions.slice();
      mcIdx = 0;
      mcAnsweredMap = {};
      mcEliminated = {};
      mcOptionOrder = {};
      mcPendingMS.clear();
      practiceErrorsOnly = false;
      trapOnly = false;
      favOnly = false;
      guessOnly = false;
      negativeOnly = false;
      finalSprintActive = false;
      syncTrapButton();
      syncFavFilterButton();
      syncNegativeFilterButton();
      syncGuessFilterButton();
      switchTab('quiz');
      switchQuizMode('mc');
      if (title) U.toast(title);
    }
  };

  // ==================== DUELO RELÂMPAGO (v2.8 + fix Escape/timer) ====================
  function duelBestKey(modeId, lessonId) {
    return `${modeId}:${lessonId}`;
  }

  function stopDuelTimer() {
    if (duelTimerId) {
      clearInterval(duelTimerId);
      duelTimerId = null;
    }
    if (duelNextTimeoutId) {
      clearTimeout(duelNextTimeoutId);
      duelNextTimeoutId = null;
    }
  }

  function ensureDuelBannerInJogos() {
    const tab = U.$('#tab-jogos');
    if (!tab || U.$('#duelBannerCard')) return;
    const card = document.createElement('div');
    card.id = 'duelBannerCard';
    card.className = 'card';
    card.style.cssText = 'margin-bottom:14px;border-color:var(--gold);';
    card.innerHTML = `
      <div class="card-head">
        <div>
          <span class="kicker" style="color:var(--gold);">Modo Rápido • 4 Modos</span>
          <h3>⚡ Duelo Relâmpago</h3>
        </div>
        <button type="button" class="btn btn-primary btn-sm" id="btnOpenDuelFromJogos">Jogar agora</button>
      </div>
      <p class="muted" style="font-size:0.84rem;">60s contínuos, Hardcore (1 erro = fim), Sobrevivência (3 vidas) ou Criativo sem cronômetro — com Combo e recorde por lição.</p>
    `;
    tab.insertBefore(card, tab.firstChild);
    U.$('#btnOpenDuelFromJogos', card)?.addEventListener('click', () => openDuelModal('all'));
  }

  function ensureDuelModal() {
    let el = U.$('#modalDuel');
    if (el) return el;
    el = document.createElement('div');
    el.id = 'modalDuel';
    el.className = 'modal-backdrop hidden';
    el.setAttribute('role', 'dialog');
    el.setAttribute('aria-modal', 'true');
    el.innerHTML = `
      <div class="modal-sheet" style="max-width:600px;">
        <div class="card-head">
          <div>
            <span class="kicker" id="duelKicker">⚡ Duelo Relâmpago</span>
            <h3 id="duelTitle">Escolha o modo</h3>
          </div>
          <button type="button" class="icon-btn" id="btnCloseDuel" aria-label="Fechar">✕</button>
        </div>
        <div id="duelBody"></div>
      </div>
    `;
    document.body.appendChild(el);
    U.$('#btnCloseDuel', el)?.addEventListener('click', closeDuelModal);
    el.addEventListener('click', (e) => { if (e.target === el) closeDuelModal(); });
    return el;
  }

  function closeDuelModal() {
    stopDuelTimer();
    duelActive = false;
    duelLocked = false;
    if (U.$('#modalDuel')) U.closeModal('#modalDuel');
  }

  function openDuelModal(lessonId = 'all') {
    duelLesson = lessonId || 'all';
    ensureDuelModal();
    renderDuelSetup();
    U.openModal('#modalDuel');
  }

  function renderDuelSetup() {
    stopDuelTimer();
    duelActive = false;
    const body = U.$('#duelBody');
    if (!body) return;
    const bests = getDuelBests();
    const lesOpts = `<option value="all">Todas as lições</option>` +
      (D.LESSONS || []).map((l) => `<option value="${U.escapeHtml(l.id)}" ${duelLesson === l.id ? 'selected' : ''}>Lição ${U.escapeHtml(l.numero)} — ${U.escapeHtml(l.livro)}</option>`).join('');

    const modesHtml = Object.values(DUEL_MODES).map((m) => {
      const rec = Number(bests[duelBestKey(m.id, duelLesson)]) || 0;
      return `
        <button type="button" class="duel-mode-btn ${duelMode === m.id ? 'is-active' : ''}" data-dmode="${m.id}">
          <strong>${m.label}</strong>
          <span class="muted">${m.kicker}</span>
          <span class="chip gold" style="margin-top:4px;font-size:0.7rem;">Recorde: ${rec}</span>
        </button>
      `;
    }).join('');

    body.innerHTML = `
      <div style="margin-bottom:10px;">
        <label for="duelLessonSelect" class="muted" style="font-size:0.82rem;display:block;margin-bottom:4px;">Conteúdo do Duelo</label>
        <select id="duelLessonSelect" style="width:100%;">${lesOpts}</select>
      </div>
      <div class="duel-mode-grid" style="display:grid;grid-template-columns:repeat(auto-fit,minmax(160px,1fr));gap:8px;margin-bottom:14px;">
        ${modesHtml}
      </div>
      <div class="btn-row" style="justify-content:flex-end;">
        <button type="button" class="btn btn-sm" id="btnDuelCancel">Cancelar</button>
        <button type="button" class="btn btn-primary btn-sm" id="btnDuelStart">Começar ⚡</button>
      </div>
    `;

    U.$('#duelLessonSelect', body)?.addEventListener('change', (e) => {
      duelLesson = e.target.value;
      renderDuelSetup();
    });
    U.$$('[data-dmode]', body).forEach((btn) => {
      btn.addEventListener('click', () => {
        duelMode = btn.dataset.dmode;
        renderDuelSetup();
      });
    });
    U.$('#btnDuelCancel', body)?.addEventListener('click', closeDuelModal);
    U.$('#btnDuelStart', body)?.addEventListener('click', startDuelRun);
  }

  function startDuelRun() {
    const cfg = DUEL_MODES[duelMode] || DUEL_MODES.survival;
    let pool = (D.QUESTIONS || []).filter((q) => q.type !== 'MS');
    if (duelLesson !== 'all') pool = pool.filter((q) => q.ch === duelLesson);
    if (!pool.length) { U.toast('Sem questões para esta lição.'); return; }

    duelQueue = U.shuffle(pool.slice());
    duelIdx = 0;
    duelScore = 0;
    duelCombo = 0;
    duelBestCombo = 0;
    duelHits = 0;
    duelMisses = 0;
    duelLives = cfg.lives;
    duelActive = true;
    duelLocked = false;
    duelMaxTime = cfg.totalSec;
    duelTimeLeft = cfg.totalSec;

    if (!cfg.timerPerQ && cfg.totalSec > 0) {
      stopDuelTimer();
      duelTimerId = setInterval(() => {
        if (!duelActive) { stopDuelTimer(); return; }
        duelTimeLeft -= 1;
        updateDuelBar();
        if (duelTimeLeft <= 0) finishDuel('Tempo esgotado!');
      }, 1000);
    }

    renderDuelQuestion();
  }

  function updateDuelBar() {
    const bar = U.$('#duelTimeFill');
    const txt = U.$('#duelTimeTxt');
    if (txt) txt.textContent = duelMaxTime > 0 ? `${Math.max(0, duelTimeLeft)}s` : '∞';
    if (bar && duelMaxTime > 0) {
      const pct = Math.max(0, Math.min(100, (duelTimeLeft / duelMaxTime) * 100));
      bar.style.width = `${pct}%`;
    }
  }

  function renderDuelQuestion() {
    if (!duelActive) return;
    const cfg = DUEL_MODES[duelMode] || DUEL_MODES.survival;
    if (duelIdx >= duelQueue.length) {
      duelQueue = U.shuffle(duelQueue.slice());
      duelIdx = 0;
    }
    const q = duelQueue[duelIdx];
    const body = U.$('#duelBody');
    if (!body) return;
    duelLocked = false;

    if (cfg.timerPerQ && cfg.totalSec > 0) {
      if (duelTimerId) { clearInterval(duelTimerId); duelTimerId = null; }
      duelTimeLeft = cfg.totalSec;
      duelMaxTime = cfg.totalSec;
      duelTimerId = setInterval(() => {
        if (!duelActive || duelLocked) return;
        duelTimeLeft -= 1;
        updateDuelBar();
        if (duelTimeLeft <= 0) {
          handleDuelAnswer(q, -1);
        }
      }, 1000);
    }

    const neg = detectNegativeInfo(q);
    const stemHtml = neg.isNeg ? highlightNegativeHtml(q.q, neg.term) : U.escapeHtml(q.q);
    const livesTxt = cfg.lives === Infinity ? '∞' : '❤️'.repeat(Math.max(0, duelLives));
    const letters = ['A', 'B', 'C', 'D', 'E'];

    body.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;flex-wrap:wrap;margin-bottom:6px;">
        <span class="chip gold">Pontos: ${duelScore}</span>
        <span class="chip teal">Combo: ${duelCombo}x</span>
        <span class="chip">${livesTxt}</span>
        <span class="chip" id="duelTimeTxt">${duelMaxTime > 0 ? `${duelTimeLeft}s` : '∞'}</span>
      </div>
      ${duelMaxTime > 0 ? `<div style="height:6px;border-radius:999px;background:var(--border);overflow:hidden;margin-bottom:10px;"><div id="duelTimeFill" style="height:100%;background:var(--teal);width:${Math.round((duelTimeLeft / duelMaxTime) * 100)}%;transition:width 0.3s linear;"></div></div>` : ''}
      <p class="readable" style="font-weight:700;margin-bottom:10px;">${stemHtml}</p>
      <div class="opts-list">
        ${q.opts.map((opt, i) => `
          <button type="button" class="opt-btn" data-dorig="${i}">
            <span class="opt-key">${q.type === 'VF' ? (i === 0 ? 'V' : 'F') : (letters[i] || i + 1)}</span>
            <span class="opt-text">${U.escapeHtml(opt)}</span>
          </button>
        `).join('')}
      </div>
      <div class="btn-row" style="margin-top:10px;justify-content:flex-end;">
        <button type="button" class="btn btn-sm" id="btnDuelQuit">Encerrar</button>
      </div>
    `;

    U.$('#btnDuelQuit', body)?.addEventListener('click', () => finishDuel('Duelo encerrado'));
    U.$$('[data-dorig]', body).forEach((btn) => {
      btn.addEventListener('click', () => {
        if (duelLocked || !duelActive) return;
        handleDuelAnswer(q, Number(btn.dataset.dorig));
      });
    });
  }

  function handleDuelAnswer(q, pickedOrig) {
    duelLocked = true;
    const cfg = DUEL_MODES[duelMode] || DUEL_MODES.survival;
    const ok = (q.ans || []).includes(pickedOrig);
    const body = U.$('#duelBody');

    if (ok) {
      duelCombo += 1;
      duelBestCombo = Math.max(duelBestCombo, duelCombo);
      duelHits += 1;
      duelScore += 10 + Math.min(20, (duelCombo - 1) * 2);
      window.ALTAR_SFX?.play('correct');
    } else {
      duelCombo = 0;
      duelMisses += 1;
      if (cfg.lives !== Infinity) duelLives -= 1;
      window.ALTAR_SFX?.play('wrong');
    }

    if (body) {
      U.$$('[data-dorig]', body).forEach((b) => {
        b.disabled = true;
        const idx = Number(b.dataset.dorig);
        if ((q.ans || []).includes(idx)) b.classList.add('correct');
        else if (idx === pickedOrig) b.classList.add('wrong');
      });
    }

    if (cfg.lives !== Infinity && duelLives <= 0) {
      duelNextTimeoutId = setTimeout(() => finishDuel('Sem vidas restantes!'), 550);
      return;
    }

    duelNextTimeoutId = setTimeout(() => {
      if (!duelActive) return;
      duelIdx += 1;
      renderDuelQuestion();
    }, 520);
  }

  function finishDuel(reason) {
    stopDuelTimer();
    duelActive = false;
    duelLocked = false;
    const isRecord = saveDuelBest(duelBestKey(duelMode, duelLesson), duelScore);
    const body = U.$('#duelBody');
    if (!body) return;
    body.innerHTML = `
      <div style="text-align:center;padding:10px 0;">
        <span class="chip ${isRecord ? 'gold' : 'teal'}" style="margin-bottom:8px;">${isRecord ? '🏆 Novo Recorde!' : U.escapeHtml(reason || 'Fim de jogo')}</span>
        <h2 style="font-size:2rem;margin:6px 0;">${duelScore} pts</h2>
        <p class="muted" style="font-size:0.88rem;">Acertos: <strong>${duelHits}</strong> • Erros: <strong>${duelMisses}</strong> • Maior Combo: <strong>${duelBestCombo}x</strong></p>
        <div class="btn-row" style="justify-content:center;margin-top:14px;">
          <button type="button" class="btn btn-sm" id="btnDuelBack">Trocar modo</button>
          <button type="button" class="btn btn-primary btn-sm" id="btnDuelAgain">Jogar de novo ⚡</button>
        </div>
      </div>
    `;
    U.$('#btnDuelBack', body)?.addEventListener('click', renderDuelSetup);
    U.$('#btnDuelAgain', body)?.addEventListener('click', startDuelRun);
  }
  // ==================== ABA JOGOS (PARES & CRONOLOGIA) ====================
  function renderGames() {
    ensureDuelBannerInJogos();
    renderPairsGame();
    renderChronoGame();
  }

  function renderPairsGame() {
    const box = U.$('#pairsGame');
    if (!box) return;
    const rounds = D.PAIR_ROUNDS || [];
    if (!rounds.length) {
      box.innerHTML = `<p class="muted">Nenhuma rodada de pares disponível.</p>`;
      return;
    }
    const r = rounds[pairRound % rounds.length];
    const items = r.pairs || [];
    const rightShuffled = U.shuffle(items.map((p, i) => ({ txt: p.b, idx: i })));

    pairSelLeft = null;
    pairSelRight = null;
    pairMatched = new Set();
    pairMistakes = 0;

    box.innerHTML = `
      <div class="q-meta">
        <span class="chip gold">Rodada ${(pairRound % rounds.length) + 1} / ${rounds.length}</span>
        <span class="chip" id="pairStatus">Acertos: 0/${items.length} • Erros: 0</span>
      </div>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:8px;">
        <div id="pairsLeft" style="display:flex;flex-direction:column;gap:6px;">
          ${items.map((p, i) => `<button type="button" class="opt-btn" data-pl="${i}">${U.escapeHtml(p.a)}</button>`).join('')}
        </div>
        <div id="pairsRight" style="display:flex;flex-direction:column;gap:6px;">
          ${rightShuffled.map((o) => `<button type="button" class="opt-btn" data-pr="${o.idx}">${U.escapeHtml(o.txt)}</button>`).join('')}
        </div>
      </div>
      <div class="btn-row" style="margin-top:10px;justify-content:flex-end;">
        <button type="button" class="btn btn-sm" id="btnPairNext">Próxima rodada →</button>
      </div>
    `;

    const checkPair = () => {
      if (pairSelLeft === null || pairSelRight === null) return;
      const lBtn = U.$(`[data-pl="${pairSelLeft}"]`, box);
      const rBtn = U.$(`[data-pr="${pairSelRight}"]`, box);
      if (pairSelLeft === pairSelRight) {
        pairMatched.add(pairSelLeft);
        if (lBtn) { lBtn.classList.remove('is-selected'); lBtn.classList.add('correct'); lBtn.disabled = true; }
        if (rBtn) { rBtn.classList.remove('is-selected'); rBtn.classList.add('correct'); rBtn.disabled = true; }
        window.ALTAR_SFX?.play('correct');
        if (pairMatched.size === items.length) {
          ensureToday();
          const rk = `P_${pairRound % rounds.length}`;
          if (!state.claimed.pairRounds.includes(rk)) {
            state.claimed.pairRounds.push(rk);
            state.xp += 15;
            U.toast('+15 XP! Rodada de pares concluída.');
          } else {
            U.toast('✓ Rodada concluída!');
          }
          persist();
        }
      } else {
        pairMistakes += 1;
        window.ALTAR_SFX?.play('wrong');
        if (lBtn) lBtn.classList.remove('is-selected');
        if (rBtn) rBtn.classList.remove('is-selected');
      }
      pairSelLeft = null;
      pairSelRight = null;
      const st = U.$('#pairStatus', box);
      if (st) st.textContent = `Acertos: ${pairMatched.size}/${items.length} • Erros: ${pairMistakes}`;
    };

    U.$$('[data-pl]', box).forEach((btn) => {
      btn.addEventListener('click', () => {
        if (btn.disabled) return;
        U.$$('[data-pl]', box).forEach((b) => b.classList.remove('is-selected'));
        btn.classList.add('is-selected');
        pairSelLeft = Number(btn.dataset.pl);
        checkPair();
      });
    });
    U.$$('[data-pr]', box).forEach((btn) => {
      btn.addEventListener('click', () => {
        if (btn.disabled) return;
        U.$$('[data-pr]', box).forEach((b) => b.classList.remove('is-selected'));
        btn.classList.add('is-selected');
        pairSelRight = Number(btn.dataset.pr);
        checkPair();
      });
    });
    U.$('#btnPairNext', box)?.addEventListener('click', () => {
      pairRound += 1;
      renderPairsGame();
    });
  }

  function renderChronoGame() {
    const box = U.$('#chronoGame');
    if (!box) return;
    const rounds = D.CHRONO_ROUNDS || [];
    if (!rounds.length) {
      box.innerHTML = `<p class="muted">Nenhuma rodada de cronologia disponível.</p>`;
      return;
    }
    const r = rounds[chronoRound % rounds.length];
    chronoOrder = U.shuffle((r.events || []).map((ev, i) => ({ txt: ev, orig: i })));

    const draw = () => {
      box.innerHTML = `
        <div class="q-meta">
          <span class="chip gold">${U.escapeHtml(r.title || `Rodada ${(chronoRound % rounds.length) + 1}`)}</span>
          <span class="chip">${chronoOrder.length} eventos</span>
        </div>
        <div style="display:flex;flex-direction:column;gap:6px;margin-top:8px;">
          ${chronoOrder.map((ev, i) => `
            <div style="display:flex;align-items:center;gap:6px;padding:8px 10px;border-radius:10px;border:1px solid var(--border);background:var(--bg);">
              <span class="chip" style="min-width:28px;justify-content:center;">${i + 1}</span>
              <span style="flex:1;font-size:0.86rem;">${U.escapeHtml(ev.txt)}</span>
              <button type="button" class="btn btn-sm" data-cup="${i}" ${i === 0 ? 'disabled' : ''}>↑</button>
              <button type="button" class="btn btn-sm" data-cdown="${i}" ${i === chronoOrder.length - 1 ? 'disabled' : ''}>↓</button>
            </div>
          `).join('')}
        </div>
        <div class="btn-row" style="margin-top:10px;justify-content:space-between;">
          <button type="button" class="btn btn-sm" id="btnChronoNext">Outra rodada</button>
          <button type="button" class="btn btn-primary btn-sm" id="btnChronoCheck">Conferir ordem</button>
        </div>
      `;

      U.$$('[data-cup]', box).forEach((b) => {
        b.addEventListener('click', () => {
          const i = Number(b.dataset.cup);
          if (i > 0) {
            [chronoOrder[i - 1], chronoOrder[i]] = [chronoOrder[i], chronoOrder[i - 1]];
            draw();
          }
        });
      });
      U.$$('[data-cdown]', box).forEach((b) => {
        b.addEventListener('click', () => {
          const i = Number(b.dataset.cdown);
          if (i < chronoOrder.length - 1) {
            [chronoOrder[i + 1], chronoOrder[i]] = [chronoOrder[i], chronoOrder[i + 1]];
            draw();
          }
        });
      });
      U.$('#btnChronoNext', box)?.addEventListener('click', () => {
        chronoRound += 1;
        renderChronoGame();
      });
      U.$('#btnChronoCheck', box)?.addEventListener('click', () => {
        const ok = chronoOrder.every((ev, i) => ev.orig === i);
        if (ok) {
          ensureToday();
          const rk = `C_${chronoRound % rounds.length}`;
          if (!state.claimed.chronoRounds.includes(rk)) {
            state.claimed.chronoRounds.push(rk);
            state.xp += 15;
            U.toast('✓ Ordem correta! +15 XP');
          } else {
            U.toast('✓ Ordem correta!');
          }
          window.ALTAR_SFX?.play('correct');
          persist();
        } else {
          window.ALTAR_SFX?.play('wrong');
          U.toast('Alguns eventos estão fora de ordem. Tente ajustar!');
        }
      });
    };

    draw();
  }

  // ==================== BLOCO D: SIMULADO 60/97 + AUTOSAVE + CARTÃO ====================
  function ensureExamSizeButtons() {
    const firstBtn = U.$('[data-exam-len]');
    const wrap = firstBtn?.parentElement;
    if (!wrap) return;
    const sizes = Array.isArray(editionConfig.examSizes) && editionConfig.examSizes.length
      ? editionConfig.examSizes
      : [10, 15, 20, 30, 60, 97];

    sizes.forEach((n) => {
      if (U.$(`[data-exam-len="${n}"]`, wrap)) return;
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = firstBtn.className.replace(/\bactive\b/g, '').trim();
      btn.dataset.examLen = String(n);
      btn.textContent = `${n} quest.`;
      btn.addEventListener('click', () => {
        examLen = n;
        U.$$('[data-exam-len]', wrap).forEach((b) => {
          const active = Number(b.dataset.examLen) === examLen;
          b.classList.toggle('active', active);
          b.setAttribute('aria-pressed', active ? 'true' : 'false');
        });
        updateExamAvailability();
      });
      wrap.appendChild(btn);
    });
  }

  function getFilteredExamPool() {
    let list = (D.QUESTIONS || []).slice();
    if (examCustom.lessons.size > 0) {
      list = list.filter((q) => examCustom.lessons.has(q.ch));
    }
    if (examCustom.types.size > 0) {
      list = list.filter((q) => examCustom.types.has(q.type));
    }
    if (examCustom.trapOnly) list = list.filter((q) => isTrapQuestion(q));
    if (examCustom.favOnly) {
      const favIds = new Set((state.favorites || []).map(String));
      list = list.filter((q) => favIds.has(String(q.id)));
    }
    if (examCustom.negOnly) list = list.filter((q) => isNegativeQuestion(q));

    if (examCustom.prioritizeErrors) {
      const errIds = new Set(Object.keys(state.errors || {}));
      const errs = U.shuffle(list.filter((q) => errIds.has(String(q.id))));
      const rest = U.shuffle(list.filter((q) => !errIds.has(String(q.id))));
      return errs.concat(rest);
    }
    return U.shuffle(list);
  }

  function updateExamAvailability() {
    const info = U.$('#examAvailInfo');
    if (!info) return;
    const pool = getFilteredExamPool();
    const n = Math.min(examLen, pool.length);
    const estMin = examCustom.paceSec > 0 ? Math.round((n * examCustom.paceSec) / 60) : 0;
    info.textContent = `${pool.length} questões disponíveis • Simulado: ${n} questões${estMin ? ` (~${estMin} min)` : ' (sem limite)'}`;
    const startBtn = U.$('#btnStartExam');
    if (startBtn) startBtn.disabled = pool.length === 0;
  }

  function saveExamSession() {
    if (!exam || !Array.isArray(exam.questions) || !exam.questions.length) return;
    if (typeof S.saveExamSession === 'function') {
      S.saveExamSession(exam);
    } else {
      try {
        localStorage.setItem('arena_exam_session_v1', JSON.stringify({
          qIds: exam.questions.map((q) => String(q.id)),
          optOrders: exam.optOrders || {},
          answers: exam.answers || {},
          flags: Array.isArray(exam.flags) ? exam.flags.map(String) : [],
          cur: Math.max(0, Math.floor(Number(exam.cur) || 0)),
          remainSec: Math.max(0, Math.floor(Number(exam.remainSec) || 0)),
          totalSec: Math.max(0, Math.floor(Number(exam.totalSec) || 0)),
          elapsedSec: Math.max(0, Math.floor(Number(exam.elapsedSec) || 0)),
          paceTargetSec: Math.max(0, Math.floor(Number(exam.paceTargetSec) || 0)),
          filters: exam.filters || {},
          savedAt: Date.now()
        }));
      } catch (_) { /* noop */ }
    }
  }

  function loadExamSessionRaw() {
    if (typeof S.loadExamSession === 'function') return S.loadExamSession();
    try {
      const raw = localStorage.getItem('arena_exam_session_v1');
      if (!raw) return null;
      const p = JSON.parse(raw);
      return (p && Array.isArray(p.qIds) && p.qIds.length) ? p : null;
    } catch (_) {
      return null;
    }
  }

  function clearExamSession() {
    if (typeof S.clearExamSession === 'function') S.clearExamSession();
    else try { localStorage.removeItem('arena_exam_session_v1'); } catch (_) { /* noop */ }
  }

  function renderExamResumeBanner() {
    const setup = U.$('#examSetup');
    if (!setup) return;
    let banner = U.$('#examResumeBanner');
    const saved = loadExamSessionRaw();
    if (!saved || exam) {
      if (banner) banner.remove();
      return;
    }
    const answered = Object.keys(saved.answers || {}).length;
    const total = saved.qIds.length;
    const min = Math.floor((saved.remainSec || 0) / 60);
    const sec = (saved.remainSec || 0) % 60;
    const timeTxt = saved.totalSec > 0 ? `${min}:${String(sec).padStart(2, '0')} restantes` : 'Sem limite';

    if (!banner) {
      banner = document.createElement('div');
      banner.id = 'examResumeBanner';
      banner.className = 'exam-resume-banner';
      setup.insertBefore(banner, setup.firstChild);
    }
    banner.innerHTML = `
      <div>
        <strong>Simulado salvo em andamento (${answered}/${total} respondidas)</strong>
        <span>${timeTxt} • Retome de onde parou ou descarte para iniciar um novo.</span>
      </div>
      <div class="btn-row">
        <button type="button" class="btn btn-sm btn-teal" id="btnResumeExam">Retomar</button>
        <button type="button" class="btn btn-sm" id="btnDiscardExam">Descartar</button>
      </div>
    `;
    U.$('#btnResumeExam', banner)?.addEventListener('click', resumeSavedExam);
    U.$('#btnDiscardExam', banner)?.addEventListener('click', () => {
      clearExamSession();
      renderExamResumeBanner();
      U.toast('Simulado salvo descartado.');
    });
  }

  function resumeSavedExam() {
    const saved = loadExamSessionRaw();
    if (!saved) return;
    const byId = new Map((D.QUESTIONS || []).map((q) => [String(q.id), q]));
    const questions = saved.qIds.map((id) => byId.get(String(id))).filter(Boolean);
    if (!questions.length) {
      clearExamSession();
      renderExamResumeBanner();
      U.toast('As questões do simulado salvo não estão mais disponíveis.');
      return;
    }
    startExam({
      questions,
      optOrders: saved.optOrders || {},
      answers: saved.answers || {},
      flags: Array.isArray(saved.flags) ? saved.flags : [],
      cur: Math.min(questions.length - 1, Math.max(0, Number(saved.cur) || 0)),
      remainSec: Math.max(0, Number(saved.remainSec) || 0),
      totalSec: Math.max(0, Number(saved.totalSec) || 0),
      elapsedSec: Math.max(0, Number(saved.elapsedSec) || 0),
      paceTargetSec: Math.max(0, Number(saved.paceTargetSec) || 0),
      filters: saved.filters || {}
    });
    U.toast(`Simulado retomado (${Object.keys(exam.answers).length}/${exam.questions.length} respondidas).`);
  }

  function startNewExam() {
    const pool = getFilteredExamPool();
    if (!pool.length) {
      U.toast('Nenhuma questão disponível para os filtros selecionados.');
      return;
    }
    const questions = pool.slice(0, Math.min(examLen, pool.length));
    const orders = {};
    questions.forEach((q) => {
      const idxs = q.opts.map((_, i) => i);
      orders[q.id] = q.type === 'VF' ? idxs : U.shuffle(idxs.slice());
    });
    const totalSec = examCustom.paceSec === 0 ? 0 : questions.length * examCustom.paceSec;

    startExam({
      questions,
      optOrders: orders,
      answers: {},
      flags: [],
      cur: 0,
      remainSec: totalSec,
      totalSec,
      elapsedSec: 0,
      paceTargetSec: examCustom.paceSec,
      filters: {
        lessons: Array.from(examCustom.lessons),
        types: Array.from(examCustom.types),
        trapOnly: examCustom.trapOnly,
        favOnly: examCustom.favOnly,
        negOnly: examCustom.negOnly
      }
    });
  }

  function startExam(session) {
    exam = session;
    examEliminated = {};
    if (examTimerId) clearInterval(examTimerId);
    U.$('#examSetup')?.classList.add('hidden');
    U.$('#examResult')?.classList.add('hidden');
    U.$('#examActive')?.classList.remove('hidden');
    ensureRealExamActiveButton();
    ensureExamCardUI();
    if (examCustom.realMode) setRealExamMode(true);
    saveExamSession();
    renderExamResumeBanner();
    renderExamQuestion();

    examTimerId = setInterval(() => {
      if (!exam) { clearInterval(examTimerId); examTimerId = null; return; }
      exam.elapsedSec += 1;
      if (exam.totalSec > 0) {
        exam.remainSec = Math.max(0, exam.remainSec - 1);
        updateExamTimerDisplay();
        if (exam.remainSec === 0) {
          finishExam(true);
          return;
        }
      } else {
        updateExamTimerDisplay();
      }
      if (exam.elapsedSec % 10 === 0) saveExamSession();
    }, 1000);
  }

  function updateExamTimerDisplay() {
    const el = U.$('#examTimer');
    if (!el || !exam) return;
    if (exam.totalSec > 0) {
      const m = Math.floor(exam.remainSec / 60);
      const s = exam.remainSec % 60;
      el.textContent = `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
    } else {
      const m = Math.floor(exam.elapsedSec / 60);
      const s = exam.elapsedSec % 60;
      el.textContent = `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
    }
  }

  function ensureExamCardUI() {
    if (!U.$('#btnExamCardFab')) {
      const fab = document.createElement('button');
      fab.type = 'button';
      fab.id = 'btnExamCardFab';
      fab.className = 'exam-card-fab hidden';
      fab.innerHTML = '▦ Cartão <span id="examCardFabCount">0/0</span>';
      fab.addEventListener('click', openExamCardModal);
      document.body.appendChild(fab);
    }

    if (!U.$('#modalExamCard')) {
      const modal = document.createElement('div');
      modal.id = 'modalExamCard';
      modal.className = 'modal-backdrop hidden';
      modal.setAttribute('role', 'dialog');
      modal.setAttribute('aria-modal', 'true');
      modal.innerHTML = `
        <div class="modal-sheet" style="max-width:560px;">
          <div class="card-head">
            <div>
              <span class="kicker">Navegação Rápida</span>
              <h3>Cartão do Simulado</h3>
            </div>
            <button type="button" class="icon-btn" id="btnCloseExamCard" aria-label="Fechar">✕</button>
          </div>
          <div class="exam-card-stats" id="examCardStats"></div>
          <div class="exam-card-filters">
            <button type="button" class="chip-toggle active" data-ecard-filter="all">Todas</button>
            <button type="button" class="chip-toggle" data-ecard-filter="blank">Em branco</button>
            <button type="button" class="chip-toggle" data-ecard-filter="flagged">Marcadas 🚩</button>
          </div>
          <div class="exam-grid" id="examCardGrid"></div>
          <div class="btn-row" style="margin-top:12px;justify-content:flex-end;">
            <button type="button" class="btn btn-sm" id="btnExamCardClose2">Fechar</button>
          </div>
        </div>
      `;
      document.body.appendChild(modal);
      U.$('#btnCloseExamCard', modal)?.addEventListener('click', () => U.closeModal('#modalExamCard'));
      U.$('#btnExamCardClose2', modal)?.addEventListener('click', () => U.closeModal('#modalExamCard'));
      modal.addEventListener('click', (e) => { if (e.target === modal) U.closeModal('#modalExamCard'); });
      U.$$('[data-ecard-filter]', modal).forEach((btn) => {
        btn.addEventListener('click', () => {
          examCardFilter = btn.dataset.ecardFilter;
          U.$$('[data-ecard-filter]', modal).forEach((b) => b.classList.toggle('active', b === btn));
          renderExamCardGrid();
        });
      });
    }
  }

  function updateExamCardFab() {
    const fab = U.$('#btnExamCardFab');
    if (!fab) return;
    if (!exam) {
      fab.classList.add('hidden');
      return;
    }
    fab.classList.remove('hidden');
    const ansCount = Object.keys(exam.answers || {}).length;
    const cnt = U.$('#examCardFabCount', fab);
    if (cnt) cnt.textContent = `${ansCount}/${exam.questions.length}`;
  }

  function openExamCardModal() {
    if (!exam) return;
    ensureExamCardUI();
    renderExamCardGrid();
    U.openModal('#modalExamCard');
  }

  function renderExamCardGrid() {
    if (!exam) return;
    const total = exam.questions.length;
    const ansCount = Object.keys(exam.answers || {}).length;
    const flagCount = (exam.flags || []).length;
    const blankCount = Math.max(0, total - ansCount);

    const stats = U.$('#examCardStats');
    if (stats) {
      stats.innerHTML = `
        <span class="chip ok">Respondidas: ${ansCount}</span>
        <span class="chip">Em branco: ${blankCount}</span>
        <span class="chip gold">Marcadas: ${flagCount}</span>
      `;
    }

    const grid = U.$('#examCardGrid');
    if (!grid) return;
    const items = exam.questions.map((q, i) => {
      const answered = Array.isArray(exam.answers[q.id]) && exam.answers[q.id].length > 0;
      const flagged = (exam.flags || []).includes(q.id);
      return { i, q, answered, flagged };
    }).filter((x) => {
      if (examCardFilter === 'blank') return !x.answered;
      if (examCardFilter === 'flagged') return x.flagged;
      return true;
    });

    if (!items.length) {
      grid.innerHTML = `<p class="muted" style="grid-column:1/-1;font-size:0.86rem;">Nenhuma questão neste filtro.</p>`;
      return;
    }

    grid.innerHTML = items.map((x) => {
      const cls = ['exam-grid-btn'];
      if (x.answered) cls.push('is-answered');
      if (x.flagged) cls.push('is-flagged');
      if (x.i === exam.cur) cls.push('is-current');
      return `<button type="button" class="${cls.join(' ')}" data-ecard-idx="${x.i}">${x.i + 1}</button>`;
    }).join('');

    U.$$('[data-ecard-idx]', grid).forEach((btn) => {
      btn.addEventListener('click', () => {
        exam.cur = Number(btn.dataset.ecardIdx);
        saveExamSession();
        renderExamQuestion();
        U.closeModal('#modalExamCard');
      });
    });
  }

  function renderExamQuestion() {
    if (!exam) return;
    const box = U.$('#examCard');
    if (!box) return;
    const q = exam.questions[exam.cur];
    const order = exam.optOrders[q.id] || q.opts.map((_, i) => i);
    const picked = Array.isArray(exam.answers[q.id]) ? exam.answers[q.id] : [];
    const flagged = (exam.flags || []).includes(q.id);
    const neg = detectNegativeInfo(q);
    const stemHtml = neg.isNeg ? highlightNegativeHtml(q.q, neg.term) : U.escapeHtml(q.q);
    const letters = ['A', 'B', 'C', 'D', 'E'];

    updateExamTimerDisplay();
    updateExamCardFab();

    const dotsEl = U.$('#examDots');
    if (dotsEl) {
      dotsEl.classList.toggle('is-compact', exam.questions.length > 30);
      dotsEl.innerHTML = exam.questions.map((item, i) => {
        const cls = ['q-dot'];
        if (i === exam.cur) cls.push('is-current');
        if (Array.isArray(exam.answers[item.id]) && exam.answers[item.id].length) cls.push('is-done');
        if ((exam.flags || []).includes(item.id)) cls.push('is-flagged');
        return `<button type="button" class="${cls.join(' ')}" data-edot="${i}">${i + 1}</button>`;
      }).join('');
      U.$$('[data-edot]', dotsEl).forEach((b) => {
        b.addEventListener('click', () => {
          exam.cur = Number(b.dataset.edot);
          saveExamSession();
          renderExamQuestion();
        });
      });
    }

    const flagBtn = U.$('#btnExamFlag');
    if (flagBtn) flagBtn.textContent = flagged ? '🚩 Marcada' : '🏳 Marcar';

    box.innerHTML = `
      <div class="q-meta">
        <div class="chip-row">
          <span class="chip gold">${exam.cur + 1} / ${exam.questions.length}</span>
          <span class="chip">${U.escapeHtml(q.ch)}</span>
          ${neg.isNeg ? `<span class="chip bad">⊘ ${U.escapeHtml(neg.term)}</span>` : ''}
        </div>
        <button type="button" class="btn btn-sm" id="btnOpenCardInline">▦ Cartão</button>
      </div>
      <h3 class="q-stem readable">${stemHtml}</h3>
      <div class="opts-list">
        ${order.map((origIdx, dIdx) => {
          const isSel = picked.includes(origIdx);
          const lbl = q.type === 'VF' ? (origIdx === 0 ? 'V' : 'F') : (letters[dIdx] || dIdx + 1);
          return `
            <button type="button" class="opt-btn ${isSel ? 'is-selected' : ''}" data-eorig="${origIdx}">
              <span class="opt-key">${lbl}</span>
              <span class="opt-text">${U.escapeHtml(q.opts[origIdx])}</span>
            </button>
          `;
        }).join('')}
      </div>
      <div class="q-nav">
        <button type="button" class="btn btn-sm" id="btnExamPrev" ${exam.cur === 0 ? 'disabled' : ''}>← Anterior</button>
        <button type="button" class="btn btn-sm btn-danger" id="btnExamFinishInline">Entregar</button>
        <button type="button" class="btn btn-primary btn-sm" id="btnExamNext" ${exam.cur >= exam.questions.length - 1 ? 'disabled' : ''}>Próxima →</button>
      </div>
    `;

    U.$('#btnOpenCardInline', box)?.addEventListener('click', openExamCardModal);
    U.$('#btnExamPrev', box)?.addEventListener('click', () => {
      if (exam.cur > 0) { exam.cur -= 1; saveExamSession(); renderExamQuestion(); }
    });
    U.$('#btnExamNext', box)?.addEventListener('click', () => {
      if (exam.cur < exam.questions.length - 1) { exam.cur += 1; saveExamSession(); renderExamQuestion(); }
    });
    U.$('#btnExamFinishInline', box)?.addEventListener('click', async () => {
      const ok = await confirmDialog({
        title: 'Entregar simulado?',
        message: `Você respondeu ${Object.keys(exam.answers).length} de ${exam.questions.length} questões.`,
        confirmLabel: 'Entregar agora'
      });
      if (ok) finishExam(false);
    });
    U.$$('[data-eorig]', box).forEach((btn) => {
      btn.addEventListener('click', () => {
        const orig = Number(btn.dataset.eorig);
        if (q.type === 'MS') {
          const curArr = Array.isArray(exam.answers[q.id]) ? exam.answers[q.id].slice() : [];
          const i = curArr.indexOf(orig);
          if (i >= 0) curArr.splice(i, 1);
          else curArr.push(orig);
          if (curArr.length) exam.answers[q.id] = curArr;
          else delete exam.answers[q.id];
        } else {
          exam.answers[q.id] = [orig];
        }
        saveExamSession();
        renderExamQuestion();
      });
    });
  }

  function finishExam(autoSubmitted = false) {
    if (!exam) return;
    if (examTimerId) { clearInterval(examTimerId); examTimerId = null; }
    setRealExamMode(false);
    const curExam = exam;
    exam = null;
    clearExamSession();
    updateExamCardFab();
    renderExamResumeBanner();

    let hits = 0;
    const details = curExam.questions.map((q) => {
      const picked = (curExam.answers[q.id] || []).slice().sort((a, b) => a - b);
      const ans = (q.ans || []).slice().sort((a, b) => a - b);
      const ok = ans.length === picked.length && ans.every((v, i) => v === picked[i]);
      if (ok) hits += 1;
      else {
        if (!state.errors) state.errors = {};
        const prev = state.errors[q.id] || { count: 0, note: '' };
        state.errors[q.id] = { count: (prev.count || 0) + 1, last: new Date().toISOString(), note: prev.note || '' };
      }
      return { id: q.id, ch: q.ch, q: q.q, picked, ans, ok, exp: q.exp || '', opts: q.opts };
    });

    const total = curExam.questions.length;
    const grade = total ? Number(((hits / total) * 10).toFixed(1)) : 0;
    const entry = {
      id: `EX_${Date.now()}`,
      date: new Date().toISOString(),
      total,
      hits,
      grade,
      elapsedSec: curExam.elapsedSec,
      details
    };
    if (!Array.isArray(state.examHistory)) state.examHistory = [];
    state.examHistory.unshift(entry);
    state.totalAttempts += total;
    state.totalHits += hits;
    state.goalDone += total;
    state.xp += hits * 5;
    lastExamResult = entry;
    persist();

    U.$('#examActive')?.classList.add('hidden');
    U.$('#examResult')?.classList.remove('hidden');
    const resBox = U.$('#examResult');
    if (resBox) {
      resBox.innerHTML = `
        <div class="card">
          <div class="card-head">
            <div>
              <span class="kicker">${autoSubmitted ? 'Tempo esgotado' : 'Simulado concluído'}</span>
              <h3>Nota: ${grade.toFixed(1).replace('.', ',')} / 10,0</h3>
            </div>
            <span class="chip ${grade >= 7 ? 'ok' : 'warn'}">${hits}/${total} acertos</span>
          </div>
          <p class="muted" style="margin-bottom:12px;">Tempo total: ${Math.floor(curExam.elapsedSec / 60)}m ${curExam.elapsedSec % 60}s • +${hits * 5} XP</p>
          <div class="btn-row">
            <button type="button" class="btn btn-sm btn-primary" id="btnNewExamAfter">Novo simulado</button>
            <button type="button" class="btn btn-sm" id="btnReviewAfter">Revisar gabarito</button>
          </div>
        </div>
      `;
      U.$('#btnNewExamAfter', resBox)?.addEventListener('click', () => {
        U.$('#examResult')?.classList.add('hidden');
        U.$('#examSetup')?.classList.remove('hidden');
        renderExamResumeBanner();
      });
      U.$('#btnReviewAfter', resBox)?.addEventListener('click', () => openExamReviewModal(entry));
    }
    renderEvolutionAndHeatmap();
  }

  function openExamReviewModal(entry) {
    reviewExamData = entry;
    let modal = U.$('#modalExamReview');
    if (!modal) {
      modal = document.createElement('div');
      modal.id = 'modalExamReview';
      modal.className = 'modal-backdrop hidden';
      modal.innerHTML = `
        <div class="modal-sheet" style="max-width:680px;">
          <div class="card-head">
            <div><span class="kicker">Gabarito</span><h3 id="revExamTitle">Revisão do Simulado</h3></div>
            <button type="button" class="icon-btn" id="btnCloseRevExam" aria-label="Fechar">✕</button>
          </div>
          <div id="revExamBody" style="max-height:65vh;overflow-y:auto;"></div>
        </div>
      `;
      document.body.appendChild(modal);
      U.$('#btnCloseRevExam', modal)?.addEventListener('click', () => U.closeModal('#modalExamReview'));
      modal.addEventListener('click', (e) => { if (e.target === modal) U.closeModal('#modalExamReview'); });
    }
    const body = U.$('#revExamBody', modal);
    if (body) {
      body.innerHTML = (entry.details || []).map((d, i) => `
        <div class="study-block" style="border-color:${d.ok ? 'var(--ok-border)' : 'var(--bad-border)'};margin-bottom:8px;">
          <strong>${i + 1}. ${d.ok ? '✓' : '✕'} ${U.escapeHtml(d.q)}</strong>
          <p class="muted" style="font-size:0.82rem;margin-top:4px;">Gabarito: ${U.escapeHtml((d.ans || []).map((idx) => (d.opts || [])[idx]).join(' / '))}</p>
          ${d.exp ? `<p style="font-size:0.82rem;margin-top:4px;">${U.escapeHtml(d.exp)}</p>` : ''}
        </div>
      `).join('');
    }
    U.openModal('#modalExamReview');
  }

  // ==================== ABA REVISÃO, ERROS, PLANO & BACKUP ====================
  function renderReview() {
    const box = U.$('#reviewSummary');
    if (!box) return;
    const due = (D.FLASHCARDS || []).length;
    box.innerHTML = `<p class="muted">Você possui <strong>${Object.keys(state.errors || {}).length}</strong> erro(s) ativo(s), <strong>${(state.favorites || []).length}</strong> favorita(s) e <strong>${due}</strong> flashcards disponíveis.</p>`;
  }

  function renderErrors() {
    const box = U.$('#errorsList');
    if (!box) return;
    const ids = Object.keys(state.errors || {});
    if (!ids.length) {
      box.innerHTML = `<div class="empty-state"><p>🎉 Nenhum erro ativo! Continue assim.</p></div>`;
      return;
    }
    box.innerHTML = ids.map((id) => {
      const q = (D.QUESTIONS || []).find((x) => String(x.id) === String(id));
      const meta = state.errors[id] || {};
      if (!q) return '';
      return `
        <div class="study-block" style="margin-bottom:8px;">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">
            <span class="chip bad">${U.escapeHtml(q.ch)} • ${meta.count || 1}x erro</span>
            <button type="button" class="btn btn-sm" data-clear-err="${U.escapeHtml(id)}">Marcar revisada</button>
          </div>
          <p style="margin-top:6px;font-weight:600;">${U.escapeHtml(q.q)}</p>
        </div>
      `;
    }).join('');
    U.$$('[data-clear-err]', box).forEach((btn) => {
      btn.addEventListener('click', () => {
        delete state.errors[btn.dataset.clearErr];
        state.recoveredErrors = (state.recoveredErrors || 0) + 1;
        persist();
        renderErrors();
      });
    });
  }

  function renderPlano() {
    const histBox = U.$('#examHistory');
    if (histBox) {
      const hist = Array.isArray(state.examHistory) ? state.examHistory : [];
      if (!hist.length) {
        histBox.innerHTML = `<p class="muted" style="font-size:0.86rem;">Nenhum simulado concluído ainda.</p>`;
      } else {
        histBox.innerHTML = hist.slice(0, 10).map((h, i) => `
          <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;padding:8px 0;border-bottom:1px solid var(--border);">
            <div>
              <strong>Nota ${Number(h.grade).toFixed(1).replace('.', ',')}</strong>
              <span class="muted" style="font-size:0.8rem;margin-left:6px;">${h.hits}/${h.total} • ${U.formatDateBR(h.date)}</span>
            </div>
            <button type="button" class="btn btn-sm" data-rev-idx="${i}">Ver</button>
          </div>
        `).join('');
        U.$$('[data-rev-idx]', histBox).forEach((btn) => {
          btn.addEventListener('click', () => {
            const h = hist[Number(btn.dataset.revIdx)];
            if (h) openExamReviewModal(h);
          });
        });
      }
    }
    renderBackupStatus();
  }

  function renderBackupStatus() {
    const el = U.$('#backupStatus');
    if (!el) return;
    if (!state.lastBackupAt) {
      el.textContent = 'Último backup: nunca';
      return;
    }
    const diffDays = Math.floor((Date.now() - new Date(state.lastBackupAt).getTime()) / 86400000);
    el.textContent = diffDays <= 0 ? 'Último backup: hoje' : `Último backup: há ${diffDays} dia${diffDays === 1 ? '' : 's'}`;
  }

  function updateDiagnostics() {
    const el = U.$('#diagInfo');
    if (!el) return;
    el.textContent = `Questões: ${(D.QUESTIONS || []).length} • Lições: ${(D.LESSONS || []).length} • Erros: ${Object.keys(state.errors || {}).length} • Favoritas: ${(state.favorites || []).length}`;
  }

  function exportBackup() {
    state.lastBackupAt = new Date().toISOString();
    safeSave();
    renderBackupStatus();
    const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `arena-do-altar-backup-${U.todayKey()}.json`;
    a.click();
    URL.revokeObjectURL(url);
    U.toast('Backup exportado!');
  }

  function importBackup(file) {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result || '{}'));
        if (!parsed || typeof parsed !== 'object') throw new Error('Inválido');
        state = { ...S.defaultState(), ...parsed };
        persist();
        renderStudy();
        rebuildMcQueue(true);
        renderPlano();
        renderEvolutionAndHeatmap();
        U.toast('Backup importado com sucesso!');
      } catch (_) {
        U.toast('Arquivo de backup inválido.');
      }
    };
    reader.readAsText(file);
  }

  // ==================== ATALHOS DE TECLADO & PWA ====================
  function bindKeyboardShortcuts() {
    document.addEventListener('keydown', (e) => {
      const tag = (e.target && e.target.tagName) ? e.target.tagName.toLowerCase() : '';
      const typing = tag === 'input' || tag === 'textarea' || tag === 'select';

      if (e.key === 'Escape') {
        const duelModal = U.$('#modalDuel');
        if (duelModal && !duelModal.classList.contains('hidden')) {
          closeDuelModal();
          return;
        }
        const examCardModal = U.$('#modalExamCard');
        if (examCardModal && !examCardModal.classList.contains('hidden')) {
          U.closeModal('#modalExamCard');
          return;
        }
        if (realExamActive) {
          setRealExamMode(false);
          return;
        }
        return;
      }

      if (typing || !isQuizMcVisible()) return;
      const q = mcQueue[mcIdx];
      if (!q) return;

      const lower = e.key.toLowerCase();
      if (lower === 'f') {
        toggleFavorite(q.id);
        renderMcQuestion();
        return;
      }
      if (e.key === 'ArrowRight' || (e.key === 'Enter' && mcAnsweredMap[q.id])) {
        if (mcIdx < mcQueue.length - 1) { mcIdx += 1; renderMcQuestion(); }
        return;
      }
      if (e.key === 'ArrowLeft') {
        if (mcIdx > 0) { mcIdx -= 1; renderMcQuestion(); }
        return;
      }
      if (!mcAnsweredMap[q.id]) {
        const order = getOptionOrder(q);
        const keyMap = { '1': 0, '2': 1, '3': 2, '4': 3, '5': 4, a: 0, b: 1, c: 2, d: 3, e: 4 };
        if (q.type === 'VF' && (lower === 'v' || lower === 'f')) {
          const orig = lower === 'v' ? 0 : 1;
          submitMcAnswer(q, [orig]);
        } else if (Object.prototype.hasOwnProperty.call(keyMap, lower)) {
          const pos = keyMap[lower];
          if (pos < order.length && q.type !== 'MS') {
            submitMcAnswer(q, [order[pos]]);
          }
        }
      }
    });
  }

  function registerPwa() {
    if ('serviceWorker' in navigator && location.protocol.startsWith('http')) {
      navigator.serviceWorker.register('./sw.js').then((reg) => {
        swRegistration = reg;
      }).catch(() => { /* noop */ });
    }
    window.addEventListener('beforeinstallprompt', (e) => {
      e.preventDefault();
      deferredInstallPrompt = e;
      U.$('#btnInstall')?.classList.remove('hidden');
    });
  }

  // ==================== EVENTOS & BOOT ====================
  function bindEvents() {
    U.$$('.nav-btn').forEach((b) => b.addEventListener('click', () => switchTab(b.dataset.tab)));
    U.$$('[data-qmode]').forEach((b) => b.addEventListener('click', () => switchQuizMode(b.dataset.qmode)));

    U.$('#btnTheme')?.addEventListener('click', cycleTheme);
    U.$$('#themePicker .theme-opt').forEach((btn) => {
      btn.addEventListener('click', () => setTheme(btn.dataset.themeChoice, true, true));
    });
    U.$('#btnFont')?.addEventListener('click', () => {
      const order = ['sm', 'md', 'lg'];
      const cur = order.indexOf(state.prefs.fontScale || 'md');
      state.prefs.fontScale = order[(cur + 1) % order.length];
      applyPrefs();
      safeSave();
    });
    U.$('#btnSound')?.addEventListener('click', () => {
      state.prefs.sound = !state.prefs.sound;
      applyPrefs();
      safeSave();
    });
    U.$('#prefGoal')?.addEventListener('change', (e) => {
      state.prefs.dailyGoal = Math.max(1, Math.min(200, Number(e.target.value) || 10));
      persist();
    });

    U.$('#globalSearch')?.addEventListener('input', runGlobalSearch);
    U.$('#quizFilter')?.addEventListener('change', () => {
      rebuildMcQueue(true);
      rebuildShortQueue(true);
    });
    U.$('#quizTypeFilter')?.addEventListener('change', () => rebuildMcQueue(true));

    U.$('#btnTrapOnly')?.addEventListener('click', () => {
      trapOnly = !trapOnly;
      if (trapOnly) {
        practiceErrorsOnly = false;
        favOnly = false;
        guessOnly = false;
        negativeOnly = false;
        finalSprintActive = false;
        syncFavFilterButton();
        syncNegativeFilterButton();
        syncGuessFilterButton();
      }
      syncTrapButton();
      rebuildMcQueue(true);
    });

    U.$('#btnPracticeErrors')?.addEventListener('click', () => {
      practiceErrorsOnly = !practiceErrorsOnly;
      if (practiceErrorsOnly) {
        trapOnly = false;
        favOnly = false;
        guessOnly = false;
        negativeOnly = false;
        finalSprintActive = false;
        syncTrapButton();
        syncFavFilterButton();
        syncNegativeFilterButton();
        syncGuessFilterButton();
      }
      rebuildMcQueue(true);
    });

    U.$$('[data-exam-len]').forEach((btn) => {
      btn.addEventListener('click', () => {
        examLen = Number(btn.dataset.examLen) || 10;
        U.$$('[data-exam-len]').forEach((b) => b.classList.toggle('active', b === btn));
        updateExamAvailability();
      });
    });

    U.$('#btnStartExam')?.addEventListener('click', startNewExam);
    U.$('#btnExamFlag')?.addEventListener('click', () => {
      if (!exam) return;
      const q = exam.questions[exam.cur];
      if (!Array.isArray(exam.flags)) exam.flags = [];
      const i = exam.flags.indexOf(q.id);
      if (i >= 0) exam.flags.splice(i, 1);
      else exam.flags.push(q.id);
      saveExamSession();
      renderExamQuestion();
    });
    U.$('#btnExitRealExam')?.addEventListener('click', () => setRealExamMode(false));

    U.$('#btnExport')?.addEventListener('click', exportBackup);
    U.$('#importFile')?.addEventListener('change', (e) => importBackup(e.target.files?.[0]));
    U.$('#btnReset')?.addEventListener('click', async () => {
      const ok = await confirmDialog({
        title: 'Resetar progresso?',
        message: 'Isso apagará XP, erros, favoritos e histórico local.',
        confirmLabel: 'Resetar tudo',
        danger: true
      });
      if (!ok) return;
      state = S.defaultState();
      clearExamSession();
      persist();
      renderStudy();
      rebuildMcQueue(true);
      renderPlano();
      renderEvolutionAndHeatmap();
      U.toast('Progresso zerado.');
    });

    U.$('#btnInstall')?.addEventListener('click', async () => {
      if (!deferredInstallPrompt) return;
      deferredInstallPrompt.prompt();
      await deferredInstallPrompt.userChoice;
      deferredInstallPrompt = null;
      U.$('#btnInstall')?.classList.add('hidden');
    });

    U.$('#btnCloseLesson')?.addEventListener('click', () => U.closeModal('#modalLesson'));
    U.$('#modalLesson')?.addEventListener('click', (e) => {
      if (e.target === e.currentTarget) U.closeModal('#modalLesson');
    });

    document.addEventListener('visibilitychange', () => {
      if (document.visibilityState === 'hidden') {
        stopQuestionTimer();
        if (exam) saveExamSession();
        safeSave();
      }
    });

    bindKeyboardShortcuts();
  }

  function boot() {
    ensureV3Styles();
    syncInitialTheme();
    ensureToday();
    applyPrefs();
    populateFilters();
    ensureFilterBarButtons();
    ensureExamSizeButtons();
    renderHeaderKPIs();
    updateCountdown();
    renderStudy();
    rebuildMcQueue(true);
    rebuildShortQueue(true);
    rebuildFlashQueue(true);
    renderGames();
    renderPlano();
    renderEvolutionAndHeatmap();
    updateExamAvailability();
    renderExamResumeBanner();
    updateDiagnostics();
    bindEvents();
    registerPwa();
    loadEditionConfigAndBanks();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})();
