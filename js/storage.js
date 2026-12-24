/* Arena do Altar v1.1 — Persistência local isolada (arena_do_altar_v1) */
(function () {
  'use strict';

  const KEY = 'arena_do_altar_v1';
  const U = window.ALTAR_UTILS;

  function defaultState() {
    return {
      version: 1,
      xp: 0,
      streak: 0,
      bestStreak: 0,
      totalAnswered: 0,
      totalCorrect: 0,
      goalDate: U.todayKey(),
      goalDone: 0,
      readLessons: [],
      chapterStats: {},   // { L1: { answered: 0, correct: 0 }, ... }
      errors: {},         // { qId: { note: '', count: 1, last: ISO } }
      srs: {},            // { cardId: { box: 1..5, due: 'YYYY-MM-DD' } }
      scheduleDone: [],   // [id, ...]
      examHistory: [],    // [{ date, total, correct, grade, seconds }]
      savedExam: null,    // active exam state
      pairBest: {},       // { roundIdx: seconds }
      prefs: {
        theme: 'dark',
        font: 'sans',
        fontScale: 1,
        dailyGoal: 10,
        examDate: '',
        sound: true,
        vibrate: true,
        shuffleOpts: false
      }
    };
  }

  function mergeState(raw) {
    const base = defaultState();
    if (!raw || typeof raw !== 'object') return base;
    return {
      ...base,
      ...raw,
      readLessons: Array.isArray(raw.readLessons) ? raw.readLessons : [],
      scheduleDone: Array.isArray(raw.scheduleDone) ? raw.scheduleDone : [],
      examHistory: Array.isArray(raw.examHistory) ? raw.examHistory.slice(0, 30) : [],
      chapterStats: raw.chapterStats && typeof raw.chapterStats === 'object' ? raw.chapterStats : {},
      errors: raw.errors && typeof raw.errors === 'object' ? raw.errors : {},
      srs: raw.srs && typeof raw.srs === 'object' ? raw.srs : {},
      pairBest: raw.pairBest && typeof raw.pairBest === 'object' ? raw.pairBest : {},
      prefs: { ...base.prefs, ...(raw.prefs && typeof raw.prefs === 'object' ? raw.prefs : {}) }
    };
  }

  function load() {
    try {
      const str = localStorage.getItem(KEY);
      if (!str) return defaultState();
      const s = mergeState(JSON.parse(str));
      const today = U.todayKey();
      if (s.goalDate !== today) {
        s.goalDate = today;
        s.goalDone = 0;
      }
      return s;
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
    return JSON.stringify({ app: 'arena_do_altar_v1', exportedAt: new Date().toISOString(), state }, null, 2);
  }

  function parseBackup(text) {
    const parsed = JSON.parse(text);
    const payload = parsed && parsed.state ? parsed.state : parsed;
    if (!payload || typeof payload !== 'object') throw new Error('Formato inválido');
    return mergeState(payload);
  }

  function resetAll() {
    const fresh = defaultState();
    try { localStorage.removeItem(KEY); } catch (_) { /* noop */ }
    return fresh;
  }

  function getLevelInfo(xp) {
    const val = Math.max(0, Number(xp) || 0);
    const perLevel = 150;
    const level = Math.floor(val / perLevel) + 1;
    const into = val % perLevel;
    const pct = Math.min(100, Math.round((into / perLevel) * 100));
    const ranks = ['Aspirante', 'Observador', 'Aprendiz do Altar', 'Levita Dedicado', 'Escriba Fiel', 'Sentinela da Palavra', 'Mestre do Vestibular'];
    const rank = ranks[Math.min(ranks.length - 1, level - 1)];
    return { level, into, nextIn: perLevel - into, pct, rank };
  }

  function getReadiness(state, totalLessons = 4, totalSchedule = 8) {
    const acc = state.totalAnswered > 0 ? state.totalCorrect / state.totalAnswered : 0;
    const vol = Math.min(1, state.totalAnswered / 60);
    const reads = Math.min(1, state.readLessons.length / Math.max(1, totalLessons));
    const sched = Math.min(1, state.scheduleDone.length / Math.max(1, totalSchedule));
    const exams = Math.min(1, state.examHistory.length / 2);
    return Math.round((acc * 0.38 + vol * 0.20 + reads * 0.20 + sched * 0.12 + exams * 0.10) * 100);
  }

  function addDaysToToday(days) {
    const d = new Date();
    d.setDate(d.getDate() + days);
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${y}-${m}-${day}`;
  }

  function updateSrs(state, cardId, outcome) {
    const cur = state.srs[cardId] || { box: 1, due: U.todayKey() };
    const intervals = { 1: 0, 2: 1, 3: 3, 4: 7, 5: 14 };
    if (outcome === 'fail') {
      cur.box = 1;
      cur.due = U.todayKey();
    } else if (outcome === 'hard') {
      cur.box = Math.max(1, cur.box);
      cur.due = addDaysToToday(1);
    } else {
      cur.box = Math.min(5, cur.box + 1);
      cur.due = addDaysToToday(intervals[cur.box] || 14);
      state.xp += 5;
    }
    state.srs[cardId] = cur;
  }

  // Curva progressiva de níveis (muito mais difícil de upar rápido)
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

function getLevelInfo(totalXp) {
  const xp = Math.max(0, Math.floor(Number(totalXp) || 0));
  let level = 1;
  for (let i = 0; i < LEVEL_THRESHOLDS.length; i++) {
    if (xp >= LEVEL_THRESHOLDS[i]) level = i + 1;
  }
  const currentFloor = LEVEL_THRESHOLDS[level - 1] || 0;
  const nextCeil = LEVEL_THRESHOLDS[level] || (currentFloor + 3500);
  const pct = Math.min(100, Math.round(((xp - currentFloor) / (nextCeil - currentFloor)) * 100));
  return { level, xp, currentFloor, nextCeil, missing: Math.max(0, nextCeil - xp), pct };
}

  window.ALTAR_STORAGE = {
    KEY, defaultState, load, save, sizeKB, exportJSON, parseBackup,
    resetAll, getLevelInfo, getReadiness, updateSrs
  };
})();
