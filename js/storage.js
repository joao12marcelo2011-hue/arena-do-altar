/* Arena do Altar v2.4.1 — Persistência local isolada (arena_do_altar_v1) */
(function () {
  'use strict';

  const KEY = 'arena_do_altar_v1';
  const U = window.ALTAR_UTILS;
  const VALID_THEMES = ['dark', 'light', 'emerald', 'oled'];

  const LEVEL_THRESHOLDS = [
    0,      // Nível 1: Iniciante do Altar
    250,    // Nível 2: Ouvinte Fiel
    650,    // Nível 3: Estudante da Lei
    1250,   // Nível 4: Levita em Treino
    2100,   // Nível 5: Escriba Fiel
    3200,   // Nível 6: Guardião da Aliança
    4600,   // Nível 7: Mestre das Ofertas
    6400,   // Nível 8: Doutor da Palavra
    8600,   // Nível 9: Sacerdote do Estudo
    11500   // Nível 10: Campeão do Altar
  ];

  const RANKS = [
    'Iniciante do Altar',
    'Ouvinte Fiel',
    'Estudante da Lei',
    'Levita em Treino',
    'Escriba Fiel',
    'Guardião da Aliança',
    'Mestre das Ofertas',
    'Doutor da Palavra',
    'Sacerdote do Estudo',
    'Campeão do Altar'
  ];

  function isPlainObj(val) {
    return Boolean(val) && typeof val === 'object' && !Array.isArray(val);
  }

  function toNonNegInt(val, fallback = 0) {
    const n = Number(val);
    if (!Number.isFinite(n)) return fallback;
    return Math.max(0, Math.floor(n));
  }

  function defaultState() {
    const today = U.todayKey();
    return {
      version: 4,
      xp: 0,
      streak: 0,
      bestStreak: 0,
      totalAnswered: 0,
      totalCorrect: 0,
      recoveredErrors: 0,
      goalDate: today,
      goalDone: 0,
      readLessons: [],
      chapterStats: {},
      errors: {},
      srs: {},
      scheduleDone: [],
      examHistory: [],
      savedExam: null,
      pairBest: {},
      claimed: {
        lessons: [],
        schedule: [],
        quizFirst: [],
        dailyDate: today,
        pairRounds: [],
        chronoRounds: [],
        shortPaid: [],
        flashPaid: []
      },
      prefs: {
        theme: 'dark',
        font: 'sans',
        fontScale: 1,
        dailyGoal: 10,
        examDate: '',
        sound: true,
        vibrate: true,
        shuffleOpts: true
      }
    };
  }

  function mergeChapterStats(rawStats) {
    const clean = {};
    if (!isPlainObj(rawStats)) return clean;
    Object.keys(rawStats).forEach((ch) => {
      const entry = rawStats[ch];
      if (!isPlainObj(entry)) return;
      const answered = toNonNegInt(entry.answered, 0);
      const correct = Math.min(answered, toNonNegInt(entry.correct, 0));
      clean[ch] = { answered, correct };
    });
    return clean;
  }

  function mergeClaimed(rawClaimed, today) {
    const base = {
      lessons: [],
      schedule: [],
      quizFirst: [],
      dailyDate: today,
      pairRounds: [],
      chronoRounds: [],
      shortPaid: [],
      flashPaid: []
    };
    if (!isPlainObj(rawClaimed)) return base;
    const sameDay = rawClaimed.dailyDate === today;
    return {
      lessons: Array.isArray(rawClaimed.lessons) ? rawClaimed.lessons.slice() : [],
      schedule: Array.isArray(rawClaimed.schedule) ? rawClaimed.schedule.slice() : [],
      quizFirst: Array.isArray(rawClaimed.quizFirst) ? rawClaimed.quizFirst.slice() : [],
      dailyDate: today,
      pairRounds: sameDay && Array.isArray(rawClaimed.pairRounds) ? rawClaimed.pairRounds.slice() : [],
      chronoRounds: sameDay && Array.isArray(rawClaimed.chronoRounds) ? rawClaimed.chronoRounds.slice() : [],
      shortPaid: sameDay && Array.isArray(rawClaimed.shortPaid) ? rawClaimed.shortPaid.slice() : [],
      flashPaid: sameDay && Array.isArray(rawClaimed.flashPaid) ? rawClaimed.flashPaid.slice() : []
    };
  }

  function mergeState(raw) {
    const base = defaultState();
    const today = U.todayKey();
    if (!isPlainObj(raw)) return base;

    const rawPrefs = isPlainObj(raw.prefs) ? raw.prefs : {};
    const scaleNum = Number(rawPrefs.fontScale);
    const fontScale = Number.isFinite(scaleNum) ? Math.min(1.25, Math.max(0.85, scaleNum)) : 1;
    const dailyGoal = Math.max(1, toNonNegInt(rawPrefs.dailyGoal, 10));

    const totalAnswered = toNonNegInt(raw.totalAnswered, 0);
    const totalCorrect = Math.min(totalAnswered, toNonNegInt(raw.totalCorrect, 0));
    const streak = toNonNegInt(raw.streak, 0);
    const bestStreak = Math.max(streak, toNonNegInt(raw.bestStreak, 0));

    const validSavedExam =
      isPlainObj(raw.savedExam) &&
      Array.isArray(raw.savedExam.questions) &&
      raw.savedExam.questions.length > 0
        ? raw.savedExam
        : null;

    const isSameGoalDay = raw.goalDate === today;

    return {
      ...base,
      version: 4,
      xp: toNonNegInt(raw.xp, 0),
      streak,
      bestStreak,
      totalAnswered,
      totalCorrect,
      recoveredErrors: toNonNegInt(raw.recoveredErrors, 0),
      goalDate: today,
      goalDone: isSameGoalDay ? toNonNegInt(raw.goalDone, 0) : 0,
      readLessons: Array.isArray(raw.readLessons) ? raw.readLessons.slice() : [],
      scheduleDone: Array.isArray(raw.scheduleDone) ? raw.scheduleDone.slice() : [],
      examHistory: Array.isArray(raw.examHistory) ? raw.examHistory.slice(0, 30) : [],
      chapterStats: mergeChapterStats(raw.chapterStats),
      errors: isPlainObj(raw.errors) ? raw.errors : {},
      srs: isPlainObj(raw.srs) ? raw.srs : {},
      pairBest: isPlainObj(raw.pairBest) ? raw.pairBest : {},
      savedExam: validSavedExam,
      claimed: mergeClaimed(raw.claimed, today),
      prefs: {
        theme: VALID_THEMES.includes(rawPrefs.theme) ? rawPrefs.theme : 'dark',
        font: rawPrefs.font === 'serif' ? 'serif' : 'sans',
        fontScale,
        dailyGoal,
        examDate: typeof rawPrefs.examDate === 'string' ? rawPrefs.examDate : '',
        sound: rawPrefs.sound !== undefined ? Boolean(rawPrefs.sound) : true,
        vibrate: rawPrefs.vibrate !== undefined ? Boolean(rawPrefs.vibrate) : true,
        shuffleOpts: rawPrefs.shuffleOpts !== undefined ? Boolean(rawPrefs.shuffleOpts) : true
      }
    };
  }

  function load() {
    try {
      const str = localStorage.getItem(KEY);
      if (!str) return defaultState();
      return mergeState(JSON.parse(str));
    } catch (_) {
      return defaultState();
    }
  }

  function save(state) {
    try {
      localStorage.setItem(KEY, JSON.stringify(state));
      return true;
    } catch (_) {
      return false;
    }
  }

  function sizeKB() {
    try {
      const raw = localStorage.getItem(KEY) || '';
      return (new Blob([raw]).size / 1024).toFixed(1);
    } catch (_) {
      return '0.0';
    }
  }

  function exportJSON(state) {
    return JSON.stringify(
      { app: 'arena_do_altar_v1', exportedAt: new Date().toISOString(), state },
      null,
      2
    );
  }

  function parseBackup(text) {
    const parsed = JSON.parse(String(text || '').trim());
    const payload = parsed && parsed.state ? parsed.state : parsed;
    if (!isPlainObj(payload)) throw new Error('Formato inválido');
    return mergeState(payload);
  }

  function resetAll() {
    const fresh = defaultState();
    try { localStorage.removeItem(KEY); } catch (_) { /* noop */ }
    return fresh;
  }

  function getLevelInfo(totalXp) {
    const xp = toNonNegInt(totalXp, 0);
    let level = 1;
    for (let i = 0; i < LEVEL_THRESHOLDS.length; i++) {
      if (xp >= LEVEL_THRESHOLDS[i]) level = i + 1;
    }
    const isMax = level >= LEVEL_THRESHOLDS.length;
    const currentFloor = LEVEL_THRESHOLDS[level - 1] || 0;
    const nextCeil = isMax ? currentFloor : (LEVEL_THRESHOLDS[level] || currentFloor);
    const span = Math.max(1, nextCeil - currentFloor);
    const into = Math.max(0, xp - currentFloor);
    const nextIn = isMax ? 0 : Math.max(0, nextCeil - xp);
    const pct = isMax ? 100 : Math.min(100, Math.round((into / span) * 100));
    const rank = RANKS[Math.min(RANKS.length - 1, level - 1)];
    return { level, xp, currentFloor, nextCeil, into, nextIn, missing: nextIn, pct, rank, isMax };
  }

  function getReadiness(state, totalLessons = 4, totalSchedule = 8) {
    const s = isPlainObj(state) ? state : {};
    const answered = toNonNegInt(s.totalAnswered, 0);
    const correct = Math.min(answered, toNonNegInt(s.totalCorrect, 0));
    const rawAcc = answered > 0 ? correct / answered : 0;
    // Fator de confiança evita que 1/1 acerto infle a Prontidão para ~38%
    const accConfidence = Math.min(1, answered / 20);
    const acc = rawAcc * accConfidence;
    const vol = Math.min(1, answered / 60);
    const readsCount = Array.isArray(s.readLessons) ? new Set(s.readLessons).size : 0;
    const schedCount = Array.isArray(s.scheduleDone) ? new Set(s.scheduleDone).size : 0;
    const examsCount = Array.isArray(s.examHistory) ? s.examHistory.length : 0;
    const reads = Math.min(1, readsCount / Math.max(1, toNonNegInt(totalLessons, 4)));
    const sched = Math.min(1, schedCount / Math.max(1, toNonNegInt(totalSchedule, 8)));
    const exams = Math.min(1, examsCount / 2);
    const score = (acc * 0.38 + vol * 0.20 + reads * 0.20 + sched * 0.12 + exams * 0.10) * 100;
    return Math.max(0, Math.min(100, Math.round(score)));
  }

  function addDaysToToday(days) {
    const d = new Date();
    d.setHours(12, 0, 0, 0);
    d.setDate(d.getDate() + days);
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${y}-${m}-${day}`;
  }

  function ensureFlashClaimed(state) {
    const today = U.todayKey();
    if (!isPlainObj(state.claimed)) {
      state.claimed = mergeClaimed(null, today);
      return today;
    }
    if (state.claimed.dailyDate !== today) {
      state.claimed.dailyDate = today;
      state.claimed.pairRounds = [];
      state.claimed.chronoRounds = [];
      state.claimed.shortPaid = [];
      state.claimed.flashPaid = [];
    } else if (!Array.isArray(state.claimed.flashPaid)) {
      state.claimed.flashPaid = [];
    }
    return today;
  }

  function isFlashXpEligible(state, cardId) {
    const today = ensureFlashClaimed(state);
    const cur = isPlainObj(state.srs) ? state.srs[cardId] : null;
    const isDue = !cur || !cur.due || cur.due <= today;
    return isDue && !state.claimed.flashPaid.includes(cardId);
  }

  function updateSrs(state, cardId, outcome) {
    const today = ensureFlashClaimed(state);
    if (!isPlainObj(state.srs)) state.srs = {};
    const raw = state.srs[cardId];
    const cur = {
      box: isPlainObj(raw) && Number.isFinite(Number(raw.box))
        ? Math.min(5, Math.max(1, Math.floor(Number(raw.box))))
        : 1,
      due: isPlainObj(raw) && typeof raw.due === 'string' && raw.due ? raw.due : today
    };
    const wasDue = cur.due <= today;
    const intervals = { 1: 0, 2: 1, 3: 3, 4: 7, 5: 14 };
    let xpEarned = 0;

    if (outcome === 'fail') {
      cur.box = 1;
      cur.due = today;
    } else if (outcome === 'hard') {
      // Desce 1 caixa (mín. 1): Caixa 1 revisa hoje; Caixas 2–5 revisam amanhã
      cur.box = Math.max(1, cur.box - 1);
      cur.due = cur.box === 1 ? today : addDaysToToday(1);
    } else if (outcome === 'ok') {
      cur.box = Math.min(5, cur.box + 1);
      cur.due = addDaysToToday(intervals[cur.box] || 14);
      // Trava anti-exploit diária: impede Errei -> Lembrei no mesmo card
      if (wasDue && !state.claimed.flashPaid.includes(cardId)) {
        state.claimed.flashPaid.push(cardId);
        xpEarned = 5;
        state.xp = toNonNegInt(state.xp, 0) + xpEarned;
      }
    }
    state.srs[cardId] = cur;
    return xpEarned;
  }

  window.ALTAR_STORAGE = {
    KEY,
    LEVEL_THRESHOLDS,
    defaultState,
    load,
    save,
    sizeKB,
    exportJSON,
    parseBackup,
    resetAll,
    getLevelInfo,
    getReadiness,
    isFlashXpEligible,
    updateSrs
  };
})();
