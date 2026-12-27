/* =====================================================================
 * Arena do Altar v2.9 — Controlador Principal (100% Offline-First)
 *  - Favoritas / Dúvidas com filtro dedicado (#btnFavFilter + ★ no Quiz/Gabarito)
 *  - Diagnóstico offline estruturado no feedback (Sua escolha × Correta, pegadinha, Lição XX, suporte a wrongReasons)
 *  - Alerta de ritmo e tempo médio por questão (Quiz & Simulado)
 *  - Atalhos de teclado no desktop (1–4 / A–D, V/F, Enter, Espaço, ←/→, F)
 *  - Simulado personalizado por Lição, Tipo, Pegadinhas, Favoritas, Erros e Ritmo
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
 *  - NOVO v2.8:
 *    (3+) Duelo Relâmpago em destaque no topo de Jogos + atalhos em Estudo/Quiz +
 *         barra de tempo animada, Combo/bônus, feedback curto e resumo final.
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
    },
    {
      id: 'cf_mal_nome',
      tag: 'Etimologia (L03)',
      aTitle: 'Malakhyah',
      aDesc: 'Forma longa com o nome divino (Yah): significa “Mensageiro de Jeová / do Senhor”.',
      bTitle: 'Maleachy',
      bDesc: 'Forma curta usada no título do livro (Ml 1.1): significa “Meu mensageiro”.',
      tip: 'Na banca: “Meu mensageiro” = Maleachy; “Mensageiro de Jeová” = Malakhyah.',
      quizQ: 'Qual termo hebraico significa especificamente “Meu mensageiro”?',
      quizAns: 'B'
    },
    {
      id: 'cf_num_lv',
      tag: 'Números de Levítico',
      aTitle: '56× em Levítico',
      aDesc: 'Frequência da expressão “Disse o Senhor a Moisés” (ou equivalente), reforçando a autoridade divina.',
      bTitle: '73× em Levítico',
      bDesc: 'Frequência da palavra “santo” / santidade no livro, tema central de Levítico.',
      tip: 'Não troque: 56× é a fala direta de Deus a Moisés; 73× é a palavra “santo”.',
      quizQ: 'Qual número corresponde às ocorrências da palavra “santo” em Levítico?',
      quizAns: 'B'
    },
    {
      id: 'cf_ml_prom',
      tag: 'Malaquias 3 (L03)',
      aTitle: 'Ml 3.10 — Multiplicação',
      aDesc: '“Abrir as janelas do céu” e derramar bênção sem medida.',
      bTitle: 'Ml 3.11 — Proteção',
      bDesc: '“Repreender o devorador” para não consumir o fruto da terra.',
      tip: 'Sequência da lição: 3.10 = Multiplicação; 3.11 = Proteção; 3.12 = Prosperidade material (“terra deleitosa”).',
      quizQ: 'Em qual versículo está a promessa de proteção contra o “devorador”?',
      quizAns: 'B'
    },
    {
      id: 'cf_aut_lv',
      tag: 'Autores Citados (L01)',
      aTitle: 'Champlin (2001)',
      aDesc: 'Define a carta aos Hebreus como o “comentário de Levítico” no Novo Testamento.',
      bTitle: 'Elissen (1993, p. 41)',
      bDesc: 'Compara Levítico 19 ao “Sermão do Monte” do Antigo Testamento.',
      tip: 'Champlin → Hebreus / comentário; Elissen → Lv 19 / Sermão do Monte.',
      quizQ: 'Qual autor citado na apostila chama Levítico 19 de “Sermão do Monte” do AT?',
      quizAns: 'B'
    }
    ,
    {
      id: 'cf_ml_prot_prosp',
      tag: 'Malaquias 3 (2027)',
      aTitle: 'Ml 3.11 — Proteção',
      aDesc: 'Promessa de repreender o devorador para que não consuma o fruto da terra.',
      bTitle: 'Ml 3.12 — Prosperidade',
      bDesc: '“Todas as nações vos chamarão bem-aventurados; porque vós sereis uma terra deleitosa”.',
      tip: 'Sequência de bênçãos: 3.10 = multiplicação; 3.11 = proteção; 3.12 = prosperidade.',
      quizQ: 'Qual versículo de Malaquias 3 traz a promessa de que as nações chamarão o povo de bem-aventurado (“terra deleitosa”)?',
      quizAns: 'B'
    },
    {
      id: 'cf_cit_nt_num',
      tag: 'Estatísticas de Levítico (2027)',
      aTitle: '≈40 citações no NT',
      aDesc: 'Quantidade aproximada de referências/citações diretas de Levítico no Novo Testamento.',
      bTitle: '56× / 73× em Levítico',
      bDesc: '56× “Disse o Senhor” e 73× a palavra “santo” dentro do próprio livro de Levítico.',
      tip: 'Não confunda: ≈40 são citações no NT; 56× e 73× são contagens internas de Levítico.',
      quizQ: 'Qual número corresponde aproximadamente às citações de Levítico no Novo Testamento?',
      quizAns: 'A'
    },
    {
      id: 'cf_ag_zac_es_ne',
      tag: 'Pós-Exílio (2027)',
      aTitle: 'Ageu e Zacarias',
      aDesc: 'Livros proféticos contemporâneos ao retorno do exílio e à reconstrução do templo.',
      bTitle: 'Esdras e Neemias',
      bDesc: 'Livros históricos pós-exílicos que narram a restauração do templo, dos muros e da comunidade.',
      tip: 'Na banca: Ageu e Zacarias = profetas; Esdras e Neemias = livros históricos.',
      quizQ: 'Qual dupla pertence aos livros proféticos (e não históricos) do período pós-exílico?',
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
    finalSprintActive = true;
    syncTrapButton();
    syncFavFilterButton();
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
          <text x="${padL - 6}" y="${y + 4}" text-anchor="end" font-size="10" fill="var(--text-muted)">${val}</text>
        `;
      }).join('');

      const dots = pts.map((p) => `
        <circle cx="${p.x.toFixed(1)}" cy="${p.y.toFixed(1)}" r="4" fill="var(--gold)" stroke="var(--bg)" stroke-width="1.5"/>
        <text x="${p.x.toFixed(1)}" y="${Math.max(10, p.y - 8).toFixed(1)}" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--text)">${p.g.toFixed(1).replace('.', ',')}</text>
        <text x="${p.x.toFixed(1)}" y="${H - 6}" text-anchor="middle" font-size="9" fill="var(--text-muted)">${p.lbl}</text>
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
          <div style="display:flex;align-items:center;gap:4px;font-size:0.72rem;color:var(--text-muted);">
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
    if (state.answerTimes.length > 200) state.answerTimes = state.answerTimes.slice(0, 200);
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
        lessons: [], schedule: [], quizFirst: [], dailyDate: today,
        pairRounds: [], chronoRounds: [], shortPaid: [], flashPaid: []
      };
    } else if (state.claimed.dailyDate !== today) {
      state.claimed.dailyDate = today;
      state.claimed.pairRounds = [];
      state.claimed.chronoRounds = [];
      state.claimed.shortPaid = [];
      state.claimed.flashPaid = [];
    } else if (!Array.isArray(state.claimed.flashPaid)) {
      state.claimed.flashPaid = [];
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

  function formatQuestionWithNegHighlight(text) {
    const safe = U.escapeHtml(String(text || ''));
    return safe.replace(
      /(^|[\s([{"'“‘])(INCORRET[AO]S?|EXCETO|FALS[AO]S?|ERRAD[AO]S?|N[ÃA]O\s+(?:[ÉE]|CORRESPONDE|FAZ|EST[ÁA]|PERTENCE|ERA|FOI|PODE|DEVE|SE\s+APLICA)|N[ÃA]O)(?=$|[\s.,;:!?)\]}"'”’])/gi,
      '$1<mark class="neg-alert" style="background:var(--bad-bg, #ffe4e6);color:var(--bad, #9f1239);border:1px solid var(--bad-border, #fda4af);border-radius:4px;padding:0 4px;font-weight:800;">$2</mark>'
    );
  }

  // ==================== FAVORITAS / DÚVIDAS ====================
  function isFavorite(qid) {
    return typeof S.isFavorite === 'function'
      ? S.isFavorite(state, qid)
      : (Array.isArray(state.favorites) && state.favorites.includes(String(qid)));
  }

  function toggleFavorite(qid) {
    if (!qid) return false;
    const added = typeof S.toggleFavorite === 'function'
      ? S.toggleFavorite(state, qid)
      : (() => {
          const id = String(qid);
          if (!Array.isArray(state.favorites)) state.favorites = [];
          const i = state.favorites.indexOf(id);
          if (i === -1) { state.favorites.push(id); return true; }
          state.favorites.splice(i, 1);
          return false;
        })();
    safeSave();
    syncFavFilterButton();
    if (isQuizMcVisible()) renderMC();
    updateExamAvailability();
    window.ALTAR_HOJE?.render?.();
    U.toast(added ? '★ Adicionada às Favoritas / Dúvidas' : 'Removida das Favoritas');
    return added;
  }

  function syncFavFilterButton() {
    const btn = U.$('#btnFavFilter');
    if (!btn) return;
    const count = Array.isArray(state.favorites) ? state.favorites.length : 0;
    btn.classList.toggle('is-active', favOnly);
    btn.setAttribute('aria-pressed', favOnly ? 'true' : 'false');
    btn.textContent = count > 0 ? `★ Favoritas (${count})` : '★ Favoritas';
  }

  function setFavMode(on, silent = false) {
    favOnly = Boolean(on);
    if (favOnly) { practiceErrorsOnly = false; guessOnly = false; finalSprintActive = false; }
    syncFavFilterButton();
    syncGuessFilterButton();
    rebuildMcQueue(false);
    if (!silent) {
      if (favOnly) {
        U.toast(mcQueue.length
          ? `Favoritas: ${mcQueue.length} questão${mcQueue.length === 1 ? '' : 'ões'}`
          : 'Nenhuma favorita para este filtro.');
      } else {
        U.toast('Mostrando todas as questões.');
      }
    }
  }

  // ==================== FILTRO ? CHUTES (MAPA DE CONFIANÇA) ====================
  function ensureGuessFilterButton() {
    const favBtn = U.$('#btnFavFilter');
    if (!favBtn || !favBtn.parentElement || U.$('#btnGuessFilter')) return;
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.id = 'btnGuessFilter';
    btn.className = 'btn btn-sm';
    btn.setAttribute('aria-pressed', 'false');
    btn.title = 'Filtrar questões que você acertou no chute';
    btn.addEventListener('click', () => setGuessMode(!guessOnly));
    favBtn.parentElement.insertBefore(btn, favBtn.nextSibling);
    syncGuessFilterButton();
  }

  function syncGuessFilterButton() {
    const btn = U.$('#btnGuessFilter');
    if (!btn) return;
    const count = getGuessIds().length;
    btn.classList.toggle('is-active', guessOnly);
    btn.classList.toggle('btn-teal', guessOnly);
    btn.setAttribute('aria-pressed', guessOnly ? 'true' : 'false');
    btn.textContent = count > 0 ? `? Chutes (${count})` : '? Chutes';
  }

  function setGuessMode(on, silent = false) {
    guessOnly = Boolean(on);
    if (guessOnly) { practiceErrorsOnly = false; favOnly = false; finalSprintActive = false; }
    syncGuessFilterButton();
    syncFavFilterButton();
    rebuildMcQueue(false);
    if (!silent) {
      if (guessOnly) {
        U.toast(mcQueue.length
          ? `Revisão de chutes: ${mcQueue.length} questão${mcQueue.length === 1 ? '' : 'ões'}`
          : 'Nenhum chute salvo ainda. Ao acertar no Quiz, toque em "Chutei".');
      } else {
        U.toast('Mostrando todas as questões.');
      }
    }
  }

  function syncTrapButton() {
    const btn = U.$('#exTrapBtn');
    if (!btn) return;
    btn.classList.toggle('is-active', trapOnly);
    btn.setAttribute('aria-pressed', trapOnly ? 'true' : 'false');
  }

  function setTrapMode(on, silent = false) {
    trapOnly = Boolean(on);
    if (trapOnly) { practiceErrorsOnly = false; finalSprintActive = false; }
    syncTrapButton();
    rebuildMcQueue(false);
    if (!silent) {
      if (trapOnly) {
        U.toast(mcQueue.length
          ? `Só Pegadinhas: ${mcQueue.length} questão${mcQueue.length === 1 ? '' : 'ões'}`
          : 'Nenhuma pegadinha encontrada para este filtro.');
      } else {
        U.toast('Mostrando todas as questões.');
      }
    }
  }

  function syncResetQueueButton() {
    const nextBtn = U.$('#btnNextQ');
    if (!nextBtn || !nextBtn.parentElement) return;
    let btn = U.$('#btnResetMcQueue');
    if (!btn) {
      btn = document.createElement('button');
      btn.type = 'button';
      btn.id = 'btnResetMcQueue';
      btn.className = 'btn btn-sm';
      btn.style.marginLeft = 'auto';
      btn.addEventListener('click', resetCurrentMcQueue);
      nextBtn.parentElement.appendChild(btn);
    }
    const hasProgress = mcQueue.some((item) =>
      Boolean(mcAnsweredMap[item.id]) || (mcEliminated[item.id] && mcEliminated[item.id].size > 0)
    );
    btn.textContent = finalSprintActive
      ? 'Sair da Reta Final'
      : trapOnly ? 'Zerar pegadinhas' : favOnly ? 'Zerar favoritas' : guessOnly ? 'Zerar chutes' : 'Zerar respostas';
    btn.classList.toggle('hidden', !hasProgress && !finalSprintActive);
  }

  function resetCurrentMcQueue() {
    if (finalSprintActive) {
      finalSprintActive = false;
      rebuildMcQueue(false);
      U.toast('Saiu do Modo Reta Final.');
      return;
    }
    if (!mcQueue.length) return;
    mcQueue.forEach((item) => {
      delete mcAnsweredMap[item.id];
      delete mcEliminated[item.id];
    });
    const savedIdx = mcIdx;
    mcPendingMS.clear();
    qTimerQid = null;
    qElapsedSec = 0;
    mcIdx = Math.max(0, Math.min(mcQueue.length - 1, savedIdx));
    renderMC();
    U.toast(trapOnly ? 'Pegadinhas zeradas!' : favOnly ? 'Favoritas zeradas!' : guessOnly ? 'Fila de chutes zerada!' : 'Respostas zeradas!');
  }

  function formatQuizFlashFront(q) {
    if (!q) return '';
    if ((q.type === 'ME' || q.type === 'MS') && Array.isArray(q.opts) && q.opts.length) {
      const letters = ['A', 'B', 'C', 'D', 'E'];
      const lines = q.opts.map((opt, i) => `${letters[i] || i + 1}) ${opt}`);
      return `${q.q}\n\n${lines.join('\n')}`;
    }
    return q.q;
  }

  function formatQuizFlashBack(q) {
    const ansText = (q.ans || []).map((i) => q.opts[i]).filter(Boolean).join(' / ').trim();
    const expText = String(q.exp || '').trim();
    if (!expText) return ansText;
    if (!ansText) return expText;
    if (q.type === 'VF') {
      const escaped = ansText.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      const re = new RegExp(`^${escaped}(?=[\\s!.:;—–\\-,]|$)`, 'i');
      if (re.test(expText)) return expText;
    }
    return `${ansText} — ${expText}`;
  }

  // ==================== TEMA, FONTE & PREFERÊNCIAS ====================
  function applyPrefs() {
    const html = document.documentElement;
    const body = document.body;
    const theme = getValidTheme(state.prefs.theme);
    const themeObj = THEMES.find((t) => t.id === theme) || THEMES[0];
    const font = state.prefs.font === 'serif' ? 'serif' : 'sans';
    const scale = Math.min(1.25, Math.max(0.85, Number(state.prefs.fontScale) || 1));

    state.prefs.theme = theme;
    html.setAttribute('data-theme', theme);
    body.setAttribute('data-theme', theme);
    html.setAttribute('data-font', font);
    body.setAttribute('data-font', font);
    html.style.setProperty('--font-scale', String(scale));

    const metaTheme = U.$('#metaThemeColor');
    if (metaTheme) metaTheme.setAttribute('content', themeObj.meta);

    const toggleBtn = U.$('#btnThemeToggle');
    if (toggleBtn) {
      toggleBtn.innerHTML = themeObj.icon;
      toggleBtn.setAttribute('aria-label', `Tema atual: ${themeObj.full}. Toque para trocar.`);
      toggleBtn.setAttribute('title', `Tema: ${themeObj.full} (toque para alternar)`);
    }

    U.$$('[data-hn-theme]').forEach((btn) => {
      btn.classList.toggle('is-active', btn.dataset.hnTheme === theme);
    });

    const themeSel = U.$('#themeSelect');
    if (themeSel && themeSel.value !== theme) themeSel.value = theme;
    const fontSel = U.$('#fontSelect');
    if (fontSel) fontSel.value = font;
    const goalSel = U.$('#dailyGoalSelect');
    if (goalSel) goalSel.value = String(state.prefs.dailyGoal || 10);
    const examDateEl = U.$('#examDateInput');
    if (examDateEl) examDateEl.value = state.prefs.examDate || '';
    const prefSound = U.$('#prefSound');
    if (prefSound) prefSound.checked = Boolean(state.prefs.sound);
    const prefVib = U.$('#prefVibrate');
    if (prefVib) prefVib.checked = Boolean(state.prefs.vibrate);
    const prefShuf = U.$('#prefShuffleOpts');
    if (prefShuf) prefShuf.checked = Boolean(state.prefs.shuffleOpts);
    const chkShuf = U.$('#chkShuffleOpts');
    if (chkShuf) chkShuf.checked = Boolean(state.prefs.shuffleOpts);

    updateCountdown();
  }

  function updateCountdown() {
    const pill = U.$('#countdownPill');
    if (!pill) return;
    const raw = state.prefs.examDate;
    const m = String(raw || '').match(/^(\d{4})-(\d{2})-(\d{2})$/);
    if (!m) {
      pill.textContent = '100% Offline • Local';
      return;
    }
    const targetDay = new Date(Number(m[1]), Number(m[2]) - 1, Number(m[3]));
    const now = new Date();
    const todayDay = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const diffDays = Math.round((targetDay.getTime() - todayDay.getTime()) / (1000 * 60 * 60 * 24));

    if (Number.isNaN(diffDays)) pill.textContent = '100% Offline • Local';
    else if (diffDays > 1) pill.textContent = `Faltam ${diffDays} dias p/ a prova`;
    else if (diffDays === 1) pill.textContent = 'Falta 1 dia p/ a prova!';
    else if (diffDays === 0) pill.textContent = 'Dia da Prova! Boa sorte!';
    else pill.textContent = 'Prova realizada';
  }

  // ==================== HEADER & KPIs ====================
  function renderHeaderKPIs() {
    ensureToday();
    const lvl = S.getLevelInfo(state.xp);
    const ready = S.getReadiness(state, D.LESSONS.length, D.SCHEDULE_ITEMS.length);
    const acc = state.totalAnswered > 0 ? Math.round((state.totalCorrect / state.totalAnswered) * 100) : 0;
    const goal = Math.max(1, Number(state.prefs.dailyGoal) || 10);
    const goalPct = Math.min(100, Math.round((state.goalDone / goal) * 100));

    const elLvl = U.$('#xpLevel');
    const elRank = U.$('#xpRank');
    const elLbl = U.$('#xpLabel');
    const elBar = U.$('#xpBar');
    const elWrap = U.$('#xpBarWrap');
    if (elLvl) elLvl.textContent = String(lvl.level);
    if (elRank) {
      elRank.textContent = lvl.isMax
        ? `${lvl.rank} — Nível máximo alcançado!`
        : `${lvl.rank} — Faltam ${lvl.nextIn} XP para Nível ${lvl.level + 1}`;
    }
    if (elLbl) elLbl.textContent = `${state.xp} XP • Prontidão ${ready}%`;
    if (elBar) elBar.style.width = `${lvl.pct}%`;
    if (elWrap) elWrap.setAttribute('aria-valuenow', String(lvl.pct));

    if (U.$('#kpiCorrect')) U.$('#kpiCorrect').textContent = String(state.totalCorrect);
    if (U.$('#kpiAcc')) U.$('#kpiAcc').textContent = `${acc}%`;
    if (U.$('#kpiStreak')) U.$('#kpiStreak').textContent = String(state.streak);
    if (U.$('#kpiGoal')) U.$('#kpiGoal').textContent = `${state.goalDone}/${goal}`;

    const goalFill = U.$('#kpiGoalBarFill');
    if (goalFill) {
      goalFill.style.width = `${goalPct}%`;
      goalFill.classList.toggle('is-done', state.goalDone >= goal);
    }

    const errCount = Object.keys(state.errors).length;
    const badge = U.$('#errBadge');
    if (badge) {
      badge.textContent = errCount > 99 ? '99+' : String(errCount);
      badge.classList.toggle('hidden', errCount === 0);
    }
    const readChip = U.$('#readCountChip');
    if (readChip) readChip.textContent = `${state.readLessons.length}/${D.LESSONS.length} lidas`;
    syncFavFilterButton();
    syncGuessFilterButton();
  }

  function renderBackupStatus() {
    const el = U.$('#backupStatus');
    if (!el) return;
    const days = typeof S.getDaysSinceBackup === 'function' ? S.getDaysSinceBackup(state) : null;
    const hasProgress = state.totalAnswered >= 10 || (state.readLessons || []).length >= 1;
    el.classList.remove('is-ok', 'is-warn');
    if (days === null) {
      el.textContent = hasProgress
        ? 'Nenhum backup feito ainda — vale baixar um .JSON ou copiar para não perder seu progresso.'
        : 'Nenhum backup feito ainda.';
      if (hasProgress) el.classList.add('is-warn');
    } else if (days === 0) {
      el.textContent = '✓ Último backup feito hoje.';
      el.classList.add('is-ok');
    } else if (days === 1) {
      el.textContent = '✓ Último backup feito ontem.';
      el.classList.add('is-ok');
    } else if (days >= 7) {
      el.textContent = `Último backup há ${days} dias — recomendado atualizar seu backup.`;
      el.classList.add('is-warn');
    } else {
      el.textContent = `✓ Último backup há ${days} dias (${U.formatDateBR(state.lastBackupAt)}).`;
      el.classList.add('is-ok');
    }
  }

  // ==================== BUSCA GLOBAL ====================
  function hideGlobalSearchResults() {
    const out = U.$('#globalSearchResults');
    if (!out) return;
    out.innerHTML = '';
    out.classList.add('hidden');
  }

  // ==================== NAVEGAÇÃO PRINCIPAL ====================
  function switchTab(tabId) {
    hideGlobalSearchResults();
    if (tabId !== 'prova' && realExamActive) setRealExamMode(false);
    U.$$('.nav-btn[data-tab]').forEach((btn) => {
      const active = btn.dataset.tab === tabId;
      btn.setAttribute('aria-selected', active ? 'true' : 'false');
    });
    ['estudo', 'quiz', 'jogo', 'prova', 'erros', 'plano'].forEach((name) => {
      const panel = U.$('#tab-' + name);
      if (panel) panel.classList.toggle('hidden', name !== tabId);
    });
    if (tabId === 'estudo') { ensureFinalSprintBanner(); ensureDuelQuickShortcuts(); ensureConfusionComparatorUI(); }
    if (tabId === 'erros') renderErrorsTab();
    if (tabId === 'plano') renderPlanoTab();
    if (tabId === 'prova') updateExamAvailability();
    if (tabId === 'jogo') { /* Duelo agora abre em overlay na tela inicial */ }
    else { pausePairsTimer(); stopDuelTimer(); }
    if (tabId === 'quiz') {
      ensureGuessFilterButton();
      ensureDuelQuickShortcuts();
      if (currentQuizMode === 'mc' && mcQueue.length) {
        const curQ = mcQueue[mcIdx];
        if (curQ) startQuestionTimer(curQ.id, Boolean(mcAnsweredMap[curQ.id]));
      }
    } else {
      stopQuestionTimer();
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function switchAtlas(paneId) {
    hideGlobalSearchResults();
    U.$$('.subrail [data-atlas]').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.atlas === paneId);
    });
    U.$$('.atlas-pane').forEach((pane) => {
      pane.classList.toggle('hidden', pane.id !== `atlas-${paneId}`);
    });
    if (paneId === 'estudos-aparte') {
      window.ALTAR_ESTUDOS_APARTE?.render?.();
    }
  }

  // ==================== ESTUDO: LIÇÕES, MAPA, TABELAS, BUSCA ====================
  function renderKeyNumbers() {
    const grid = U.$('#keyNumbersGrid');
    if (!grid) return;
    grid.innerHTML = D.KEY_NUMBERS.map((n) => `
      <div class="kpi">
        <span class="kpi-val gold" style="font-size:1.05rem;">${U.escapeHtml(n.val)}</span>
        <span class="kpi-lbl" style="font-size:0.68rem;text-transform:none;letter-spacing:0;">${U.escapeHtml(n.lbl)}</span>
      </div>
    `).join('');
  }

  function renderLessons() {
    const grid = U.$('#chaptersGrid');
    if (!grid) return;
    grid.innerHTML = D.LESSONS.map((l) => {
      const isRead = state.readLessons.includes(l.id);
      const hasNote = Boolean(getLessonNote(l.id).trim());
      return `
        <article class="lesson-card${isRead ? ' is-read' : ''}">
          <div class="quiz-head">
            <span class="lesson-num">Lição ${U.escapeHtml(l.numero)} • ${U.escapeHtml(l.livro)}</span>
            <span class="chip ${isRead ? 'ok' : 'teal'}">${isRead ? '✓ Lida' : U.escapeHtml(l.referencia)}</span>
          </div>
          <h3>${U.escapeHtml(l.titulo)}</h3>
          <p class="muted" style="font-size:0.87rem;">${U.escapeHtml(l.resumo)}</p>
          <p class="lesson-destaque">${U.escapeHtml(l.destaque)}</p>
          <div class="hebrew-inline">
            <strong>${U.escapeHtml(l.hebraico.termo)}</strong>
            ${l.hebraico.glifo ? `<span class="hebrew-glyph"> ${U.escapeHtml(l.hebraico.glifo)}</span>` : ''} — ${U.escapeHtml(l.hebraico.significado)}
          </div>
          ${hasNote ? `<span class="chip gold" style="align-self:flex-start;font-size:0.72rem;">✎ Com resumo salvo</span>` : ''}
          <div class="btn-row" style="margin-top:auto;padding-top:6px;">
            <button type="button" class="btn btn-primary btn-sm" data-open-lesson="${U.escapeHtml(l.id)}">Estudar lição</button>
            <button type="button" class="btn btn-sm ${isRead ? 'btn-ok' : ''}" data-toggle-read="${U.escapeHtml(l.id)}">${isRead ? '✓ Concluída' : 'Marcar lida'}</button>
            <button type="button" class="btn btn-sm btn-teal" data-quiz-lesson="${U.escapeHtml(l.id)}">Quiz ${U.escapeHtml(l.numero)}</button>
          </div>
        </article>
      `;
    }).join('');

    U.$$('[data-open-lesson]', grid).forEach((btn) => {
      btn.addEventListener('click', () => openLessonModal(btn.dataset.openLesson));
    });
    U.$$('[data-toggle-read]', grid).forEach((btn) => {
      btn.addEventListener('click', () => toggleLessonRead(btn.dataset.toggleRead));
    });
    U.$$('[data-quiz-lesson]', grid).forEach((btn) => {
      btn.addEventListener('click', () => {
        trapOnly = false; favOnly = false; guessOnly = false; practiceErrorsOnly = false; finalSprintActive = false;
        syncTrapButton(); syncFavFilterButton(); syncGuessFilterButton();
        const ch = btn.dataset.quizLesson;
        const cf = U.$('#chapterFilter');
        if (cf) cf.value = ch;
        rebuildMcQueue(); rebuildShortQueue(); rebuildFlashQueue();
        switchTab('quiz'); switchQuizMode('mc');
      });
    });
  }

  function syncModalReadButton(id) {
    const btn = U.$('#modalMarkReadBtn');
    if (!btn || btn.dataset.markRead !== id) return;
    const isRead = state.readLessons.includes(id);
    btn.classList.toggle('btn-ok', isRead);
    btn.classList.toggle('btn-primary', !isRead);
    btn.textContent = getLessonReadLabel(id);
  }

  function toggleLessonRead(id) {
    ensureToday();
    const idx = state.readLessons.indexOf(id);
    if (idx === -1) {
      state.readLessons.push(id);
      if (!state.claimed.lessons.includes(id)) {
        state.claimed.lessons.push(id);
        state.xp += 25;
        U.toast('Lição lida! +25 XP');
      } else {
        U.toast('Marcada como lida.');
      }
      U.haptic([15, 25, 15], state.prefs.vibrate);
    } else {
      state.readLessons.splice(idx, 1);
      U.toast('Desmarcada.');
    }
    persist();
    renderLessons();
    syncModalReadButton(id);
    document.dispatchEvent(new CustomEvent('altar:lesson-state', {
      detail: { id, isRead: state.readLessons.includes(id), label: getLessonReadLabel(id) }
    }));
  }

  function openLessonModal(id) {
    ensureToday();
    const l = D.LESSONS.find((x) => x.id === id);
    if (!l) return;
    if (U.$('#modalLessonKicker')) U.$('#modalLessonKicker').textContent = `Lição ${l.numero} • ${l.livro} • ${l.referencia}`;
    if (U.$('#modalLessonTitle')) U.$('#modalLessonTitle').textContent = l.titulo;
    const isRead = state.readLessons.includes(l.id);
    const label = getLessonReadLabel(l.id);
    const savedNote = getLessonNote(l.id);
    const body = U.$('#modalLessonBody');
    if (body) {
      body.innerHTML = `
        <div class="alert-banner" style="margin-bottom:10px;"><strong>Alerta de Banca:</strong> ${U.escapeHtml(l.alerta)}</div>
        ${l.blocos.map((b, i) => `<div class="study-block"><h4>Tópico ${i + 1}</h4><p>${U.escapeHtml(b)}</p></div>`).join('')}
        <div class="study-block">
          <h4>Pontos-Chave</h4>
          <ul>${l.pontosChave.map((p) => `<li>${U.escapeHtml(p)}</li>`).join('')}</ul>
        </div>
        <div class="study-block">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:6px;">
            <h4 style="margin:0;">✎ Meu Resumo de Bolso (vai p/ Cola PDF)</h4>
            <span class="chip" id="lessonNoteStatus" style="font-size:0.72rem;">${savedNote.trim() ? 'Salvo' : 'Opcional'}</span>
          </div>
          <textarea id="lessonNoteTextarea" rows="3" placeholder="Anote macetes, versículos ou comparações desta lição…" style="width:100%;resize:vertical;border-radius:10px;border:1px solid var(--border);background:var(--bg);color:var(--text);padding:10px;font-family:inherit;font-size:0.88rem;line-height:1.45;">${U.escapeHtml(savedNote)}</textarea>
        </div>
        <div class="btn-row" style="margin-bottom:12px;">
          ${l.refs.map((r) => `<button type="button" class="ref-chip" data-open-ref="${U.escapeHtml(r)}">${U.escapeHtml(r)}</button>`).join('')}
        </div>
        <div class="btn-row" id="modalLessonActions">
          <button type="button" class="btn ${isRead ? 'btn-ok' : 'btn-primary'} btn-sm btn-mark-read" id="modalMarkReadBtn" data-mark-read="${U.escapeHtml(l.id)}">${U.escapeHtml(label)}</button>
          <button type="button" class="btn btn-teal btn-sm" id="modalGoQuizBtn">Treinar Quiz desta lição</button>
        </div>
      `;
      U.$$('[data-open-ref]', body).forEach((b) => {
        b.addEventListener('click', () => openRefModal(b.dataset.openRef));
      });
      const noteArea = U.$('#lessonNoteTextarea', body);
      const noteStatus = U.$('#lessonNoteStatus', body);
      noteArea?.addEventListener('input', U.debounce(() => {
        setLessonNote(l.id, noteArea.value);
        if (noteStatus) {
          noteStatus.textContent = noteArea.value.trim() ? '✓ Salvo' : 'Opcional';
          noteStatus.classList.toggle('ok', Boolean(noteArea.value.trim()));
        }
        renderLessons();
      }, 280));
      U.$('#modalMarkReadBtn')?.addEventListener('click', () => toggleLessonRead(l.id));
      U.$('#modalGoQuizBtn')?.addEventListener('click', () => {
        U.closeModal('#modalLesson');
        practiceErrorsOnly = false; trapOnly = false; favOnly = false; guessOnly = false; finalSprintActive = false;
        syncTrapButton(); syncFavFilterButton(); syncGuessFilterButton();
        if (U.$('#chapterFilter')) U.$('#chapterFilter').value = l.id;
        rebuildMcQueue(); rebuildShortQueue(); rebuildFlashQueue();
        switchTab('quiz'); switchQuizMode('mc');
      });
    }
    U.openModal('#modalLesson');
    document.dispatchEvent(new CustomEvent('altar:lesson-state', {
      detail: { id: l.id, isRead, label }
    }));
  }

  function lookupByNormalizedKey(map, ref) {
    if (!map || typeof map !== 'object') return null;
    if (map[ref]) return map[ref];
    const target = normalizeRefKey(ref);
    const matchKey = Object.keys(map).find((k) => normalizeRefKey(k) === target);
    return matchKey ? map[matchKey] : null;
  }

  function openRefModal(ref) {
    const rich = lookupByNormalizedKey(window.ALTAR_TEXTOS, ref);
    if (U.$('#modalRefTitle')) U.$('#modalRefTitle').textContent = rich ? rich.titulo : ref;
    const body = U.$('#modalRefBody');
    if (!body) return;
    if (rich) {
      body.innerHTML = `
        <div class="study-block"><h4>Contexto</h4><p>${U.escapeHtml(rich.contexto)}</p></div>
        <div class="study-block"><h4>Síntese para Estudo</h4><p>${U.escapeHtml(rich.resumo)}</p></div>
        <div class="study-block" style="margin-bottom:0;"><h4>Pontos-Chave de Prova</h4><ul>${(rich.pontos || []).map((p) => `<li>${U.escapeHtml(p)}</li>`).join('')}</ul></div>
      `;
    } else {
      const text = lookupByNormalizedKey(D.BIBLICAL_REFS, ref) ||
        'Referência citada na apostila oficial — confira na sua Bíblia de estudo (ARC).';
      body.innerHTML = `<div class="study-block" style="margin-bottom:0;"><p>${U.escapeHtml(text)}</p></div>`;
    }
    U.openModal('#modalRef');
  }

  function renderAltar(activeId = 'altar-holocausto') {
    if (!Array.isArray(D.ALTAR_PLACES) || !D.ALTAR_PLACES.length) return;
    const place = D.ALTAR_PLACES.find((p) => p.id === activeId) || D.ALTAR_PLACES[0];
    U.$$('.altar-pin').forEach((pin) => {
      const isActive = pin.dataset.place === place.id;
      pin.classList.toggle('active', isActive);
      pin.setAttribute('aria-pressed', isActive ? 'true' : 'false');
    });
    const list = U.$('#altarPinList');
    if (list) {
      list.style.display = 'grid';
      list.style.gridTemplateColumns = 'repeat(2, minmax(0, 1fr))';
      list.style.gap = '8px';
      list.innerHTML = D.ALTAR_PLACES.map((p) => `
        <button type="button" class="seg-btn${p.id === place.id ? ' active' : ''}" data-pin-btn="${U.escapeHtml(p.id)}" style="width:100%;min-height:40px;font-size:0.79rem;padding:6px 10px;white-space:normal;line-height:1.25;">
          ${U.escapeHtml(p.nome.split('&')[0].trim())}
        </button>
      `).join('');
      U.$$('[data-pin-btn]', list).forEach((b) => {
        b.addEventListener('click', () => renderAltar(b.dataset.pinBtn));
      });
    }
    const detail = U.$('#altarDetail');
    if (detail) {
      detail.innerHTML = `
        <span class="chip gold" style="margin-bottom:8px;">${U.escapeHtml(place.badge)}</span>
        <h3 style="margin-bottom:6px;">${U.escapeHtml(place.nome)}</h3>
        <p class="muted" style="font-size:0.9rem;margin-bottom:10px;">${U.escapeHtml(place.desc)}</p>
        <div class="study-block" style="margin-bottom:0;">
          <h4>Cumprimento em Cristo</h4>
          <p>${U.escapeHtml(place.cristo)}</p>
        </div>
      `;
    }
    const tbody = U.$('#offeringsTableBody');
    if (tbody) {
      tbody.innerHTML = D.OFFERINGS_TABLE.map((o) => `
        <tr>
          <td data-label="Oferta">${U.escapeHtml(o.oferta)}</td>
          <td data-label="Hebraico">${U.escapeHtml(o.hebraico)}</td>
          <td data-label="Significado (L01)">${U.escapeHtml(o.significado)}</td>
          <td data-label="Tipologia em Cristo">${U.escapeHtml(o.cristo)}</td>
        </tr>
      `).join('');
    }
  }

  function renderTypology() {
    const grid = U.$('#typologyGrid');
    if (grid) {
      grid.innerHTML = D.TYPOLOGY_CARDS.map((t) => `
        <div class="lesson-card">
          <div class="quiz-head"><h3>${U.escapeHtml(t.titulo)}</h3><span class="chip gold">${U.escapeHtml(t.ref)}</span></div>
          <p class="muted" style="font-size:0.89rem;">${U.escapeHtml(t.texto)}</p>
        </div>
      `).join('');
    }
    const mGrid = U.$('#manjaresGrid');
    if (mGrid) {
      mGrid.innerHTML = D.MANJARES_ELEMENTS.map((m) => `
        <div class="study-block" style="margin-bottom:0;border-color:${m.tipo.includes('PROIBIDO') ? 'var(--bad-border)' : 'var(--border)'};">
          <span class="chip ${m.tipo.includes('PROIBIDO') ? 'bad' : 'ok'}" style="margin-bottom:6px;">${U.escapeHtml(m.tipo)}</span>
          <h4 style="color:var(--text);text-transform:none;letter-spacing:0;font-size:0.92rem;">${U.escapeHtml(m.elem)}</h4>
          <p style="font-size:0.83rem;">${U.escapeHtml(m.desc)}</p>
        </div>
      `).join('');
    }
  }

  function renderWorshipCompare() {
    const grid = U.$('#worshipCompareGrid');
    if (!grid) return;
    const w = D.WORSHIP_COMPARE;
    grid.innerHTML = `
      <div class="lesson-card">
        <span class="chip gold">Lição 02 • 6 Princípios no AT</span>
        <h3>Princípios da adoração no AT</h3>
        <div class="study-block" style="margin-bottom:0;"><ul>${w.principiosAT.map((p) => `<li>${U.escapeHtml(p)}</li>`).join('')}</ul></div>
      </div>
      <div class="lesson-card">
        <span class="chip teal">Lição 04 • 4 Características</span>
        <h3>Marcas da verdadeira adoração</h3>
        <div class="study-block" style="margin-bottom:8px;"><ul>${w.marcasMalaquias.map((m) => `<li>${U.escapeHtml(m)}</li>`).join('')}</ul></div>
        <div class="alert-banner"><strong>2 Verdades (Lopes, 2026):</strong> ${U.escapeHtml(w.duasVerdades.join(' '))}</div>
      </div>
    `;
  }

  function renderTimeline(filter = 'all') {
    const el = U.$('#timelineList');
    if (!el) return;
    const items = D.TIMELINE.filter((t) => filter === 'all' || t.livro === filter);
    el.innerHTML = items.map((t) => `
      <div class="tl-item ${t.livro}">
        <div class="tl-meta">
          <span class="chip ${t.livro === 'ml' ? 'teal' : 'gold'}">${U.escapeHtml(t.ano)}</span>
          <span class="chip">${t.livro === 'ml' ? 'Malaquias / Pós-Exílio' : 'Levítico'}</span>
        </div>
        <div class="tl-title">${U.escapeHtml(t.titulo)}</div>
        <div class="tl-desc">${U.escapeHtml(t.desc)}</div>
        <div class="tl-note">${U.escapeHtml(t.nota)}</div>
      </div>
    `).join('');
  }

  function renderGlossary() {
    const grid = U.$('#glossaryGrid');
    if (!grid) return;
    const q = U.normalizeText(U.$('#glossarySearch')?.value || '');
    const f = U.$('#glossaryFilter')?.value || 'all';
    const items = D.GLOSSARY.filter((g) => {
      if (f !== 'all' && g.idioma !== f) return false;
      if (!q) return true;
      return U.normalizeText(`${g.termo} ${g.def} ${g.idioma}`).includes(q);
    });
    if (!items.length) {
      grid.innerHTML = `<div class="study-block" style="grid-column:1/-1;text-align:center;"><p class="muted">Nenhum termo encontrado.</p></div>`;
      return;
    }
    grid.innerHTML = items.map((g) => `
      <div class="lesson-card" style="gap:6px;">
        <div class="quiz-head">
          <h3>${U.escapeHtml(g.termo)}</h3>
          <span class="chip ${g.idioma === 'Grego' ? 'teal' : 'gold'}">${U.escapeHtml(g.idioma)}</span>
        </div>
        ${g.glifo ? `<div class="hebrew-glyph" style="font-size:1.3rem;">${U.escapeHtml(g.glifo)}</div>` : ''}
        <p class="muted" style="font-size:0.88rem;">${U.escapeHtml(g.def)}</p>
      </div>
    `).join('');
  }

  function renderAuthors() {
    const tbody = U.$('#authorsTableBody');
    if (!tbody) return;
    tbody.innerHTML = D.AUTHORS.map((a) => `
      <tr>
        <td data-label="Autor / Obra">${U.escapeHtml(a.autor)}</td>
        <td data-label="Ano">${U.escapeHtml(a.ano)}</td>
        <td data-label="Lição">${U.escapeHtml(a.licao)}</td>
        <td data-label="Destaque">${U.escapeHtml(a.tema)}</td>
      </tr>
    `).join('');
  }

  function renderAlerts() {
    const grid = U.$('#alertsGrid');
    if (!grid) return;
    grid.innerHTML = D.ALERTS.map((a) => `
      <div class="lesson-card" style="border-color:${a.gravidade === 'Alta' || a.gravidade === 'Pegadinha' ? 'var(--warn-border)' : 'var(--border)'};">
        <div class="quiz-head">
          <h3>${U.escapeHtml(a.titulo)}</h3>
          <span class="chip ${a.gravidade === 'Alta' ? 'bad' : a.gravidade === 'Pegadinha' ? 'warn' : 'teal'}">${U.escapeHtml(a.gravidade)}</span>
        </div>
        <p class="muted" style="font-size:0.88rem;">${U.escapeHtml(a.texto)}</p>
      </div>
    `).join('');
  }

  function runGlobalSearch() {
    const qRaw = U.$('#globalSearchInput')?.value || '';
    const q = U.normalizeText(qRaw);
    const out = U.$('#globalSearchResults');
    if (!out) return;
    if (q.length < 2) { hideGlobalSearchResults(); return; }
    const hits = [];
    D.LESSONS.forEach((l) => {
      const hay = U.normalizeText([l.titulo, l.resumo, l.alerta, ...l.blocos, ...l.pontosChave].join(' '));
      if (hay.includes(q)) hits.push({ tag: `Lição ${l.numero}`, title: l.titulo, sub: l.resumo, action: () => openLessonModal(l.id) });
    });
    D.GLOSSARY.forEach((g) => {
      if (U.normalizeText(`${g.termo} ${g.def}`).includes(q)) {
        hits.push({
          tag: `Glossário (${g.idioma})`, title: g.termo, sub: g.def,
          action: () => {
            switchAtlas('glossario');
            if (U.$('#glossaryFilter')) U.$('#glossaryFilter').value = 'all';
            if (U.$('#glossarySearch')) U.$('#glossarySearch').value = g.termo;
            renderGlossary();
          }
        });
      }
    });
    D.ALERTS.forEach((a) => {
      if (U.normalizeText(`${a.titulo} ${a.texto}`).includes(q)) {
        hits.push({ tag: `Alerta • ${a.gravidade}`, title: a.titulo, sub: a.texto, action: () => switchAtlas('alertas') });
      }
    });
    D.TIMELINE.forEach((t) => {
      if (U.normalizeText(`${t.ano} ${t.titulo} ${t.desc}`).includes(q)) {
        hits.push({ tag: `Linha do Tempo • ${t.ano}`, title: t.titulo, sub: t.desc, action: () => switchAtlas('timeline') });
      }
    });
    D.KEY_NUMBERS.forEach((k) => {
      if (U.normalizeText(`${k.val} ${k.lbl}`).includes(q)) {
        hits.push({ tag: 'Número rápido', title: k.val, sub: k.lbl, action: () => switchAtlas('licoes') });
      }
    });
    if (window.ALTAR_ESTUDOS_APARTE && typeof window.ALTAR_ESTUDOS_APARTE.getList === 'function') {
      const epList = window.ALTAR_ESTUDOS_APARTE.getList() || [];
      epList.forEach((ep) => {
        const hay = U.normalizeText([ep.titulo, ep.subtitulo, ep.resumo, ep.descricao, ep.modulo, ...(ep.topicos || []), ...(ep.blocos || [])].join(' '));
        if (hay.includes(q)) {
          hits.push({
            tag: ep.tag || 'Estudo à parte',
            title: ep.titulo || 'Estudo à parte',
            sub: ep.resumo || ep.subtitulo || ep.descricao || '',
            action: () => {
              switchTab('estudo');
              switchAtlas('estudos-aparte');
              if (typeof window.ALTAR_ESTUDOS_APARTE.open === 'function' && ep.id !== undefined) {
                window.ALTAR_ESTUDOS_APARTE.open(ep.id);
              } else {
                window.ALTAR_ESTUDOS_APARTE.render?.();
              }
            }
          });
        }
      });
    }
    out.classList.remove('hidden');
    if (!hits.length) {
      out.innerHTML = `<div class="study-block" style="margin:0;"><p class="muted">Nenhum resultado para “${U.escapeHtml(qRaw)}”.</p></div>`;
      return;
    }
    out.innerHTML = hits.slice(0, 14).map((h, i) => `
      <button type="button" class="search-hit" data-hit="${i}">
        <div class="search-hit-top"><span class="chip gold">${U.escapeHtml(h.tag)}</span><strong>${U.escapeHtml(h.title)}</strong></div>
        <span class="muted" style="font-size:0.82rem;">${U.escapeHtml(h.sub.slice(0, 130))}${h.sub.length > 130 ? '…' : ''}</span>
      </button>
    `).join('');
    U.$$('[data-hit]', out).forEach((btn) => {
      btn.addEventListener('click', () => hits[Number(btn.dataset.hit)].action());
    });
  }

  // ==================== QUIZ, RESPOSTA CURTA & FLASHCARDS ====================
  function populateChapterFilters() {
    const opts = [
      `<option value="all">Todas as lições (01–04)</option>`,
      ...D.LESSONS.map((l) => `<option value="${U.escapeHtml(l.id)}">Lição ${U.escapeHtml(l.numero)} — ${U.escapeHtml(l.livro)}</option>`)
    ].join('');
    if (U.$('#chapterFilter')) U.$('#chapterFilter').innerHTML = opts;
    if (U.$('#errFilter')) U.$('#errFilter').innerHTML = opts;
  }

  function injectKeyboardHints() {
    const mcPrev = U.$('#btnPrevQ')?.parentElement;
    if (mcPrev && !U.$('#kbHintMc')) {
      const d = document.createElement('p');
      d.id = 'kbHintMc'; d.className = 'kb-hint';
      d.innerHTML = 'Atalhos: <kbd>1–4</kbd>/<kbd>A–D</kbd> responder • <kbd>V</kbd>/<kbd>F</kbd> em V/F • <kbd>←</kbd><kbd>→</kbd> navegar • <kbd>Enter</kbd> confirmar/avançar • <kbd>F</kbd> favoritar (exceto V/F)';
      mcPrev.parentElement.appendChild(d);
    }
    const fcPrev = U.$('#btnFcPrev')?.parentElement;
    if (fcPrev && !U.$('#kbHintFlash')) {
      const d = document.createElement('p');
      d.id = 'kbHintFlash'; d.className = 'kb-hint';
      d.innerHTML = 'Atalhos: <kbd>Espaço</kbd> virar • <kbd>1</kbd> Errei • <kbd>2</kbd> Difícil • <kbd>3</kbd> Lembrei • <kbd>←</kbd><kbd>→</kbd> navegar';
      fcPrev.parentElement.appendChild(d);
    }
    const exBtns = U.$('#btnSubmitExam')?.parentElement;
    if (exBtns && !U.$('#kbHintExam')) {
      const d = document.createElement('p');
      d.id = 'kbHintExam'; d.className = 'kb-hint';
      d.innerHTML = 'Atalhos: <kbd>1–4</kbd>/<kbd>A–D</kbd> marcar • <kbd>←</kbd><kbd>→</kbd> navegar • <kbd>F</kbd> marcar p/ revisar (exceto V/F)';
      exBtns.parentElement.appendChild(d);
    }
  }

  function switchQuizMode(mode) {
    currentQuizMode = mode;
    U.$$('[data-qmode]').forEach((b) => b.classList.toggle('active', b.dataset.qmode === mode));
    ['mc', 'short', 'flash'].forEach((m) => U.$('#quizMode-' + m)?.classList.toggle('hidden', m !== mode));

    const isMc = mode === 'mc';
    U.$('#typeFilter')?.classList.toggle('hidden', !isMc);
    U.$('#chkShuffleOptsWrap')?.classList.toggle('hidden', !isMc);
    U.$('#exTrapBtn')?.classList.toggle('hidden', !isMc);
    U.$('#btnFavFilter')?.classList.toggle('hidden', !isMc);
    U.$('#btnGuessFilter')?.classList.toggle('hidden', !isMc);

    if (mode !== 'mc') stopQuestionTimer();
    if (mode === 'mc') { ensureGuessFilterButton(); renderMC(); }
    if (mode === 'short') renderShort();
    if (mode === 'flash') { rebuildFlashQueue(false); renderFlash(); }
  }

  function getOptionOrder(qObj, useShuffle) {
    if (!mcOptionOrder[qObj.id]) {
      const idxs = qObj.opts.map((_, i) => i);
      mcOptionOrder[qObj.id] = (useShuffle && qObj.type !== 'VF') ? U.shuffle(idxs.slice()) : idxs;
    }
    return mcOptionOrder[qObj.id];
  }

  function rebuildMcQueue(doShuffle = false) {
    finalSprintActive = false;
    const ch = U.$('#chapterFilter')?.value || 'all';
    const type = U.$('#typeFilter')?.value || 'all';
    const guessSet = guessOnly ? new Set(getGuessIds()) : null;
    let list = D.QUESTIONS.filter((q) => {
      if (practiceErrorsOnly && !state.errors[q.id]) return false;
      if (favOnly && !isFavorite(q.id)) return false;
      if (guessSet && !guessSet.has(String(q.id))) return false;
      if (ch !== 'all' && q.ch !== ch) return false;
      if (trapOnly && !isTrapQuestion(q)) return false;
      if (type !== 'all' && q.type !== type) return false;
      return true;
    });
    if (doShuffle) {
      list = U.shuffle(list.slice());
      Object.keys(mcOptionOrder).forEach((qid) => {
        if (!mcAnsweredMap[qid]) delete mcOptionOrder[qid];
      });
    }
    mcQueue = list;
    mcIdx = 0;
    mcPendingMS.clear();
    renderMC();
  }

  function recordAnswer(qObj, isOk) {
    ensureToday();
    state.totalAnswered += 1;
    state.goalDone += 1;
    if (!state.chapterStats[qObj.ch]) state.chapterStats[qObj.ch] = { answered: 0, correct: 0 };
    state.chapterStats[qObj.ch].answered += 1;

    let xpEarned = 0;
    let comboBonus = false;
    let recovered = false;

    if (isOk) {
      state.totalCorrect += 1;
      state.chapterStats[qObj.ch].correct += 1;
      state.streak += 1;
      state.bestStreak = Math.max(state.bestStreak, state.streak);
      if (!state.claimed.quizFirst.includes(qObj.id)) {
        state.claimed.quizFirst.push(qObj.id);
        xpEarned = 10;
      } else {
        xpEarned = 4;
      }
      if (state.streak > 0 && state.streak % 5 === 0) {
        xpEarned += 5;
        comboBonus = true;
      }
      state.xp += xpEarned;
      if (state.errors[qObj.id]) {
        delete state.errors[qObj.id];
        state.recoveredErrors = (state.recoveredErrors || 0) + 1;
        recovered = true;
      }
      U.haptic(15, state.prefs.vibrate);
    } else {
      state.streak = 0;
      const prev = state.errors[qObj.id] || { note: '', count: 0 };
      state.errors[qObj.id] = { note: prev.note || '', count: prev.count + 1, last: new Date().toISOString() };
      U.haptic([30, 30, 30], state.prefs.vibrate);
    }
    persist();
    return { xpEarned, comboBonus, recovered };
  }

  function buildOfflineDiagnosticHtml(q, order, selectedOrig, ok) {
    const letters = ['A', 'B', 'C', 'D', 'E'];
    const dispOf = (origIdx) => {
      if (q.type === 'VF') return origIdx === 0 ? 'V' : 'F';
      const pos = order ? order.indexOf(origIdx) : origIdx;
      return pos >= 0 ? (letters[pos] || String(pos + 1)) : '?';
    };
    const pickedArr = selectedOrig || [];
    const pickedText = pickedArr.map((idx) => `${dispOf(idx)}) ${q.opts[idx]}`).join(' • ') || 'Nenhuma';
    const rightText = (q.ans || []).map((idx) => `${dispOf(idx)}) ${q.opts[idx]}`).join(' • ');

    let compareHtml = '';
    if (!ok) {
      let specificReasons = '';
      if (q.wrongReasons && typeof q.wrongReasons === 'object') {
        const lines = pickedArr
          .filter((idx) => !q.ans.includes(idx) && q.wrongReasons[idx])
          .map((idx) => `<li><strong>${dispOf(idx)}:</strong> ${U.escapeHtml(q.wrongReasons[idx])}</li>`);
        if (lines.length) specificReasons = `<ul style="margin:6px 0 0 16px;font-size:0.83rem;">${lines.join('')}</ul>`;
      }
      compareHtml = `
        <div class="fb-compare">
          <div class="fb-compare-item is-wrong">
            <span class="fb-compare-lbl">Sua escolha</span>
            ${U.escapeHtml(pickedText)}
          </div>
          <div class="fb-compare-item is-right">
            <span class="fb-compare-lbl">Resposta correta</span>
            ${U.escapeHtml(rightText)}
          </div>
        </div>
        ${specificReasons}
      `;
    } else if (q.type === 'MS') {
      compareHtml = `<div style="font-size:0.84rem;margin:4px 0 6px;opacity:0.95;"><strong>Corretas:</strong> ${U.escapeHtml(q.ans.map(dispOf).sort().join(', '))}</div>`;
    }

    const trapHtml = isTrapQuestion(q)
      ? `<div class="fb-trap-note"><strong>Atenção de banca:</strong> esta questão tem perfil de pegadinha — releia termos restritivos, números ou trocas de conceito antes de seguir.</div>`
      : '';

    return `${compareHtml}${trapHtml}`;
  }

  function renderMC() {
    const meta = U.$('#mcMeta');
    const prog = U.$('#mcProgress');
    const qEl = U.$('#mcQuestion');
    const optsEl = U.$('#mcOptions');
    const msHint = U.$('#msHint');
    const btnMS = U.$('#btnConfirmMS');
    const fb = U.$('#mcFeedback');

    if (!mcQueue.length) {
      stopQuestionTimer();
      if (meta) meta.innerHTML = '';
      if (prog) prog.textContent = '0 / 0';
      if (qEl) qEl.textContent = practiceErrorsOnly
        ? 'Parabéns! Nenhum erro ativo neste filtro.'
        : favOnly
          ? 'Nenhuma questão favoritada neste filtro. Toque em ★ Favoritar para marcar dúvidas!'
          : guessOnly
            ? 'Nenhum chute marcado ainda! Ao acertar uma questão, toque em "Chutei" para revisar depois.'
            : trapOnly
              ? 'Nenhuma pegadinha encontrada para este filtro.'
              : 'Nenhuma questão encontrada para este filtro.';
      if (optsEl) optsEl.innerHTML = '';
      if (msHint) msHint.classList.add('hidden');
      if (btnMS) btnMS.classList.add('hidden');
      if (fb) fb.classList.add('hidden');
      syncResetQueueButton();
      return;
    }

    mcIdx = Math.max(0, Math.min(mcQueue.length - 1, mcIdx));
    const q = mcQueue[mcIdx];
    const les = D.LESSONS.find((l) => l.id === q.ch);
    const ansState = mcAnsweredMap[q.id];
    const order = getOptionOrder(q, state.prefs.shuffleOpts);
    const letters = ['A', 'B', 'C', 'D', 'E'];
    const elimSet = mcEliminated[q.id] || new Set();
    const fav = isFavorite(q.id);
    const guessed = isGuess(q.id);
    const avgSec = getSessionAvgSec();

    startQuestionTimer(q.id, Boolean(ansState));
    const displaySec = ansState && typeof ansState.timeSec === 'number'
      ? ansState.timeSec
      : (qTimerQid === q.id ? qElapsedSec : 0);

    if (meta) {
      meta.innerHTML = `
        <span class="chip teal">${U.escapeHtml(les ? `Lição ${les.numero}` : q.ch)}</span>
        <span class="chip">${U.escapeHtml(q.type === 'ME' ? 'Múltipla escolha' : q.type === 'VF' ? 'V / F' : 'Múltipla seleção')}</span>
        <span class="${timerChipClass(displaySec)}" id="mcQTimer">${timerChipLabel(displaySec)}</span>
        ${avgSec > 0 ? `<span class="chip" title="Tempo médio por questão nesta sessão">Média: ${avgSec}s</span>` : ''}
        <button type="button" class="btn-fav-q${fav ? ' is-active' : ''}" id="btnFavToggle" aria-pressed="${fav ? 'true' : 'false'}" title="Marcar como dúvida / favorita (tecla F)">${fav ? '★ Favorita' : '☆ Favoritar'}</button>
        ${finalSprintActive ? '<span class="chip warn">🔥 Reta Final</span>' : ''}
        ${practiceErrorsOnly ? '<span class="chip bad">Treinando erros</span>' : ''}
        ${trapOnly ? '<span class="chip warn">Só Pegadinhas</span>' : ''}
        ${favOnly ? '<span class="chip gold">Só Favoritas</span>' : ''}
        ${guessOnly ? '<span class="chip warn">Só Chutes</span>' : ''}
      `;
      U.$('#btnFavToggle', meta)?.addEventListener('click', () => toggleFavorite(q.id));
    }
    if (prog) prog.textContent = `${mcIdx + 1} / ${mcQueue.length}`;
    if (qEl) qEl.innerHTML = formatQuestionWithNegHighlight(q.q);
    if (msHint) msHint.classList.toggle('hidden', q.type !== 'MS' || Boolean(ansState));
    if (btnMS) btnMS.classList.toggle('hidden', q.type !== 'MS' || Boolean(ansState));

    if (optsEl) {
      optsEl.innerHTML = order.map((origIdx, dispIdx) => {
        const cls = ['opt-btn'];
        const isCorrectOrig = q.ans.includes(origIdx);
        const wasPicked = ansState ? ansState.selected.includes(origIdx) : false;
        const isElim = !ansState && elimSet.has(origIdx);
        let inlineStyle = '';
        let tagHtml = '';
        if (isElim) cls.push('is-eliminated');

        if (ansState) {
          if (q.type === 'MS') {
            if (isCorrectOrig && wasPicked) {
              cls.push('correct');
              tagHtml = '<span style="margin-left:auto;font-size:0.72rem;font-weight:700;padding:2px 7px;border-radius:999px;background:var(--ok-bg);color:var(--ok);border:1px solid var(--ok-border);white-space:nowrap;">✓ marcada</span>';
            } else if (isCorrectOrig && !wasPicked) {
              cls.push('selected');
              inlineStyle = 'border-style:dashed;border-color:var(--warn-border);background:var(--warn-bg);';
              tagHtml = '<span style="margin-left:auto;font-size:0.72rem;font-weight:700;padding:2px 7px;border-radius:999px;background:var(--warn-bg);color:var(--warn);border:1px solid var(--warn-border);white-space:nowrap;">+ faltou</span>';
            } else if (wasPicked) {
              cls.push('wrong');
              tagHtml = '<span style="margin-left:auto;font-size:0.72rem;font-weight:700;padding:2px 7px;border-radius:999px;background:var(--bad-bg);color:var(--bad);border:1px solid var(--bad-border);white-space:nowrap;">✕ errada</span>';
            }
          } else {
            if (isCorrectOrig) cls.push('correct');
            else if (wasPicked) cls.push('wrong');
          }
        } else if (q.type === 'MS' && mcPendingMS.has(origIdx)) {
          cls.push('selected');
        }

        const keyLbl = q.type === 'VF' ? (origIdx === 0 ? 'V' : 'F') : (letters[dispIdx] || String(dispIdx + 1));

        return `
          <div class="opt-row">
            <button type="button" class="${cls.join(' ')}" style="${inlineStyle}" data-orig="${origIdx}"${ansState ? ' disabled' : ''}>
              <span class="opt-key">${keyLbl}</span>
              <span class="opt-text" style="flex:1;min-width:0;text-align:left;">${U.escapeHtml(q.opts[origIdx])}</span>
              ${tagHtml}
            </button>
            <button type="button" class="opt-elim-btn${isElim ? ' is-active' : ''}" data-elim="${origIdx}" title="${isElim ? 'Restaurar alternativa' : 'Riscar alternativa'}" aria-label="${isElim ? 'Restaurar alternativa' : 'Riscar alternativa'}"${ansState ? ' disabled' : ''}>${isElim ? '↶' : '<svg viewBox="0 0 24 24" width="15" height="15" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94"/><path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19"/><line x1="1" y1="1" x2="23" y2="23"/></svg>'}</button>
          </div>
        `;
      }).join('');

      U.$$('.opt-btn', optsEl).forEach((btn) => {
        btn.addEventListener('click', () => {
          if (mcAnsweredMap[q.id]) return;
          const orig = Number(btn.dataset.orig);
          if (q.type === 'MS') {
            if (mcPendingMS.has(orig)) mcPendingMS.delete(orig);
            else mcPendingMS.add(orig);
            renderMC();
          } else {
            commitSingleMcAnswer(q, orig);
          }
        });
      });

      U.$$('[data-elim]', optsEl).forEach((btn) => {
        btn.addEventListener('click', (e) => {
          e.preventDefault();
          e.stopPropagation();
          if (mcAnsweredMap[q.id]) return;
          const orig = Number(btn.dataset.elim);
          if (!mcEliminated[q.id]) mcEliminated[q.id] = new Set();
          if (mcEliminated[q.id].has(orig)) mcEliminated[q.id].delete(orig);
          else mcEliminated[q.id].add(orig);
          if (q.type === 'MS' && mcEliminated[q.id].has(orig)) mcPendingMS.delete(orig);
          renderMC();
        });
      });
    }

    if (fb) {
      if (ansState) {
        fb.classList.remove('hidden', 'ok', 'bad');
        fb.classList.add(ansState.ok ? 'ok' : 'bad');
        const xpTxt = ansState.comboBonus ? `+${ansState.xpEarned} XP (combo!)` : `+${ansState.xpEarned || 0} XP`;
        const recTxt = ansState.recovered ? ' • Volta por cima!' : '';
        const tTxt = typeof ansState.timeSec === 'number' ? ` em ${ansState.timeSec}s` : '';
        const diagHtml = buildOfflineDiagnosticHtml(q, order, ansState.selected, ansState.ok);

        const confHtml = ansState.ok
          ? `<div class="btn-row" style="align-items:center;margin-top:8px;gap:6px;flex-wrap:wrap;">
               <span class="muted" style="font-size:0.78rem;font-weight:700;">Confiança:</span>
               <button type="button" class="seg-btn${!guessed ? ' active' : ''}" id="btnConfSure" style="padding:4px 10px;font-size:0.78rem;">✓ Certeza</button>
               <button type="button" class="seg-btn${guessed ? ' active' : ''}" id="btnConfGuess" style="padding:4px 10px;font-size:0.78rem;">? Chutei</button>
             </div>`
          : '';

        fb.innerHTML = `
          <strong>${ansState.ok ? `✓ Correta${tTxt}! (${xpTxt}${recTxt})` : `✕ Incorreta${tTxt} — foi para Erros`}</strong>
          ${diagHtml}
          <div style="margin-top:6px;">${U.escapeHtml(q.exp)}</div>
          ${confHtml}
          <div class="ai-help-row">
            ${les ? `<button type="button" class="btn btn-sm" id="btnOpenLessonFromFb">Abrir Lição ${U.escapeHtml(les.numero)}</button>` : ''}
            <button type="button" class="btn btn-sm" id="btnAiCopy">Copiar prompt p/ IA</button>
            <button type="button" class="btn btn-sm btn-teal" id="btnAiGemini">Explicar no Gemini</button>
            <button type="button" class="btn btn-sm" id="btnAiChatGpt">ChatGPT</button>
          </div>
        `;
        U.$('#btnConfSure', fb)?.addEventListener('click', () => {
          setGuess(q.id, false);
          U.toast('Marcada como Certeza — removida dos Chutes.');
          renderMC();
        });
        U.$('#btnConfGuess', fb)?.addEventListener('click', () => {
          setGuess(q.id, true);
          U.toast('Salva em ? Chutes para revisão leve!');
          renderMC();
        });
        U.$('#btnOpenLessonFromFb', fb)?.addEventListener('click', () => openLessonModal(q.ch));
        const prompt = buildAiPrompt(q, ansState.selected);
        U.$('#btnAiCopy', fb)?.addEventListener('click', () => copyAndOpenAi(prompt, 'copy'));
        U.$('#btnAiGemini', fb)?.addEventListener('click', () => copyAndOpenAi(prompt, 'gemini'));
        U.$('#btnAiChatGpt', fb)?.addEventListener('click', () => copyAndOpenAi(prompt, 'chatgpt'));
      } else {
        fb.classList.add('hidden');
      }
    }
    syncResetQueueButton();
  }

  function commitSingleMcAnswer(q, orig) {
    stopQuestionTimer();
    const ok = q.ans.includes(orig);
    recordAnswerTime(q, ok, qElapsedSec);
    const res = recordAnswer(q, ok);
    mcSessionTimes.push(qElapsedSec);
    window.ALTAR_SFX?.play(ok ? (res.comboBonus ? 'combo' : 'correct') : 'wrong');
    mcAnsweredMap[q.id] = {
      selected: [orig], ok,
      xpEarned: res.xpEarned, comboBonus: res.comboBonus,
      recovered: res.recovered, timeSec: qElapsedSec
    };
    renderMC();
  }

  function confirmMS() {
    const q = mcQueue[mcIdx];
    if (!q || q.type !== 'MS' || mcAnsweredMap[q.id]) return;
    if (mcPendingMS.size === 0) { U.toast('Marque ao menos uma opção.'); return; }
    stopQuestionTimer();
    const sel = Array.from(mcPendingMS).sort((a, b) => a - b);
    const tgt = q.ans.slice().sort((a, b) => a - b);
    const ok = sel.length === tgt.length && sel.every((v, i) => v === tgt[i]);
    recordAnswerTime(q, ok, qElapsedSec);
    const res = recordAnswer(q, ok);
    mcSessionTimes.push(qElapsedSec);
    window.ALTAR_SFX?.play(ok ? (res.comboBonus ? 'combo' : 'correct') : 'wrong');
    mcAnsweredMap[q.id] = {
      selected: sel, ok,
      xpEarned: res.xpEarned, comboBonus: res.comboBonus,
      recovered: res.recovered, timeSec: qElapsedSec
    };
    mcPendingMS.clear();
    renderMC();
  }

  // Resposta curta
  function rebuildShortQueue(doShuffle = false) {
    const ch = U.$('#chapterFilter')?.value || 'all';
    const list = D.SHORT_ANSWERS.filter((s) => ch === 'all' || s.ch === ch);
    shortQueue = doShuffle ? U.shuffle(list.slice()) : list;
    shortIdx = 0;
  }

  function renderShort() {
    const chEl = U.$('#shortChapter');
    const prog = U.$('#shortProgress');
    const qEl = U.$('#shortQuestion');
    const inp = U.$('#shortInput');
    const fb = U.$('#shortFeedback');
    if (!shortQueue.length) {
      if (chEl) chEl.textContent = '—';
      if (prog) prog.textContent = '0 / 0';
      if (qEl) qEl.textContent = 'Nenhum desafio para este filtro.';
      if (inp) inp.value = '';
      if (fb) fb.classList.add('hidden');
      return;
    }
    shortIdx = Math.max(0, Math.min(shortQueue.length - 1, shortIdx));
    const s = shortQueue[shortIdx];
    const les = D.LESSONS.find((l) => l.id === s.ch);
    if (chEl) chEl.textContent = les ? `Lição ${les.numero} — ${les.livro}` : s.ch;
    if (prog) prog.textContent = `${shortIdx + 1} / ${shortQueue.length}`;
    if (qEl) qEl.textContent = s.q;
    if (inp) inp.value = '';
    if (fb) fb.classList.add('hidden');
  }

  function checkShort() {
    ensureToday();
    const s = shortQueue[shortIdx];
    if (!s) return;
    const raw = (U.$('#shortInput')?.value || '').trim();
    const fb = U.$('#shortFeedback');
    if (!raw) { U.toast('Digite sua resposta primeiro.'); return; }

    const ok = isShortMatch(raw, s.accepted);
    const sid = getShortId(s);
    const wasRevealed = shortRevealedSet.has(sid);
    const alreadySession = shortAnsweredSet.has(sid);
    let xpMsg = '';

    if (wasRevealed && !alreadySession) {
      xpMsg = ' (revelada — 0 XP)';
    } else if (!alreadySession) {
      shortAnsweredSet.add(sid);
      state.totalAnswered += 1;
      state.goalDone += 1;
      if (ok) {
        state.totalCorrect += 1;
        state.streak += 1;
        state.bestStreak = Math.max(state.bestStreak, state.streak);
        if (!state.claimed.shortPaid.includes(sid)) {
          state.claimed.shortPaid.push(sid);
          state.xp += 12;
          xpMsg = ' (+12 XP)';
        } else {
          xpMsg = ' (já pontuado)';
        }
        U.haptic(15, state.prefs.vibrate);
      } else {
        state.streak = 0;
        U.haptic([30, 30], state.prefs.vibrate);
      }
      persist();
    } else if (ok) {
      xpMsg = ' (1ª tentativa já salva)';
    }
    if (!ok) shortAttempts[sid] = (shortAttempts[sid] || 0) + 1;

    if (fb) {
      fb.classList.remove('hidden', 'ok', 'bad');
      fb.classList.add(ok ? 'ok' : 'bad');
      if (ok) {
        const heading = alreadySession && !wasRevealed ? `✓ Agora correto!${xpMsg}` : `✓ Excelente!${xpMsg}`;
        fb.innerHTML = `<strong>${heading}</strong> ${U.escapeHtml(s.exp)}`;
      } else if (wasRevealed) {
        fb.innerHTML = `<strong>✕ Ainda não.</strong> ${U.escapeHtml(s.exp)}`;
      } else {
        const hintLine = s.hint ? `<br><span class="muted" style="font-size:0.84rem;"><strong>Dica:</strong> ${U.escapeHtml(s.hint)}</span>` : '';
        fb.innerHTML = `<strong>✕ Ainda não.</strong> Tente novamente ou toque em <em>Revelar resposta</em>.${hintLine}`;
      }
    }
  }

  // Flashcards SRS
  function rebuildFlashQueue(doShuffle = false) {
    const ch = U.$('#chapterFilter')?.value || 'all';
    const base = fcSource === 'fast'
      ? D.FLASHCARDS.map((c) => ({ ...c, hasOpts: false }))
      : D.QUESTIONS.map((q) => ({
          id: `QFC_${q.id}`,
          ch: q.ch,
          front: formatQuizFlashFront(q),
          hasOpts: (q.type === 'ME' || q.type === 'MS') && Array.isArray(q.opts) && q.opts.length > 0,
          back: formatQuizFlashBack(q)
        }));
    const today = U.todayKey();
    const filtered = base.filter((c) => ch === 'all' || c.ch === ch);
    fcQueue = doShuffle
      ? U.shuffle(filtered.slice())
      : filtered.sort((a, b) => {
          const da = (state.srs[a.id]?.due || today) <= today ? 0 : 1;
          const db = (state.srs[b.id]?.due || today) <= today ? 0 : 1;
          return da - db;
        });
    fcIdx = 0;
  }

  function clearFcResetAnim() {
    if (fcResetRaf1) { cancelAnimationFrame(fcResetRaf1); fcResetRaf1 = null; }
    if (fcResetRaf2) { cancelAnimationFrame(fcResetRaf2); fcResetRaf2 = null; }
  }

  function resetFlashFaceInstant(card) {
    if (!card) return;
    clearFcResetAnim();
    if (card.classList.contains('flipped')) {
      card.classList.add('no-anim');
      card.classList.remove('flipped');
      void card.offsetWidth;
      fcResetRaf1 = requestAnimationFrame(() => {
        fcResetRaf1 = null;
        fcResetRaf2 = requestAnimationFrame(() => {
          fcResetRaf2 = null;
          card.classList.remove('no-anim');
        });
      });
    }
  }

  function renderFlash() {
    ensureToday();
    const card = U.$('#fcCard');
    resetFlashFaceInstant(card);

    const today = U.todayKey();
    const due = fcQueue.filter((c) => (state.srs[c.id]?.due || today) <= today).length;
    if (U.$('#fcDueChip')) U.$('#fcDueChip').textContent = `${due} p/ hoje`;
    if (U.$('#fcProgress')) U.$('#fcProgress').textContent = fcQueue.length ? `${fcIdx + 1} / ${fcQueue.length}` : '0 / 0';

    const btnFail = U.$('#btnFcFail');
    const btnHard = U.$('#btnFcHard');
    const btnOk = U.$('#btnFcOk');
    if (btnFail) { btnFail.textContent = 'Errei'; btnFail.setAttribute('aria-label', 'Errei — voltar para Caixa 1'); }
    if (btnHard) { btnHard.textContent = 'Difícil'; btnHard.setAttribute('aria-label', 'Difícil — repetir em breve'); }

    const c = fcQueue.length ? fcQueue[fcIdx % fcQueue.length] : null;
    if (!c) {
      if (card) card.classList.remove('tall');
      if (U.$('#fcFrontTag')) U.$('#fcFrontTag').textContent = 'Vazio';
      const ft = U.$('#fcFrontText');
      if (ft) { ft.classList.remove('has-opts'); ft.textContent = 'Sem cards para este filtro.'; }
      if (U.$('#fcBackText')) U.$('#fcBackText').textContent = '';
      if (U.$('#fcBackMeta')) U.$('#fcBackMeta').textContent = '';
      if (btnOk) { btnOk.textContent = 'Lembrei'; btnOk.setAttribute('aria-label', 'Lembrei'); }
      return;
    }

    const srs = state.srs[c.id] || { box: 1, due: today };
    const eligible = S.isFlashXpEligible(state, c.id);
    if (card) card.classList.toggle('tall', Boolean(c.hasOpts));
    if (U.$('#fcFrontTag')) U.$('#fcFrontTag').textContent = `Caixa ${srs.box} • ${c.ch}`;
    const ft = U.$('#fcFrontText');
    if (ft) { ft.classList.toggle('has-opts', Boolean(c.hasOpts)); ft.textContent = c.front; }
    if (U.$('#fcBackText')) U.$('#fcBackText').textContent = c.back;
    if (U.$('#fcBackMeta')) {
      const dueStr = srs.due && srs.due.includes('-') ? `${srs.due}T12:00:00` : srs.due;
      U.$('#fcBackMeta').textContent = `Próxima revisão: ${U.formatDateBR(dueStr)}`;
    }
    if (btnOk) {
      btnOk.textContent = eligible ? 'Lembrei +5' : 'Lembrei';
      btnOk.setAttribute('aria-label', eligible ? 'Lembrei — ganhar 5 XP' : 'Lembrei — registrar revisão');
    }
  }

  function rateFlash(outcome) {
    ensureToday();
    if (!fcQueue.length) return;
    const c = fcQueue[fcIdx % fcQueue.length];
    if (!c) return;
    const earned = S.updateSrs(state, c.id, outcome);
    persist();
    if (outcome === 'ok') U.toast(earned > 0 ? `Avançou! +${earned} XP` : 'Revisão salva.');
    else if (outcome === 'fail') U.toast('Voltou p/ Caixa 1.');
    fcIdx = (fcIdx + 1) % fcQueue.length;
    renderFlash();
  }

  // ==================== PONTE PÚBLICA P/ EXTRAS & HOJE ====================
  window.ALTAR_APP = {
    recordQuickAnswer: (qObj, isOk) => {
      if (!qObj || !qObj.id) return { xpEarned: 0, comboBonus: false };
      return recordAnswer(qObj, Boolean(isOk));
    },
    recordQuickFlash: (cardId, outcome) => {
      if (!cardId) return 0;
      ensureToday();
      const earned = S.updateSrs(state, cardId, outcome);
      persist();
      return earned;
    },
    getLastExamGrade: () => {
      const hist = state.examHistory || [];
      if (hist.length && Number.isFinite(Number(hist[0].grade))) {
        return Number(hist[0].grade).toFixed(1).replace('.', ',');
      }
      return '—';
    },
    getQuizMode: () => currentQuizMode,
    getLessonReadState: (id) => ({
      isRead: state.readLessons.includes(id),
      label: getLessonReadLabel(id)
    }),
    toggleLessonRead,
    refreshState: () => {
      state = S.load();
      ensureToday();
      renderHeaderKPIs();
      updateDiagnostics();
      renderBackupStatus();
    },
    startFinalSprint,
    openDuelDirect,
    setTrapMode,
    isTrapMode: () => trapOnly,
    isTrapQuestion,
    setFavMode,
    isFavMode: () => favOnly,
    isFavorite,
    toggleFavorite,
    getFavoritesCount: () => (Array.isArray(state.favorites) ? state.favorites.length : 0),
    setGuessMode,
    isGuessMode: () => guessOnly,
    isGuess,
    getGuessesCount: () => getGuessIds().length,
    getLessonNote,
    setLessonNote,
    getSessionAvgSec,
    openExamReview,
    exportJson,
    printCheatSheet: openPrintCheatSheet,
    setRealExamMode,
    getDaysSinceBackup: () => (typeof S.getDaysSinceBackup === 'function' ? S.getDaysSinceBackup(state) : null)
  };

  // ==================== DUELO RELÂMPAGO v2.8 (VISÍVEL & DINÂMICO) ====================
  function getDuelConfig() {
    return DUEL_MODES[duelMode] || DUEL_MODES.survival;
  }

  function getDuelBestKey(mode = duelMode, lesson = duelLesson) {
    return `${mode}:${lesson}`;
  }

  function clearDuelNextTimeout() {
    if (duelNextTimeoutId) {
      clearTimeout(duelNextTimeoutId);
      duelNextTimeoutId = null;
    }
  }

  function stopDuelTimer() {
    if (duelTimerId) {
      clearInterval(duelTimerId);
      duelTimerId = null;
    }
    clearDuelNextTimeout();
  }

  function resumeDuelTimerIfNeeded() {
    if (!duelActive || duelMaxTime <= 0 || duelTimeLeft <= 0) return;
    const cfg = getDuelConfig();
    if ((!cfg.timerPerQ || !duelLocked) && !duelTimerId) {
      startDuelTimer(!cfg.timerPerQ);
    }
  }

  function ensureDuelOverlay() {
    let modal = document.getElementById('modalDuelOverlay');
    if (modal) return modal;

    modal = document.createElement('div');
    modal.id = 'modalDuelOverlay';
    modal.className = 'modal-backdrop hidden';
    modal.setAttribute('role', 'dialog');
    modal.setAttribute('aria-modal', 'true');
    modal.setAttribute('aria-labelledby', 'duelOverlayTitle');

    modal.innerHTML = `
      <div class="modal-sheet" style="max-width:560px;">
        <div class="card-head">
          <div>
            <span class="kicker">Modo Relâmpago • 4 modos</span>
            <h3 id="duelOverlayTitle">⚡ Duelo Relâmpago</h3>
          </div>
          <button type="button" class="icon-btn" id="btnCloseDuelOverlay" aria-label="Fechar">✕</button>
        </div>
        <div id="duelOverlayBody"></div>
      </div>
    `;

    document.body.appendChild(modal);

    const close = () => {
      stopDuelTimer();
      duelActive = false;
      modal.classList.add('hidden');
    };

    modal.querySelector('#btnCloseDuelOverlay').addEventListener('click', close);
    modal.addEventListener('click', (e) => {
      if (e.target === modal) close();
    });

    return modal;
  }

  function openDuelDirect(presetMode) {
    if (presetMode && DUEL_MODES[presetMode]) duelMode = presetMode;
    const modal = ensureDuelOverlay();
    const body = modal.querySelector('#duelOverlayBody');
    if (typeof ensureDuelUI === 'function') {
      ensureDuelUI(body);
    }
    modal.classList.remove('hidden');
  }

  function ensureDuelQuickShortcuts() {
    const estudoTab = U.$('#tab-estudo');
    if (estudoTab && !U.$('#duelQuickStrip')) {
      const strip = document.createElement('div');
      strip.id = 'duelQuickStrip';
      strip.className = 'card';
      strip.style.cssText = 'margin-bottom:12px;display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;border-color:var(--gold,#eab308);';
      strip.innerHTML = `
        <div style="min-width:0;flex:1;">
          <span class="kicker" style="color:var(--gold);">Atalho Rápido • 4 Modos</span>
          <strong style="display:block;font-size:0.95rem;">⚡ Duelo Relâmpago</strong>
          <span class="muted" style="font-size:0.8rem;">60s, Hardcore, Sobrevivência ou Criativo</span>
        </div>
        <button type="button" class="btn btn-primary btn-sm" id="btnOpenDuelQuick">Jogar agora</button>
      `;
      estudoTab.insertBefore(strip, estudoTab.firstChild);
      U.$('#btnOpenDuelQuick', strip)?.addEventListener('click', openDuelDirect);
    }

  }

  function renderDuelLives() {
    const livesEl = U.$('#duelLives');
    if (!livesEl) return;
    const cfg = getDuelConfig();
    if (!Number.isFinite(cfg.lives)) {
      livesEl.textContent = cfg.id === 'timed60' ? '⏱ 60s' : '∞ Vidas';
      livesEl.setAttribute(
        'aria-label',
        cfg.id === 'timed60' ? '60 segundos contínuos, erros livres' : 'Vidas ilimitadas'
      );
      return;
    }
    const alive = Math.max(0, duelLives);
    const lost = Math.max(0, cfg.lives - alive);
    livesEl.textContent = '❤️'.repeat(alive) + '🖤'.repeat(lost);
    livesEl.setAttribute('aria-label', `${alive} de ${cfg.lives} vidas restantes`);
  }

  function updateDuelTimerBar() {
    const fill = U.$('#duelTimerFill');
    const tChip = U.$('#duelTimerChip');
    if (duelMaxTime <= 0) {
      if (fill) {
        fill.style.width = '100%';
        fill.classList.remove('is-bad', 'is-warn');
      }
      if (tChip) {
        tChip.textContent = '∞ Livre';
        tChip.className = 'chip teal';
      }
      return;
    }
    const pct = Math.max(0, Math.min(100, (duelTimeLeft / duelMaxTime) * 100));
    const warnAt = duelMaxTime >= 30 ? 20 : 8;
    const badAt = duelMaxTime >= 30 ? 10 : 5;

    if (fill) {
      fill.style.width = `${pct}%`;
      fill.classList.toggle('is-bad', duelTimeLeft <= badAt);
      fill.classList.toggle('is-warn', duelTimeLeft > badAt && duelTimeLeft <= warnAt);
    }
    if (tChip) {
      tChip.textContent = `${Math.max(0, duelTimeLeft)}s`;
      tChip.className = duelTimeLeft <= badAt ? 'chip bad' : duelTimeLeft <= warnAt ? 'chip warn' : 'chip teal';
    }
  }

  function ensureDuelUI(container) {
    const target = container || U.$('#duelOverlayBody');
    if (!target) return;
    if (U.$('#duelSurvivalCard', target)) {
      updateDuelBestChip();
      return;
    }
    const cfg = getDuelConfig();
    const card = document.createElement('div');
    card.id = 'duelSurvivalCard';
    card.className = 'card duel-hero-card';
    card.innerHTML = `
      <div class="card-head">
        <div>
          <span class="kicker" id="duelKicker">${U.escapeHtml(cfg.kicker)}</span>
          <h3>⚡ Duelo Relâmpago</h3>
        </div>
        <span class="chip gold" id="duelBestChip">Recorde: 0</span>
      </div>
      <div id="duelSetup">
        <span class="muted" style="display:block;font-size:0.78rem;font-weight:700;margin-bottom:6px;">Escolha o modo</span>
        <div class="btn-row" id="duelModeChips" style="margin-bottom:10px;flex-wrap:wrap;">
          ${Object.values(DUEL_MODES).map((m) => `<button type="button" class="seg-btn${m.id === duelMode ? ' active' : ''}" data-duel-mode="${m.id}">${U.escapeHtml(m.label)}</button>`).join('')}
        </div>
        <span class="muted" style="display:block;font-size:0.78rem;font-weight:700;margin-bottom:6px;">Lição</span>
        <div class="btn-row" id="duelLessonChips" style="margin-bottom:12px;flex-wrap:wrap;">
          <button type="button" class="seg-btn active" data-duel-les="all">Todas</button>
          ${(D.LESSONS || []).map((l) => `<button type="button" class="seg-btn" data-duel-les="${U.escapeHtml(l.id)}">L${U.escapeHtml(l.numero)}</button>`).join('')}
        </div>
        <button type="button" class="btn btn-primary btn-sm" id="btnStartDuel" style="width:100%;">Iniciar Duelo</button>
      </div>
      <div id="duelPlay" class="hidden">
        <div class="duel-timer-track"><div class="duel-timer-fill" id="duelTimerFill"></div></div>
        <div class="duel-stats-bar">
          <span id="duelLives" style="font-size:1.05rem;letter-spacing:2px;" aria-label="Vidas restantes">❤️❤️❤️</span>
          <span class="chip teal" id="duelScoreChip">0 pts</span>
          <span class="chip gold duel-combo-badge" id="duelComboChip">Combo: x0</span>
          <span class="chip warn" id="duelTimerChip">15s</span>
        </div>
        <p id="duelQuestion" style="font-weight:700;margin-bottom:10px;line-height:1.4;"></p>
        <div id="duelOpts" style="display:grid;gap:8px;"></div>
        <div id="duelMiniFb" class="duel-mini-fb hidden"></div>
        <div class="btn-row" style="margin-top:10px;justify-content:flex-end;">
          <button type="button" class="btn btn-sm" id="btnStopDuel">Encerrar</button>
        </div>
      </div>
      <div id="duelEnd" class="hidden">
        <p id="duelEndText" style="font-weight:700;margin-bottom:6px;"></p>
        <div class="duel-end-grid" id="duelEndStats"></div>
        <div class="btn-row">
          <button type="button" class="btn btn-primary btn-sm" id="btnRestartDuel">Jogar novamente</button>
          <button type="button" class="btn btn-sm" id="btnDuelBackSetup">Trocar modo</button>
        </div>
      </div>
    `;
    target.innerHTML = '';
    target.appendChild(card);

    U.$$('[data-duel-mode]', card).forEach((btn) => {
      btn.addEventListener('click', () => {
        duelMode = btn.dataset.duelMode;
        U.$$('[data-duel-mode]', card).forEach((b) => b.classList.toggle('active', b === btn));
        const kickerEl = U.$('#duelKicker', card);
        if (kickerEl) kickerEl.textContent = getDuelConfig().kicker;
        updateDuelBestChip();
      });
    });

    U.$$('[data-duel-les]', card).forEach((btn) => {
      btn.addEventListener('click', () => {
        duelLesson = btn.dataset.duelLes;
        U.$$('[data-duel-les]', card).forEach((b) => b.classList.toggle('active', b === btn));
        updateDuelBestChip();
      });
    });

    U.$('#btnStartDuel', card)?.addEventListener('click', startDuel);
    U.$('#btnStopDuel', card)?.addEventListener('click', () => endDuel(true, 'manual'));
    U.$('#btnRestartDuel', card)?.addEventListener('click', startDuel);
    U.$('#btnDuelBackSetup', card)?.addEventListener('click', () => {
      stopDuelTimer();
      duelActive = false;
      U.$('#duelEnd', card)?.classList.add('hidden');
      U.$('#duelPlay', card)?.classList.add('hidden');
      U.$('#duelSetup', card)?.classList.remove('hidden');
      updateDuelBestChip();
    });
    updateDuelBestChip();
  }

  function updateDuelBestChip() {
    const chip = U.$('#duelBestChip');
    if (!chip) return;
    const cfg = getDuelConfig();
    const bests = getDuelBests();
    const key = getDuelBestKey(duelMode, duelLesson);
    const legacy = duelMode === 'survival' ? (Number(bests[duelLesson]) || 0) : 0;
    const best = Math.max(Number(bests[key]) || 0, legacy);
    const lesObj = (D.LESSONS || []).find((l) => l.id === duelLesson);
    const lesLabel = duelLesson === 'all' ? 'Geral' : (lesObj ? `L${lesObj.numero}` : duelLesson.replace(/^licao-?0?/i, 'L'));
    chip.textContent = `Recorde (${cfg.short} • ${lesLabel}): ${best}`;
  }

  function startDuelTimer(isGlobal) {
    stopDuelTimer();
    updateDuelTimerBar();
    duelTimerId = setInterval(() => {
      if (!duelActive) return;
      if (!isGlobal && duelLocked) return;
      duelTimeLeft -= 1;
      updateDuelTimerBar();
      if (duelTimeLeft <= 0) {
        if (isGlobal) {
          endDuel(false, 'time');
        } else {
          const q = duelQueue[duelIdx];
          if (q) answerDuel(q, -1, null);
        }
      }
    }, 1000);
  }

  function startDuel() {
    stopDuelTimer();
    const pool = (D.QUESTIONS || []).filter((q) => q.type !== 'MS' && (duelLesson === 'all' || q.ch === duelLesson));
    if (!pool.length) {
      U.toast('Sem questões rápidas para esta lição.');
      return;
    }
    const cfg = getDuelConfig();
    duelQueue = U.shuffle(pool.slice());
    duelIdx = 0;
    duelLives = cfg.lives;
    duelScore = 0;
    duelCombo = 0;
    duelBestCombo = 0;
    duelHits = 0;
    duelMisses = 0;
    duelMaxTime = cfg.totalSec;
    duelTimeLeft = cfg.totalSec;
    duelActive = true;
    duelLocked = false;
    U.$('#duelSetup')?.classList.add('hidden');
    U.$('#duelEnd')?.classList.add('hidden');
    U.$('#duelPlay')?.classList.remove('hidden');
    if (U.$('#duelKicker')) U.$('#duelKicker').textContent = `${cfg.label} • ${cfg.kicker}`;
    renderDuelQuestion();
    if (!cfg.timerPerQ && cfg.totalSec > 0) startDuelTimer(true);
  }

  function renderDuelQuestion() {
    const cfg = getDuelConfig();
    if (cfg.timerPerQ) stopDuelTimer();
    if (!duelActive || (Number.isFinite(cfg.lives) && duelLives <= 0)) {
      endDuel(false, 'lives');
      return;
    }
    if (duelIdx >= duelQueue.length) {
      duelQueue = U.shuffle(duelQueue.slice());
      duelIdx = 0;
    }
    const q = duelQueue[duelIdx];
    duelLocked = false;
    if (cfg.timerPerQ) {
      duelMaxTime = cfg.totalSec;
      duelTimeLeft = cfg.totalSec;
    }

    renderDuelLives();
    if (U.$('#duelScoreChip')) U.$('#duelScoreChip').textContent = `${duelScore} pts`;
    if (U.$('#duelComboChip')) U.$('#duelComboChip').textContent = `Combo: x${duelCombo}`;
    updateDuelTimerBar();
    if (U.$('#duelQuestion')) U.$('#duelQuestion').innerHTML = formatQuestionWithNegHighlight(q.q);

    const fb = U.$('#duelMiniFb');
    if (fb) { fb.classList.add('hidden'); fb.classList.remove('is-ok', 'is-bad'); fb.textContent = ''; }

    const optsEl = U.$('#duelOpts');
    if (optsEl) {
      const idxs = q.opts.map((_, i) => i);
      const order = q.type === 'VF' ? idxs : U.shuffle(idxs.slice());
      const letters = ['A', 'B', 'C', 'D', 'E'];
      optsEl.innerHTML = order.map((origIdx, dispIdx) => {
        const keyLbl = q.type === 'VF' ? (origIdx === 0 ? 'V' : 'F') : (letters[dispIdx] || String(dispIdx + 1));
        return `<button type="button" class="opt-btn" data-dorig="${origIdx}"><span class="opt-key">${keyLbl}</span><span class="opt-text" style="flex:1;min-width:0;text-align:left;">${U.escapeHtml(q.opts[origIdx])}</span></button>`;
      }).join('');
      U.$$('[data-dorig]', optsEl).forEach((btn) => {
        btn.addEventListener('click', () => answerDuel(q, Number(btn.dataset.dorig), btn));
      });
    }

    if (cfg.timerPerQ && cfg.totalSec > 0) startDuelTimer(false);
  }

  function answerDuel(q, origIdx, clickedBtn) {
    if (duelLocked || !duelActive) return;
    const cfg = getDuelConfig();
    duelLocked = true;
    if (cfg.timerPerQ) stopDuelTimer();

    const ok = origIdx >= 0 && q.ans.includes(origIdx);
    const optsEl = U.$('#duelOpts');
    if (optsEl) {
      U.$$('.opt-btn', optsEl).forEach((b) => {
        b.disabled = true;
        const o = Number(b.dataset.dorig);
        if (q.ans.includes(o)) b.classList.add('correct');
        else if (b === clickedBtn) b.classList.add('wrong');
      });
    }

    if (cfg.id !== 'creative') recordAnswer(q, ok);
    const fb = U.$('#duelMiniFb');
    const comboEl = U.$('#duelComboChip');

    if (ok) {
      duelHits += 1;
      duelCombo += 1;
      if (duelCombo > duelBestCombo) duelBestCombo = duelCombo;
      const gain = 10 + Math.min(duelCombo - 1, 5) * 2;
      duelScore += gain;
      if (comboEl) {
        comboEl.textContent = `Combo: x${duelCombo}`;
        comboEl.classList.add('is-pop');
        setTimeout(() => comboEl.classList.remove('is-pop'), 220);
      }
      if (fb) {
        fb.className = 'duel-mini-fb is-ok';
        fb.textContent = `✓ +${gain} pts${duelCombo >= 3 ? ` • Sequência quente (x${duelCombo})!` : ''}`;
      }
      window.ALTAR_SFX?.play(duelCombo >= 3 ? 'combo' : 'correct');
    } else {
      duelMisses += 1;
      duelCombo = 0;
      if (Number.isFinite(cfg.lives)) duelLives -= 1;
      if (comboEl) comboEl.textContent = 'Combo: x0';
      if (fb) {
        const rightTxt = (q.ans || []).map((i) => q.opts[i]).filter(Boolean).join(' / ');
        fb.className = 'duel-mini-fb is-bad';
        fb.textContent = origIdx < 0 ? `⏱ Tempo esgotado! Correta: ${rightTxt}` : `✕ Correta: ${rightTxt}`;
      }
      window.ALTAR_SFX?.play('wrong');
    }

    if (U.$('#duelScoreChip')) U.$('#duelScoreChip').textContent = `${duelScore} pts`;
    renderDuelLives();

    clearDuelNextTimeout();
    duelNextTimeoutId = setTimeout(() => {
      duelNextTimeoutId = null;
      if (!duelActive) return;
      if (Number.isFinite(cfg.lives) && duelLives <= 0) {
        endDuel(false, 'lives');
      } else {
        duelIdx += 1;
        renderDuelQuestion();
      }
    }, cfg.timerPerQ ? 900 : 520);
  }

  function endDuel(manual, reason = 'lives') {
    stopDuelTimer();
    duelActive = false;
    const cfg = getDuelConfig();
    const total = duelHits + duelMisses;
    const acc = total > 0 ? Math.round((duelHits / total) * 100) : 0;
    const isNew = saveDuelBest(getDuelBestKey(duelMode, duelLesson), duelScore);
    updateDuelBestChip();
    U.$('#duelPlay')?.classList.add('hidden');
    U.$('#duelSetup')?.classList.add('hidden');
    U.$('#duelEnd')?.classList.remove('hidden');

    const txt = U.$('#duelEndText');
    if (txt) {
      let prefix = 'Duelo encerrado.';
      if (!manual) {
        if (reason === 'time') prefix = 'Tempo esgotado! (60s)';
        else if (cfg.id === 'hardcore') prefix = 'Fim de jogo — no Hardcore, 1 erro já elimina!';
        else prefix = 'Fim de jogo — suas vidas acabaram!';
      }
      txt.textContent = `${prefix}${isNew ? ' 🏆 Novo recorde!' : ''}`;
    }

    const statsEl = U.$('#duelEndStats');
    if (statsEl) {
      statsEl.innerHTML = `
        <div class="duel-end-stat"><strong>${duelScore}</strong><span>Pontos</span></div>
        <div class="duel-end-stat"><strong>${acc}%</strong><span>Precisão (${duelHits}/${total})</span></div>
        <div class="duel-end-stat"><strong>x${duelBestCombo}</strong><span>Melhor combo</span></div>
        <div class="duel-end-stat"><strong>${duelMisses}</strong><span>Erros</span></div>
      `;
    }
  }

  // ==================== JOGOS: PARES & CRONOLOGIA ====================
  function pausePairsTimer() {
    if (pairTimerId) { clearInterval(pairTimerId); pairTimerId = null; }
  }

  function ensurePairsTimerRunning() {
    const pairsPane = U.$('#gameMode-pairs');
    const jogoTab = U.$('#tab-jogo');
    const round = D.PAIR_ROUNDS && D.PAIR_ROUNDS[pairRound];
    if (!round || !pairsPane || !jogoTab || jogoTab.classList.contains('hidden') || pairsPane.classList.contains('hidden')) return;
    if (pairTimerId || pairMatched.size >= round.pairs.length) return;
    pairTimerId = setInterval(() => {
      pairElapsed += 1;
      if (U.$('#pairTimer')) U.$('#pairTimer').textContent = U.formatTime(pairElapsed);
    }, 1000);
  }

  function initPairsRound(roundIdx = pairRound) {
    pausePairsTimer();
    if (!Array.isArray(D.PAIR_ROUNDS) || !D.PAIR_ROUNDS.length) return;
    pairRound = (roundIdx + D.PAIR_ROUNDS.length) % D.PAIR_ROUNDS.length;
    pairSelLeft = null; pairSelRight = null; pairMatched = new Set(); pairMistakes = 0; pairElapsed = 0;
    const round = D.PAIR_ROUNDS[pairRound];
    const leftArr = U.shuffle(round.pairs.map((p, i) => ({ idx: i, txt: p[0] })));
    const rightArr = U.shuffle(round.pairs.map((p, i) => ({ idx: i, txt: p[1] })));

    if (U.$('#pairRoundLabel')) U.$('#pairRoundLabel').textContent = `Rodada ${pairRound + 1} / ${D.PAIR_ROUNDS.length}`;
    if (U.$('#pairFound')) U.$('#pairFound').textContent = `Pares: 0/${round.pairs.length}`;
    if (U.$('#pairMistakes')) U.$('#pairMistakes').textContent = 'Erros: 0';
    if (U.$('#pairTimer')) U.$('#pairTimer').textContent = '00:00';
    const best = state.pairBest[pairRound];
    if (U.$('#pairBest')) U.$('#pairBest').textContent = best ? `Recorde: ${U.formatTime(best)}` : 'Recorde: —';

    const leftEl = U.$('#pairsLeft');
    const rightEl = U.$('#pairsRight');
    if (leftEl) leftEl.innerHTML = leftArr.map((it) => `<button type="button" class="tile" data-side="L" data-pidx="${it.idx}">${U.escapeHtml(it.txt)}</button>`).join('');
    if (rightEl) rightEl.innerHTML = rightArr.map((it) => `<button type="button" class="tile" data-side="R" data-pidx="${it.idx}">${U.escapeHtml(it.txt)}</button>`).join('');
    U.$$('#pairsLeft .tile, #pairsRight .tile').forEach((tile) => {
      tile.addEventListener('click', () => onPairClick(tile));
    });
  }

  function onPairClick(tile) {
    if (tile.classList.contains('matched')) return;
    ensurePairsTimerRunning();
    const side = tile.dataset.side;
    const idx = Number(tile.dataset.pidx);
    if (side === 'L') {
      U.$$('#pairsLeft .tile').forEach((t) => t.classList.remove('selected'));
      tile.classList.add('selected'); pairSelLeft = { idx, tile };
    } else {
      U.$$('#pairsRight .tile').forEach((t) => t.classList.remove('selected'));
      tile.classList.add('selected'); pairSelRight = { idx, tile };
    }
    if (pairSelLeft && pairSelRight) {
      const a = pairSelLeft, b = pairSelRight;
      pairSelLeft = null; pairSelRight = null;
      a.tile.classList.remove('selected'); b.tile.classList.remove('selected');
      if (a.idx === b.idx) {
        a.tile.classList.add('matched'); b.tile.classList.add('matched');
        pairMatched.add(a.idx);
        const total = D.PAIR_ROUNDS[pairRound].pairs.length;
        if (U.$('#pairFound')) U.$('#pairFound').textContent = `Pares: ${pairMatched.size}/${total}`;
        U.haptic(15, state.prefs.vibrate);
        if (pairMatched.size === total) {
          pausePairsTimer(); ensureToday();
          const rKey = String(pairRound);
          let xpGain = 5;
          if (!state.claimed.pairRounds.includes(rKey)) {
            state.claimed.pairRounds.push(rKey); xpGain = 20;
          }
          state.xp += xpGain;
          const prevBest = state.pairBest[pairRound];
          if (!prevBest || pairElapsed < prevBest) state.pairBest[pairRound] = pairElapsed;
          persist();
          if (U.$('#pairBest')) U.$('#pairBest').textContent = `Recorde: ${U.formatTime(state.pairBest[pairRound])}`;
          U.toast(`Concluída em ${U.formatTime(pairElapsed)}! +${xpGain} XP`);
        }
      } else {
        pairMistakes += 1;
        if (U.$('#pairMistakes')) U.$('#pairMistakes').textContent = `Erros: ${pairMistakes}`;
        a.tile.classList.add('wrong'); b.tile.classList.add('wrong');
        U.haptic([30, 30], state.prefs.vibrate);
        setTimeout(() => { a.tile.classList.remove('wrong'); b.tile.classList.remove('wrong'); }, 380);
      }
    }
  }

  function initChronoRound(idx = chronoRound, doShuffle = true) {
    if (!Array.isArray(D.CHRONO_ROUNDS) || !D.CHRONO_ROUNDS.length) return;
    chronoRound = (idx + D.CHRONO_ROUNDS.length) % D.CHRONO_ROUNDS.length;
    const round = D.CHRONO_ROUNDS[chronoRound];
    const base = round.items.map((txt, orig) => ({ orig, txt }));
    chronoOrder = doShuffle ? U.shuffle(base.slice()) : base;
    if (U.$('#chronoRoundLabel')) U.$('#chronoRoundLabel').textContent = `Rodada ${chronoRound + 1} / ${D.CHRONO_ROUNDS.length}`;
    if (U.$('#chronoTitle')) U.$('#chronoTitle').textContent = round.title;
    U.$('#chronoFeedback')?.classList.add('hidden');
    renderChronoList(null);
  }

  function renderChronoList(markResult) {
    const list = U.$('#chronoList');
    if (!list) return;
    list.innerHTML = chronoOrder.map((it, pos) => {
      const cls = markResult ? (it.orig === pos ? ' ok' : ' bad') : '';
      return `
        <div class="chrono-item${cls}">
          <div style="display:flex;align-items:center;gap:10px;min-width:0;">
            <span class="chrono-num">${pos + 1}</span>
            <span style="font-size:0.89rem;font-weight:600;">${U.escapeHtml(it.txt)}</span>
          </div>
          <div class="chrono-actions">
            <button type="button" class="icon-btn" data-cmove="${pos}" data-dir="-1" aria-label="Mover para cima"${pos === 0 ? ' disabled' : ''}>↑</button>
            <button type="button" class="icon-btn" data-cmove="${pos}" data-dir="1" aria-label="Mover para baixo"${pos === chronoOrder.length - 1 ? ' disabled' : ''}>↓</button>
          </div>
        </div>
      `;
    }).join('');
    U.$$('[data-cmove]', list).forEach((btn) => {
      btn.addEventListener('click', () => {
        const pos = Number(btn.dataset.cmove), dir = Number(btn.dataset.dir), tgt = pos + dir;
        if (tgt < 0 || tgt >= chronoOrder.length) return;
        const tmp = chronoOrder[pos]; chronoOrder[pos] = chronoOrder[tgt]; chronoOrder[tgt] = tmp;
        renderChronoList(null);
      });
    });
  }

  function checkChrono() {
    ensureToday();
    const okCount = chronoOrder.filter((it, pos) => it.orig === pos).length;
    const allOk = okCount === chronoOrder.length;
    renderChronoList(true);
    const fb = U.$('#chronoFeedback');
    let xpMsg = '';
    if (allOk) {
      const rKey = String(chronoRound);
      if (!state.claimed.chronoRounds.includes(rKey)) {
        state.claimed.chronoRounds.push(rKey); state.xp += 20; xpMsg = ' +20 XP';
      } else { xpMsg = ' (já pontuada hoje)'; }
      persist();
      U.haptic([15, 25, 15], state.prefs.vibrate);
    }
    if (fb) {
      fb.classList.remove('hidden', 'ok', 'bad');
      fb.classList.add(allOk ? 'ok' : 'bad');
      fb.innerHTML = allOk
        ? `<strong>✓ Ordem perfeita! (${okCount}/${chronoOrder.length})${xpMsg}</strong>`
        : `<strong>${okCount}/${chronoOrder.length} na posição correta.</strong> Ajuste os itens em vermelho usando ↑ / ↓.`;
    }
  }

  // ==================== SIMULADO PERSONALIZADO & REVISÃO ====================
  function ensureExamCustomUI() {
    const setup = U.$('#examSetup');
    const startBtn = U.$('#btnStartExam');
    if (!setup || !startBtn || U.$('#examCustomBox')) return;

    if (examCustom.lessons.size === 0 && Array.isArray(D.LESSONS)) {
      D.LESSONS.forEach((l) => examCustom.lessons.add(l.id));
    }

    const box = document.createElement('div');
    box.id = 'examCustomBox';
    box.className = 'exam-custom-box';
    box.innerHTML = `
      <div class="exam-custom-row">
        <span class="exam-custom-lbl">Lições incluídas</span>
        <div class="exam-custom-chips" id="examLessonChips">
          ${(D.LESSONS || []).map((l) => `<button type="button" class="seg-btn active" data-ec-lesson="${U.escapeHtml(l.id)}">L${U.escapeHtml(l.numero)}</button>`).join('')}
        </div>
      </div>
      <div class="exam-custom-row">
        <span class="exam-custom-lbl">Tipos de questão</span>
        <div class="exam-custom-chips" id="examTypeChips">
          <button type="button" class="seg-btn active" data-ec-type="ME">Múltipla escolha</button>
          <button type="button" class="seg-btn active" data-ec-type="VF">V / F</button>
          <button type="button" class="seg-btn active" data-ec-type="MS">Múltipla seleção</button>
        </div>
      </div>
      <div class="exam-custom-row">
        <span class="exam-custom-lbl">Filtros extras</span>
        <div class="exam-custom-chips">
          <button type="button" class="seg-btn" id="ecTrapOnly">Só Pegadinhas</button>
          <button type="button" class="seg-btn" id="ecFavOnly">Só Favoritas</button>
          <button type="button" class="seg-btn" id="ecPrioErrors">Priorizar Erros</button>
          <button type="button" class="seg-btn" id="ecRealMode">Modo Prova Real</button>
        </div>
      </div>
      <div class="exam-custom-row">
        <span class="exam-custom-lbl">Ritmo do cronômetro</span>
        <div class="exam-custom-chips" id="examPaceChips">
          <button type="button" class="seg-btn" data-ec-pace="60">60s/q</button>
          <button type="button" class="seg-btn active" data-ec-pace="90">90s/q (padrão)</button>
          <button type="button" class="seg-btn" data-ec-pace="120">120s/q</button>
          <button type="button" class="seg-btn" data-ec-pace="0">Livre (sem limite)</button>
        </div>
      </div>
      <div class="exam-avail-bar">
        <span id="examAvailText">Carregando questões…</span>
        <button type="button" class="btn btn-sm" id="ecResetFilters">Restaurar tudo</button>
      </div>
    `;
    setup.insertBefore(box, startBtn.parentElement);

    U.$$('[data-ec-lesson]', box).forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.dataset.ecLesson;
        if (examCustom.lessons.has(id)) {
          if (examCustom.lessons.size > 1) examCustom.lessons.delete(id);
          else { U.toast('Mantenha ao menos 1 lição selecionada.'); return; }
        } else {
          examCustom.lessons.add(id);
        }
        btn.classList.toggle('active', examCustom.lessons.has(id));
        updateExamAvailability();
      });
    });

    U.$$('[data-ec-type]', box).forEach((btn) => {
      btn.addEventListener('click', () => {
        const t = btn.dataset.ecType;
        if (examCustom.types.has(t)) {
          if (examCustom.types.size > 1) examCustom.types.delete(t);
          else { U.toast('Mantenha ao menos 1 tipo selecionado.'); return; }
        } else {
          examCustom.types.add(t);
        }
        btn.classList.toggle('active', examCustom.types.has(t));
        updateExamAvailability();
      });
    });

    U.$('#ecTrapOnly', box)?.addEventListener('click', (e) => {
      examCustom.trapOnly = !examCustom.trapOnly;
      e.currentTarget.classList.toggle('active', examCustom.trapOnly);
      updateExamAvailability();
    });
    U.$('#ecFavOnly', box)?.addEventListener('click', (e) => {
      examCustom.favOnly = !examCustom.favOnly;
      e.currentTarget.classList.toggle('active', examCustom.favOnly);
      updateExamAvailability();
    });
    U.$('#ecPrioErrors', box)?.addEventListener('click', (e) => {
      examCustom.prioritizeErrors = !examCustom.prioritizeErrors;
      e.currentTarget.classList.toggle('active', examCustom.prioritizeErrors);
      updateExamAvailability();
    });
    U.$('#ecRealMode', box)?.addEventListener('click', (e) => {
      examCustom.realMode = !examCustom.realMode;
      e.currentTarget.classList.toggle('active', examCustom.realMode);
    });

    U.$$('[data-ec-pace]', box).forEach((btn) => {
      btn.addEventListener('click', () => {
        examCustom.paceSec = Number(btn.dataset.ecPace);
        U.$$('[data-ec-pace]', box).forEach((b) => b.classList.toggle('active', b === btn));
        updateExamAvailability();
      });
    });

    U.$('#ecResetFilters', box)?.addEventListener('click', () => {
      examCustom.lessons = new Set((D.LESSONS || []).map((l) => l.id));
      examCustom.types = new Set(['ME', 'VF', 'MS']);
      examCustom.trapOnly = false;
      examCustom.favOnly = false;
      examCustom.prioritizeErrors = false;
      examCustom.paceSec = 90;
      examCustom.realMode = false;
      U.$$('[data-ec-lesson]', box).forEach((b) => b.classList.add('active'));
      U.$$('[data-ec-type]', box).forEach((b) => b.classList.add('active'));
      U.$('#ecTrapOnly', box)?.classList.remove('active');
      U.$('#ecFavOnly', box)?.classList.remove('active');
      U.$('#ecPrioErrors', box)?.classList.remove('active');
      U.$('#ecRealMode', box)?.classList.remove('active');
      U.$$('[data-ec-pace]', box).forEach((b) => b.classList.toggle('active', b.dataset.ecPace === '90'));
      updateExamAvailability();
    });

    ensureChallengeUI();
  }

  function getFilteredExamPool() {
    const pool = (D.QUESTIONS || []).filter((q) => {
      if (examCustom.lessons.size && !examCustom.lessons.has(q.ch)) return false;
      if (examCustom.types.size && !examCustom.types.has(q.type)) return false;
      if (examCustom.trapOnly && !isTrapQuestion(q)) return false;
      if (examCustom.favOnly && !isFavorite(q.id)) return false;
      return true;
    });
    if (!examCustom.prioritizeErrors) return U.shuffle(pool.slice());
    const errs = U.shuffle(pool.filter((q) => Boolean(state.errors[q.id])));
    const rest = U.shuffle(pool.filter((q) => !state.errors[q.id]));
    return errs.concat(rest);
  }

  function updateExamAvailability() {
    ensureExamCustomUI();
    const availEl = U.$('#examAvailText');
    const startBtn = U.$('#btnStartExam');
    const poolCount = getFilteredExamPool().length;

    U.$$('[data-elen]').forEach((b) => {
      const n = Number(b.dataset.elen) || 10;
      if (examCustom.paceSec === 0) b.textContent = `${n} questões (livre)`;
      else {
        const mins = Math.round((n * examCustom.paceSec) / 60);
        b.textContent = `${n} questões (${mins} min)`;
      }
    });

    if (availEl) {
      if (poolCount === 0) {
        availEl.innerHTML = `<strong style="color:var(--bad);">0 questões disponíveis</strong> — ajuste os filtros acima.`;
      } else if (poolCount < examLen) {
        availEl.innerHTML = `<strong style="color:var(--warn);">${poolCount} disponíveis</strong> — o simulado usará todas as ${poolCount}.`;
      } else {
        availEl.innerHTML = `<strong style="color:var(--ok);">${poolCount} questões disponíveis</strong> para montar sua prova.`;
      }
    }
    if (startBtn) startBtn.disabled = poolCount === 0;
  }

  function stopExamTimer() {
    if (examTimerId) { clearInterval(examTimerId); examTimerId = null; }
  }

  function stopFreeTimer() {
    if (freeTimerId) { clearInterval(freeTimerId); freeTimerId = null; }
    freeRunning = false;
  }

  function updateExamPaceChip() {
    if (!exam) return;
    const timerEl = U.$('#examTimer');
    if (!timerEl || !timerEl.parentElement) return;
    let chip = U.$('#examPaceChip');
    if (!chip) {
      chip = document.createElement('span');
      chip.id = 'examPaceChip';
      chip.className = 'chip q-timer-chip';
      timerEl.parentElement.insertBefore(chip, timerEl.nextSibling);
    }
    const spent = exam.paceTargetSec === 0 ? (exam.elapsedSec || 0) : Math.max(0, exam.totalSec - exam.remainSec);
    const answered = Object.values(exam.answers || {}).filter((a) => a.length > 0).length;
    const avg = answered > 0 ? Math.round(spent / answered) : spent;
    if (!exam.paceTargetSec) {
      chip.className = 'chip q-timer-chip';
      chip.textContent = answered > 0 ? `Média: ${avg}s/q (livre)` : 'Modo livre';
      return;
    }
    const target = exam.paceTargetSec;
    if (answered === 0 && spent < target * 0.7) {
      chip.className = 'chip q-timer-chip';
      chip.textContent = `Meta: ${target}s/q`;
    } else if (avg <= target) {
      chip.className = 'chip ok q-timer-chip';
      chip.textContent = `Ritmo ok (${avg}s/q)`;
    } else if (avg <= target * 1.25) {
      chip.className = 'chip warn q-timer-chip';
      chip.textContent = `Atenção (${avg}s/q)`;
    } else {
      chip.className = 'chip bad q-timer-chip';
      chip.textContent = `Acelere! (${avg}s/q)`;
    }
  }

  function startExam(saved) {
    stopExamTimer();
    examEliminated = {};
    if (saved && Array.isArray(saved.questions) && saved.questions.length) {
      exam = saved;
      if (!exam.optOrders || typeof exam.optOrders !== 'object') exam.optOrders = {};
      if (!exam.answers || typeof exam.answers !== 'object') exam.answers = {};
      if (!Array.isArray(exam.flags)) exam.flags = [];
      if (typeof exam.paceTargetSec !== 'number') {
        exam.paceTargetSec = Math.round((exam.totalSec || exam.questions.length * 90) / exam.questions.length);
      }
      if (typeof exam.remainSec === 'number') exam.remainSec = Math.max(0, exam.remainSec);
      if (typeof exam.elapsedSec !== 'number') {
        exam.elapsedSec = exam.paceTargetSec === 0 ? 0 : Math.max(0, (exam.totalSec || 0) - (exam.remainSec || 0));
      }
    } else {
      const pool = getFilteredExamPool();
      if (!pool.length) { U.toast('Nenhuma questão encontrada para esses filtros.'); return; }
      const qs = pool.slice(0, Math.min(examLen, pool.length));
      const orders = {};
      qs.forEach((q) => {
        const idxs = q.opts.map((_, i) => i);
        orders[q.id] = q.type === 'VF' ? idxs : U.shuffle(idxs.slice());
      });
      const pace = examCustom.paceSec;
      const totalSec = pace === 0 ? 0 : qs.length * pace;
      exam = {
        questions: qs,
        optOrders: orders,
        answers: {},
        flags: [],
        cur: 0,
        remainSec: totalSec,
        totalSec,
        elapsedSec: 0,
        paceTargetSec: pace,
        filters: {
          lessons: Array.from(examCustom.lessons),
          types: Array.from(examCustom.types),
          trapOnly: examCustom.trapOnly,
          favOnly: examCustom.favOnly,
          prioritizeErrors: examCustom.prioritizeErrors
        }
      };
    }
    state.savedExam = exam;
    persist();
    U.$('#examSetup')?.classList.add('hidden');
    U.$('#examResult')?.classList.add('hidden');
    U.$('#examActive')?.classList.remove('hidden');
    ensureRealExamActiveButton();
    if (examCustom.realMode) setRealExamMode(true);
    renderExamQuestion();
    examTimerId = setInterval(() => {
      if (!exam) return;
      if (exam.paceTargetSec === 0) {
        exam.elapsedSec = (exam.elapsedSec || 0) + 1;
        if (U.$('#examTimer')) U.$('#examTimer').textContent = U.formatTime(exam.elapsedSec);
        if (exam.elapsedSec % 5 === 0) { state.savedExam = exam; safeSave(); }
      } else {
        exam.remainSec -= 1;
        exam.elapsedSec = Math.max(0, exam.totalSec - exam.remainSec);
        if (U.$('#examTimer')) U.$('#examTimer').textContent = U.formatTime(Math.max(0, exam.remainSec));
        if (exam.remainSec % 5 === 0) { state.savedExam = exam; safeSave(); }
        if (exam.remainSec <= 0) submitExam(true);
      }
      updateExamPaceChip();
    }, 1000);
  }

  function renderExamQuestion() {
    if (!exam) return;
    exam.cur = Math.max(0, Math.min(exam.questions.length - 1, exam.cur));
    const q = exam.questions[exam.cur];
    const order = exam.optOrders[q.id] || q.opts.map((_, i) => i);
    const chosen = exam.answers[q.id] || [];
    const elimSet = examEliminated[q.id] || new Set();
    const letters = ['A', 'B', 'C', 'D', 'E'];
    if (U.$('#examTimer')) {
      U.$('#examTimer').textContent = U.formatTime(exam.paceTargetSec === 0 ? (exam.elapsedSec || 0) : Math.max(0, exam.remainSec));
    }
    updateExamPaceChip();
    if (U.$('#examQText')) U.$('#examQText').innerHTML = `${exam.cur + 1}. ${formatQuestionWithNegHighlight(q.q)}`;
    U.$('#examMsHint')?.classList.toggle('hidden', q.type !== 'MS');
    const flagBtn = U.$('#btnExamFlag');
    if (flagBtn) flagBtn.textContent = exam.flags.includes(q.id) ? '★ Marcada' : 'Marcar p/ revisar';

    const dots = U.$('#examDots');
    if (dots) {
      dots.innerHTML = exam.questions.map((item, i) => {
        const cls = ['q-dot'];
        if ((exam.answers[item.id] || []).length) cls.push('answered');
        if (exam.flags.includes(item.id)) cls.push('flagged');
        if (i === exam.cur) cls.push('cur');
        return `<button type="button" class="${cls.join(' ')}" data-edot="${i}">${i + 1}</button>`;
      }).join('');
      U.$$('[data-edot]', dots).forEach((b) => {
        b.addEventListener('click', () => { exam.cur = Number(b.dataset.edot); renderExamQuestion(); });
      });
    }

    const opts = U.$('#examQOpts');
    if (opts) {
      opts.innerHTML = order.map((origIdx, dispIdx) => {
        const keyLbl = q.type === 'VF' ? (origIdx === 0 ? 'V' : 'F') : (letters[dispIdx] || String(dispIdx + 1));
        const isElim = elimSet.has(origIdx);
        return `
          <div class="opt-row">
            <button type="button" class="opt-btn${chosen.includes(origIdx) ? ' selected' : ''}${isElim ? ' is-eliminated' : ''}" data-eorig="${origIdx}">
              <span class="opt-key">${keyLbl}</span>
              <span class="opt-text" style="flex:1;min-width:0;text-align:left;">${U.escapeHtml(q.opts[origIdx])}</span>
            </button>
            <button type="button" class="opt-elim-btn${isElim ? ' is-active' : ''}" data-eelim="${origIdx}" title="${isElim ? 'Restaurar alternativa' : 'Riscar alternativa'}" aria-label="${isElim ? 'Restaurar alternativa' : 'Riscar alternativa'}">${isElim ? '↶' : '×'}</button>
          </div>
        `;
      }).join('');
      U.$$('[data-eorig]', opts).forEach((btn) => {
        btn.addEventListener('click', () => {
          const orig = Number(btn.dataset.eorig);
          selectExamOption(q, orig);
        });
      });
      U.$$('[data-eelim]', opts).forEach((btn) => {
        btn.addEventListener('click', (e) => {
          e.preventDefault();
          e.stopPropagation();
          const orig = Number(btn.dataset.eelim);
          if (!examEliminated[q.id]) examEliminated[q.id] = new Set();
          if (examEliminated[q.id].has(orig)) {
            examEliminated[q.id].delete(orig);
          } else {
            examEliminated[q.id].add(orig);
            if (Array.isArray(exam.answers[q.id]) && exam.answers[q.id].includes(orig)) {
              exam.answers[q.id] = exam.answers[q.id].filter((x) => x !== orig);
              state.savedExam = exam;
              safeSave();
            }
          }
          renderExamQuestion();
        });
      });
    }
  }

  function selectExamOption(q, orig) {
    if (!exam) return;
    if (q.type === 'MS') {
      const set = new Set(exam.answers[q.id] || []);
      if (set.has(orig)) set.delete(orig);
      else set.add(orig);
      exam.answers[q.id] = Array.from(set).sort((a, b) => a - b);
    } else {
      exam.answers[q.id] = [orig];
    }
    state.savedExam = exam;
    safeSave();
    renderExamQuestion();
  }

  function submitExam(fromTimeout = false) {
    if (!exam) return;
    if (confirmResolver) resolveConfirm(false);
    ensureToday();
    stopExamTimer();
    setRealExamMode(false);
    let correct = 0;
    const savedAnswers = {};
    const savedOrders = {};
    const questionIds = [];
    const details = exam.questions.map((q, idx) => {
      const sel = (exam.answers[q.id] || []).slice().sort((a, b) => a - b);
      savedAnswers[q.id] = sel;
      savedOrders[q.id] = exam.optOrders[q.id] || q.opts.map((_, i) => i);
      questionIds.push(String(q.id));
      const tgt = q.ans.slice().sort((a, b) => a - b);
      const ok = sel.length === tgt.length && sel.every((v, i) => v === tgt[i]);
      if (ok) {
        correct += 1;
        if (state.errors[q.id]) {
          delete state.errors[q.id];
          state.recoveredErrors = (state.recoveredErrors || 0) + 1;
        }
      } else {
        const prev = state.errors[q.id] || { note: '', count: 0 };
        state.errors[q.id] = { note: prev.note || '', count: prev.count + 1, last: new Date().toISOString() };
      }
      state.totalAnswered += 1;
      if (ok) state.totalCorrect += 1;
      if (!state.chapterStats[q.ch]) state.chapterStats[q.ch] = { answered: 0, correct: 0 };
      state.chapterStats[q.ch].answered += 1;
      if (ok) state.chapterStats[q.ch].correct += 1;
      return { q, sel, ok, origPos: idx + 1 };
    });

    const total = exam.questions.length;
    const wrong = total - correct;
    const spent = exam.paceTargetSec === 0
      ? Math.max(1, exam.elapsedSec || 1)
      : Math.max(1, exam.totalSec - Math.max(0, exam.remainSec));
    const avgSec = Math.round(spent / total);
    const grade = Math.round((correct / total) * 100) / 10;
    const completionBonus = grade >= 6 ? 25 : 0;
    state.xp += correct * 8 + completionBonus;
    state.goalDone += total;
    state.savedExam = null;
    state.examHistory.unshift({
      date: new Date().toISOString(),
      total, correct, grade, seconds: spent, avgSec,
      paceTargetSec: exam.paceTargetSec || 0,
      questionIds,
      answers: savedAnswers,
      optOrders: savedOrders,
      filters: exam.filters || null
    });
    state.examHistory = state.examHistory.slice(0, 30);
    lastExamResult = { total, correct, wrong, grade, spent, details };
    exam = null;
    persist();

    U.beep(state.prefs.sound);
    U.haptic([25, 40, 25], state.prefs.vibrate);
    if (fromTimeout) U.toast('Tempo esgotado! Simulado entregue e corrigido.');
    U.$('#examActive')?.classList.add('hidden');
    U.$('#examResult')?.classList.remove('hidden');
    if (U.$('#examGrade')) U.$('#examGrade').textContent = grade.toFixed(1).replace('.', ',');
    if (U.$('#resCorrect')) U.$('#resCorrect').textContent = String(correct);
    if (U.$('#resWrong')) U.$('#resWrong').textContent = String(wrong);
    if (U.$('#resTime')) U.$('#resTime').textContent = U.formatTime(spent);
    if (U.$('#resPace')) U.$('#resPace').textContent = `${avgSec}s`;
    gabFilter = 'all';
    renderGabarito();
  }

  function renderGabaritoList(container, details, filterMode, onRefresh) {
    const list = details.filter((d) => filterMode === 'all' || !d.ok);
    if (!list.length) {
      container.innerHTML = `<div class="study-block" style="margin-top:10px;text-align:center;"><p class="muted">Nenhum erro neste simulado! Parabéns!</p></div>`;
      return;
    }
    container.innerHTML = list.map((d, i) => {
      const fav = isFavorite(d.q.id);
      const les = D.LESSONS.find((l) => l.id === d.q.ch);
      return `
        <div class="gabarito-item ${d.ok ? 'ok' : 'bad'}">
          <div class="quiz-head" style="margin-bottom:6px;align-items:center;">
            <div class="btn-row">
              <span class="chip ${d.ok ? 'ok' : 'bad'}">${d.ok ? '✓ Acerto' : '✕ Erro'}</span>
              <span class="chip teal">${U.escapeHtml(les ? `Lição ${les.numero}` : d.q.ch)}</span>
            </div>
            <button type="button" class="btn-fav-q${fav ? ' is-active' : ''}" data-gab-fav="${U.escapeHtml(d.q.id)}" aria-pressed="${fav ? 'true' : 'false'}">${fav ? '★ Favorita' : '☆ Favoritar'}</button>
          </div>
          <p style="font-weight:700;margin-bottom:6px;">${d.origPos}. ${U.escapeHtml(d.q.q)}</p>
          <p class="muted" style="font-size:0.86rem;"><strong>Correta:</strong> ${U.escapeHtml(d.q.ans.map((x) => d.q.opts[x]).join(' / '))}</p>
          ${!d.ok && d.sel.length ? `<p class="muted" style="font-size:0.86rem;"><strong>Sua escolha:</strong> ${U.escapeHtml(d.sel.map((x) => d.q.opts[x]).join(' / '))}</p>` : ''}
          ${!d.ok && !d.sel.length ? `<p class="muted" style="font-size:0.86rem;"><strong>Sua escolha:</strong> Em branco</p>` : ''}
          <p style="font-size:0.86rem;margin-top:6px;">${U.escapeHtml(d.q.exp)}</p>
          <div class="ai-help-row">
            ${les ? `<button type="button" class="btn btn-sm" data-gab-lesson="${U.escapeHtml(d.q.ch)}">Abrir Lição ${U.escapeHtml(les.numero)}</button>` : ''}
            <button type="button" class="btn btn-sm" data-gab-ai="${i}" data-target="gemini">Gemini</button>
            <button type="button" class="btn btn-sm" data-gab-ai="${i}" data-target="chatgpt">ChatGPT</button>
          </div>
        </div>
      `;
    }).join('');
    U.$$('[data-gab-fav]', container).forEach((btn) => {
      btn.addEventListener('click', () => { toggleFavorite(btn.dataset.gabFav); onRefresh(); });
    });
    U.$$('[data-gab-lesson]', container).forEach((btn) => {
      btn.addEventListener('click', () => openLessonModal(btn.dataset.gabLesson));
    });
    U.$$('[data-gab-ai]', container).forEach((btn) => {
      btn.addEventListener('click', () => {
        const d = list[Number(btn.dataset.gabAi)];
        if (d) copyAndOpenAi(buildAiPrompt(d.q, d.sel), btn.dataset.target);
      });
    });
  }

  function renderGabarito() {
    const el = U.$('#examGabarito');
    if (!el || !lastExamResult) return;
    U.$('#btnGabAll')?.classList.toggle('active', gabFilter === 'all');
    U.$('#btnGabWrong')?.classList.toggle('active', gabFilter === 'wrong');
    renderGabaritoList(el, lastExamResult.details, gabFilter, renderGabarito);
  }

  function ensureExamReviewModal() {
    let el = U.$('#modalExamReview');
    if (el) return el;
    el = document.createElement('div');
    el.id = 'modalExamReview';
    el.className = 'modal-backdrop hidden';
    el.setAttribute('role', 'dialog');
    el.setAttribute('aria-modal', 'true');
    el.setAttribute('aria-labelledby', 'examReviewTitle');
    el.innerHTML = `
      <div class="modal-sheet" style="max-width:680px;">
        <div class="card-head">
          <div>
            <span class="kicker" id="examReviewKicker">Revisão de Simulado</span>
            <h3 id="examReviewTitle">Histórico</h3>
          </div>
          <button type="button" class="icon-btn" id="btnCloseExamReview" aria-label="Fechar">✕</button>
        </div>
        <div id="examReviewSummary" style="margin-bottom:12px;"></div>
        <div class="btn-row" style="margin-bottom:10px;">
          <button type="button" class="seg-btn active" id="btnRevAll">Todas</button>
          <button type="button" class="seg-btn" id="btnRevWrong">Só erros</button>
        </div>
        <div id="examReviewList"></div>
      </div>
    `;
    const lessonModal = U.$('#modalLesson');
    if (lessonModal && lessonModal.parentNode === document.body) {
      document.body.insertBefore(el, lessonModal);
    } else {
      document.body.appendChild(el);
    }
    U.$('#btnCloseExamReview', el)?.addEventListener('click', () => U.closeModal('#modalExamReview'));
    el.addEventListener('click', (e) => { if (e.target === el) U.closeModal('#modalExamReview'); });
    U.$('#btnRevAll', el)?.addEventListener('click', () => { reviewFilter = 'all'; renderExamReview(); });
    U.$('#btnRevWrong', el)?.addEventListener('click', () => { reviewFilter = 'wrong'; renderExamReview(); });
    return el;
  }

  function renderExamReview() {
    if (!reviewExamData) return;
    const sumEl = U.$('#examReviewSummary');
    const listEl = U.$('#examReviewList');
    U.$('#btnRevAll')?.classList.toggle('active', reviewFilter === 'all');
    U.$('#btnRevWrong')?.classList.toggle('active', reviewFilter === 'wrong');
    const gradeNum = Number(reviewExamData.grade || 0);
    const avg = reviewExamData.avgSec != null
      ? reviewExamData.avgSec
      : Math.round(reviewExamData.seconds / Math.max(1, reviewExamData.total));
    if (sumEl) {
      sumEl.innerHTML = `
        <div class="kpi-row">
          <div class="kpi"><span class="kpi-lbl">Nota</span><span class="kpi-val gold">${gradeNum.toFixed(1).replace('.', ',')}</span></div>
          <div class="kpi"><span class="kpi-lbl">Acertos</span><span class="kpi-val ok">${reviewExamData.correct}/${reviewExamData.total}</span></div>
          <div class="kpi"><span class="kpi-lbl">Tempo</span><span class="kpi-val teal">${U.formatTime(reviewExamData.seconds)}</span></div>
          <div class="kpi"><span class="kpi-lbl">Média/q</span><span class="kpi-val">${avg}s</span></div>
        </div>
      `;
    }
    if (listEl) renderGabaritoList(listEl, reviewExamData.details, reviewFilter, renderExamReview);
  }

  function openExamReview(historyIndex) {
    const h = (state.examHistory || [])[historyIndex];
    if (!h || !Array.isArray(h.questionIds) || !h.questionIds.length) {
      U.toast('Este simulado foi salvo antes da revisão detalhada (v2.5).');
      return;
    }
    const details = h.questionIds.map((qid, idx) => {
      const q = (D.QUESTIONS || []).find((x) => String(x.id) === String(qid));
      if (!q) return null;
      const sel = (h.answers && Array.isArray(h.answers[qid]) ? h.answers[qid] : []).slice().sort((a, b) => a - b);
      const tgt = q.ans.slice().sort((a, b) => a - b);
      const ok = sel.length === tgt.length && sel.every((v, i) => v === tgt[i]);
      return { q, sel, ok, origPos: idx + 1 };
    }).filter(Boolean);

    if (!details.length) { U.toast('Questões deste simulado não encontradas no banco atual.'); return; }
    reviewExamData = { ...h, details };
    reviewFilter = 'all';
    ensureExamReviewModal();
    if (U.$('#examReviewKicker')) U.$('#examReviewKicker').textContent = `Realizado em ${U.formatDateBR(h.date)}`;
    if (U.$('#examReviewTitle')) U.$('#examReviewTitle').textContent = `Simulado • Nota ${Number(h.grade || 0).toFixed(1).replace('.', ',')}`;
    renderExamReview();
    U.openModal('#modalExamReview');
  }

  function updateFreeTimerDisplay() {
    if (U.$('#freeTimerDisplay')) U.$('#freeTimerDisplay').textContent = U.formatTime(freeRemainSec);
    if (U.$('#btnFreeStart')) U.$('#btnFreeStart').textContent = freeRunning ? 'Pausar' : 'Iniciar';
  }

  function toggleFreeTimer() {
    if (freeRunning) { stopFreeTimer(); updateFreeTimerDisplay(); return; }
    freeRunning = true;
    updateFreeTimerDisplay();
    freeTimerId = setInterval(() => {
      freeRemainSec -= 1;
      if (freeRemainSec <= 0) {
        stopFreeTimer(); freeRemainSec = 0;
        U.beep(state.prefs.sound);
        U.haptic([120, 80, 120], state.prefs.vibrate);
        U.toast('Tempo encerrado!');
      }
      updateFreeTimerDisplay();
    }, 1000);
  }

  // ==================== ERROS & DESEMPENHO ====================
  function renderErrorsTab() {
    const statsEl = U.$('#chapterStats');
    const adviceEl = U.$('#weakAdvice');
    if (statsEl) {
      let weakest = null;
      statsEl.innerHTML = D.LESSONS.map((l) => {
        const st = state.chapterStats[l.id] || { answered: 0, correct: 0 };
        const pct = st.answered > 0 ? Math.round((st.correct / st.answered) * 100) : 0;
        if (st.answered >= 2 && (!weakest || pct < weakest.pct)) weakest = { nome: `Lição ${l.numero}`, pct };
        return `
          <div class="stat-row">
            <div class="stat-top">
              <strong>Lição ${U.escapeHtml(l.numero)} — ${U.escapeHtml(l.livro)}</strong>
              <span class="chip ${st.answered === 0 ? '' : pct >= 75 ? 'ok' : pct >= 50 ? 'warn' : 'bad'}">${st.correct}/${st.answered} (${pct}%)</span>
            </div>
            <div class="progress-track"><div class="progress-fill" style="width:${pct}%;"></div></div>
          </div>
        `;
      }).join('');
      if (adviceEl) {
        const rec = state.recoveredErrors || 0;
        const recMsg = rec > 0 ? ` • Volta por cima: ${rec} erro${rec === 1 ? '' : 's'} recuperado${rec === 1 ? '' : 's'}.` : '';
        adviceEl.textContent = (weakest
          ? `Prioridade sugerida: revise ${weakest.nome} (atualmente ${weakest.pct}% de precisão).`
          : 'Responda questões para mapear seus pontos fortes e lições prioritárias.') + recMsg;
      }
    }

    renderTimeAnalysis();

    const filter = U.$('#errFilter')?.value || 'all';
    const allErrIds = Object.keys(state.errors);
    const errIds = allErrIds.filter((id) => {
      const q = D.QUESTIONS.find((x) => String(x.id) === String(id));
      if (!q) return false;
      return filter === 'all' || q.ch === filter;
    });
    if (U.$('#errCountChip')) {
      U.$('#errCountChip').textContent = `${allErrIds.length} erro${allErrIds.length === 1 ? '' : 's'} ativo${allErrIds.length === 1 ? '' : 's'}`;
    }
    const listEl = U.$('#errorsList');
    if (!listEl) return;
    if (!errIds.length) {
      listEl.innerHTML = `<div class="study-block" style="text-align:center;"><p class="muted">Nenhum erro ativo neste filtro. Continue firme!</p></div>`;
      return;
    }
    listEl.innerHTML = errIds.map((id) => {
      const q = D.QUESTIONS.find((x) => String(x.id) === String(id));
      if (!q) return '';
      const err = state.errors[id] || { note: '' };
      const fav = isFavorite(id);
      return `
        <div class="gabarito-item bad">
          <div class="quiz-head" style="margin-bottom:6px;align-items:center;">
            <span class="chip teal">${U.escapeHtml(q.ch)}</span>
            <div class="btn-row">
              <button type="button" class="btn-fav-q${fav ? ' is-active' : ''}" data-err-fav="${U.escapeHtml(id)}">${fav ? '★ Favorita' : '☆ Favoritar'}</button>
              <button type="button" class="btn btn-sm" data-rm-err="${U.escapeHtml(id)}">Marcar dominada</button>
            </div>
          </div>
          <p style="font-weight:700;margin-bottom:6px;">${U.escapeHtml(q.q)}</p>
          <p class="muted" style="font-size:0.85rem;margin-bottom:6px;"><strong>Correta:</strong> ${U.escapeHtml(q.ans.map((i) => q.opts[i]).join(' / '))}</p>
          <p style="font-size:0.85rem;margin-bottom:8px;">${U.escapeHtml(q.exp)}</p>
          <label class="sr-only" for="note_${U.escapeHtml(id)}">Anotação pessoal</label>
          <input type="text" id="note_${U.escapeHtml(id)}" data-err-note="${U.escapeHtml(id)}" placeholder="Sua anotação para não errar mais…" value="${U.escapeHtml(err.note || '')}">
        </div>
      `;
    }).join('');
    U.$$('[data-err-fav]', listEl).forEach((b) => {
      b.addEventListener('click', () => { toggleFavorite(b.dataset.errFav); renderErrorsTab(); });
    });
    U.$$('[data-rm-err]', listEl).forEach((b) => {
      b.addEventListener('click', () => {
        delete state.errors[b.dataset.rmErr];
        state.recoveredErrors = (state.recoveredErrors || 0) + 1;
        persist(); renderErrorsTab();
      });
    });
    U.$$('[data-err-note]', listEl).forEach((inp) => {
      inp.addEventListener('input', U.debounce(() => {
        const id = inp.dataset.errNote;
        if (state.errors[id]) { state.errors[id].note = inp.value; safeSave(); }
      }, 250));
    });
  }

  // ==================== PLANO, MEDALHAS, HISTÓRICO & DIAGNÓSTICO ====================
  function renderPlanoTab() {
    ensureToday();
    injectCheatSheetButtonInPlano();
    const schedEl = U.$('#scheduleList');
    if (schedEl) {
      schedEl.innerHTML = D.SCHEDULE_ITEMS.map((item) => {
        const done = state.scheduleDone.includes(item.id);
        return `<label class="check-item${done ? ' done' : ''}"><input type="checkbox" data-sched="${U.escapeHtml(item.id)}"${done ? ' checked' : ''}><span>${U.escapeHtml(item.label)}</span></label>`;
      }).join('');
      U.$$('[data-sched]', schedEl).forEach((chk) => {
        chk.addEventListener('change', () => {
          const id = chk.dataset.sched;
          const idx = state.scheduleDone.indexOf(id);
          if (chk.checked && idx === -1) {
            state.scheduleDone.push(id);
            if (!state.claimed.schedule.includes(id)) {
              state.claimed.schedule.push(id); state.xp += 15; U.toast('Etapa concluída! +15 XP');
            } else U.toast('Etapa remarcada.');
          } else if (!chk.checked && idx !== -1) state.scheduleDone.splice(idx, 1);
          persist(); renderPlanoTab();
        });
      });
    }
    if (U.$('#scheduleProgress')) U.$('#scheduleProgress').textContent = `${state.scheduleDone.length}/${D.SCHEDULE_ITEMS.length}`;

    const medEl = U.$('#medalsGrid');
    if (medEl) {
      medEl.innerHTML = D.MEDALS.map((m) => {
        const ok = m.check(state);
        return `<div class="medal-card${ok ? ' unlocked' : ''}"><div style="font-size:1.5rem;margin-bottom:4px;">${U.escapeHtml(m.icon)}</div><strong style="font-size:0.88rem;display:block;">${U.escapeHtml(m.title)}</strong><span class="muted" style="font-size:0.77rem;">${U.escapeHtml(m.desc)}</span></div>`;
      }).join('');
    }

    const histEl = U.$('#examHistory');
    if (histEl) {
      if (!state.examHistory.length) {
        histEl.innerHTML = `<p class="muted" style="font-size:0.86rem;">Nenhum simulado entregue ainda.</p>`;
      } else {
        histEl.innerHTML = state.examHistory.map((h, idx) => {
          const gradeNum = Number(h.grade || 0);
          const canReview = Array.isArray(h.questionIds) && h.questionIds.length > 0;
          const avg = h.avgSec != null ? h.avgSec : Math.round(h.seconds / Math.max(1, h.total));
          return `
            <div class="history-row">
              <strong>${U.formatDateBR(h.date)}</strong>
              <span>${h.correct}/${h.total} acertos • ${U.formatTime(h.seconds)} (${avg}s/q)</span>
              <span class="history-row-actions">
                <span class="chip ${gradeNum >= 8 ? 'ok' : gradeNum >= 6 ? 'gold' : 'bad'}">Nota ${gradeNum.toFixed(1).replace('.', ',')}</span>
                ${canReview
                  ? `<button type="button" class="btn btn-sm btn-teal" data-rev-exam="${idx}">Revisar</button>`
                  : `<span class="chip" title="Salvo antes da v2.5">Antigo</span>`}
              </span>
            </div>
          `;
        }).join('');
        U.$$('[data-rev-exam]', histEl).forEach((b) => {
          b.addEventListener('click', () => openExamReview(Number(b.dataset.revExam)));
        });
      }
    }
    renderEvolutionAndHeatmap();
    renderBackupStatus();
    updateDiagnostics();
  }

  function updateDiagnostics() {
    if (U.$('#diagOnline')) U.$('#diagOnline').textContent = navigator.onLine ? 'Online' : 'Offline';
    if (U.$('#diagSize')) U.$('#diagSize').textContent = `${S.sizeKB()} KB`;
  }

  function syncAllAfterStateReplace() {
    stopExamTimer(); stopFreeTimer(); stopQuestionTimer(); pausePairsTimer(); stopDuelTimer();
    setRealExamMode(false);
    exam = null; examEliminated = {}; lastExamResult = null; duelActive = false;
    mcAnsweredMap = {}; mcOptionOrder = {}; mcEliminated = {}; mcSessionTimes = [];
    mcPendingMS.clear();
    shortAnsweredSet.clear(); shortRevealedSet.clear(); shortAttempts = {};
    practiceErrorsOnly = false; trapOnly = false; favOnly = false; guessOnly = false; finalSprintActive = false;
    syncTrapButton(); syncFavFilterButton(); syncGuessFilterButton();
    state.prefs.theme = getValidTheme(state.prefs.theme);
    try { localStorage.setItem(THEME_KEY, state.prefs.theme); } catch (_) { /* noop */ }
    persist(); applyPrefs(); renderLessons();
    rebuildMcQueue(); rebuildShortQueue(); renderShort();
    rebuildFlashQueue(); renderFlash();
    initPairsRound(0); initChronoRound(0, true);
    updateDuelBestChip();
    U.$('#examActive')?.classList.add('hidden');
    U.$('#examResult')?.classList.add('hidden');
    U.$('#examSetup')?.classList.remove('hidden');
    U.$('#btnResumeExam')?.classList.toggle('hidden', !state.savedExam);
    updateExamAvailability();
    renderErrorsTab(); renderPlanoTab();
    window.ALTAR_ESTUDOS_APARTE?.render?.();
    window.ALTAR_HOJE?.render?.();
  }

  // ==================== BACKUP & COMPARTILHAR ====================
  function buildFullBackupJSON() {
    const base = JSON.parse(S.exportJSON(state));
    let arcDone = [];
    try { arcDone = JSON.parse(localStorage.getItem('arena_do_altar_leitura_arc_v1') || '[]'); } catch (_) { arcDone = []; }
    if (!Array.isArray(arcDone)) arcDone = [];
    base.extras = {
      lessonNotes: getLessonNotes(),
      guesses: getGuessIds(),
      duelBests: getDuelBests(),
      arcDone
    };
    return JSON.stringify(base, null, 2);
  }

  function restoreBackupExtras(rawJson) {
    try {
      const parsed = JSON.parse(rawJson);
      const ex = parsed && parsed.extras;
      if (ex && typeof ex === 'object' && !Array.isArray(ex)) {
        if (ex.lessonNotes && typeof ex.lessonNotes === 'object' && !Array.isArray(ex.lessonNotes)) {
          const cleanNotes = {};
          Object.keys(ex.lessonNotes).forEach((k) => {
            if (k !== '__proto__' && k !== 'constructor' && k !== 'prototype' && typeof ex.lessonNotes[k] === 'string') {
              cleanNotes[k] = ex.lessonNotes[k];
            }
          });
          writeJsonLS(LESSON_NOTES_KEY, cleanNotes);
        }
        if (Array.isArray(ex.guesses)) {
          const cleanGuesses = Array.from(new Set(
            ex.guesses.filter((g) => typeof g === 'string' || typeof g === 'number').map((g) => String(g).trim()).filter(Boolean)
          ));
          writeJsonLS(GUESSES_KEY, cleanGuesses);
        }
        if (ex.duelBests && typeof ex.duelBests === 'object' && !Array.isArray(ex.duelBests)) {
          const cleanBests = {};
          Object.keys(ex.duelBests).forEach((k) => {
            const n = Number(ex.duelBests[k]);
            if (k !== '__proto__' && k !== 'constructor' && k !== 'prototype' && Number.isFinite(n) && n >= 0) {
              cleanBests[k] = Math.floor(n);
            }
          });
          writeJsonLS(DUEL_BEST_KEY, cleanBests);
        }
        if (Array.isArray(ex.arcDone)) {
          const cleanArc = Array.from(new Set(
            ex.arcDone.filter((c) => typeof c === 'string').map((c) => c.trim()).filter(Boolean)
          ));
          writeJsonLS('arena_do_altar_leitura_arc_v1', cleanArc);
          if (window.ALTAR_BANCA_2027 && typeof window.ALTAR_BANCA_2027.renderCards === 'function') {
            window.ALTAR_BANCA_2027.renderCards();
          }
        }
      }
    } catch (_) { /* noop */ }
  }

  async function copyBackup() {
    const prevBackup = state.lastBackupAt;
    if (typeof S.markBackupNow === 'function') S.markBackupNow(state);
    const json = buildFullBackupJSON();
    let copied = false;
    try {
      await navigator.clipboard.writeText(json);
      copied = true;
      U.toast('Backup copiado!');
    } catch (_) {
      const res = window.prompt('Copie o JSON de backup abaixo:', json);
      copied = res !== null;
    }
    if (!copied) state.lastBackupAt = prevBackup;
    safeSave();
    renderBackupStatus();
    window.ALTAR_HOJE?.render?.();
  }

  async function pasteBackup() {
    try {
      const txt = await navigator.clipboard.readText();
      if (!txt) throw new Error('vazio');
      state = S.parseBackup(txt);
      restoreBackupExtras(txt);
      syncAllAfterStateReplace();
      U.toast('Backup restaurado!');
    } catch (_) {
      const manual = window.prompt('Cole aqui o texto JSON do backup:');
      if (!manual) return;
      try {
        state = S.parseBackup(manual);
        restoreBackupExtras(manual);
        syncAllAfterStateReplace();
        U.toast('Backup restaurado!');
      } catch (_) {
        U.toast('JSON inválido.');
      }
    }
  }

  function exportJson() {
    if (typeof S.markBackupNow === 'function') S.markBackupNow(state);
    safeSave();
    renderBackupStatus();
    const blob = new Blob([buildFullBackupJSON()], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `arena-do-altar-backup-${U.todayKey()}.json`;
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    U.toast('.JSON baixado!');
    window.ALTAR_HOJE?.render?.();
  }

  function shareText(text) {
    if (navigator.share) {
      navigator.share({ title: 'Arena do Altar', text, url: location.href }).catch(() => {});
    } else if (navigator.clipboard) {
      navigator.clipboard.writeText(`${text}\n${location.href}`).then(() => U.toast('Link copiado!'));
    } else {
      U.toast('Copie o endereço do navegador.');
    }
  }

  // ==================== ATALHOS DE TECLADO (DESKTOP) ====================
  function bindKeyboardShortcuts() {
    document.addEventListener('keydown', (e) => {
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      const tgt = e.target;
      if (tgt && (/^(INPUT|TEXTAREA|SELECT)$/.test(tgt.tagName) || tgt.isContentEditable)) return;
      if (U.$$('.modal-backdrop:not(.hidden)').length > 0) return;
      if (U.$('#hnSheetBackdrop.is-open')) return;

      const key = e.key;
      const lower = key.toLowerCase();
      const quizVisible = !U.$('#tab-quiz')?.classList.contains('hidden');
      const provaVisible = !U.$('#tab-prova')?.classList.contains('hidden');
      const examActiveVisible = provaVisible && !U.$('#examActive')?.classList.contains('hidden');

      if (quizVisible && currentQuizMode === 'mc' && mcQueue.length) {
        const q = mcQueue[mcIdx];
        const ansState = q ? mcAnsweredMap[q.id] : null;
        if (key === 'ArrowRight') {
          if (mcIdx < mcQueue.length - 1) { e.preventDefault(); mcIdx += 1; mcPendingMS.clear(); renderMC(); }
          return;
        }
        if (key === 'ArrowLeft') {
          if (mcIdx > 0) { e.preventDefault(); mcIdx -= 1; mcPendingMS.clear(); renderMC(); }
          return;
        }
        if (key === 'Enter' && q) {
          if (!ansState && q.type === 'MS' && mcPendingMS.size > 0) { e.preventDefault(); confirmMS(); }
          else if (ansState && mcIdx < mcQueue.length - 1) { e.preventDefault(); mcIdx += 1; mcPendingMS.clear(); renderMC(); }
          return;
        }
        if (lower === 'f' && q && q.type !== 'VF') {
          e.preventDefault(); toggleFavorite(q.id); return;
        }
        if (!ansState && q) {
          const order = getOptionOrder(q, state.prefs.shuffleOpts);
          if (q.type === 'VF') {
            if (lower === 'v' || key === '1') { e.preventDefault(); commitSingleMcAnswer(q, 0); return; }
            if (lower === 'f' || key === '2') { e.preventDefault(); commitSingleMcAnswer(q, 1); return; }
          } else {
            const idxMap = { '1': 0, '2': 1, '3': 2, '4': 3, '5': 4, a: 0, b: 1, c: 2, d: 3, e: 4 };
            const dispIdx = idxMap[lower];
            if (dispIdx !== undefined && dispIdx < order.length) {
              const orig = order[dispIdx];
              if (mcEliminated[q.id]?.has(orig)) return;
              e.preventDefault();
              if (q.type === 'MS') {
                if (mcPendingMS.has(orig)) mcPendingMS.delete(orig);
                else mcPendingMS.add(orig);
                renderMC();
              } else {
                commitSingleMcAnswer(q, orig);
              }
              return;
            }
          }
        }
      }

      if (quizVisible && currentQuizMode === 'flash' && fcQueue.length) {
        const card = U.$('#fcCard');
        const flipped = Boolean(card && card.classList.contains('flipped'));
        if (key === ' ' || key === 'Enter') {
          if (tgt === card) return;
          e.preventDefault(); card?.click(); return;
        }
        if (key === 'ArrowRight') { e.preventDefault(); fcIdx = (fcIdx + 1) % fcQueue.length; renderFlash(); return; }
        if (key === 'ArrowLeft') { e.preventDefault(); fcIdx = (fcIdx - 1 + fcQueue.length) % fcQueue.length; renderFlash(); return; }
        if (flipped) {
          if (key === '1') { e.preventDefault(); rateFlash('fail'); return; }
          if (key === '2') { e.preventDefault(); rateFlash('hard'); return; }
          if (key === '3') { e.preventDefault(); rateFlash('ok'); return; }
        }
      }

      if (examActiveVisible && exam) {
        const q = exam.questions[exam.cur];
        if (!q) return;
        if (key === 'ArrowRight' && exam.cur < exam.questions.length - 1) {
          e.preventDefault(); exam.cur += 1; renderExamQuestion(); return;
        }
        if (key === 'ArrowLeft' && exam.cur > 0) {
          e.preventDefault(); exam.cur -= 1; renderExamQuestion(); return;
        }
        if (lower === 'f' && q.type !== 'VF') {
          e.preventDefault(); U.$('#btnExamFlag')?.click(); return;
        }
        if (q.type === 'VF') {
          if (lower === 'v' || key === '1') { e.preventDefault(); selectExamOption(q, 0); return; }
          if (lower === 'f' || key === '2') { e.preventDefault(); selectExamOption(q, 1); return; }
        } else {
          const order = exam.optOrders[q.id] || q.opts.map((_, i) => i);
          const idxMap = { '1': 0, '2': 1, '3': 2, '4': 3, '5': 4, a: 0, b: 1, c: 2, d: 3, e: 4 };
          const dispIdx = idxMap[lower];
          if (dispIdx !== undefined && dispIdx < order.length) {
            const orig = order[dispIdx];
            if (examEliminated[q.id]?.has(orig)) return;
            e.preventDefault(); selectExamOption(q, orig); return;
          }
        }
      }
    });
  }

  // ==================== SERVICE WORKER & PWA ====================
  function initPWA() {
    window.addEventListener('beforeinstallprompt', (e) => {
      e.preventDefault();
      deferredInstallPrompt = e;
      U.$('#btnInstall')?.classList.remove('hidden');
    });
    U.$('#btnInstall')?.addEventListener('click', async () => {
      if (!deferredInstallPrompt) return;
      deferredInstallPrompt.prompt();
      await deferredInstallPrompt.userChoice;
      deferredInstallPrompt = null;
      U.$('#btnInstall')?.classList.add('hidden');
    });
    window.addEventListener('online', updateDiagnostics);
    window.addEventListener('offline', updateDiagnostics);

    const swEl = U.$('#diagSw');
    if (!('serviceWorker' in navigator)) {
      if (swEl) swEl.textContent = 'Indisponível';
      return;
    }
    navigator.serviceWorker.register('./sw.js')
      .then((reg) => {
        swRegistration = reg;
        if (swEl) swEl.textContent = reg.active ? 'Ativo (Offline)' : 'Instalando…';
        reg.addEventListener('updatefound', () => {
          const nw = reg.installing;
          if (!nw) return;
          nw.addEventListener('statechange', () => {
            if (nw.state === 'installed' && navigator.serviceWorker.controller) {
              U.$('#updateBar')?.classList.remove('hidden');
            }
            if (swEl && reg.active) swEl.textContent = 'Ativo (Offline)';
          });
        });
      })
      .catch(() => { if (swEl) swEl.textContent = 'Erro no SW'; });
  }

  // ==================== BIND DE EVENTOS ====================
  function bindEvents() {
    U.$$('.nav-btn[data-tab]').forEach((btn) => btn.addEventListener('click', () => switchTab(btn.dataset.tab)));
    U.$$('.subrail [data-atlas]').forEach((btn) => btn.addEventListener('click', () => switchAtlas(btn.dataset.atlas)));

    U.$('#btnFontDec')?.addEventListener('click', () => {
      state.prefs.fontScale = Math.max(0.85, Number(((state.prefs.fontScale || 1) - 0.05).toFixed(2)));
      applyPrefs(); safeSave();
    });
    U.$('#btnFontInc')?.addEventListener('click', () => {
      state.prefs.fontScale = Math.min(1.25, Number(((state.prefs.fontScale || 1) + 0.05).toFixed(2)));
      applyPrefs(); safeSave();
    });
    U.$('#btnFontToggle')?.addEventListener('click', () => {
      state.prefs.font = state.prefs.font === 'serif' ? 'sans' : 'serif';
      applyPrefs(); safeSave();
      U.toast(state.prefs.font === 'serif' ? 'Fonte Serif' : 'Fonte Sans');
    });
    U.$('#btnThemeToggle')?.addEventListener('click', cycleTheme);
    U.$('#btnAccount')?.addEventListener('click', () => { A.renderAccountModal(state); U.openModal('#modalAccount'); });
    U.$('#btnShareApp')?.addEventListener('click', () => shareText('Estude Levítico & Malaquias na Arena do Altar (Vestibular Bíblico 2027)!'));
    U.$('#btnShareApp2')?.addEventListener('click', () => shareText('Estude Levítico & Malaquias na Arena do Altar (Vestibular Bíblico 2027)!'));

    U.$('#btnCloseLesson')?.addEventListener('click', () => U.closeModal('#modalLesson'));
    U.$('#btnCloseRef')?.addEventListener('click', () => U.closeModal('#modalRef'));
    U.$('#btnCloseAccount')?.addEventListener('click', () => U.closeModal('#modalAccount'));
    ['modalLesson', 'modalRef', 'modalAccount'].forEach((id) => {
      U.$('#' + id)?.addEventListener('click', (e) => { if (e.target.id === id) U.closeModal('#' + id); });
    });

    U.$('#globalSearchInput')?.addEventListener('input', U.debounce(runGlobalSearch, 140));
    U.$('#globalSearchInput')?.addEventListener('focus', () => {
      if ((U.$('#globalSearchInput')?.value || '').trim().length >= 2) runGlobalSearch();
    });
    U.$('#btnClearSearch')?.addEventListener('click', () => {
      if (U.$('#globalSearchInput')) U.$('#globalSearchInput').value = '';
      hideGlobalSearchResults();
    });

    U.$$('.altar-pin').forEach((pin) => {
      pin.addEventListener('click', () => renderAltar(pin.dataset.place));
      pin.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); renderAltar(pin.dataset.place); }
      });
    });

    U.$$('[data-tl]').forEach((btn) => {
      btn.addEventListener('click', () => {
        U.$$('[data-tl]').forEach((b) => b.classList.toggle('active', b === btn));
        renderTimeline(btn.dataset.tl);
      });
    });

    U.$('#glossarySearch')?.addEventListener('input', U.debounce(renderGlossary, 120));
    U.$('#glossaryFilter')?.addEventListener('change', renderGlossary);

    U.$$('[data-qmode]').forEach((btn) => btn.addEventListener('click', () => switchQuizMode(btn.dataset.qmode)));
    U.$('#chapterFilter')?.addEventListener('change', () => {
      practiceErrorsOnly = false;
      rebuildMcQueue(); rebuildShortQueue(); renderShort(); rebuildFlashQueue(); renderFlash();
    });
    U.$('#typeFilter')?.addEventListener('change', () => { practiceErrorsOnly = false; rebuildMcQueue(); });
    U.$('#exTrapBtn')?.addEventListener('click', () => setTrapMode(!trapOnly));
    U.$('#btnFavFilter')?.addEventListener('click', () => setFavMode(!favOnly));
    U.$('#btnShuffle')?.addEventListener('click', () => {
      if (currentQuizMode === 'short') { rebuildShortQueue(true); renderShort(); U.toast('Desafios embaralhados!'); }
      else if (currentQuizMode === 'flash') { rebuildFlashQueue(true); renderFlash(); U.toast('Cards embaralhados!'); }
      else { rebuildMcQueue(true); U.toast('Questões embaralhadas!'); }
    });
    U.$('#chkShuffleOpts')?.addEventListener('change', (e) => {
      state.prefs.shuffleOpts = e.target.checked;
      mcOptionOrder = {}; safeSave(); applyPrefs(); renderMC();
    });
    U.$('#btnConfirmMS')?.addEventListener('click', confirmMS);
    U.$('#btnPrevQ')?.addEventListener('click', () => { if (mcIdx > 0) { mcIdx -= 1; mcPendingMS.clear(); renderMC(); } });
    U.$('#btnNextQ')?.addEventListener('click', () => { if (mcIdx < mcQueue.length - 1) { mcIdx += 1; mcPendingMS.clear(); renderMC(); } });

    U.$('#btnCheckShort')?.addEventListener('click', checkShort);
    U.$('#shortInput')?.addEventListener('keydown', (e) => { if (e.key === 'Enter') checkShort(); });
    U.$('#btnHintShort')?.addEventListener('click', () => { const s = shortQueue[shortIdx]; if (s) U.toast(`Dica: ${s.hint}`); });
    U.$('#btnRevealShort')?.addEventListener('click', () => {
      const s = shortQueue[shortIdx], fb = U.$('#shortFeedback');
      if (!s || !fb) return;
      const sid = getShortId(s);
      if (shortAnsweredSet.has(sid)) {
        fb.classList.remove('hidden', 'ok', 'bad');
        fb.innerHTML = `<strong>Resposta:</strong> ${U.escapeHtml(s.exp)}`;
        return;
      }
      shortRevealedSet.add(sid);
      fb.classList.remove('hidden', 'ok', 'bad');
      fb.innerHTML = `<strong>Resposta (0 XP):</strong> ${U.escapeHtml(s.exp)}`;
    });
    U.$('#btnPrevShort')?.addEventListener('click', () => {
      if (!shortQueue.length) return;
      shortIdx = (shortIdx - 1 + shortQueue.length) % shortQueue.length; renderShort();
    });
    U.$('#btnNextShort')?.addEventListener('click', () => {
      if (!shortQueue.length) return;
      shortIdx = (shortIdx + 1) % shortQueue.length; renderShort();
    });

    U.$$('[data-fcsource]').forEach((b) => {
      b.addEventListener('click', () => {
        U.$$('[data-fcsource]').forEach((x) => x.classList.toggle('active', x === b));
        fcSource = b.dataset.fcsource;
        rebuildFlashQueue(); renderFlash();
      });
    });
    const flipCard = () => {
      const card = U.$('#fcCard'); if (!card) return;
      clearFcResetAnim(); card.classList.remove('no-anim'); void card.offsetWidth; card.classList.toggle('flipped');
    };
    U.$('#fcCard')?.addEventListener('click', flipCard);
    U.$('#fcCard')?.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); flipCard(); }
    });
    U.$('#btnFcFail')?.addEventListener('click', () => rateFlash('fail'));
    U.$('#btnFcHard')?.addEventListener('click', () => rateFlash('hard'));
    U.$('#btnFcOk')?.addEventListener('click', () => rateFlash('ok'));
    U.$('#btnFcPrev')?.addEventListener('click', () => {
      if (!fcQueue.length) return;
      fcIdx = (fcIdx - 1 + fcQueue.length) % fcQueue.length; renderFlash();
    });
    U.$('#btnFcNext')?.addEventListener('click', () => {
      if (!fcQueue.length) return;
      fcIdx = (fcIdx + 1) % fcQueue.length; renderFlash();
    });

    U.$$('[data-gmode]').forEach((b) => {
      b.addEventListener('click', () => {
        U.$$('[data-gmode]').forEach((x) => x.classList.toggle('active', x === b));
        const mode = b.dataset.gmode;
        U.$('#gameMode-pairs')?.classList.toggle('hidden', mode !== 'pairs');
        U.$('#gameMode-chrono')?.classList.toggle('hidden', mode !== 'chrono');
        if (mode !== 'pairs') pausePairsTimer();
      });
    });
    U.$('#btnPairsReset')?.addEventListener('click', () => initPairsRound(pairRound));
    U.$('#btnPairsNext')?.addEventListener('click', () => initPairsRound(pairRound + 1));
    U.$('#btnChronoShuffle')?.addEventListener('click', () => initChronoRound(chronoRound, true));
    U.$('#btnChronoCheck')?.addEventListener('click', checkChrono);
    U.$('#btnChronoNext')?.addEventListener('click', () => initChronoRound(chronoRound + 1, true));

    U.$$('[data-pmode]').forEach((b) => {
      b.addEventListener('click', () => {
        U.$$('[data-pmode]').forEach((x) => x.classList.toggle('active', x === b));
        U.$('#provaMode-exam')?.classList.toggle('hidden', b.dataset.pmode !== 'exam');
        U.$('#provaMode-timer')?.classList.toggle('hidden', b.dataset.pmode !== 'timer');
      });
    });
    U.$$('[data-elen]').forEach((b) => {
      b.addEventListener('click', () => {
        U.$$('[data-elen]').forEach((x) => x.classList.toggle('active', x === b));
        examLen = Number(b.dataset.elen) || 10;
        updateExamAvailability();
      });
    });
    U.$('#btnStartExam')?.addEventListener('click', () => startExam(null));
    U.$('#btnResumeExam')?.addEventListener('click', () => { if (state.savedExam) startExam(state.savedExam); });
    U.$('#chkRealExamMode')?.addEventListener('change', (e) => {
      examCustom.realMode = Boolean(e.target.checked);
      U.$('#ecRealMode')?.classList.toggle('active', examCustom.realMode);
    });
    U.$('#btnExitRealExam')?.addEventListener('click', () => setRealExamMode(false));
    U.$('#btnExamFlag')?.addEventListener('click', () => {
      if (!exam) return;
      const id = exam.questions[exam.cur].id;
      const idx = exam.flags.indexOf(id);
      if (idx === -1) exam.flags.push(id); else exam.flags.splice(idx, 1);
      state.savedExam = exam; safeSave(); renderExamQuestion();
    });
    U.$('#btnExamPrev')?.addEventListener('click', () => { if (exam && exam.cur > 0) { exam.cur -= 1; renderExamQuestion(); } });
    U.$('#btnExamNext')?.addEventListener('click', () => { if (exam && exam.cur < exam.questions.length - 1) { exam.cur += 1; renderExamQuestion(); } });
    U.$('#btnSubmitExam')?.addEventListener('click', async () => {
      if (!exam) return;
      const answered = Object.values(exam.answers).filter((a) => a.length > 0).length;
      if (answered < exam.questions.length) {
        const ok = await confirmDialog({
          kicker: 'Entregar Simulado', title: 'Questões em branco',
          message: `Você respondeu ${answered} de ${exam.questions.length} questões. Deseja entregar e corrigir agora mesmo?`,
          confirmLabel: 'Entregar agora', cancelLabel: 'Continuar prova'
        });
        if (!ok || !exam) return;
      }
      submitExam(false);
    });
    U.$('#btnGabAll')?.addEventListener('click', () => { gabFilter = 'all'; renderGabarito(); });
    U.$('#btnGabWrong')?.addEventListener('click', () => { gabFilter = 'wrong'; renderGabarito(); });
    U.$('#btnNewExam')?.addEventListener('click', () => {
      U.$('#examResult')?.classList.add('hidden');
      U.$('#examSetup')?.classList.remove('hidden');
      U.$('#btnResumeExam')?.classList.toggle('hidden', !state.savedExam);
      updateExamAvailability();
    });
    U.$('#btnPrintResult')?.addEventListener('click', () => window.print());
    U.$('#btnShareResult')?.addEventListener('click', () => {
      if (!lastExamResult) return;
      shareText(`Tirei nota ${lastExamResult.grade.toFixed(1).replace('.', ',')} (${lastExamResult.correct}/${lastExamResult.total}) no simulado Arena do Altar!`);
    });

    U.$$('[data-preset]').forEach((b) => {
      b.addEventListener('click', () => {
        if (freeRunning) toggleFreeTimer();
        freePresetSec = (Number(b.dataset.preset) || 60) * 60;
        freeRemainSec = freePresetSec; updateFreeTimerDisplay();
      });
    });
    U.$('#btnFreeStart')?.addEventListener('click', toggleFreeTimer);
    U.$('#btnFreeReset')?.addEventListener('click', () => {
      if (freeRunning) toggleFreeTimer();
      freeRemainSec = freePresetSec; updateFreeTimerDisplay();
    });

    U.$('#errFilter')?.addEventListener('change', renderErrorsTab);
    U.$('#btnPracticeErrors')?.addEventListener('click', () => {
      const errIds = Object.keys(state.errors);
      if (!errIds.length) { U.toast('Sem erros ativos!'); return; }
      errIds.forEach((id) => delete mcAnsweredMap[id]);
      practiceErrorsOnly = true; trapOnly = false; favOnly = false; guessOnly = false; finalSprintActive = false;
      syncTrapButton(); syncFavFilterButton(); syncGuessFilterButton();
      if (U.$('#chapterFilter')) U.$('#chapterFilter').value = 'all';
      if (U.$('#typeFilter')) U.$('#typeFilter').value = 'all';
      rebuildMcQueue(true);
      switchTab('quiz'); switchQuizMode('mc');
    });

    U.$('#examDateInput')?.addEventListener('change', (e) => { state.prefs.examDate = e.target.value; applyPrefs(); safeSave(); });
    U.$('#dailyGoalSelect')?.addEventListener('change', (e) => { state.prefs.dailyGoal = Math.max(1, Number(e.target.value) || 10); persist(); });
    U.$('#themeSelect')?.addEventListener('change', (e) => setTheme(e.target.value, true, false));
    U.$('#fontSelect')?.addEventListener('change', (e) => { state.prefs.font = e.target.value; applyPrefs(); safeSave(); });
    U.$('#prefSound')?.addEventListener('change', (e) => { state.prefs.sound = e.target.checked; safeSave(); });
    U.$('#prefVibrate')?.addEventListener('change', (e) => { state.prefs.vibrate = e.target.checked; safeSave(); });
    U.$('#prefShuffleOpts')?.addEventListener('change', (e) => {
      state.prefs.shuffleOpts = e.target.checked; mcOptionOrder = {}; applyPrefs(); safeSave(); renderMC();
    });

    U.$('#btnCopyBackup')?.addEventListener('click', copyBackup);
    U.$('#btnPasteBackup')?.addEventListener('click', pasteBackup);
    U.$('#btnExport')?.addEventListener('click', exportJson);
    U.$('#importJsonInput')?.addEventListener('change', (e) => {
      const file = e.target.files?.[0];
      if (!file) return;
      if (file.size > 2 * 1024 * 1024) {
        U.toast('Arquivo muito grande (máx. 2 MB).');
        e.target.value = '';
        return;
      }
      const reader = new FileReader();
      reader.onload = () => {
        try { const rawTxt = String(reader.result || ''); state = S.parseBackup(rawTxt); restoreBackupExtras(rawTxt); syncAllAfterStateReplace(); U.toast('.JSON importado!'); }
        catch (_) { U.toast('Arquivo inválido.'); }
      };
      reader.readAsText(file); e.target.value = '';
    });
    U.$('#btnResetAll')?.addEventListener('click', async () => {
      const ok = await confirmDialog({
        kicker: 'Atenção', title: 'Resetar todo o progresso?',
        message: 'Isso apaga XP, lições lidas, favoritas, chutes, anotações por lição, recordes do duelo, ofensiva, histórico de simulados e caderno de erros salvos neste aparelho. Essa ação não pode ser desfeita.',
        confirmLabel: 'Apagar tudo', cancelLabel: 'Manter dados', danger: true
      });
      if (!ok) return;
      try {
        localStorage.removeItem('arena_do_altar_ep_done_v1');
        localStorage.removeItem('arena_do_altar_tts_pos_v1');
        localStorage.removeItem('arena_do_altar_blitz_best_v1');
        localStorage.removeItem(LESSON_NOTES_KEY);
        localStorage.removeItem(GUESSES_KEY);
        localStorage.removeItem(DUEL_BEST_KEY);
        localStorage.removeItem('arena_do_altar_leitura_arc_v1');
      } catch (_) { /* noop */ }
      state = S.resetAll(); syncAllAfterStateReplace(); U.toast('Progresso reiniciado.');
    });

    U.$('#btnApplyUpdate')?.addEventListener('click', () => {
      if ('serviceWorker' in navigator && swRegistration && swRegistration.waiting) {
        let reloaded = false;
        const doReload = () => { if (!reloaded) { reloaded = true; location.reload(); } };
        navigator.serviceWorker.addEventListener('controllerchange', doReload, { once: true });
        swRegistration.waiting.postMessage({ type: 'SKIP_WAITING' });
        setTimeout(doReload, 1200);
      } else { location.reload(); }
    });
    U.$('#btnDismissUpdate')?.addEventListener('click', () => U.$('#updateBar')?.classList.add('hidden'));
    U.$('#btnForceUpdate')?.addEventListener('click', async () => {
      try {
        if ('caches' in window) { const keys = await caches.keys(); await Promise.all(keys.map((k) => caches.delete(k))); }
        if ('serviceWorker' in navigator) { const regs = await navigator.serviceWorker.getRegistrations(); await Promise.all(regs.map((r) => r.unregister())); }
        U.toast('Cache limpo! Recarregando…');
        setTimeout(() => location.reload(), 450);
      } catch (_) { location.reload(); }
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        const openModals = U.$$('.modal-backdrop:not(.hidden)');
        if (openModals.length) {
          const top = openModals[openModals.length - 1];
          if (top.id === 'modalConfirm') { resolveConfirm(false); return; }
          if (top.id === 'modalStudyText' && window.ALTAR_MIDIA && typeof window.ALTAR_MIDIA.stopTts === 'function') {
            window.ALTAR_MIDIA.stopTts();
          }
          U.closeModal(top);
          return;
        }
        if (realExamActive) setRealExamMode(false);
      }
    });

    bindKeyboardShortcuts();
  }

  // ==================== INICIALIZAÇÃO ====================
  function boot() {
    ensureToday();
    syncInitialTheme();
    if (typeof state.prefs.shuffleOpts !== 'boolean') { state.prefs.shuffleOpts = true; safeSave(); }
    applyPrefs();
    renderHeaderKPIs();
    populateChapterFilters();
    renderKeyNumbers();
    ensureFinalSprintBanner();
    ensureDuelQuickShortcuts();
    renderLessons();
    ensureConfusionComparatorUI();
    renderAltar('altar-holocausto');
    renderTypology();
    renderWorshipCompare();
    renderTimeline('all');
    renderGlossary();
    renderAuthors();
    renderAlerts();
    syncTrapButton();
    syncFavFilterButton();
    ensureGuessFilterButton();
    rebuildMcQueue();
    rebuildShortQueue();
    rebuildFlashQueue();
    switchQuizMode('mc');
    initPairsRound(0);
    initChronoRound(0, true);
    updateFreeTimerDisplay();
    if (state.savedExam) U.$('#btnResumeExam')?.classList.remove('hidden');
    ensureExamCustomUI();
    updateExamAvailability();
    injectKeyboardHints();
    renderPlanoTab();
    bindEvents();
    initPWA();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();

/* === EXPANSÃO DE JOGOS: +15 Pares (→ 25) & +9 Cronológicas (→ 12) === */
(function () {
  const D = window.ALTAR_DATA;
  if (!D) return;

  const EXTRA_PAIR_ROUNDS = [
    {
      pairs: [
        ['Holocausto (Lv 1)', 'Olah — “fazer subir”'],
        ['Manjares (Lv 2)', 'Oblação sem sangue'],
        ['Pacífica (Lv 3)', 'Shelami / shalom'],
        ['Pelo Pecado (Lv 4)', 'Pecado sem intenção (L01)'],
        ['Pela Culpa (Lv 5)', 'Compensação / reparação (L01)']
      ]
    },
    {
      pairs: [
        ['Trigo esmagado', 'Sofrimento de Cristo na cruz'],
        ['Fogo (Manjares)', 'Provação até a morte'],
        ['Incenso (Manjares)', 'Fragrância da vida de Cristo'],
        ['Azeite (Manjares)', 'Unção do Espírito Santo'],
        ['Sal (Manjares)', 'Santidade e aliança incorruptível']
      ]
    },
    {
      pairs: [
        ['Cl 1.20 (Pacífica)', 'Cristo trouxe a paz'],
        ['Ef 2.17 (Pacífica)', 'Cristo anunciou a paz'],
        ['Ef 2.14 (Pacífica)', 'Cristo é a própria paz'],
        ['Ausência de fermento', 'Compromisso com a verdade (Jo 14.6)'],
        ['Fora do arraial (Lv 4)', 'Morte de Cristo fora da cidade']
      ]
    },
    {
      pairs: [
        ['1ª esfera (Lv 8.10,11)', 'Tabernáculo e móveis'],
        ['2ª esfera (Lv 8.12,13)', 'Sacerdotes'],
        ['3ª esfera (Lv 16.4,32)', 'Vestimentas'],
        ['4ª esfera (Lv 22.12)', 'Ofertas'],
        ['5ª esfera (Lv 23.2,4)', 'Festas']
      ]
    },
    {
      pairs: [
        ['Wayyiqra (Lv 1.1)', '“E chamou […]”'],
        ['Leuitikón (Grego)', '“Relativo aos levitas”'],
        ['Malakhyah', '“Mensageiro de Jeová”'],
        ['Maleachy', '“Meu mensageiro”'],
        ['Massa (Ml 1.1)', '“Peso, sentença pesada, oráculo”']
      ]
    },
    {
      pairs: [
        ['56× em Levítico', '“Disse o Senhor a Moisés”'],
        ['73× em Levítico', 'Palavra “santo”'],
        ['≈40× no NT', 'Citações de Levítico'],
        ['1440 a.C.', 'Data de Levítico (Elissen, 1984)'],
        ['6 livros / 8 refs.', 'AT que atesta autoria mosaica']
      ]
    },
    {
      pairs: [
        ['537 a.C.', 'Zorobabel governador da Judeia'],
        ['516 a.C.', 'Templo reconstruído'],
        ['457 a.C.', 'Esdras restaura o culto'],
        ['444 a.C.', 'Muros reerguidos e Neemias'],
        ['432 a.C. (L03, 2.1)', 'Volta de Neemias à Pérsia']
      ]
    },
    {
      pairs: [
        ['Ml 1.2 (1ª disputa)', '“Em que nos tens amado?”'],
        ['Ml 1.6 (2ª disputa)', '“Em que desprezamos teu nome?”'],
        ['Ml 2.14 (3ª disputa)', 'Deslealdade à mulher da mocidade'],
        ['Ml 2.17 (4ª disputa)', '“Onde está o Deus do juízo?”'],
        ['Ml 3.7 (5ª disputa)', 'Dízimos e ofertas alçadas']
      ]
    },
    {
      pairs: [
        ['Ml 3.10 (promessa 1)', 'Multiplicação (janelas do céu)'],
        ['Ml 3.11 (promessa 2)', 'Proteção (repreender o devorador)'],
        ['Ml 3.12 (promessa 3)', 'Prosperidade material (“terra deleitosa”)'],
        ['Ml 4.2', '“Sol da Justiça”'],
        ['Ml 4.5,6', 'Vinda de Elias (João Batista)']
      ]
    },
    {
      pairs: [
        ['Conveniência (L04)', 'Tão mesquinho quanto possível'],
        ['Negligência (L04)', 'Não atentar para o modo de oferecer'],
        ['Completa desobediência', 'Sacrificar à própria maneira'],
        ['Cansaço espiritual', '“Que canseira!” (Ml 1.12-13)'],
        ['Pão imundo', 'Oferta impura na Casa de Deus']
      ]
    },
    {
      pairs: [
        ['Sincera (L04)', 'Glorificar a Deus; não mecânica'],
        ['Teocêntrica (L04)', '“Não há lugar para o espelho”'],
        ['Cristocêntrica (L04)', 'Centro em Cristo, não ritualismo'],
        ['Ultracircunstancial (L04)', 'Adorar na abundância e na escassez'],
        ['Culto racional (Rm 12.1)', 'Corpos em sacrifício vivo e santo']
      ]
    },
    {
      pairs: [
        ['Champlin (2001)', 'Hebreus = “comentário de Levítico”'],
        ['Elissen (1993, p. 41)', 'Lv 19 = “Sermão do Monte” do AT'],
        ['Hoff (1995, p. 77)', 'O Pentateuco (Ed. Vida)'],
        ['Mears (1997, p. 295)', '≥1 século após o retorno do exílio'],
        ['Soares (2003, p. 220)', 'Ausência de Neemias (433–425 a.C.)']
      ]
    },
    {
      pairs: [
        ['Bruce (2010, p. 2026)', '2026 é a página, não o ano!'],
        ['Am 4.15 (L02)', 'Não existe (Amós 4 vai ao v. 13)'],
        ['Fp 3.17 (L04)', 'Conteúdo corresponde a Cl 3.17'],
        ['At 10.45 (L04)', 'Prostração real é em At 10.25'],
        ['Lc 10.27 (L01)', 'Quem cita Lv 19.18 é um doutor da lei']
      ]
    },
    {
      pairs: [
        ['Lv 27.28-34', 'Texto-base da Lição 01'],
        ['Lv 9.15.24', 'Texto-base da Lição 02'],
        ['Ml 1.1; 2.10-16', 'Texto-base da Lição 03'],
        ['Ml 3.10-11', 'Texto-base da Lição 04'],
        ['Lv 5.14-19 (ARC)', 'Carneiro + restituição de 1/5']
      ]
    },
    {
      pairs: [
        ['Porneia (grego)', 'Adultério e imoralidade sexual'],
        ['Anátema (Lopes, 2026)', 'O culto “é bíblico ou é anátema”'],
        ['Herem (Lv 27.28-29)', 'Coisa inteiramente consagrada'],
        ['Grande Sinagoga', 'Tradição sobre Malaquias (Moody)'],
        ['Longímano', 'Epíteto do rei Artaxerxes I']
      ]
    }
  ];

  const EXTRA_CHRONO_ROUNDS = [
    {
      title: 'Relação no Pentateuco (L01, 1.4 — Beacon, 2006)',
      items: [
        'Gênesis: chamado de Abraão e escolha da família da aliança',
        'Êxodo: libertação do Egito e aliança no Sinai',
        'Êxodo: leis, construção do Tabernáculo e culto',
        'Levítico: manual dos sacerdotes e do povo para adoração santa'
      ]
    },
    {
      title: 'As 5 ofertas principais na ordem de Levítico (cap. 1 a 5)',
      items: [
        'Holocausto (Lv 1) — devoção total / Olah',
        'Oferta de manjares (Lv 2) — oblação sem sangue',
        'Sacrifício pacífico (Lv 3) — paz e comunhão / shelami',
        'Oferta pelo pecado (Lv 4) — expiar pecado sem intenção',
        'Oferta pela culpa (Lv 5) — compensação / reparação'
      ]
    },
    {
      title: 'As 5 esferas da santidade em Levítico (L01, 2.2)',
      items: [
        'Tabernáculo e móveis (Lv 8.10,11)',
        'Sacerdotes (Lv 8.12,13)',
        'Vestimentas (Lv 16.4,32)',
        'Ofertas (Lv 22.12)',
        'Festas (Lv 23.2,4)'
      ]
    },
    {
      title: 'Os 6 princípios da adoração no AT (L02, 1.1–1.6)',
      items: [
        '1.1 Verdadeira (como Abel por fé)',
        '1.2 Exclusiva a Deus (Êx 20.3)',
        '1.3 Sacrificial (Dia da Expiação — Lv 16)',
        '1.4 Reverente (sarça e Sinai)',
        '1.5 Alegre (canto e instrumentos dos levitas)',
        '1.6 Respeitada / coletiva (“santas convocações”)'
      ]
    },
    {
      title: 'As 6 disputas de Malaquias na ordem do livro (Ml 1–3)',
      items: [
        '1ª (Ml 1.2): “Em que nos tens amado?” (Jacó × Esaú)',
        '2ª (Ml 1.6): “Em que desprezamos o teu nome?” (pão imundo)',
        '3ª (Ml 2.14): “Por quê?” (deslealdade à mulher da mocidade)',
        '4ª (Ml 2.17): “Em que o enfadamos?” (Deus do juízo)',
        '5ª (Ml 3.7): “Em que havemos de tornar?” (dízimos e ofertas)',
        '6ª (Ml 3.13): “Que temos falado contra ti?” (servir a Deus)'
      ]
    },
    {
      title: 'Cadeia de causas da crise em Malaquias (L03, 2.2)',
      items: [
        'Povo reteve os dízimos',
        'As colheitas fracassaram',
        'Sacerdotes ficaram sem sustento',
        'Templo tratado com descuido e indiferença',
        'Moral deteriorada e contatos com pagãos vizinhos'
      ]
    },
    {
      title: 'As 3 promessas aos dizimistas em ordem (L03, 3.4)',
      items: [
        'Multiplicação (Ml 3.10 — janelas do céu)',
        'Proteção (Ml 3.11 — repreender o devorador)',
        'Prosperidade material (Ml 3.12 — terra deleitosa)'
      ]
    },
    {
      title: 'Os 4 passos da verdadeira adoração em Malaquias (L04, 2.1–2.4)',
      items: [
        '2.1 Sincera (desejo real de glorificar a Deus)',
        '2.2 Teocêntrica (Deus no centro, sem espelho)',
        '2.3 Cristocêntrica (Jesus Cristo como centro)',
        '2.4 Ultracircunstancial (não depende das circunstâncias)'
      ]
    },
    {
      title: 'Sequência do texto-base de Lv 9.15-24 (L02, ARC)',
      items: [
        'Arão oferece os sacrifícios pelo povo (v. 15–21)',
        'Arão levanta as mãos e abençoa o povo (v. 22)',
        'Glória do Senhor aparece a todo o povo (v. 23)',
        'Fogo consome o holocausto e o povo se prostra (v. 24)'
      ]
    }
  ];

  if (Array.isArray(D.PAIR_ROUNDS)) D.PAIR_ROUNDS.push(...EXTRA_PAIR_ROUNDS);
  else D.PAIR_ROUNDS = EXTRA_PAIR_ROUNDS;

  if (Array.isArray(D.CHRONO_ROUNDS)) D.CHRONO_ROUNDS.push(...EXTRA_CHRONO_ROUNDS);
  else D.CHRONO_ROUNDS = EXTRA_CHRONO_ROUNDS;
})();


/* ===== V2.9 ADDITIONS: Alertas de Banca (L01-L04), Troca Fina 2027, Checklist ARC e Destaque de Negativas ===== */
(function () {
  const ALERTAS_BANCA_2027 = [
    {
      licao: 'L01',
      titulo: "Capa: 'Levíticos' vs. lição: 'Levítico'",
      apostila: "Capa grafa no plural ('Levíticos').",
      biblia_ou_fato: "Título correto no singular ('Levítico').",
      tipo: 'grafia'
    },
    {
      licao: 'L01',
      titulo: 'Origem da Vulgata',
      apostila: 'Texto cita a Vulgata vindo do grego.',
      biblia_ou_fato: 'Fora da apostila, o AT veio principalmente do hebraico (com trechos em aramaico).',
      tipo: 'divergencia'
    },
    {
      licao: 'L01',
      titulo: 'Quem cita Lc 10.27',
      apostila: 'Atribui a citação a Jesus.',
      biblia_ou_fato: 'Quem cita Lc 10.27 no texto bíblico é o doutor da lei.',
      tipo: 'atribuicao'
    },
    {
      licao: 'L02',
      titulo: 'Texto-base Lv 9.15.24',
      apostila: "Grafado como 'Lv 9.15.24'.",
      biblia_ou_fato: 'Atenção à pontuação/referência na hora de ler a questão.',
      tipo: 'grafia'
    },
    {
      licao: 'L02',
      titulo: 'Rótulos invertidos (pecado × culpa)',
      apostila: 'Inverte os rótulos entre oferta pelo pecado e pela culpa em relação à L01.',
      biblia_ou_fato: 'Conferir sempre se a questão segue a L01 ou a L02.',
      tipo: 'divergencia'
    },
    {
      licao: 'L02',
      titulo: "Item 2.5 ('oferta de animais')",
      apostila: "Usa Lv 5.14-19 no item 'oferta de animais'.",
      biblia_ou_fato: 'Passagem trata da oferta pela culpa.',
      tipo: 'referencia'
    },
    {
      licao: 'L02',
      titulo: 'Referências inválidas/imprecisas',
      apostila: 'Cita Am 4.15 e Jo 1.1-32.',
      biblia_ou_fato: 'Am 4.15 não existe; a referência correta de João é Jo 1.32.',
      tipo: 'referencia'
    },
    {
      licao: 'L03',
      titulo: 'Retorno de Neemias',
      apostila: 'Cita volta em 432 a.C. e ausência entre 433–425 a.C.',
      biblia_ou_fato: 'Atentar para a faixa 433–425 a.C. vs. ano pontual 432 a.C.',
      tipo: 'cronologia'
    },
    {
      licao: 'L03',
      titulo: 'Texto-base Ml 2.10-16',
      apostila: 'Não é explicado versículo por versículo na lição.',
      biblia_ou_fato: 'Vale leitura direta na ARC.',
      tipo: 'leitura'
    },
    {
      licao: 'L04',
      titulo: 'Fp 3.17 no lugar de Cl 3.17',
      apostila: 'Cita Fp 3.17 para o conteúdo de Cl 3.17.',
      biblia_ou_fato: 'O conteúdo corresponde a Colossenses 3.17.',
      tipo: 'referencia'
    },
    {
      licao: 'L04',
      titulo: 'At 10.45 no lugar de At 10.25',
      apostila: 'Cita At 10.45 ao falar de prostração.',
      biblia_ou_fato: 'O episódio da prostração está em Atos 10.25.',
      tipo: 'referencia'
    },
    {
      licao: 'L04',
      titulo: 'Referência de Bruce',
      apostila: "Indica 'p. 2026'.",
      biblia_ou_fato: 'O ano da obra é 2010 (não 2026).',
      tipo: 'bibliografia'
    }
  ];

  const TROCAS_FINAS_2027 = [
    { a: 'Malakhyah', b: 'Maleachy', foco: 'Grafia/origem do nome Malaquias' },
    { a: 'Ml 3.10 (multiplicação)', b: 'Ml 3.11 (proteção)', foco: 'Promessas distintas' },
    { a: 'Ml 3.11 (proteção)', b: 'Ml 3.12 (prosperidade)', foco: 'Sequência de bênçãos' },
    { a: '56× "Disse o Senhor"', b: '73× "santo"', foco: 'Contagem de termos-chave' },
    { a: '≈40 citações no NT', b: '56× / 73×', foco: 'Não trocar contagem de citações' },
    { a: 'Lv 19 = Sermão do Monte', b: 'Hebreus = comentário de Levítico', foco: 'Paralelos bíblicos' },
    { a: 'Ageu e Zacarias', b: 'Esdras e Neemias', foco: 'Profetas vs. livros históricos' }
  ];

  const LEITURA_ARC_OBRIGATORIA = [
    'Lv 1', 'Lv 2', 'Lv 3', 'Lv 4', 'Lv 5',
    'Lv 8', 'Lv 9', 'Lv 16', 'Lv 19', 'Lv 23', 'Lv 27',
    'Ml 1', 'Ml 2', 'Ml 3', 'Ml 4'
  ];

  const ARC_KEY = 'arena_do_altar_leitura_arc_v1';
  const getArcDone = () => {
    try { return JSON.parse(localStorage.getItem(ARC_KEY) || '[]'); } catch { return []; }
  };
  const setArcDone = (arr) => {
    try { localStorage.setItem(ARC_KEY, JSON.stringify(arr)); } catch {}
  };

  window.ALTAR_BANCA_2027 = {
    ALERTAS_BANCA_2027,
    TROCAS_FINAS_2027,
    LEITURA_ARC_OBRIGATORIA,
    getArcDone,
    toggleArcChapter(cap) {
      const done = new Set(getArcDone());
      if (done.has(cap)) done.delete(cap); else done.add(cap);
      const next = Array.from(done);
      setArcDone(next);
      return next;
    },
    arcProgress() {
      const done = getArcDone().filter((c) => LEITURA_ARC_OBRIGATORIA.includes(c));
      return {
        lidos: done.length,
        total: LEITURA_ARC_OBRIGATORIA.length,
        pct: Math.round((done.length / LEITURA_ARC_OBRIGATORIA.length) * 100)
      };
    },
    highlightNegativas(texto) {
      return formatQuestionWithNegHighlight(texto);
    }
  };

  let alertasFiltroAtivo = 'TODAS';

  function renderBanca2027Cards() {
    const estudoTab = U.$('#tab-estudo');
    if (!estudoTab) return;

    // 1) Checklist de Leitura Bíblica ARC Obrigatória (recolhível)
    let arcCard = U.$('#arcChecklistCard');
    if (!arcCard) {
      arcCard = document.createElement('div');
      arcCard.id = 'arcChecklistCard';
      arcCard.className = 'card';
      arcCard.style.marginTop = '16px';
      const anchor = U.$('#confusionComparatorCard') || estudoTab;
      if (anchor === estudoTab) estudoTab.appendChild(arcCard);
      else anchor.parentNode.insertBefore(arcCard, anchor.nextSibling);
    }

    const arcWasOpen = arcCard.querySelector('details') ? arcCard.querySelector('details').open : false;
    const prog = window.ALTAR_BANCA_2027.arcProgress();
    const doneSet = new Set(window.ALTAR_BANCA_2027.getArcDone());
    const capsHtml = LEITURA_ARC_OBRIGATORIA.map((cap) => {
      const done = doneSet.has(cap);
      return `<button type="button" class="seg-btn${done ? ' active' : ''}" data-arc-cap="${cap}" aria-pressed="${done ? 'true' : 'false'}" style="min-width:64px;">${done ? '✓ ' : ''}${cap}</button>`;
    }).join('');

    arcCard.innerHTML = `
      <details${arcWasOpen ? ' open' : ''}>
        <summary style="list-style:none;cursor:pointer;display:flex;justify-content:space-between;align-items:center;gap:10px;">
          <div>
            <span class="kicker">Leitura Obrigatória • Salva no aparelho e no backup .JSON</span>
            <h3 style="margin:2px 0 0;">Checklist de Leitura Bíblica (ARC)</h3>
          </div>
          <span class="chip ${prog.pct === 100 ? 'ok' : 'teal'}" id="arcProgChip">${prog.lidos}/${prog.total} (${prog.pct}%)</span>
        </summary>
        <div style="margin-top:12px;">
          <div class="progress-track" style="margin-bottom:10px;"><div class="progress-fill" id="arcProgFill" style="width:${prog.pct}%;"></div></div>
          <div class="btn-row" style="flex-wrap:wrap;gap:8px;" id="arcCapsRow">${capsHtml}</div>
        </div>
      </details>
    `;

    U.$$('[data-arc-cap]', arcCard).forEach((btn) => {
      btn.addEventListener('click', () => {
        window.ALTAR_BANCA_2027.toggleArcChapter(btn.dataset.arcCap);
        renderBanca2027Cards();
      });
    });

    // 2) Card de Alertas de Banca (recolhível + chips de filtro)
    let alertasCard = U.$('#alertasBanca2027Card');
    if (!alertasCard) {
      alertasCard = document.createElement('div');
      alertasCard.id = 'alertasBanca2027Card';
      alertasCard.className = 'card';
      alertasCard.style.marginTop = '16px';
      arcCard.parentNode.insertBefore(alertasCard, arcCard.nextSibling);
    }

    const alertasWasOpen = alertasCard.querySelector('details') ? alertasCard.querySelector('details').open : false;
    const filtros = [
      { id: 'TODAS', label: 'Todas' },
      { id: 'L01', label: 'L01' },
      { id: 'L02', label: 'L02' },
      { id: 'L03', label: 'L03' },
      { id: 'L04', label: 'L04' },
      { id: 'referencia', label: 'Referência' },
      { id: 'divergencia', label: 'Divergência' }
    ];

    const filtrados = ALERTAS_BANCA_2027.filter((a) => {
      if (alertasFiltroAtivo === 'TODAS') return true;
      const lic = String(a.licao || '').toUpperCase();
      const tip = String(a.tipo || '').toLowerCase();
      return lic === alertasFiltroAtivo || tip.includes(alertasFiltroAtivo.toLowerCase());
    });

    const filtrosHtml = filtros.map((f) => `
      <button type="button" class="seg-btn${alertasFiltroAtivo === f.id ? ' active' : ''}" data-alerta-filtro="${f.id}" style="padding:4px 10px;font-size:0.78rem;">${f.label}</button>
    `).join('');

    const alertsHtml = filtrados.length ? filtrados.map((a) => `
      <div class="study-block" style="margin-bottom:10px;">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:6px;flex-wrap:wrap;">
          <strong style="font-size:0.9rem;">${U.escapeHtml(a.titulo)}</strong>
          <span class="chip gold" style="font-size:0.72rem;">${U.escapeHtml(a.licao)} • ${U.escapeHtml(a.tipo)}</span>
        </div>
        <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(210px,1fr));gap:8px;">
          <div style="padding:8px;border-radius:8px;border:1px solid var(--border);background:var(--bg);">
            <span class="kicker" style="font-size:0.68rem;">Na apostila</span>
            <p style="font-size:0.82rem;margin:2px 0 0;">${U.escapeHtml(a.apostila)}</p>
          </div>
          <div style="padding:8px;border-radius:8px;border:1px solid var(--border);background:var(--bg);">
            <span class="kicker" style="font-size:0.68rem;color:var(--teal);">Na Bíblia / Fato</span>
            <p style="font-size:0.82rem;margin:2px 0 0;">${U.escapeHtml(a.biblia_ou_fato)}</p>
          </div>
        </div>
      </div>
    `).join('') : '<p class="muted" style="font-size:0.84rem;">Nenhum alerta para esse filtro.</p>';

    alertasCard.innerHTML = `
      <details${alertasWasOpen ? ' open' : ''}>
        <summary style="list-style:none;cursor:pointer;display:flex;justify-content:space-between;align-items:center;gap:10px;">
          <div>
            <span class="kicker">Revisão L01–L04 • Divergências</span>
            <h3 style="margin:2px 0 0;">Alertas de Banca: Na apostila × Na Bíblia</h3>
          </div>
          <span class="chip warn">${filtrados.length}/${ALERTAS_BANCA_2027.length}</span>
        </summary>
        <div style="margin-top:12px;">
          <div class="btn-row" style="flex-wrap:wrap;gap:6px;margin-bottom:10px;">${filtrosHtml}</div>
          ${alertsHtml}
        </div>
      </details>
    `;

    U.$$('[data-alerta-filtro]', alertasCard).forEach((btn) => {
      btn.addEventListener('click', () => {
        alertasFiltroAtivo = btn.dataset.alertaFiltro;
        renderBanca2027Cards();
      });
    });

    // Remove card duplicado de Trocas Finas (agora integrado em CONFUSION_PAIRS / Mini-quiz)
    const oldTrocasCard = U.$('#trocasFinas2027Card');
    if (oldTrocasCard) oldTrocasCard.remove();
  }

  window.ALTAR_BANCA_2027.renderCards = renderBanca2027Cards;
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => setTimeout(renderBanca2027Cards, 80));
  } else {
    setTimeout(renderBanca2027Cards, 80);
  }

})();
