/* =====================================================================
 * Arena do Altar v2.3.3 — Módulo de Extras (100% Offline-First)
 *  - Áudio procedural via Web Audio API (sem arquivos externos)
 *  - Duelo Relâmpago (60 s) unificado com recorde migrado
 *  - Filtro "Só Pegadinhas" (#exTrapBtn) sincronizado com #btnShuffle
 *  - Embaralhamento real de opções ME em Sessão Rápida, Duelo e Pegadinhas
 *  - Barra de progresso + barra fixa única sincronizada (altar:lesson-state)
 *  - Mini-player TTS fixo (continua tocando ao fechar o modal de lição)
 *  - Gestos de swipe no wrapper .fc-swipe-wrap (preserva flip 3D)
 *  - Gráfico SVG de evolução dos simulados (#tab-plano)
 *  - Gerador de Card de Conquista PNG 1080×1080 via Canvas
 * ===================================================================== */
(function () {
  'use strict';

  if (window.ALTAR_EXTRAS && window.ALTAR_EXTRAS.__loaded) return;

  const DUEL_BEST_KEY = 'arena_do_altar_duel_best_v1';
  const LEGACY_BLITZ_KEY = 'arena_do_altar_blitz_best_v1';
  const DUEL_LAST_KEY = 'hn_blitz_last_first_v1';

  const THEME_PALETTES = {
    dark: {
      bg1: '#071022', bg2: '#10203F', card: '#101B32', border: '#E4B85B',
      text: '#F7F3E9', muted: '#9FB0CE', gold: '#F0C76B', teal: '#35C6B7',
      track: 'rgba(255,255,255,0.12)', pill: 'rgba(240,199,107,0.14)'
    },
    light: {
      bg1: '#FBF6EB', bg2: '#EDE2CB', card: '#FFFDF8', border: '#9E7321',
      text: '#221B11', muted: '#6A5B47', gold: '#9E7321', teal: '#0E7C73',
      track: 'rgba(34,27,17,0.11)', pill: 'rgba(158,115,33,0.13)'
    },
    emerald: {
      bg1: '#051410', bg2: '#0D2A21', card: '#0C2019', border: '#E2BA64',
      text: '#F2F7F4', muted: '#9BC0B2', gold: '#E8C26E', teal: '#3BD2A1',
      track: 'rgba(255,255,255,0.12)', pill: 'rgba(232,194,110,0.15)'
    },
    oled: {
      bg1: '#000000', bg2: '#0E0F14', card: '#0B0C10', border: '#E6BD63',
      text: '#F7F7F7', muted: '#9AA0AD', gold: '#F0C76B', teal: '#38CFC0',
      track: 'rgba(255,255,255,0.13)', pill: 'rgba(240,199,107,0.15)'
    }
  };

  let U = null;
  let D = null;
  let S = null;

  // Lesson modal & TTS state
  let activeLessonId = null;
  let ttsQueue = [];
  let ttsIndex = 0;
  let ttsRate = 1.0;
  let ttsActive = false;
  let ttsPaused = false;
  let ttsTitle = '';

  // Trap mode state
  let trapActive = false;
  let trapQueue = [];
  let trapIdx = 0;
  let trapAnswered = {};
  let trapOrders = {};
  let trapPendingMS = new Set();

  // Quick 5-min session state
  let qsTimer = null;
  let qsRemain = 300;
  let qsStartTime = 0;
  let qsQueue = [];
  let qsOrders = {};
  let qsIdx = 0;
  let qsHits = 0;
  let qsTotal = 0;
  let qsXp = 0;
  let qsPendingMS = new Set();
  let qsAnswered = false;
  let qsFlipped = false;

  // Duel 60s state
  let duelTimer = null;
  let duelNextTimeout = null;
  let duelRemain = 60;
  let duelQueue = [];
  let duelOrders = {};
  let duelLastCorrectIndices = [];
  let duelIdx = 0;
  let duelScore = 0;
  let duelHits = 0;
  let duelWrong = 0;
  let duelCombo = 0;
  let duelBestCombo = 0;
  let duelPreviousBest = 0;
  let duelBrokeRecord = false;
  let duelLocked = false;
  let duelActive = false;

  let audioCtx = null;

  function getApp() {
    return window.ALTAR_APP || null;
  }

  function getState() {
    try {
      return S.load();
    } catch (_) {
      return {
        xp: 0, totalAnswered: 0, totalCorrect: 0, streak: 0, bestStreak: 0,
        readLessons: [], scheduleDone: [], examHistory: [],
        prefs: { theme: 'dark', sound: true, vibrate: true, shuffleOpts: true }
      };
    }
  }

  function getCurrentTheme() {
    if (window.ALTAR_THEME && typeof window.ALTAR_THEME.get === 'function') {
      const t = window.ALTAR_THEME.get();
      if (THEME_PALETTES[t]) return t;
    }
    const attr = document.documentElement.getAttribute('data-theme');
    return THEME_PALETTES[attr] ? attr : 'dark';
  }

  function readBestKey(key) {
    try {
      const n = Number(localStorage.getItem(key) || 0);
      return Number.isFinite(n) && n > 0 ? Math.floor(n) : 0;
    } catch (_) {
      return 0;
    }
  }

  function getDuelBest() {
    return Math.max(readBestKey(DUEL_BEST_KEY), readBestKey(LEGACY_BLITZ_KEY));
  }

  function setDuelBest(score) {
    const clean = Math.max(0, Math.floor(Number(score) || 0));
    const current = getDuelBest();
    if (clean > current) {
      try {
        localStorage.setItem(DUEL_BEST_KEY, String(clean));
        localStorage.setItem(LEGACY_BLITZ_KEY, String(clean));
      } catch (_) { /* noop */ }
      return true;
    }
    // Mantém ambas as chaves sincronizadas após migração
    try {
      if (current > 0) {
        if (readBestKey(DUEL_BEST_KEY) < current) localStorage.setItem(DUEL_BEST_KEY, String(current));
        if (readBestKey(LEGACY_BLITZ_KEY) < current) localStorage.setItem(LEGACY_BLITZ_KEY, String(current));
      }
    } catch (_) { /* noop */ }
    return false;
  }

  function notifyDuelUpdated() {
    if (window.ALTAR_HOJE && typeof window.ALTAR_HOJE.render === 'function') {
      window.ALTAR_HOJE.render();
    }
    document.dispatchEvent(new CustomEvent('altar:duel-updated', { detail: { best: getDuelBest() } }));
  }

  function isTrapQuestion(q) {
    if (!q) return false;
    if (q.trap === true || q.pegadinha === true) return true;
    if (Array.isArray(q.tags) && q.tags.some((t) => /pegadinha|trap|alerta/i.test(String(t)))) return true;
    if (q.type === 'MS') return true;
    const text = U.normalizeText(`${q.q || ''} ${q.exp || ''}`);
    return /\b(exceto|incorret|nao e|nao faz|nao era|nao foi|pegadinha|cuidado|atencao|alerta|falso|errad|apenas|somente|nunca|jamais|ao contrario|diferente de|inverte|confund|divergen|gralha)\b/.test(text);
  }

  function optionOrderFor(map, q, forceShuffle, avoidPos) {
    if (!map[q.id]) {
      const idxs = q.opts.map((_, i) => i);
      const shouldShuffle = q.type !== 'VF' && (forceShuffle || Boolean(getState().prefs?.shuffleOpts));
      if (!shouldShuffle) {
        map[q.id] = idxs;
      } else {
        let candidate = idxs;
        for (let attempt = 0; attempt < 12; attempt++) {
          candidate = U.shuffle(idxs);
          if (avoidPos == null || avoidPos < 0 || !q.ans || q.ans.length !== 1) break;
          if (candidate.indexOf(q.ans[0]) !== avoidPos) break;
        }
        map[q.id] = candidate;
      }
    }
    return map[q.id];
  }

  function renderMcFeedbackHtml(q, order, selected, ok, xpEarned, comboBonus) {
    const letters = ['A', 'B', 'C', 'D', 'E'];
    const xpTxt = comboBonus ? `+${xpEarned} XP (combo!)` : `+${xpEarned || 0} XP`;
    let msLine = '';
    if (q.type === 'MS') {
      const disp = (idx) => letters[order.indexOf(idx)] || '?';
      const picked = selected.map(disp).sort().join(', ') || 'nenhuma';
      const right = q.ans.map(disp).sort().join(', ');
      msLine = `<div style="font-size:0.82rem;margin:4px 0 6px;opacity:0.95;"><strong>Você marcou:</strong> ${picked} • <strong>Corretas:</strong> ${right}</div>`;
    }
    return `<strong>${ok ? `✓ Correta! (${xpTxt})` : '✕ Incorreta — foi para Erros'}</strong><br>${msLine}${U.escapeHtml(q.exp || '')}`;
  }

  function cleanTextForTts(raw) {
    const normalized = (window.ALTAR_MIDIA && typeof window.ALTAR_MIDIA.formatTextForTts === 'function')
      ? window.ALTAR_MIDIA.formatTextForTts(raw)
      : String(raw || '');
    return normalized
      .replace(/cabe[cç]alho\s+e\s+reflex[aã]o[:\s-]*/gi, '')
      .replace(/t[oó]pico\s+\d+[:\s-]*/gi, '')
      .replace(/[•▪►▸★✓✕⚠️🔎]/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
  }

  // ==================== WEB AUDIO API (SFX) ====================
  function ensureAudioCtx() {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return null;
    if (!audioCtx) {
      try { audioCtx = new AudioCtx(); } catch (_) { return null; }
    }
    if (audioCtx.state === 'suspended') {
      audioCtx.resume().catch(() => {});
    }
    return audioCtx;
  }

  function playTone(freq, duration, type, gainVal, delay) {
    const ctx = ensureAudioCtx();
    if (!ctx) return;
    const t0 = ctx.currentTime + (delay || 0);
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type || 'sine';
    osc.frequency.setValueAtTime(freq, t0);
    gain.gain.setValueAtTime(0.0001, t0);
    gain.gain.exponentialRampToValueAtTime(gainVal || 0.055, t0 + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, t0 + duration);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(t0);
    osc.stop(t0 + duration + 0.02);
  }

  const SFX = {
    play(kind) {
      if (!getState().prefs?.sound) return;
      if (kind === 'correct') {
        playTone(523.25, 0.11, 'triangle', 0.05, 0);
        playTone(659.25, 0.14, 'triangle', 0.05, 0.075);
      } else if (kind === 'wrong') {
        playTone(233.08, 0.14, 'sawtooth', 0.032, 0);
        playTone(196.0, 0.18, 'sawtooth', 0.03, 0.09);
      } else if (kind === 'combo') {
        playTone(523.25, 0.09, 'triangle', 0.05, 0);
        playTone(659.25, 0.09, 'triangle', 0.05, 0.065);
        playTone(783.99, 0.16, 'triangle', 0.055, 0.13);
      } else if (kind === 'flip') {
        playTone(390, 0.06, 'sine', 0.028, 0);
      } else if (kind === 'tick') {
        playTone(880, 0.045, 'square', 0.018, 0);
      } else if (kind === 'finish') {
        playTone(523.25, 0.12, 'triangle', 0.05, 0);
        playTone(659.25, 0.12, 'triangle', 0.05, 0.09);
        playTone(783.99, 0.12, 'triangle', 0.05, 0.18);
        playTone(1046.5, 0.28, 'triangle', 0.055, 0.27);
      }
    }
  };
  window.ALTAR_SFX = SFX;

  function bindAudioHooks() {
    document.addEventListener('pointerdown', () => ensureAudioCtx(), { once: true, passive: true });
    document.addEventListener('click', (e) => {
      if (e.target.closest('#fcCard')) {
        SFX.play('flip');
        return;
      }
      if (e.target.closest('#btnFcOk')) {
        SFX.play('correct');
        return;
      }
      if (e.target.closest('#btnFcFail')) {
        SFX.play('wrong');
      }
    });
  }

  // ==================== MINI-PLAYER TTS FIXO ====================
  function splitSpeechChunks(text, maxLen) {
    const clean = cleanTextForTts(text);
    if (!clean) return [];
    const sentences = clean.match(/[^.!?]+[.!?]*/g) || [clean];
    const chunks = [];
    let buf = '';
    sentences.forEach((s) => {
      const piece = s.trim();
      if (!piece) return;
      if ((buf + ' ' + piece).trim().length <= maxLen) {
        buf = (buf + ' ' + piece).trim();
      } else {
        if (buf) chunks.push(buf);
        if (piece.length <= maxLen) {
          buf = piece;
        } else {
          for (let i = 0; i < piece.length; i += maxLen) {
            chunks.push(piece.slice(i, i + maxLen));
          }
          buf = '';
        }
      }
    });
    if (buf) chunks.push(buf);
    return chunks;
  }

  function pickPtVoice() {
    if (!('speechSynthesis' in window)) return null;
    const voices = window.speechSynthesis.getVoices() || [];
    return (
      voices.find((v) => /^pt[-_]BR$/i.test(v.lang)) ||
      voices.find((v) => /^pt/i.test(v.lang)) ||
      null
    );
  }

  function ensureTtsPlayer() {
    let bar = U.$('#exTtsPlayer');
    if (bar) return bar;
    bar = document.createElement('div');
    bar.id = 'exTtsPlayer';
    bar.className = 'ex-tts-player hidden';
    bar.setAttribute('role', 'region');
    bar.setAttribute('aria-label', 'Leitor de áudio da lição');
    bar.innerHTML = `
      <span class="ex-tts-meta" id="exTtsMeta">Leitura em voz alta</span>
      <button type="button" class="ex-tts-btn" id="exTtsToggle" aria-label="Pausar ou retomar leitura">⏸</button>
      <button type="button" class="ex-tts-btn" id="exTtsRate" aria-label="Velocidade da leitura">1.0x</button>
      <button type="button" class="ex-tts-btn" id="exTtsStop" aria-label="Parar leitura">✕</button>
    `;
    document.body.appendChild(bar);
    U.$('#exTtsToggle', bar)?.addEventListener('click', () => {
      if (!ttsActive) return;
      if (ttsPaused) TTS.resume();
      else TTS.pause();
    });
    U.$('#exTtsRate', bar)?.addEventListener('click', () => {
      const rates = [0.9, 1.0, 1.2, 1.4];
      const next = rates[(rates.indexOf(ttsRate) + 1) % rates.length];
      ttsRate = next;
      U.$('#exTtsRate', bar).textContent = `${next.toFixed(1)}x`;
      if (ttsActive && !ttsPaused) {
        try { window.speechSynthesis.cancel(); } catch (_) { /* noop */ }
        speakCurrentChunk();
      }
    });
    U.$('#exTtsStop', bar)?.addEventListener('click', () => TTS.stop());
    return bar;
  }

  function updateTtsUI() {
    const bar = ensureTtsPlayer();
    const listenBtn = U.$('#exStickyTtsBtn');
    const modalOpen = !U.$('#modalLesson')?.classList.contains('hidden');
    if (!ttsActive) {
      bar.classList.add('hidden');
      document.body.classList.remove('ex-tts-visible');
      if (listenBtn) listenBtn.textContent = 'Ouvir';
      return;
    }
    const showFloating = !modalOpen;
    bar.classList.toggle('hidden', !showFloating);
    document.body.classList.toggle('ex-tts-visible', showFloating);
    if (U.$('#exTtsMeta', bar)) {
      U.$('#exTtsMeta', bar).textContent = `${ttsTitle || 'Lição'} (${Math.min(ttsIndex + 1, ttsQueue.length)}/${ttsQueue.length})`;
    }
    if (U.$('#exTtsToggle', bar)) {
      U.$('#exTtsToggle', bar).textContent = ttsPaused ? '▶' : '⏸';
    }
    if (listenBtn) listenBtn.textContent = ttsPaused ? 'Retomar' : 'Pausar';
  }

  function speakCurrentChunk() {
    if (!ttsActive || ttsIndex >= ttsQueue.length) {
      TTS.stop();
      return;
    }
    const utt = new SpeechSynthesisUtterance(ttsQueue[ttsIndex]);
    const voice = pickPtVoice();
    if (voice) utt.voice = voice;
    utt.lang = voice?.lang || 'pt-BR';
    utt.rate = ttsRate;
    utt.onend = () => {
      if (!ttsActive || ttsPaused) return;
      ttsIndex += 1;
      if (ttsIndex < ttsQueue.length) {
        updateTtsUI();
        speakCurrentChunk();
      } else {
        TTS.stop();
        U.toast('Leitura concluída.');
      }
    };
    utt.onerror = (ev) => {
      if (ev && (ev.error === 'interrupted' || ev.error === 'canceled')) return;
      if (!ttsActive || ttsPaused) return;
      TTS.stop();
    };
    updateTtsUI();
    window.speechSynthesis.speak(utt);
  }

  const TTS = {
    speak(title, text) {
      if (!('speechSynthesis' in window)) {
        U.toast('Leitura em voz alta indisponível neste navegador.');
        return;
      }
      if (window.ALTAR_MIDIA && typeof window.ALTAR_MIDIA.stopTts === 'function') {
        try { window.ALTAR_MIDIA.stopTts(); } catch (_) { /* noop */ }
      }
      try { window.speechSynthesis.cancel(); } catch (_) { /* noop */ }
      ttsQueue = splitSpeechChunks(text, 240);
      if (!ttsQueue.length) {
        U.toast('Sem texto para ler.');
        return;
      }
      ttsTitle = String(title || 'Lição');
      ttsIndex = 0;
      ttsActive = true;
      ttsPaused = false;
      speakCurrentChunk();
    },
    pause() {
      if (!ttsActive || !('speechSynthesis' in window)) return;
      ttsPaused = true;
      // cancel() mantendo ttsIndex é mais confiável que pause() no Android Chrome
      try { window.speechSynthesis.cancel(); } catch (_) { /* noop */ }
      updateTtsUI();
    },
    resume() {
      if (!ttsActive || !('speechSynthesis' in window)) return;
      ttsPaused = false;
      speakCurrentChunk();
    },
    stop() {
      ttsActive = false;
      ttsPaused = false;
      ttsQueue = [];
      ttsIndex = 0;
      if ('speechSynthesis' in window) {
        try { window.speechSynthesis.cancel(); } catch (_) { /* noop */ }
      }
      updateTtsUI();
    },
    isPlaying: () => ttsActive
  };
  window.ALTAR_TTS = TTS;

  // ==================== BARRA DE PROGRESSO & FIXA DO MODAL ====================
  function ensureLessonChrome() {
    const modal = U.$('#modalLesson');
    const sheet = modal ? U.$('.modal-sheet', modal) : null;
    if (!modal || !sheet) return null;

    modal.classList.add('has-ex-sticky-bar');

    let progWrap = U.$('#exLessonProgressWrap', sheet);
    if (!progWrap) {
      progWrap = document.createElement('div');
      progWrap.id = 'exLessonProgressWrap';
      progWrap.className = 'ex-modal-progress-wrap';
      progWrap.innerHTML = '<div class="ex-modal-progress-bar" id="exLessonProgressBar"></div>';
      sheet.insertBefore(progWrap, sheet.firstChild);
    }

    let sticky = U.$('#exLessonStickyBar', sheet);
    if (!sticky) {
      sticky = document.createElement('div');
      sticky.id = 'exLessonStickyBar';
      sticky.className = 'ex-modal-sticky-bar';
      sticky.innerHTML = `
        <button type="button" class="btn btn-sm" id="exStickyTtsBtn">Ouvir</button>
        <button type="button" class="btn btn-primary btn-sm" id="exStickyReadBtn">Marcar como lida</button>
      `;
      sheet.appendChild(sticky);

      U.$('#exStickyReadBtn', sticky)?.addEventListener('click', () => {
        const app = getApp();
        if (!activeLessonId) {
          const fallbackBtn = U.$('#modalMarkReadBtn', modal);
          if (fallbackBtn?.dataset.markRead) activeLessonId = fallbackBtn.dataset.markRead;
        }
        if (activeLessonId && app && typeof app.toggleLessonRead === 'function') {
          app.toggleLessonRead(activeLessonId);
        } else {
          U.$('#modalMarkReadBtn', modal)?.click();
        }
      });

      U.$('#exStickyTtsBtn', sticky)?.addEventListener('click', () => {
        if (ttsActive && !ttsPaused) {
          TTS.pause();
          return;
        }
        if (ttsActive && ttsPaused) {
          TTS.resume();
          return;
        }
        const lesson = D.LESSONS.find((l) => l.id === activeLessonId);
        if (lesson) {
          const parts = [
            `Lição ${lesson.numero}. ${lesson.titulo}.`,
            lesson.alerta ? `Alerta de banca: ${lesson.alerta}` : '',
            ...(lesson.blocos || []),
            lesson.pontosChave?.length ? `Pontos-chave: ${lesson.pontosChave.join('. ')}.` : ''
          ];
          TTS.speak(`Lição ${lesson.numero}`, parts.filter(Boolean).join(' '));
        } else {
          const rawText = U.$('#modalLessonBody', modal)?.innerText || '';
          TTS.speak(U.$('#modalLessonTitle', modal)?.textContent || 'Lição', rawText);
        }
      });
    }
    return { modal, sheet, sticky };
  }

  function updateLessonScrollBar() {
    const modal = U.$('#modalLesson');
    const sheet = modal ? U.$('.modal-sheet', modal) : null;
    const bar = U.$('#exLessonProgressBar');
    if (!modal || !sheet || !bar) return;

    let pct = 0;
    if (sheet.scrollHeight > sheet.clientHeight + 8) {
      pct = (sheet.scrollTop / (sheet.scrollHeight - sheet.clientHeight)) * 100;
    } else if (modal.scrollHeight > modal.clientHeight + 8) {
      pct = (modal.scrollTop / (modal.scrollHeight - modal.clientHeight)) * 100;
    } else {
      pct = 100;
    }
    bar.style.width = `${Math.max(0, Math.min(100, pct)).toFixed(1)}%`;
  }

  function syncStickyLessonBtn(detail) {
    const btn = U.$('#exStickyReadBtn');
    if (!btn || !detail) return;
    activeLessonId = detail.id || activeLessonId;
    btn.classList.toggle('btn-ok', Boolean(detail.isRead));
    btn.classList.toggle('btn-primary', !detail.isRead);
    btn.textContent = detail.label || (detail.isRead ? '✓ Já concluída' : 'Marcar como lida');
  }

  function initLessonSync() {
    const refs = ensureLessonChrome();
    if (!refs) return;

    document.addEventListener('altar:lesson-state', (e) => {
      syncStickyLessonBtn(e.detail || {});
      requestAnimationFrame(updateLessonScrollBar);
    });

    refs.sheet.addEventListener('scroll', updateLessonScrollBar, { passive: true });
    refs.modal.addEventListener('scroll', updateLessonScrollBar, { passive: true });

    // Ao fechar o modal, NÃO para o TTS: exibe o mini-player flutuante
    const obs = new MutationObserver(() => {
      updateTtsUI();
      if (!refs.modal.classList.contains('hidden')) {
        const inlineBtn = U.$('#modalMarkReadBtn', refs.modal);
        if (inlineBtn?.dataset.markRead) {
          activeLessonId = inlineBtn.dataset.markRead;
          const st = getApp()?.getLessonReadState?.(activeLessonId);
          if (st) syncStickyLessonBtn({ id: activeLessonId, ...st });
        }
        requestAnimationFrame(updateLessonScrollBar);
      }
    });
    obs.observe(refs.modal, { attributes: true, attributeFilter: ['class'] });
  }

  // ==================== FILTRO "SÓ PEGADINHAS" (#exTrapBtn) ====================
  function ensureTrapButton() {
    let btn = U.$('#exTrapBtn');
    if (!btn) {
      const anchor = U.$('#chkShuffleOptsWrap') || U.$('#typeFilter') || U.$('#btnShuffle');
      if (!anchor || !anchor.parentElement) return null;
      btn = document.createElement('button');
      btn.type = 'button';
      btn.id = 'exTrapBtn';
      btn.className = 'btn btn-sm ex-trap-btn';
      btn.textContent = 'Só Pegadinhas';
      btn.setAttribute('aria-pressed', 'false');
      anchor.parentElement.appendChild(btn);
    } else {
      btn.classList.add('ex-trap-btn');
    }

    const syncVisibility = (mode) => {
      const m = mode || getApp()?.getQuizMode?.() || 'mc';
      btn.classList.toggle('hidden', m !== 'mc');
      if (m !== 'mc' && trapActive) setTrapMode(false);
    };

    syncVisibility();
    U.$$('[data-qmode]').forEach((t) => {
      t.addEventListener('click', () => setTimeout(() => syncVisibility(t.dataset.qmode), 0));
    });

    btn.addEventListener('click', () => setTrapMode(!trapActive));
    return btn;
  }

  function ensureTrapPanel() {
    const mcPane = U.$('#quizMode-mc');
    if (!mcPane) return null;
    let panel = U.$('#exTrapPanel', mcPane);
    if (panel) return panel;
    panel = document.createElement('div');
    panel.id = 'exTrapPanel';
    panel.className = 'ex-trap-panel hidden';
    panel.innerHTML = `
      <div class="quiz-head" style="margin-bottom:8px;">
        <div class="btn-row" id="exTrapMeta"></div>
        <span class="chip warn" id="exTrapProgress">0 / 0</span>
      </div>
      <p id="exTrapQuestion" class="readable" style="font-weight:700;font-size:1.02rem;margin-bottom:10px;"></p>
      <p id="exTrapMsHint" class="ms-banner hidden">Múltipla seleção: marque todas as corretas e toque em Confirmar.</p>
      <div id="exTrapOptions" class="opts-list"></div>
      <button type="button" class="btn btn-primary btn-sm hidden" id="exTrapConfirmMS" style="margin-top:10px;">Confirmar seleção</button>
      <div id="exTrapFeedback" class="feedback-box hidden" style="margin-top:10px;" aria-live="polite"></div>
      <div class="btn-row" style="margin-top:12px;justify-content:space-between;">
        <div class="btn-row">
          <button type="button" class="btn btn-sm" id="exTrapPrev">← Anterior</button>
          <button type="button" class="btn btn-sm" id="exTrapNext">Próxima →</button>
        </div>
        <div class="btn-row">
          <button type="button" class="btn btn-sm" id="exTrapShuffle">Embaralhar</button>
          <button type="button" class="btn btn-sm btn-teal" id="exTrapExit">Ver todas</button>
        </div>
      </div>
    `;
    mcPane.appendChild(panel);
    U.$('#exTrapPrev', panel)?.addEventListener('click', () => {
      if (trapIdx > 0) { trapIdx -= 1; trapPendingMS.clear(); renderTrapQuestion(); }
    });
    U.$('#exTrapNext', panel)?.addEventListener('click', () => {
      if (trapIdx < trapQueue.length - 1) { trapIdx += 1; trapPendingMS.clear(); renderTrapQuestion(); }
    });
    U.$('#exTrapShuffle', panel)?.addEventListener('click', () => {
      rebuildTrapQueue(true);
      U.toast('Pegadinhas embaralhadas!');
    });
    U.$('#exTrapExit', panel)?.addEventListener('click', () => setTrapMode(false));
    U.$('#exTrapConfirmMS', panel)?.addEventListener('click', confirmTrapMS);
    return panel;
  }

  function rebuildTrapQueue(doShuffle) {
    const ch = U.$('#chapterFilter')?.value || 'all';
    const list = (D.QUESTIONS || []).filter((q) => {
      if (ch !== 'all' && q.ch !== ch) return false;
      return isTrapQuestion(q);
    });
    trapQueue = doShuffle ? U.shuffle(list) : list;
    trapIdx = 0;
    trapPendingMS.clear();
    if (doShuffle) trapOrders = {};
    renderTrapQuestion();
  }

  function confirmTrapMS() {
    const q = trapQueue[trapIdx];
    if (!q || q.type !== 'MS' || trapAnswered[q.id]) return;
    if (!trapPendingMS.size) {
      U.toast('Marque ao menos uma opção.');
      return;
    }
    const sel = Array.from(trapPendingMS).sort((a, b) => a - b);
    const tgt = q.ans.slice().sort((a, b) => a - b);
    const ok = sel.length === tgt.length && sel.every((v, i) => v === tgt[i]);
    const res = getApp()?.recordQuickAnswer?.(q, ok) || { xpEarned: 0, comboBonus: false };
    trapAnswered[q.id] = { selected: sel, ok, xpEarned: res.xpEarned, comboBonus: res.comboBonus };
    trapPendingMS.clear();
    SFX.play(ok ? (res.comboBonus ? 'combo' : 'correct') : 'wrong');
    renderTrapQuestion();
  }

  function renderTrapQuestion() {
    const panel = ensureTrapPanel();
    if (!panel) return;
    const meta = U.$('#exTrapMeta', panel);
    const prog = U.$('#exTrapProgress', panel);
    const qEl = U.$('#exTrapQuestion', panel);
    const optsEl = U.$('#exTrapOptions', panel);
    const msHint = U.$('#exTrapMsHint', panel);
    const btnMS = U.$('#exTrapConfirmMS', panel);
    const fb = U.$('#exTrapFeedback', panel);

    if (!trapQueue.length) {
      meta.innerHTML = '<span class="chip warn">Só Pegadinhas</span>';
      prog.textContent = '0 / 0';
      qEl.textContent = 'Nenhuma pegadinha encontrada para este filtro de lição.';
      optsEl.innerHTML = '';
      msHint.classList.add('hidden');
      btnMS.classList.add('hidden');
      fb.classList.add('hidden');
      return;
    }

    trapIdx = Math.max(0, Math.min(trapQueue.length - 1, trapIdx));
    const q = trapQueue[trapIdx];
    const les = D.LESSONS.find((l) => l.id === q.ch);
    const ansState = trapAnswered[q.id];
    const order = optionOrderFor(trapOrders, q, true);
    const letters = ['A', 'B', 'C', 'D', 'E'];

    meta.innerHTML = `
      <span class="chip warn">Pegadinha</span>
      <span class="chip teal">${U.escapeHtml(les ? `Lição ${les.numero}` : q.ch)}</span>
      <span class="chip">${q.type === 'ME' ? 'Múltipla escolha' : q.type === 'VF' ? 'V / F' : 'Múltipla seleção'}</span>
    `;
    prog.textContent = `${trapIdx + 1} / ${trapQueue.length}`;
    qEl.textContent = q.q;
    msHint.classList.toggle('hidden', q.type !== 'MS' || Boolean(ansState));
    btnMS.classList.toggle('hidden', q.type !== 'MS' || Boolean(ansState));

    optsEl.innerHTML = order.map((origIdx, dispIdx) => {
      const cls = ['opt-btn'];
      const isRight = q.ans.includes(origIdx);
      const picked = ansState ? ansState.selected.includes(origIdx) : false;
      if (ansState) {
        if (q.type === 'MS') {
          if (isRight && picked) cls.push('correct');
          else if (picked && !isRight) cls.push('wrong');
          else if (isRight && !picked) cls.push('selected');
        } else {
          if (isRight) cls.push('correct');
          else if (picked) cls.push('wrong');
        }
      } else if (q.type === 'MS' && trapPendingMS.has(origIdx)) {
        cls.push('selected');
      }
      const keyLbl = q.type === 'VF' ? (origIdx === 0 ? 'V' : 'F') : letters[dispIdx];
      return `
        <button type="button" class="${cls.join(' ')}" data-torig="${origIdx}"${ansState ? ' disabled' : ''}>
          <span class="opt-key">${keyLbl}</span>
          <span style="flex:1;min-width:0;text-align:left;">${U.escapeHtml(q.opts[origIdx])}</span>
        </button>
      `;
    }).join('');

    U.$$('[data-torig]', optsEl).forEach((b) => {
      b.addEventListener('click', () => {
        if (trapAnswered[q.id]) return;
        const orig = Number(b.dataset.torig);
        if (q.type === 'MS') {
          if (trapPendingMS.has(orig)) trapPendingMS.delete(orig);
          else trapPendingMS.add(orig);
          renderTrapQuestion();
        } else {
          const ok = q.ans.includes(orig);
          const res = getApp()?.recordQuickAnswer?.(q, ok) || { xpEarned: 0, comboBonus: false };
          trapAnswered[q.id] = { selected: [orig], ok, xpEarned: res.xpEarned, comboBonus: res.comboBonus };
          SFX.play(ok ? (res.comboBonus ? 'combo' : 'correct') : 'wrong');
          renderTrapQuestion();
        }
      });
    });

    if (ansState) {
      fb.classList.remove('hidden', 'ok', 'bad');
      fb.classList.add(ansState.ok ? 'ok' : 'bad');
      fb.innerHTML = renderMcFeedbackHtml(q, order, ansState.selected, ansState.ok, ansState.xpEarned, ansState.comboBonus);
    } else {
      fb.classList.add('hidden');
    }
  }

  function setTrapMode(on) {
    const mcPane = U.$('#quizMode-mc');
    const btn = U.$('#exTrapBtn');
    const panel = ensureTrapPanel();
    if (!mcPane || !panel) return;

    trapActive = Boolean(on);
    if (btn) {
      btn.classList.toggle('is-active', trapActive);
      btn.setAttribute('aria-pressed', trapActive ? 'true' : 'false');
    }

    Array.from(mcPane.children).forEach((child) => {
      if (child.id === 'exTrapPanel') return;
      child.classList.toggle('ex-trap-suppressed', trapActive);
    });
    panel.classList.toggle('hidden', !trapActive);

    if (trapActive) {
      rebuildTrapQueue(false);
    }
  }

  function initTrapMode() {
    ensureTrapButton();
    U.$('#chapterFilter')?.addEventListener('change', () => {
      if (trapActive) rebuildTrapQueue(false);
    });
    U.$('#typeFilter')?.addEventListener('change', () => {
      if (trapActive) setTrapMode(false);
    });
    // Se clicar em "Embaralhar" enquanto Só Pegadinhas está ativo, embaralha a fila de pegadinhas
    U.$('#btnShuffle')?.addEventListener('click', (e) => {
      if (trapActive && (getApp()?.getQuizMode?.() || 'mc') === 'mc') {
        e.stopImmediatePropagation();
        rebuildTrapQueue(true);
        U.toast('Pegadinhas embaralhadas!');
      }
    }, true);
    // Sai de Só Pegadinhas ao acionar atalhos externos de quiz
    document.addEventListener('click', (e) => {
      if (trapActive && e.target.closest('#btnPracticeErrors, [data-quiz-lesson], #modalGoQuizBtn, #hnQuickQuiz')) {
        setTrapMode(false);
      }
    }, true);
  }

  // ==================== SWIPE NOS FLASHCARDS (WRAPPER SEPARADO DO FLIP 3D) ====================
  function initFlashSwipe() {
    const card = U.$('#fcCard');
    if (!card || card.dataset.exSwipeBound) return;
    card.dataset.exSwipeBound = '1';

    const stage = card.closest('.fc-stage') || card.parentElement;
    if (!stage) return;

    // Envolve #fcCard para que o swipe NÃO sobrescreva o rotateY(180deg) do flip
    let wrap = card.parentElement;
    if (!wrap || !wrap.classList.contains('fc-swipe-wrap')) {
      wrap = document.createElement('div');
      wrap.id = 'fcSwipeWrap';
      wrap.className = 'fc-swipe-wrap';
      card.parentNode.insertBefore(wrap, card);
      wrap.appendChild(card);
    }

    // Badges ficam na .fc-stage (fora do #fcCard 3D, sem espelhar!)
    let leftBadge = U.$('.ex-swipe-badge.left', stage);
    if (!leftBadge) {
      leftBadge = document.createElement('span');
      leftBadge.className = 'ex-swipe-badge left';
      leftBadge.textContent = '← Errei';
      stage.appendChild(leftBadge);
    }
    let rightBadge = U.$('.ex-swipe-badge.right', stage);
    if (!rightBadge) {
      rightBadge = document.createElement('span');
      rightBadge.className = 'ex-swipe-badge right';
      rightBadge.textContent = 'Lembrei →';
      stage.appendChild(rightBadge);
    }

    let startX = 0;
    let startY = 0;
    let lastDx = 0;
    let lockedAxis = null;
    let isFlippedAtStart = false;
    let tracking = false;
    let dragged = false;

    const resetVisual = () => {
      wrap.classList.remove('ex-swiping');
      wrap.classList.add('ex-snap');
      wrap.style.transform = '';
      leftBadge.style.opacity = '0';
      rightBadge.style.opacity = '0';
      setTimeout(() => { wrap.classList.remove('ex-snap'); }, 220);
    };

    wrap.addEventListener('touchstart', (e) => {
      if (e.touches.length !== 1) return;
      startX = e.touches[0].clientX;
      startY = e.touches[0].clientY;
      lastDx = 0;
      lockedAxis = null;
      dragged = false;
      isFlippedAtStart = card.classList.contains('flipped');
      tracking = true;
      wrap.classList.remove('ex-snap');
    }, { passive: true });

    wrap.addEventListener('touchmove', (e) => {
      if (!tracking || e.touches.length !== 1) return;
      const dx = e.touches[0].clientX - startX;
      const dy = e.touches[0].clientY - startY;

      if (!lockedAxis) {
        if (Math.abs(dx) < 8 && Math.abs(dy) < 8) return;
        if (Math.abs(dy) > Math.abs(dx)) {
          lockedAxis = 'y';
          tracking = false;
          return;
        }
        lockedAxis = 'x';
        wrap.classList.add('ex-swiping');
      }

      if (lockedAxis === 'x') {
        e.preventDefault(); // evita scroll horizontal / touchcancel no Android Chrome
        lastDx = dx;
        if (Math.abs(dx) > 10) dragged = true;

        if (!isFlippedAtStart) {
          const gentle = dx * 0.22;
          wrap.style.transform = `translateX(${gentle}px)`;
          return;
        }

        const rot = Math.max(-10, Math.min(10, dx / 18));
        wrap.style.transform = `translateX(${dx}px) rotate(${rot}deg)`;
        const strength = Math.min(1, Math.abs(dx) / 76);
        rightBadge.style.opacity = dx > 12 ? String(strength) : '0';
        leftBadge.style.opacity = dx < -12 ? String(strength) : '0';
      }
    }, { passive: false });

    const finish = () => {
      if (!tracking) return;
      const dx = lastDx;
      const wasDragged = dragged;
      const wasFlipped = isFlippedAtStart;
      tracking = false;
      lockedAxis = null;
      lastDx = 0;
      dragged = false;

      resetVisual();

      if (wasDragged) {
        const suppressClick = (ev) => {
          ev.stopPropagation();
          ev.preventDefault();
        };
        card.addEventListener('click', suppressClick, { capture: true, once: true });
        setTimeout(() => card.removeEventListener('click', suppressClick, true), 140);
      }

      if (wasFlipped && Math.abs(dx) >= 68 && card.classList.contains('flipped')) {
        if (dx > 0) U.$('#btnFcOk')?.click();
        else U.$('#btnFcFail')?.click();
      } else if (!wasFlipped && Math.abs(dx) >= 48) {
        U.toast('Toque no card para ver a resposta antes de avaliar.');
      }
    };

    wrap.addEventListener('touchend', finish, { passive: true });
    wrap.addEventListener('touchcancel', () => {
      tracking = false;
      lockedAxis = null;
      lastDx = 0;
      dragged = false;
      resetVisual();
    }, { passive: true });
  }

  // ==================== SESSÃO RÁPIDA (5 MIN) ====================
  function ensureQuickSessionModal() {
    let el = U.$('#modalQuickSession');
    if (el) return el;
    el = document.createElement('div');
    el.id = 'modalQuickSession';
    el.className = 'modal-backdrop hidden';
    el.setAttribute('role', 'dialog');
    el.setAttribute('aria-modal', 'true');
    el.setAttribute('aria-labelledby', 'exQsTitle');
    el.innerHTML = `
      <div class="modal-sheet" style="max-width:560px;">
        <div class="card-head">
          <div>
            <span class="kicker">Treino Express</span>
            <h3 id="exQsTitle">Sessão Rápida (5 min)</h3>
          </div>
          <div style="display:flex;align-items:center;gap:8px;">
            <span class="chip gold" id="exQsTimer">05:00</span>
            <button type="button" class="icon-btn" id="exQsClose" aria-label="Fechar">✕</button>
          </div>
        </div>
        <div class="ex-timer-track"><div class="ex-timer-fill" id="exQsFill"></div></div>
        <div id="exQsBody"></div>
      </div>
    `;
    document.body.appendChild(el);
    U.$('#exQsClose', el)?.addEventListener('click', closeQuickSession);
    el.addEventListener('click', (e) => { if (e.target === el) closeQuickSession(); });
    return el;
  }

  function stopQuickTimer() {
    if (qsTimer) {
      clearInterval(qsTimer);
      qsTimer = null;
    }
  }

  function closeQuickSession() {
    stopQuickTimer();
    U.closeModal('#modalQuickSession');
  }

  function openQuickSession() {
    const modal = ensureQuickSessionModal();
    stopQuickTimer();
    const qsQs = U.shuffle((D.QUESTIONS || []).slice()).slice(0, 5).map((q) => ({ kind: 'q', item: q }));
    const qsFcs = U.shuffle((D.FLASHCARDS || []).slice()).slice(0, 3).map((c) => ({ kind: 'fc', item: c }));
    qsQueue = U.shuffle(qsQs.concat(qsFcs));
    qsOrders = {};
    qsIdx = 0;
    qsHits = 0;
    qsTotal = 0;
    qsXp = 0;
    qsRemain = 300;
    qsStartTime = Date.now();
    qsPendingMS.clear();
    qsAnswered = false;
    qsFlipped = false;

    if (U.$('#exQsTimer', modal)) U.$('#exQsTimer', modal).textContent = U.formatTime(qsRemain);
    const fill = U.$('#exQsFill', modal);
    if (fill) { fill.style.width = '100%'; fill.classList.remove('danger'); }

    U.openModal('#modalQuickSession');
    renderQuickStep();

    qsTimer = setInterval(() => {
      qsRemain -= 1;
      if (U.$('#exQsTimer', modal)) U.$('#exQsTimer', modal).textContent = U.formatTime(Math.max(0, qsRemain));
      if (fill) {
        fill.style.width = `${Math.max(0, (qsRemain / 300) * 100)}%`;
        fill.classList.toggle('danger', qsRemain <= 30);
      }
      if (qsRemain <= 0) finishQuickSession('Tempo esgotado!');
    }, 1000);
  }

  function renderQuickStep() {
    const body = U.$('#exQsBody');
    if (!body) return;
    if (qsIdx >= qsQueue.length) {
      finishQuickSession('Sessão concluída!');
      return;
    }
    const entry = qsQueue[qsIdx];
    const progress = `<div class="quiz-head" style="margin-bottom:8px;"><span class="chip teal">${entry.kind === 'q' ? 'Questão' : 'Flashcard'}</span><span class="chip">${qsIdx + 1} / ${qsQueue.length}</span></div>`;

    if (entry.kind === 'fc') {
      const c = entry.item;
      body.innerHTML = `
        ${progress}
        <div class="study-block" style="min-height:110px;">
          <p style="font-weight:700;margin-bottom:8px;">${U.escapeHtml(c.front)}</p>
          ${qsFlipped ? `<p class="muted" style="border-top:1px solid var(--border);padding-top:8px;">${U.escapeHtml(c.back)}</p>` : '<p class="muted" style="font-size:0.84rem;">Pense na resposta antes de revelar.</p>'}
        </div>
        <div class="btn-row" style="margin-top:10px;">
          ${!qsFlipped
            ? '<button type="button" class="btn btn-primary btn-sm" id="exQsReveal">Revelar resposta</button>'
            : `<button type="button" class="btn btn-sm" id="exQsFcFail">Errei</button>
               <button type="button" class="btn btn-sm" id="exQsFcHard">Difícil</button>
               <button type="button" class="btn btn-ok btn-sm" id="exQsFcOk">Lembrei</button>`}
        </div>
      `;
      U.$('#exQsReveal', body)?.addEventListener('click', () => {
        qsFlipped = true;
        SFX.play('flip');
        renderQuickStep();
      });
      ['fail', 'hard', 'ok'].forEach((out) => {
        const mapId = out === 'fail' ? '#exQsFcFail' : out === 'hard' ? '#exQsFcHard' : '#exQsFcOk';
        U.$(mapId, body)?.addEventListener('click', () => {
          const earned = getApp()?.recordQuickFlash?.(c.id, out) || 0;
          qsXp += earned;
          qsTotal += 1;
          if (out === 'ok') { qsHits += 1; SFX.play('correct'); }
          else SFX.play(out === 'fail' ? 'wrong' : 'flip');
          qsIdx += 1;
          qsFlipped = false;
          renderQuickStep();
        });
      });
      return;
    }

    const q = entry.item;
    const order = optionOrderFor(qsOrders, q, true);
    const letters = ['A', 'B', 'C', 'D', 'E'];
    body.innerHTML = `
      ${progress}
      <p style="font-weight:700;margin-bottom:10px;">${U.escapeHtml(q.q)}</p>
      <div class="opts-list" id="exQsOpts">
        ${order.map((origIdx, dispIdx) => `
          <button type="button" class="opt-btn${q.type === 'MS' && qsPendingMS.has(origIdx) ? ' selected' : ''}" data-qsorig="${origIdx}">
            <span class="opt-key">${q.type === 'VF' ? (origIdx === 0 ? 'V' : 'F') : letters[dispIdx]}</span>
            <span style="flex:1;min-width:0;text-align:left;">${U.escapeHtml(q.opts[origIdx])}</span>
          </button>
        `).join('')}
      </div>
      ${q.type === 'MS' ? '<button type="button" class="btn btn-primary btn-sm" id="exQsConfirmMS" style="margin-top:8px;">Confirmar seleção</button>' : ''}
      <div id="exQsFb" class="feedback-box hidden" style="margin-top:10px;"></div>
      <div class="btn-row hidden" id="exQsNextRow" style="margin-top:10px;">
        <button type="button" class="btn btn-primary btn-sm" id="exQsNext">Próximo →</button>
      </div>
    `;

    const commit = (selected) => {
      if (qsAnswered) return;
      qsAnswered = true;
      const sel = selected.slice().sort((a, b) => a - b);
      const tgt = q.ans.slice().sort((a, b) => a - b);
      const ok = sel.length === tgt.length && sel.every((v, i) => v === tgt[i]);
      const res = getApp()?.recordQuickAnswer?.(q, ok) || { xpEarned: 0, comboBonus: false };
      qsTotal += 1;
      if (ok) qsHits += 1;
      qsXp += res.xpEarned || 0;
      SFX.play(ok ? (res.comboBonus ? 'combo' : 'correct') : 'wrong');

      U.$$('[data-qsorig]', body).forEach((b) => {
        const orig = Number(b.dataset.qsorig);
        b.disabled = true;
        if (q.ans.includes(orig)) b.classList.add('correct');
        else if (sel.includes(orig)) b.classList.add('wrong');
      });
      U.$('#exQsConfirmMS', body)?.classList.add('hidden');
      const fb = U.$('#exQsFb', body);
      fb.classList.remove('hidden', 'ok', 'bad');
      fb.classList.add(ok ? 'ok' : 'bad');
      fb.innerHTML = renderMcFeedbackHtml(q, order, sel, ok, res.xpEarned, res.comboBonus);
      U.$('#exQsNextRow', body)?.classList.remove('hidden');
    };

    U.$$('[data-qsorig]', body).forEach((b) => {
      b.addEventListener('click', () => {
        if (qsAnswered) return;
        const orig = Number(b.dataset.qsorig);
        if (q.type === 'MS') {
          if (qsPendingMS.has(orig)) qsPendingMS.delete(orig);
          else qsPendingMS.add(orig);
          b.classList.toggle('selected');
        } else {
          commit([orig]);
        }
      });
    });
    U.$('#exQsConfirmMS', body)?.addEventListener('click', () => {
      if (!qsPendingMS.size) { U.toast('Marque ao menos uma opção.'); return; }
      commit(Array.from(qsPendingMS));
    });
    U.$('#exQsNext', body)?.addEventListener('click', () => {
      qsIdx += 1;
      qsAnswered = false;
      qsPendingMS.clear();
      renderQuickStep();
    });
  }

  function finishQuickSession(title) {
    stopQuickTimer();
    SFX.play('finish');
    const body = U.$('#exQsBody');
    if (!body) return;
    const elapsedSec = qsStartTime ? Math.max(1, Math.round((Date.now() - qsStartTime) / 1000)) : Math.max(1, 300 - qsRemain);
    body.innerHTML = `
      <div class="study-block" style="text-align:center;">
        <span class="chip ok" style="margin-bottom:8px;">${U.escapeHtml(title)}</span>
        <h3 style="margin-bottom:6px;">${qsHits} / ${qsTotal} acertos</h3>
        <p class="muted" style="margin-bottom:10px;">Tempo: <strong>${U.formatTime(elapsedSec)}</strong> • Ganho: <strong>+${qsXp} XP</strong> (salvo no progresso!).</p>
        <div class="btn-row" style="justify-content:center;">
          <button type="button" class="btn btn-primary btn-sm" id="exQsAgain">Nova sessão</button>
          <button type="button" class="btn btn-sm btn-teal" id="exQsCard">Card de conquista</button>
          <button type="button" class="btn btn-sm" id="exQsDone">Fechar</button>
        </div>
      </div>
    `;
    U.$('#exQsAgain', body)?.addEventListener('click', openQuickSession);
    U.$('#exQsCard', body)?.addEventListener('click', () => { closeQuickSession(); openShareCard(); });
    U.$('#exQsDone', body)?.addEventListener('click', closeQuickSession);
  }

  // ==================== DUELO RELÂMPAGO UNIFICADO (60s) ====================
  function ensureDuelModal() {
    let el = U.$('#modalDuel');
    if (el) return el;
    el = document.createElement('div');
    el.id = 'modalDuel';
    el.className = 'modal-backdrop hidden';
    el.setAttribute('role', 'dialog');
    el.setAttribute('aria-modal', 'true');
    el.setAttribute('aria-labelledby', 'exDuelTitle');
    el.innerHTML = `
      <div class="modal-sheet" style="max-width:560px;">
        <div class="card-head">
          <div>
            <span class="kicker">Duelo Relâmpago • 60s</span>
            <h3 id="exDuelTitle">Responda rápido!</h3>
          </div>
          <div style="display:flex;align-items:center;gap:8px;">
            <span class="chip gold" id="exDuelTimer">01:00</span>
            <button type="button" class="icon-btn" id="exDuelClose" aria-label="Fechar">✕</button>
          </div>
        </div>
        <div class="ex-timer-track"><div class="ex-timer-fill" id="exDuelFill"></div></div>
        <div id="exDuelBody"></div>
      </div>
    `;
    document.body.appendChild(el);
    U.$('#exDuelClose', el)?.addEventListener('click', closeDuel);
    el.addEventListener('click', (e) => { if (e.target === el) closeDuel(); });
    return el;
  }

  function stopDuelTimers() {
    if (duelTimer) { clearInterval(duelTimer); duelTimer = null; }
    if (duelNextTimeout) { clearTimeout(duelNextTimeout); duelNextTimeout = null; }
  }

  function closeDuel() {
    if (duelActive && duelScore > 0) setDuelBest(duelScore);
    duelActive = false;
    stopDuelTimers();
    U.closeModal('#modalDuel');
    notifyDuelUpdated();
  }

  function openDuel() {
    ensureAudioCtx();
    const modal = ensureDuelModal();
    stopDuelTimers();
    const pool = (D.QUESTIONS || []).filter(
      (q) => q && (q.type === 'ME' || q.type === 'VF') &&
        Array.isArray(q.opts) && Array.isArray(q.ans) && q.ans.length === 1
    );
    if (!pool.length) {
      U.toast('Sem questões rápidas disponíveis.');
      return;
    }

    const shuffled = U.shuffle(pool);
    try {
      const lastFirst = sessionStorage.getItem(DUEL_LAST_KEY);
      if (shuffled.length > 1 && String(shuffled[0].id) === lastFirst) {
        const swapIdx = 1 + Math.floor(Math.random() * (shuffled.length - 1));
        [shuffled[0], shuffled[swapIdx]] = [shuffled[swapIdx], shuffled[0]];
      }
      sessionStorage.setItem(DUEL_LAST_KEY, String(shuffled[0].id));
    } catch (_) { /* noop */ }

    duelQueue = shuffled;
    duelOrders = {};
    duelLastCorrectIndices = [];
    duelIdx = 0;
    duelRemain = 60;
    duelScore = 0;
    duelHits = 0;
    duelWrong = 0;
    duelCombo = 0;
    duelBestCombo = 0;
    duelPreviousBest = getDuelBest();
    duelBrokeRecord = false;
    duelLocked = false;
    duelActive = true;

    U.$('#exDuelTitle', modal).textContent = 'Responda rápido!';
    U.$('#exDuelTimer', modal).textContent = '01:00';
    const fill = U.$('#exDuelFill', modal);
    fill.style.width = '100%';
    fill.classList.remove('danger');

    U.openModal('#modalDuel');
    renderDuelQuestion();

    duelTimer = setInterval(() => {
      if (!duelActive) return stopDuelTimers();
      duelRemain -= 1;
      U.$('#exDuelTimer', modal).textContent = U.formatTime(Math.max(0, duelRemain));
      fill.style.width = `${Math.max(0, (duelRemain / 60) * 100)}%`;
      fill.classList.toggle('danger', duelRemain <= 10);
      if (duelRemain > 0 && duelRemain <= 5) SFX.play('tick');
      if (duelRemain <= 0) finishDuel();
    }, 1000);
  }

  function renderDuelQuestion() {
    const body = U.$('#exDuelBody');
    if (!body || !duelActive) return;
    if (duelIdx >= duelQueue.length) {
      duelQueue = U.shuffle(duelQueue);
      duelOrders = {};
      duelIdx = 0;
    }
    const q = duelQueue[duelIdx];
    const lastTwo = duelLastCorrectIndices.slice(-2);
    const avoid = q.type !== 'VF' && lastTwo.length === 2 && lastTwo[0] === lastTwo[1] ? lastTwo[0] : -1;
    const order = optionOrderFor(duelOrders, q, true, avoid);
    if (q.type !== 'VF') {
      duelLastCorrectIndices.push(order.indexOf(q.ans[0]));
    }
    const letters = ['A', 'B', 'C', 'D', 'E'];

    body.innerHTML = `
      <div class="quiz-head" style="margin-bottom:8px;">
        <div class="btn-row">
          <span class="chip teal" id="exDuelScoreChip">Pontos: ${duelScore}</span>
          <span class="chip ${duelCombo >= 2 ? 'gold' : ''}">Combo: x${Math.min(4, Math.max(1, duelCombo))}</span>
          ${duelBrokeRecord ? '<span class="chip ok">Recorde!</span>' : ''}
        </div>
        <span class="chip">Recorde: ${getDuelBest()}</span>
      </div>
      <p class="readable" style="font-weight:700;margin-bottom:10px;">${U.escapeHtml(q.q)}</p>
      <div class="opts-list">
        ${order.map((origIdx, dispIdx) => `
          <button type="button" class="opt-btn" data-dorig="${origIdx}">
            <span class="opt-key">${q.type === 'VF' ? (origIdx === 0 ? 'V' : 'F') : (letters[dispIdx] || dispIdx + 1)}</span>
            <span style="flex:1;min-width:0;text-align:left;">${U.escapeHtml(q.opts[origIdx])}</span>
          </button>
        `).join('')}
      </div>
    `;
    U.$$('[data-dorig]', body).forEach((b) => {
      b.addEventListener('click', () => {
        if (!duelActive || duelLocked || duelRemain <= 0) return;
        duelLocked = true;
        const orig = Number(b.dataset.dorig);
        const ok = q.ans.includes(orig);
        getApp()?.recordQuickAnswer?.(q, ok);
        if (ok) {
          duelCombo += 1;
          duelBestCombo = Math.max(duelBestCombo, duelCombo);
          duelHits += 1;
          duelScore += 10 * Math.min(4, Math.max(1, duelCombo));
          if (setDuelBest(duelScore) && duelPreviousBest > 0) duelBrokeRecord = true;
          b.classList.add('correct');
          SFX.play(duelCombo >= 3 ? 'combo' : 'correct');
        } else {
          duelWrong += 1;
          duelCombo = 0;
          b.classList.add('wrong');
          U.$$('[data-dorig]', body).forEach((x) => {
            if (q.ans.includes(Number(x.dataset.dorig))) x.classList.add('correct');
          });
          SFX.play('wrong');
        }
        const sc = U.$('#exDuelScoreChip', body);
        if (sc) sc.textContent = `Pontos: ${duelScore}`;

        duelNextTimeout = setTimeout(() => {
          duelNextTimeout = null;
          duelLocked = false;
          duelIdx += 1;
          if (duelActive && duelRemain > 0) renderDuelQuestion();
        }, ok ? 380 : 850);
      });
    });
  }

  function finishDuel() {
    duelActive = false;
    stopDuelTimers();
    SFX.play('finish');
    const isRecord = setDuelBest(duelScore) || (duelBrokeRecord && duelScore > 0);
    const best = getDuelBest();
    notifyDuelUpdated();
    const titleEl = U.$('#exDuelTitle');
    if (titleEl) titleEl.textContent = isRecord && duelScore > 0 ? 'Novo recorde!' : 'Fim do duelo!';
    const body = U.$('#exDuelBody');
    if (!body) return;
    body.innerHTML = `
      <div class="study-block" style="text-align:center;">
        <span class="chip ${isRecord && duelScore > 0 ? 'gold' : 'teal'}" style="margin-bottom:8px;">${isRecord && duelScore > 0 ? 'Novo recorde!' : 'Tempo esgotado!'}</span>
        <h3 style="font-size:1.5rem;margin-bottom:6px;">${duelScore} pts</h3>
        <p class="muted" style="margin-bottom:12px;">${duelHits} acertos • ${duelWrong} erros • Maior combo: x${Math.max(1, duelBestCombo)} • Recorde: ${best} pts</p>
        <div class="btn-row" style="justify-content:center;">
          <button type="button" class="btn btn-primary btn-sm" id="exDuelAgain">Jogar novamente</button>
          <button type="button" class="btn btn-sm btn-teal" id="exDuelCard">Card de conquista</button>
          <button type="button" class="btn btn-sm" id="exDuelDone">Fechar</button>
        </div>
      </div>
    `;
    U.$('#exDuelAgain', body)?.addEventListener('click', openDuel);
    U.$('#exDuelCard', body)?.addEventListener('click', () => { closeDuel(); openShareCard(); });
    U.$('#exDuelDone', body)?.addEventListener('click', closeDuel);
  }

  // ==================== GRÁFICO DE EVOLUÇÃO (SVG) ====================
  function renderExamChart() {
    const histEl = U.$('#examHistory');
    if (!histEl || !histEl.parentElement) return;

    let card = U.$('#examEvoCard');
    if (!card) {
      card = document.createElement('div');
      card.id = 'examEvoCard';
      card.className = 'ex-chart-wrap';
      histEl.parentElement.insertBefore(card, histEl);
    }

    const state = getState();
    const hist = (state.examHistory || []).slice(0, 12).reverse();
    const lastGrade = getApp()?.getLastExamGrade?.() ?? '—';

    if (!hist.length) {
      card.innerHTML = `
        <div class="quiz-head" style="align-items:center;margin-bottom:6px;">
          <strong style="font-size:0.9rem;">Evolução nos Simulados</strong>
          <button type="button" class="btn btn-sm btn-teal" id="exOpenCardPlano">Card de conquista</button>
        </div>
        <p class="muted" style="font-size:0.84rem;">Faça seu primeiro simulado para acompanhar o gráfico de notas (0 a 10).</p>
      `;
      U.$('#exOpenCardPlano', card)?.addEventListener('click', openShareCard);
      return;
    }

    const W = 560;
    const H = 210;
    const padL = 36;
    const padR = 18;
    const padT = 22;
    const padB = 34;
    const plotW = W - padL - padR;
    const plotH = H - padT - padB;
    const xAt = (i) => (hist.length === 1 ? padL + plotW / 2 : padL + (i / (hist.length - 1)) * plotW);
    const yAt = (g) => padT + plotH - (Math.max(0, Math.min(10, Number(g) || 0)) / 10) * plotH;

    const gridLines = [0, 2, 4, 6, 8, 10].map((v) => {
      const y = yAt(v).toFixed(1);
      const isGoal = v === 6;
      return `
        <line x1="${padL}" y1="${y}" x2="${W - padR}" y2="${y}"
          stroke="${isGoal ? 'var(--gold, #e5b858)' : 'var(--border, rgba(148,163,184,0.22))'}"
          stroke-width="${isGoal ? '1.3' : '1'}"
          ${isGoal ? 'stroke-dasharray="5 4"' : ''} />
        <text x="${padL - 8}" y="${Number(y) + 4}" text-anchor="end" font-size="11"
          fill="${isGoal ? 'var(--gold, #e5b858)' : 'var(--muted, #94a3b8)'}">${v}</text>
      `;
    }).join('');

    const pts = hist.map((h, i) => ({ x: xAt(i), y: yAt(h.grade), g: Number(h.grade) || 0, d: h.date }));
    const linePath = pts.map((p, i) => `${i === 0 ? 'M' : 'L'}${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' ');
    const areaPath = hist.length > 1
      ? `${linePath} L${pts[pts.length - 1].x.toFixed(1)},${yAt(0).toFixed(1)} L${pts[0].x.toFixed(1)},${yAt(0).toFixed(1)} Z`
      : '';

    const dots = pts.map((p) => {
      const color = p.g >= 8 ? 'var(--ok, #22c55e)' : p.g >= 6 ? 'var(--gold, #e5b858)' : 'var(--bad, #ef4444)';
      const lbl = p.g.toFixed(1).replace('.', ',');
      const shortDate = U.formatDateBR(p.d).slice(0, 5);
      return `
        <circle cx="${p.x.toFixed(1)}" cy="${p.y.toFixed(1)}" r="5" fill="${color}" stroke="var(--surface, #0f172a)" stroke-width="2" />
        <text x="${p.x.toFixed(1)}" y="${Math.max(12, p.y - 9).toFixed(1)}" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--text, #f5f1e8)">${lbl}</text>
        <text x="${p.x.toFixed(1)}" y="${H - 10}" text-anchor="middle" font-size="10" fill="var(--muted, #94a3b8)">${U.escapeHtml(shortDate)}</text>
      `;
    }).join('');

    card.innerHTML = `
      <div class="quiz-head" style="align-items:center;margin-bottom:8px;">
        <div>
          <strong style="font-size:0.9rem;">Evolução nos Simulados</strong>
          <span class="chip gold" style="margin-left:6px;">Última: ${U.escapeHtml(String(lastGrade))}</span>
        </div>
        <button type="button" class="btn btn-sm btn-teal" id="exOpenCardPlano">Card de conquista</button>
      </div>
      <svg class="ex-chart-svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="Gráfico de evolução das notas de simulados">
        <defs>
          <linearGradient id="exEvoGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#2dc4b6" stop-opacity="0.32" />
            <stop offset="100%" stop-color="#2dc4b6" stop-opacity="0.02" />
          </linearGradient>
        </defs>
        ${gridLines}
        ${areaPath ? `<path d="${areaPath}" fill="url(#exEvoGrad)" />` : ''}
        ${hist.length > 1 ? `<path d="${linePath}" fill="none" stroke="var(--teal, #2dc4b6)" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round" />` : ''}
        ${dots}
      </svg>
    `;
    U.$('#exOpenCardPlano', card)?.addEventListener('click', openShareCard);
  }

  // ==================== CARD DE CONQUISTA (CANVAS PNG) ====================
  function drawRoundRect(ctx, x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
  }

  function buildShareCardCanvas() {
    const state = getState();
    const lvl = S.getLevelInfo(state.xp || 0);
    const ready = S.getReadiness(state, D.LESSONS.length, D.SCHEDULE_ITEMS.length);
    const acc = state.totalAnswered > 0 ? Math.round((state.totalCorrect / state.totalAnswered) * 100) : 0;
    const lastGrade = getApp()?.getLastExamGrade?.() ?? '—';
    const pal = THEME_PALETTES[getCurrentTheme()] || THEME_PALETTES.dark;

    const canvas = document.createElement('canvas');
    canvas.width = 1080;
    canvas.height = 1080;
    const ctx = canvas.getContext('2d');

    const bg = ctx.createLinearGradient(0, 0, 1080, 1080);
    bg.addColorStop(0, pal.bg1);
    bg.addColorStop(1, pal.bg2);
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, 1080, 1080);

    const rad = ctx.createRadialGradient(540, 220, 40, 540, 220, 560);
    rad.addColorStop(0, pal.pill);
    rad.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = rad;
    ctx.fillRect(0, 0, 1080, 1080);

    drawRoundRect(ctx, 56, 56, 968, 968, 36);
    ctx.lineWidth = 3;
    ctx.strokeStyle = pal.border;
    ctx.stroke();

    ctx.textAlign = 'center';
    ctx.fillStyle = pal.gold;
    ctx.font = '700 24px system-ui, -apple-system, sans-serif';
    ctx.fillText('VESTIBULAR BÍBLICO 2027 • LEVÍTICO & MALAQUIAS', 540, 152, 880);

    ctx.fillStyle = pal.text;
    ctx.font = '700 72px Georgia, "Times New Roman", serif';
    ctx.fillText('Arena do Altar', 540, 240, 880);

    drawRoundRect(ctx, 290, 276, 500, 62, 31);
    ctx.fillStyle = pal.pill;
    ctx.fill();
    ctx.lineWidth = 1.5;
    ctx.strokeStyle = pal.gold;
    ctx.stroke();

    ctx.fillStyle = pal.gold;
    ctx.font = '700 28px system-ui, -apple-system, sans-serif';
    ctx.fillText(`Nível ${lvl.level} • ${lvl.rank}`, 540, 317, 460);

    ctx.fillStyle = pal.muted;
    ctx.font = '600 24px system-ui, -apple-system, sans-serif';
    ctx.fillText(`${state.xp || 0} XP acumulados • Prontidão ${ready}%`, 540, 392, 860);

    drawRoundRect(ctx, 180, 418, 720, 20, 10);
    ctx.fillStyle = pal.track;
    ctx.fill();

    const fillW = Math.max(24, Math.round(720 * (Math.max(0, Math.min(100, lvl.pct || 0)) / 100)));
    drawRoundRect(ctx, 180, 418, fillW, 20, 10);
    const barGrad = ctx.createLinearGradient(180, 0, 900, 0);
    barGrad.addColorStop(0, pal.gold);
    barGrad.addColorStop(1, pal.teal);
    ctx.fillStyle = barGrad;
    ctx.fill();

    const stats = [
      { label: 'PRECISÃO', value: `${acc}%`, color: pal.teal },
      { label: 'ACERTOS', value: String(state.totalCorrect || 0), color: pal.text },
      { label: 'SEQUÊNCIA', value: `${state.streak || 0} (máx. ${state.bestStreak || 0})`, color: pal.gold },
      { label: 'LIÇÕES LIDAS', value: `${(state.readLessons || []).length}/${D.LESSONS.length}`, color: pal.text },
      { label: 'DUELO (RECORDE)', value: `${getDuelBest()} pts`, color: pal.teal },
      { label: 'ÚLTIMO SIMULADO', value: String(lastGrade), color: pal.gold }
    ];

    const boxW = 420;
    const boxH = 140;
    const gapX = 32;
    const gapY = 26;
    const startX = (1080 - (boxW * 2 + gapX)) / 2;
    const startY = 486;

    stats.forEach((st, idx) => {
      const col = idx % 2;
      const row = Math.floor(idx / 2);
      const x = startX + col * (boxW + gapX);
      const y = startY + row * (boxH + gapY);

      drawRoundRect(ctx, x, y, boxW, boxH, 22);
      ctx.fillStyle = pal.card;
      ctx.fill();
      ctx.lineWidth = 1.5;
      ctx.strokeStyle = pal.track;
      ctx.stroke();

      ctx.fillStyle = pal.muted;
      ctx.font = '700 20px system-ui, -apple-system, sans-serif';
      ctx.fillText(st.label, x + boxW / 2, y + 48, boxW - 28);

      ctx.fillStyle = st.color;
      ctx.font = '700 42px system-ui, -apple-system, sans-serif';
      ctx.fillText(st.value, x + boxW / 2, y + 104, boxW - 28);
    });

    ctx.fillStyle = pal.muted;
    ctx.font = '500 22px system-ui, -apple-system, sans-serif';
    ctx.fillText(`Gerado em ${U.formatDateBR(new Date().toISOString())} • Arena do Altar v2.3.3`, 540, 976, 880);

    return canvas;
  }

  function ensureShareModal() {
    let el = U.$('#modalShareCard');
    if (el) return el;
    el = document.createElement('div');
    el.id = 'modalShareCard';
    el.className = 'modal-backdrop hidden';
    el.setAttribute('role', 'dialog');
    el.setAttribute('aria-modal', 'true');
    el.setAttribute('aria-labelledby', 'exShareTitle');
    el.innerHTML = `
      <div class="modal-sheet" style="max-width:460px;">
        <div class="card-head">
          <div>
            <span class="kicker">Conquista</span>
            <h3 id="exShareTitle">Card Compartilhável</h3>
          </div>
          <button type="button" class="icon-btn" id="exShareClose" aria-label="Fechar">✕</button>
        </div>
        <img id="exSharePreview" class="ex-share-preview" alt="Prévia do card de conquista Arena do Altar">
        <div class="btn-row" style="justify-content:center;">
          <button type="button" class="btn btn-primary btn-sm" id="exShareNative">Compartilhar</button>
          <button type="button" class="btn btn-sm btn-teal" id="exShareDownload">Baixar PNG</button>
        </div>
      </div>
    `;
    document.body.appendChild(el);
    U.$('#exShareClose', el)?.addEventListener('click', () => U.closeModal('#modalShareCard'));
    el.addEventListener('click', (e) => { if (e.target === el) U.closeModal('#modalShareCard'); });
    return el;
  }

  function openShareCard() {
    const modal = ensureShareModal();
    const canvas = buildShareCardCanvas();
    const dataUrl = canvas.toDataURL('image/png');
    const preview = U.$('#exSharePreview', modal);
    if (preview) preview.src = dataUrl;

    const dlBtn = U.$('#exShareDownload', modal);
    if (dlBtn) {
      dlBtn.onclick = () => {
        const a = document.createElement('a');
        a.href = dataUrl;
        a.download = `arena-do-altar-conquista-${U.todayKey()}.png`;
        a.click();
        U.toast('Card PNG baixado!');
      };
    }

    const shBtn = U.$('#exShareNative', modal);
    if (shBtn) {
      shBtn.onclick = () => {
        canvas.toBlob(async (blob) => {
          if (!blob) return;
          const file = new File([blob], `arena-do-altar-${U.todayKey()}.png`, { type: 'image/png' });
          if (navigator.share && navigator.canShare && navigator.canShare({ files: [file] })) {
            try {
              await navigator.share({
                title: 'Arena do Altar — Meu Progresso',
                text: 'Confira minha evolução no Vestibular Bíblico 2027 (Levítico & Malaquias)!',
                files: [file]
              });
              return;
            } catch (_) { /* usuário cancelou */ }
          }
          dlBtn?.click();
        }, 'image/png');
      };
    }

    U.openModal('#modalShareCard');
  }

  // ==================== HUB DE AÇÕES RÁPIDAS ====================
  function injectLaunchers() {
    const studyTab = U.$('#tab-estudo');
    if (studyTab && !U.$('#exHubBar')) {
      const bar = document.createElement('div');
      bar.id = 'exHubBar';
      bar.className = 'ex-hub-bar';
      bar.innerHTML = `
        <span class="ex-hub-label">Treinos rápidos v2.3.3</span>
        <div class="ex-hub-actions">
          <button type="button" class="btn btn-primary btn-sm" id="exBtnQuick5">Sessão 5 min</button>
          <button type="button" class="btn btn-teal btn-sm" id="exBtnDuel60">Duelo 60 s</button>
          <button type="button" class="btn btn-sm" id="exBtnShareCard">Card PNG</button>
        </div>
      `;
      studyTab.insertBefore(bar, studyTab.firstChild);
      U.$('#exBtnQuick5', bar)?.addEventListener('click', openQuickSession);
      U.$('#exBtnDuel60', bar)?.addEventListener('click', openDuel);
      U.$('#exBtnShareCard', bar)?.addEventListener('click', openShareCard);
    }

    const resShare = U.$('#btnShareResult');
    if (resShare && resShare.parentElement && !U.$('#exBtnExamCard')) {
      const b = document.createElement('button');
      b.type = 'button';
      b.id = 'exBtnExamCard';
      b.className = 'btn btn-sm btn-teal';
      b.textContent = 'Card PNG';
      b.addEventListener('click', openShareCard);
      resShare.parentElement.appendChild(b);
    }
  }

  function observeDynamicTabs() {
    const plano = U.$('#tab-plano');
    if (plano) {
      new MutationObserver(() => {
        if (!plano.classList.contains('hidden')) renderExamChart();
      }).observe(plano, { attributes: true, attributeFilter: ['class'] });
    }
    const examRes = U.$('#examResult');
    if (examRes) {
      new MutationObserver(() => {
        if (!examRes.classList.contains('hidden')) renderExamChart();
      }).observe(examRes, { attributes: true, attributeFilter: ['class'] });
    }
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        if (!U.$('#modalQuickSession')?.classList.contains('hidden')) stopQuickTimer();
        if (!U.$('#modalDuel')?.classList.contains('hidden')) closeDuel();
      }
    });
  }

  // ==================== API PÚBLICA & BOOT ====================
  window.ALTAR_EXTRAS = {
    __loaded: true,
    version: '2.3.3',
    openQuickSession,
    openDuel,
    getDuelBest,
    openShareCard,
    setTrapMode,
    renderExamChart
  };

  function boot() {
    U = window.ALTAR_UTILS;
    D = window.ALTAR_DATA;
    S = window.ALTAR_STORAGE;
    if (!U || !D || !S) return;

    // Sincroniza eventual recorde legado (220 pts etc.) já no arranque
    setDuelBest(getDuelBest());

    bindAudioHooks();
    injectLaunchers();
    initLessonSync();
    initTrapMode();
    initFlashSwipe();
    renderExamChart();
    observeDynamicTabs();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => setTimeout(boot, 0));
  } else {
    setTimeout(boot, 0);
  }
})();
