/* =====================================================================
 * Arena do Altar v2.8.1 — Persistência local isolada (arena_do_altar_v1)
 * - Favoritas / Dúvidas (favorites: [])
 * - Histórico de ritmo (answerTimes: []) preservado entre reloads/backups
 * - Ofensiva de dias integrada ao state (studyDays: {}, migra chave legada)
 * - Timestamp de último backup (lastBackupAt)
 * - Histórico de simulados preparado para revisão completa
 * Correções v2.8.1:
 * - Fallback seguro caso window.ALTAR_UTILS ainda não tenha carregado
 * - Deduplicação/sanitização de IDs (readLessons, scheduleDone, claimed, favorites)
 * - Limite correct <= total em sanitizeExamHistory
 * - Proteção contra datas futuras absurdas em sanitizeStudyDays (+1 dia fuso)
 * - Normalização de cardId/qid e proteção de tipos em save/isFlashXpEligible/updateSrs
 * Ajuste XP: LEVEL_THRESHOLDS reduzidos em 20% para subida de nível mais fluida
 * ===================================================================== */
(function () {
  'use strict';

  const KEY = 'arena_do_altar_v1';
  const LEGACY_DAYS_KEY = 'arena_do_altar_days_v1';
  const VALID_THEMES = ['dark', 'light', 'emerald', 'oled'];

  const LEVEL_THRESHOLDS = [
    0,     // Nível 1: Iniciante do Altar
    200,   // Nível 2: Ouvinte Fiel (antes: 250)
    520,   // Nível 3: Estudante da Lei (antes: 650)
    1000,  // Nível 4: Levita em Treino (antes: 1250)
    1680,  // Nível 5: Escriba Fiel (antes: 2100)
    2560,  // Nível 6: Guardião da Aliança (antes: 3200)
    3680,  // Nível 7: Mestre das Ofertas (antes: 4600)
    5120,  // Nível 8: Doutor da Palavra (antes: 6400)
    6880,  // Nível 9: Sacerdote do Estudo (antes: 8600)
    9200   // Nível 10: Campeão do Altar (antes: 11500)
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

  function dateKeyFromDate(d) {
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${y}-${m}-${day}`;
  }

  function getTodayKey() {
    const u = window.ALTAR_UTILS;
    if (u && typeof u.todayKey === 'function') {
      const k = u.todayKey();
      if (typeof k === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(k)) return k;
    }
    return dateKeyFromDate(new Date());
  }

  function sanitizeIdList(rawList) {
    if (!Array.isArray(rawList)) return [];
    const seen = new Set();
    rawList.forEach((item) => {
      if (item === null || item === undefined) return;
      const clean = String(item).trim();
      if (clean) seen.add(clean);
    });
    return Array.from(seen);
  }

  function sanitizeStudyDays(rawDays) {
    const out = {};
    const cutoff = new Date();
    cutoff.setHours(12, 0, 0, 0);
    cutoff.setDate(cutoff.getDate() - 90);
    const minKey = dateKeyFromDate(cutoff);

    const maxDate = new Date();
    maxDate.setHours(12, 0, 0, 0);
    maxDate.setDate(maxDate.getDate() + 1);
    const maxKey = dateKeyFromDate(maxDate);

    if (!isPlainObj(rawDays)) return out;
    Object.keys(rawDays).forEach((k) => {
      if (/^\d{4}-\d{2}-\d{2}$/.test(k) && k >= minKey && k <= maxKey) {
        const n = toNonNegInt(rawDays[k], 0);
        if (n > 0) out[k] = n;
      }
    });
    return out;
  }

  function readLegacyDays() {
    try {
      const parsed = JSON.parse(localStorage.getItem(LEGACY_DAYS_KEY) || '{}');
      return sanitizeStudyDays(parsed);
    } catch (_) {
      return {};
    }
  }

  function sanitizeFavorites(rawFavs) {
    return sanitizeIdList(rawFavs);
  }

  function sanitizeAnswerTimes(rawList) {
    if (!Array.isArray(rawList)) return [];
    return rawList
      .slice(0, 200)
      .filter((r) => isPlainObj(r) && r.id != null)
      .map((r) => ({
        id: String(r.id),
        ch: typeof r.ch === 'string' ? r.ch : '',
        ok: Boolean(r.ok),
        sec: toNonNegInt(r.sec, 0),
        ts: toNonNegInt(r.ts, Date.now())
      }));
  }

  function sanitizeExamHistory(rawList) {
    if (!Array.isArray(rawList)) return [];
    return rawList.slice(0, 30).filter((h) => isPlainObj(h)).map((h) => {
      const total = Math.max(1, toNonNegInt(h.total, 1));
      const correct = Math.min(total, toNonNegInt(h.correct, 0));
      const entry = {
        date: typeof h.date === 'string' && h.date ? h.date : new Date().toISOString(),
        total,
        correct,
        grade: Number.isFinite(Number(h.grade)) ? Math.max(0, Math.min(10, Number(h.grade))) : 0,
        seconds: Math.max(1, toNonNegInt(h.seconds, 1))
      };
      if (Number.isFinite(Number(h.avgSec))) entry.avgSec = Math.max(0, Math.round(Number(h.avgSec)));
      if (Number.isFinite(Number(h.paceTargetSec))) entry.paceTargetSec = Math.max(0, Math.round(Number(h.paceTargetSec)));
      if (Array.isArray(h.questionIds) && h.questionIds.length) {
        const cleanIds = sanitizeIdList(h.questionIds);
        if (cleanIds.length) entry.questionIds = cleanIds;
      }
      if (isPlainObj(h.answers)) {
        const cleanAns = {};
        Object.keys(h.answers).forEach((qid) => {
          if (Array.isArray(h.answers[qid])) {
            cleanAns[qid] = h.answers[qid].map((n) => toNonNegInt(n, 0));
          }
        });
        entry.answers = cleanAns;
      }
      if (isPlainObj(h.optOrders)) {
        const cleanOrd = {};
        Object.keys(h.optOrders).forEach((qid) => {
          if (Array.isArray(h.optOrders[qid])) {
            cleanOrd[qid] = h.optOrders[qid].map((n) => toNonNegInt(n, 0));
          }
        });
        entry.optOrders = cleanOrd;
      }
      if (isPlainObj(h.filters)) {
        entry.filters = {
          lessons: sanitizeIdList(h.filters.lessons),
          types: sanitizeIdList(h.filters.types),
          trapOnly: Boolean(h.filters.trapOnly),
          favOnly: Boolean(h.filters.favOnly),
          prioritizeErrors: Boolean(h.filters.prioritizeErrors)
        };
      }
      return entry;
    });
  }

  function defaultState() {
    const today = getTodayKey();
    return {
      version: 5,
      xp: 0,
      streak: 0,
      bestStreak: 0,
      totalAnswered: 0,
      totalCorrect: 0,
      recoveredErrors: 0,
      goalDate: today,
      goalDone: 0,
      readLessons: [],
      favorites: [],
      answerTimes: [],
      studyDays: {},
      lastBackupAt: '',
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
      lessons: sanitizeIdList(rawClaimed.lessons),
      schedule: sanitizeIdList(rawClaimed.schedule),
      quizFirst: sanitizeIdList(rawClaimed.quizFirst),
      dailyDate: today,
      pairRounds: sameDay ? sanitizeIdList(rawClaimed.pairRounds) : [],
      chronoRounds: sameDay ? sanitizeIdList(rawClaimed.chronoRounds) : [],
      shortPaid: sameDay ? sanitizeIdList(rawClaimed.shortPaid) : [],
      flashPaid: sameDay ? sanitizeIdList(rawClaimed.flashPaid) : []
    };
  }

  function mergeState(raw, includeLegacyDays = true) {
    const base = defaultState();
    const today = getTodayKey();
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
    const stateDays = sanitizeStudyDays(raw.studyDays);
    if (includeLegacyDays) {
      const legacy = readLegacyDays();
      Object.keys(legacy).forEach((k) => {
        stateDays[k] = Math.max(stateDays[k] || 0, legacy[k]);
      });
    }

    const lastBackupAt = typeof raw.lastBackupAt === 'string' && raw.lastBackupAt && !Number.isNaN(new Date(raw.lastBackupAt).getTime())
      ? raw.lastBackupAt
      : '';

    return {
      ...base,
      version: 5,
      xp: toNonNegInt(raw.xp, 0),
      streak,
      bestStreak,
      totalAnswered,
      totalCorrect,
      recoveredErrors: toNonNegInt(raw.recoveredErrors, 0),
      goalDate: today,
      goalDone: isSameGoalDay ? toNonNegInt(raw.goalDone, 0) : 0,
      readLessons: sanitizeIdList(raw.readLessons),
      favorites: sanitizeFavorites(raw.favorites),
      answerTimes: sanitizeAnswerTimes(raw.answerTimes),
      studyDays: stateDays,
      lastBackupAt,
      scheduleDone: sanitizeIdList(raw.scheduleDone),
      examHistory: sanitizeExamHistory(raw.examHistory),
      chapterStats: isPlainObj(raw.chapterStats) ? { ...raw.chapterStats } : {},
      errors: isPlainObj(raw.errors) ? { ...raw.errors } : {},
      srs: isPlainObj(raw.srs) ? { ...raw.srs } : {},
      pairBest: isPlainObj(raw.pairBest) ? { ...raw.pairBest } : {},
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
      return mergeState(JSON.parse(str), true);
    } catch (_) {
      return defaultState();
    }
  }

  function save(state) {
    if (!isPlainObj(state)) return false;
    try {
      localStorage.setItem(KEY, JSON.stringify(state));
      // Mantém espelho leve na chave legada para compatibilidade
      if (isPlainObj(state.studyDays)) {
        try {
          localStorage.setItem(LEGACY_DAYS_KEY, JSON.stringify(sanitizeStudyDays(state.studyDays)));
        } catch (_) { /* noop */ }
      }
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
      { app: 'arena_do_altar_v1', version: 5, exportedAt: new Date().toISOString(), state },
      null,
      2
    );
  }

  function parseBackup(text) {
    const parsed = JSON.parse(String(text || '').trim());
    if (!isPlainObj(parsed)) throw new Error('Formato inválido');
    const payload = parsed.state !== undefined ? parsed.state : parsed;
    if (!isPlainObj(payload)) throw new Error('Formato inválido');
    // Backup restaurado prevalece sobre dias locais antigos
    return mergeState(payload, false);
  }

  function resetAll() {
    const fresh = defaultState();
    try { localStorage.removeItem(KEY); } catch (_) { /* noop */ }
    try { localStorage.removeItem(LEGACY_DAYS_KEY); } catch (_) { /* noop */ }
    return fresh;
  }

  function isFavorite(state, qid) {
    const id = String(qid ?? '').trim();
    if (!state || !id) return false;
    return Array.isArray(state.favorites) && state.favorites.includes(id);
  }

  function toggleFavorite(state, qid) {
    const id = String(qid ?? '').trim();
    if (!isPlainObj(state) || !id) return false;
    state.favorites = sanitizeFavorites(state.favorites);
    const idx = state.favorites.indexOf(id);
    if (idx === -1) {
      state.favorites.push(id);
      return true;
    }
    state.favorites.splice(idx, 1);
    return false;
  }

  function syncStudyDay(state, doneCount) {
    if (!isPlainObj(state)) return {};
    state.studyDays = sanitizeStudyDays(state.studyDays);
    const today = getTodayKey();
    const count = Math.max(0, toNonNegInt(doneCount, state.goalDone || 0));
    if (count > 0) {
      state.studyDays[today] = Math.max(state.studyDays[today] || 0, count);
    }
    return state.studyDays;
  }

  function getStudyStreak(state) {
    const days = isPlainObj(state?.studyDays) ? state.studyDays : {};
    let streak = 0;
    const now = new Date();
    now.setHours(12, 0, 0, 0);
    const todayDone = (days[dateKeyFromDate(now)] || 0) > 0;
    const startOffset = todayDone ? 0 : 1;
    for (let i = startOffset; i < 90; i++) {
      const d = new Date(now.getFullYear(), now.getMonth(), now.getDate() - i);
      if ((days[dateKeyFromDate(d)] || 0) > 0) streak += 1;
      else break;
    }
    return streak;
  }

  function markBackupNow(state) {
    const iso = new Date().toISOString();
    if (isPlainObj(state)) state.lastBackupAt = iso;
    return iso;
  }

  function getDaysSinceBackup(state) {
    const raw = state?.lastBackupAt;
    if (!raw) return null;
    const dt = new Date(raw);
    if (Number.isNaN(dt.getTime())) return null;
    const now = new Date();
    const d0 = new Date(dt.getFullYear(), dt.getMonth(), dt.getDate());
    const d1 = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    return Math.max(0, Math.round((d1.getTime() - d0.getTime()) / 86400000));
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
    const accConfidence = Math.min(1, answered / 20);
    const acc = rawAcc * accConfidence;
    const vol = Math.min(1, answered / 60);
    const readsCount = sanitizeIdList(s.readLessons).length;
    const schedCount = sanitizeIdList(s.scheduleDone).length;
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
    return dateKeyFromDate(d);
  }

  function ensureFlashClaimed(state) {
    const today = getTodayKey();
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
    } else {
      state.claimed.flashPaid = sanitizeIdList(state.claimed.flashPaid);
    }
    return today;
  }

  function isFlashXpEligible(state, cardId) {
    const id = String(cardId ?? '').trim();
    if (!isPlainObj(state) || !id) return false;
    const today = ensureFlashClaimed(state);
    const cur = isPlainObj(state.srs) ? state.srs[id] : null;
    const isDue = !cur || !cur.due || cur.due <= today;
    return isDue && !state.claimed.flashPaid.includes(id);
  }

  function updateSrs(state, cardId, outcome) {
    const id = String(cardId ?? '').trim();
    if (!isPlainObj(state) || !id) return 0;
    const today = ensureFlashClaimed(state);
    if (!isPlainObj(state.srs)) state.srs = {};
    const raw = state.srs[id];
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
      cur.box = Math.max(1, cur.box - 1);
      cur.due = cur.box === 1 ? today : addDaysToToday(1);
    } else if (outcome === 'ok') {
      cur.box = Math.min(5, cur.box + 1);
      cur.due = addDaysToToday(intervals[cur.box] || 14);
      if (wasDue && !state.claimed.flashPaid.includes(id)) {
        state.claimed.flashPaid.push(id);
        xpEarned = 5;
        state.xp = toNonNegInt(state.xp, 0) + xpEarned;
      }
    }
    state.srs[id] = cur;
    return xpEarned;
  }

  window.ALTAR_STORAGE = {
    KEY,
    LEGACY_DAYS_KEY,
    LEVEL_THRESHOLDS,
    defaultState,
    load,
    save,
    sizeKB,
    exportJSON,
    parseBackup,
    resetAll,
    isFavorite,
    toggleFavorite,
    syncStudyDay,
    getStudyStreak,
    markBackupNow,
    getDaysSinceBackup,
    getLevelInfo,
    getReadiness,
    isFlashXpEligible,
    updateSrs
  };
})();
