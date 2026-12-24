/* =====================================================================
   Arena do Altar v2.3 — Extras Offline-First & CSP-Safe
   1. Feedback sonoro leve (Web Audio API)
   2. Sessão Rápida de 5 min (2 cards + 2 erros + 3 questões)
   3. Filtro "Só Pegadinhas / Alertas" no Quiz
   4. Gesto Swipe nos Flashcards (← Errei | Lembrei →)
   5. Mini-player TTS fixo
   6. Barra de progresso de leitura + botão fixo nas Lições
   7. Gráfico SVG de evolução dos Simulados
   8. Card de conquista compartilhável (Canvas PNG)
   ===================================================================== */
(function () {
  'use strict';

  const U = window.ALTAR_UTILS;
  const D = window.ALTAR_DATA;
  const S = window.ALTAR_STORAGE;
  if (!U || !D || !S) return;

  const OPT_LETTERS = ['A', 'B', 'C', 'D', 'E'];
  const TRAP_REGEX = /alerta|pegadinha|banca|diverg|hebraic|greg|wayyiqra|olah|shelami|malakhyah|massa|porneia|restitui|substitui|56|400|1\.000|ano|data|refer/i;

  /* ==================== 1. SOM (Web Audio API) ==================== */
  let audioCtx = null;
  function soundEnabled() {
    const chk = U.$('#prefSound');
    if (chk) return Boolean(chk.checked);
    try {
      const st = S.load();
      return st.prefs?.sound !== false;
    } catch (_) { return true; }
  }
  function beep(freq, dur = 0.08, type = 'sine', vol = 0.07, delay = 0) {
    if (!soundEnabled()) return;
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      if (!audioCtx) audioCtx = new AC();
      if (audioCtx.state === 'suspended') audioCtx.resume();
      const now = audioCtx.currentTime + delay;
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, now);
      gain.gain.setValueAtTime(vol, now);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + dur);
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start(now);
      osc.stop(now + dur + 0.02);
    } catch (_) { /* noop */ }
  }
  const SFX = {
    ok: () => { beep(587, 0.09, 'triangle', 0.08, 0); beep(880, 0.14, 'triangle', 0.08, 0.07); },
    bad: () => { beep(220, 0.14, 'sawtooth', 0.05, 0); beep(165, 0.18, 'sawtooth', 0.05, 0.09); },
    tick: () => beep(980, 0.04, 'sine', 0.04, 0),
    record: () => { beep(523, 0.09, 'triangle', 0.08, 0); beep(659, 0.09, 'triangle', 0.08, 0.08); beep(784, 0.11, 'triangle', 0.08, 0.16); beep(1046, 0.22, 'triangle', 0.09, 0.25); }
  };

  function toast(msg) {
    const el = U.$('#toast');
    if (!el) return;
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(toast._t);
    toast._t = setTimeout(() => el.classList.remove('show'), 2000);
  }

  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function hookQuizAndBlitzSounds() {
    document.addEventListener('click', (e) => {
      const blitzOpt = e.target.closest('[data-blitz-opt]');
      if (blitzOpt) {
        queueMicrotask(() => {
          if (blitzOpt.classList.contains('correct')) SFX.ok();
          else if (blitzOpt.classList.contains('wrong')) SFX.bad();
        });
        return;
      }
      const mcOpt = e.target.closest('#mcOptions .opt-btn');
      if (mcOpt) {
        queueMicrotask(() => {
          if (mcOpt.classList.contains('correct')) SFX.ok();
          else if (mcOpt.classList.contains('wrong')) SFX.bad();
        });
      }
    });

    // Tick nos últimos 10s e som de novo recorde no Duelo 60s
    let lastTickSec = null;
    new MutationObserver(() => {
      const timeEl = U.$('#hnBlitzTime');
      if (timeEl) {
        const sec = parseInt(timeEl.textContent, 10);
        if (sec > 0 && sec <= 10 && sec !== lastTickSec) {
          lastTickSec = sec;
          SFX.tick();
        }
      } else {
        lastTickSec = null;
      }
      const titleEl = U.$('#hnBlitzTitle');
      if (titleEl && /Novo Recorde/i.test(titleEl.textContent) && !titleEl.dataset.sfxPlayed) {
        titleEl.dataset.sfxPlayed = '1';
        SFX.record();
      } else if (titleEl && !/Novo Recorde/i.test(titleEl.textContent)) {
        delete titleEl.dataset.sfxPlayed;
      }
    }).observe(document.body, { childList: true, subtree: true, characterData: true });
  }

  /* ==================== 2. SESSÃO RÁPIDA DE 5 MIN ==================== */
  let sessBackdrop = null;
  let sessState = null;

  function buildQuickSessionItems() {
    const state = S.load();
    const today = U.todayKey();
    const srs = state.srs || {};
    const items = [];

    // 2 flashcards vencidos (ou aleatórios)
    const dueCards = (D.FLASHCARDS || []).filter((c) => (srs[c.id]?.due || today) <= today);
    const cardPool = dueCards.length >= 2 ? dueCards : (D.FLASHCARDS || []);
    shuffle(cardPool).slice(0, 2).forEach((c) => items.push({ kind: 'fc', data: c }));

    // 2 questões do caderno de erros
    const errIds = new Set(Object.keys(state.errors || {}));
    const errQs = (D.QUESTIONS || []).filter((q) => errIds.has(String(q.id)) && q.opts && q.ans && q.ans.length === 1);
    shuffle(errQs).slice(0, 2).forEach((q) => items.push({ kind: 'q', tag: 'Erro p/ revisar', data: q }));

    // 3 questões variadas (completando até 7 itens)
    const usedIds = new Set(items.filter((i) => i.kind === 'q').map((i) => String(i.data.id)));
    const newPool = (D.QUESTIONS || []).filter((q) => !usedIds.has(String(q.id)) && q.opts && q.ans && q.ans.length === 1);
    shuffle(newPool).slice(0, 7 - items.length).forEach((q) => items.push({ kind: 'q', tag: 'Questão rápida', data: q }));

    return items;
  }

  function startQuickSession() {
    const items = buildQuickSessionItems();
    if (!items.length) return toast('Sem itens disponíveis para a sessão.');
    sessState = { items, idx: 0, ok: 0, total: items.length, flipped: false, locked: false };

    if (!sessBackdrop) {
      sessBackdrop = document.createElement('div');
      sessBackdrop.id = 'exSessionBackdrop';
      sessBackdrop.className = 'modal-backdrop hidden';
      sessBackdrop.setAttribute('role', 'dialog');
      sessBackdrop.setAttribute('aria-modal', 'true');
      sessBackdrop.innerHTML = `
        <div class="modal-sheet">
          <div class="card-head">
            <div>
              <span class="kicker">Sessão Rápida • ~5 min</span>
              <h3 id="exSessTitle">Combo de Revisão</h3>
            </div>
            <button type="button" class="icon-btn" id="exSessClose" aria-label="Fechar sessão">✕</button>
          </div>
          <div id="exSessBody"></div>
        </div>
      `;
      document.body.appendChild(sessBackdrop);
      U.$('#exSessClose', sessBackdrop)?.addEventListener('click', () => sessBackdrop.classList.add('hidden'));
      sessBackdrop.addEventListener('click', (e) => { if (e.target === sessBackdrop) sessBackdrop.classList.add('hidden'); });
    }
    const titleEl = U.$('#exSessTitle', sessBackdrop);
    if (titleEl) titleEl.textContent = 'Combo de Revisão';
    sessBackdrop.classList.remove('hidden');
    renderQuickSession();
  }

  function renderQuickSession() {
    const body = U.$('#exSessBody', sessBackdrop);
    if (!body || !sessState) return;
    if (sessState.idx >= sessState.items.length) {
      SFX.record();
      U.$('#exSessTitle', sessBackdrop).textContent = 'Sessão concluída!';
      body.innerHTML = `
        <div class="card card-gold" style="margin-bottom:12px;">
          <div class="kpi-row">
            <div class="kpi"><span class="kpi-lbl">Itens</span><span class="kpi-val">${sessState.total}</span></div>
            <div class="kpi"><span class="kpi-lbl">Acertos</span><span class="kpi-val ok">${sessState.ok}</span></div>
            <div class="kpi"><span class="kpi-lbl">Ritmo</span><span class="kpi-val teal">5 min</span></div>
          </div>
        </div>
        <div class="btn-row">
          <button type="button" class="btn btn-primary" id="exSessAgain">Nova sessão</button>
          <button type="button" class="btn" id="exSessDone">Fechar</button>
        </div>
      `;
      U.$('#exSessAgain', body)?.addEventListener('click', startQuickSession);
      U.$('#exSessDone', body)?.addEventListener('click', () => sessBackdrop.classList.add('hidden'));
      return;
    }

    const item = sessState.items[sessState.idx];
    const pct = Math.round((sessState.idx / sessState.total) * 100);
    const header = `
      <div class="ex-sess-step">
        <span>Passo ${sessState.idx + 1} de ${sessState.total}</span>
        <span class="chip ${item.kind === 'fc' ? 'teal' : 'gold'}">${item.kind === 'fc' ? 'Flashcard' : item.tag}</span>
      </div>
      <div class="progress-track" style="margin-bottom:12px;"><div class="progress-fill" style="width:${pct}%"></div></div>
    `;

    if (item.kind === 'fc') {
      const c = item.data;
      const front = c.q || c.front || c.pergunta || '';
      const back = c.a || c.back || c.resposta || '';
      body.innerHTML = header + `
        <div class="card" style="text-align:center;margin-bottom:12px;">
          <p class="readable" style="font-weight:700;">${U.escapeHtml(sessState.flipped ? back : front)}</p>
        </div>
        ${sessState.flipped ? `
          <div class="btn-row" style="justify-content:center;">
            <button type="button" class="btn btn-danger" id="exSessFcBad">Preciso rever</button>
            <button type="button" class="btn btn-ok" id="exSessFcOk">Lembrei ✓</button>
          </div>
        ` : `
          <button type="button" class="btn btn-primary" style="width:100%;" id="exSessFlip">Mostrar resposta</button>
        `}
      `;
      U.$('#exSessFlip', body)?.addEventListener('click', () => { sessState.flipped = true; renderQuickSession(); });
      U.$('#exSessFcBad', body)?.addEventListener('click', () => { SFX.bad(); sessState.flipped = false; sessState.idx++; renderQuickSession(); });
      U.$('#exSessFcOk', body)?.addEventListener('click', () => { SFX.ok(); sessState.ok++; sessState.flipped = false; sessState.idx++; renderQuickSession(); });
      return;
    }

    const q = item.data;
    const opts = q.opts.map((label, i) => ({ label, isRight: i === q.ans[0] }));
    body.innerHTML = header + `
      <p class="readable" style="font-weight:600;margin-bottom:10px;">${U.escapeHtml(q.q)}</p>
      <div class="opts-list">
        ${opts.map((o, i) => `
          <button type="button" class="opt-btn" data-sess-opt="${i}">
            <span class="opt-key">${q.type === 'VF' ? (i === 0 ? 'V' : 'F') : (OPT_LETTERS[i] || i + 1)}</span>
            <span>${U.escapeHtml(o.label)}</span>
          </button>
        `).join('')}
      </div>
    `;
    U.$$('[data-sess-opt]', body).forEach((btn) => {
      btn.addEventListener('click', () => {
        if (sessState.locked) return;
        sessState.locked = true;
        const chosen = opts[Number(btn.dataset.sessOpt)];
        const rightIdx = opts.findIndex((o) => o.isRight);
        if (chosen && chosen.isRight) {
          sessState.ok++;
          btn.classList.add('correct');
          SFX.ok();
        } else {
          btn.classList.add('wrong');
          U.$(`[data-sess-opt="${rightIdx}"]`, body)?.classList.add('correct');
          SFX.bad();
        }
        setTimeout(() => {
          sessState.locked = false;
          sessState.idx++;
          renderQuickSession();
        }, chosen?.isRight ? 480 : 1050);
      });
    });
  }

  function injectSessionButton() {
    const home = U.$('#tab-hoje .hn-home');
    const cta = U.$('#hnQuickStudy', home || document);
    if (!home || !cta || U.$('#exBtnSession5m')) return;
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.id = 'exBtnSession5m';
    btn.className = 'ex-session-btn';
    btn.innerHTML = `
      <span class="ex-session-copy">
        <span class="ex-session-title">⚡ Sessão Rápida (5 min)</span>
        <span class="ex-session-sub">2 cards + 2 erros + 3 questões em sequência</span>
      </span>
      <span class="hn-cta-arrow" aria-hidden="true">→</span>
    `;
    btn.addEventListener('click', startQuickSession);
    cta.parentNode.insertBefore(btn, cta.nextSibling);
  }

  /* ==================== 3. FILTRO "SÓ PEGADINHAS" NO QUIZ ==================== */
  let trapOnly = false;
  let trapPool = [];
  let trapIdx = 0;

  function initTrapFilter() {
    const filters = U.$('#tab-quiz .quiz-filters');
    if (!filters || U.$('#exTrapBtn')) return;
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.id = 'exTrapBtn';
    btn.className = 'btn btn-sm ex-trap-btn';
    btn.textContent = 'Só Pegadinhas';
    btn.addEventListener('click', () => {
      trapOnly = !trapOnly;
      btn.classList.toggle('is-active', trapOnly);
      if (trapOnly) {
        trapPool = shuffle((D.QUESTIONS || []).filter((q) => {
          const blob = `${q.q || ''} ${q.exp || q.explicacao || ''} ${q.ref || ''}`;
          return TRAP_REGEX.test(blob) && q.opts && q.ans && q.ans.length === 1;
        }));
        trapIdx = 0;
        if (!trapPool.length) {
          trapOnly = false;
          btn.classList.remove('is-active');
          return toast('Nenhuma pegadinha encontrada no filtro.');
        }
        openTrapModal();
      }
    });
    filters.appendChild(btn);
  }

  function openTrapModal() {
    let modal = U.$('#exTrapModal');
    if (!modal) {
      modal = document.createElement('div');
      modal.id = 'exTrapModal';
      modal.className = 'modal-backdrop hidden';
      modal.setAttribute('role', 'dialog');
      modal.setAttribute('aria-modal', 'true');
      modal.innerHTML = `
        <div class="modal-sheet">
          <div class="card-head">
            <div>
              <span class="kicker">Alertas &amp; Detalhes de Banca</span>
              <h3 id="exTrapTitle">Modo Pegadinhas</h3>
            </div>
            <button type="button" class="icon-btn" id="exTrapClose" aria-label="Fechar">✕</button>
          </div>
          <div id="exTrapBody"></div>
        </div>
      `;
      document.body.appendChild(modal);
      const close = () => {
        modal.classList.add('hidden');
        trapOnly = false;
        U.$('#exTrapBtn')?.classList.remove('is-active');
      };
      U.$('#exTrapClose', modal)?.addEventListener('click', close);
      modal.addEventListener('click', (e) => { if (e.target === modal) close(); });
    }
    modal.classList.remove('hidden');
    renderTrapQuestion();
  }

  function renderTrapQuestion() {
    const body = U.$('#exTrapBody');
    if (!body || !trapPool.length) return;
    const q = trapPool[trapIdx % trapPool.length];
    const opts = q.opts.map((label, i) => ({ label, isRight: i === q.ans[0] }));
    body.innerHTML = `
      <div class="ex-sess-step">
        <span class="chip bad">Pegadinha</span>
        <span>${(trapIdx % trapPool.length) + 1} / ${trapPool.length}</span>
      </div>
      <p class="readable" style="font-weight:600;margin-bottom:10px;">${U.escapeHtml(q.q)}</p>
      <div class="opts-list">
        ${opts.map((o, i) => `
          <button type="button" class="opt-btn" data-trap-opt="${i}">
            <span class="opt-key">${q.type === 'VF' ? (i === 0 ? 'V' : 'F') : (OPT_LETTERS[i] || i + 1)}</span>
            <span>${U.escapeHtml(o.label)}</span>
          </button>
        `).join('')}
      </div>
      <div id="exTrapFb" class="feedback-box hidden" style="margin-top:10px;"></div>
      <div class="btn-row" style="margin-top:12px;">
        <button type="button" class="btn" id="exTrapPrev">Anterior</button>
        <button type="button" class="btn btn-primary" id="exTrapNext">Próxima pegadinha</button>
      </div>
    `;
    let answered = false;
    U.$$('[data-trap-opt]', body).forEach((btn) => {
      btn.addEventListener('click', () => {
        if (answered) return;
        answered = true;
        const chosen = opts[Number(btn.dataset.trapOpt)];
        const rightIdx = opts.findIndex((o) => o.isRight);
        if (chosen?.isRight) { btn.classList.add('correct'); SFX.ok(); }
        else { btn.classList.add('wrong'); U.$(`[data-trap-opt="${rightIdx}"]`, body)?.classList.add('correct'); SFX.bad(); }
        const fb = U.$('#exTrapFb', body);
        if (fb) {
          fb.classList.remove('hidden');
          fb.innerHTML = `<strong>${chosen?.isRight ? 'Acertou!' : 'Atenção à banca!'}</strong> ${U.escapeHtml(q.exp || q.explicacao || 'Revise a referência na apostila.')}`;
        }
      });
    });
    U.$('#exTrapPrev', body)?.addEventListener('click', () => { trapIdx = (trapIdx - 1 + trapPool.length) % trapPool.length; renderTrapQuestion(); });
    U.$('#exTrapNext', body)?.addEventListener('click', () => { trapIdx = (trapIdx + 1) % trapPool.length; renderTrapQuestion(); });
  }

  /* ==================== 4. SWIPE NOS FLASHCARDS ==================== */
  function initFlashcardSwipe() {
    const card = U.$('#fcCard');
    if (!card || card.dataset.exSwipe) return;
    card.dataset.exSwipe = '1';

    const okBadge = document.createElement('span');
    okBadge.className = 'ex-swipe-badge is-ok';
    okBadge.textContent = 'Lembrei ✓';
    const failBadge = document.createElement('span');
    failBadge.className = 'ex-swipe-badge is-fail';
    failBadge.textContent = 'Errei ↺';
    card.appendChild(okBadge);
    card.appendChild(failBadge);

    const hint = document.createElement('div');
    hint.className = 'ex-swipe-hint';
    hint.textContent = '← Arraste p/ Errei • Arraste p/ Lembrei →';
    card.parentNode?.insertBefore(hint, card.nextSibling);

    let startX = 0, startY = 0, dx = 0, active = false;
    card.addEventListener('pointerdown', (e) => {
      if (e.button !== 0 && e.pointerType === 'mouse') return;
      startX = e.clientX;
      startY = e.clientY;
      dx = 0;
      active = true;
      card.classList.remove('ex-snap');
    });
    card.addEventListener('pointermove', (e) => {
      if (!active) return;
      dx = e.clientX - startX;
      const dy = Math.abs(e.clientY - startY);
      if (dy > 40 && Math.abs(dx) < 25) return;
      if (Math.abs(dx) < 10) return;
      card.classList.add('ex-swiping');
      const rot = Math.max(-10, Math.min(10, dx / 22));
      card.style.transform = `translateX(${dx}px) rotate(${rot}deg)`;
      const ratio = Math.min(1, Math.abs(dx) / 90);
      okBadge.style.opacity = dx > 0 ? String(ratio) : '0';
      failBadge.style.opacity = dx < 0 ? String(ratio) : '0';
    });
    const finish = () => {
      if (!active) return;
      active = false;
      card.classList.remove('ex-swiping');
      card.classList.add('ex-snap');
      okBadge.style.opacity = '0';
      failBadge.style.opacity = '0';
      if (dx > 95) {
        SFX.ok();
        U.$('#btnFcOk')?.click();
      } else if (dx < -95) {
        SFX.bad();
        U.$('#btnFcFail')?.click();
      }
      dx = 0;
      card.style.transform = '';
    };
    card.addEventListener('pointerup', finish);
    card.addEventListener('pointercancel', finish);
  }

  /* ==================== 5. MINI-PLAYER TTS FIXO ==================== */
  function initMiniTtsBar() {
    if (!('speechSynthesis' in window) || U.$('#exTtsBar')) return;
    const bar = document.createElement('div');
    bar.id = 'exTtsBar';
    bar.className = 'ex-tts-bar hidden';
    bar.setAttribute('role', 'region');
    bar.setAttribute('aria-label', 'Controle de áudio de leitura');
    bar.innerHTML = `
      <div class="ex-tts-info">
        <span class="ex-tts-kicker" id="exTtsState">Ouvindo leitura</span>
        <span class="ex-tts-title" id="exTtsTitle">Texto de estudo (TTS)</span>
      </div>
      <button type="button" class="btn btn-sm" id="exTtsPause" aria-label="Pausar ou retomar áudio">Pausar</button>
      <button type="button" class="btn btn-danger btn-sm" id="exTtsStop" aria-label="Parar áudio">Parar</button>
    `;
    document.body.appendChild(bar);

    U.$('#exTtsPause', bar)?.addEventListener('click', () => {
      if (speechSynthesis.paused) speechSynthesis.resume();
      else speechSynthesis.pause();
    });
    U.$('#exTtsStop', bar)?.addEventListener('click', () => {
      speechSynthesis.cancel();
      bar.classList.add('hidden');
    });

    setInterval(() => {
      const active = speechSynthesis.speaking || speechSynthesis.pending;
      bar.classList.toggle('hidden', !active);
      if (active) {
        const paused = speechSynthesis.paused;
        U.$('#exTtsState', bar).textContent = paused ? 'Áudio pausado' : 'Ouvindo leitura';
        U.$('#exTtsPause', bar).textContent = paused ? 'Retomar' : 'Pausar';
        const openTitle = U.$('#studyModalTitle')?.textContent?.trim();
        if (openTitle) U.$('#exTtsTitle', bar).textContent = openTitle;
      }
    }, 350);
  }

  /* ==================== 6. BARRA DE LEITURA NAS LIÇÕES ==================== */
  function initLessonReadBar() {
    const modal = U.$('#modalLesson');
    const sheet = modal?.querySelector('.modal-sheet');
    const body = U.$('#modalLessonBody');
    if (!modal || !sheet || !body || U.$('#exReadProg')) return;

    const prog = document.createElement('div');
    prog.id = 'exReadProg';
    prog.className = 'ex-read-progress';
    prog.innerHTML = '<div class="ex-read-progress-fill" id="exReadProgFill"></div>';
    sheet.insertBefore(prog, body);

    const footer = document.createElement('div');
    footer.className = 'ex-read-footer';
    footer.innerHTML = '<button type="button" class="btn btn-primary btn-sm" id="exBtnStickyRead">Marcar como lida</button>';
    sheet.appendChild(footer);

    const fill = U.$('#exReadProgFill', prog);
    const updateProg = () => {
      const max = Math.max(1, sheet.scrollHeight - sheet.clientHeight);
      const pct = Math.min(100, Math.round((sheet.scrollTop / max) * 100));
      fill.style.width = `${pct}%`;
    };
    sheet.addEventListener('scroll', updateProg, { passive: true });
    new MutationObserver(() => {
      sheet.scrollTop = 0;
      updateProg();
      const innerBtn = body.querySelector('[data-mark-read], .btn-mark-read, #btnMarkLessonRead');
      const sticky = U.$('#exBtnStickyRead', footer);
      if (sticky) sticky.textContent = innerBtn ? innerBtn.textContent.trim() : 'Marcar como lida';
    }).observe(body, { childList: true });

    U.$('#exBtnStickyRead', footer)?.addEventListener('click', () => {
      const innerBtn = body.querySelector('[data-mark-read], .btn-mark-read, #btnMarkLessonRead, button');
      if (innerBtn) {
        innerBtn.click();
        SFX.ok();
      } else {
        U.$('#btnCloseLesson')?.click();
      }
    });
  }

  /* ==================== 7. GRÁFICO SVG DOS SIMULADOS ==================== */
  function renderExamChart() {
    const host = U.$('#examHistory');
    if (!host) return;
    let wrap = U.$('#exExamChart');
    const history = (S.load().examHistory || []).slice().reverse().slice(-10);
    if (history.length < 2) {
      if (wrap) wrap.remove();
      return;
    }
    const vals = history.map((h) => {
      const g = Number(h.grade ?? h.nota ?? h.score ?? 0);
      return Math.max(0, Math.min(10, g > 10 ? g / 10 : g));
    });
    const sig = vals.map((v) => v.toFixed(2)).join('|');
    if (wrap && wrap.dataset.sig === sig) return;

    const w = 320, h = 110, pad = 16;
    const pts = vals.map((v, i) => {
      const x = pad + (i / Math.max(1, vals.length - 1)) * (w - pad * 2);
      const y = h - pad - (v / 10) * (h - pad * 2);
      return [x, y, v];
    });
    const poly = pts.map((p) => `${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(' ');
    const avg = (vals.reduce((a, b) => a + b, 0) / vals.length).toFixed(1).replace('.', ',');
    const best = Math.max(...vals).toFixed(1).replace('.', ',');

    if (!wrap) {
      wrap = document.createElement('div');
      wrap.id = 'exExamChart';
      wrap.className = 'ex-chart-wrap';
      host.parentNode?.insertBefore(wrap, host);
    }
    wrap.dataset.sig = sig;
    wrap.innerHTML = `
      <svg class="ex-chart-svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="Evolução das notas nos simulados">
        <line x1="${pad}" y1="${h - pad}" x2="${w - pad}" y2="${h - pad}" stroke="currentColor" opacity="0.18"/>
        <line x1="${pad}" y1="${h / 2}" x2="${w - pad}" y2="${h / 2}" stroke="currentColor" opacity="0.12" stroke-dasharray="4 4"/>
        <polyline fill="none" stroke="var(--gold-bright, #f0c96c)" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" points="${poly}"/>
        ${pts.map((p) => `<circle cx="${p[0].toFixed(1)}" cy="${p[1].toFixed(1)}" r="3.6" fill="var(--teal, #2db4aa)"/>`).join('')}
      </svg>
      <div class="ex-chart-meta">
        <span>Últimos ${vals.length} simulados</span>
        <span>Média: <strong>${avg}</strong> • Melhor: <strong>${best}</strong></span>
      </div>
    `;
  }

  /* ==================== 8. CARD DE CONQUISTA (CANVAS) ==================== */
  function openShareCard() {
    const state = S.load();
    const lvl = S.getLevelInfo(state.xp || 0);
    const blitz = Number(localStorage.getItem('arena_do_altar_blitz_best_v1') || 0);
    const acc = state.totalAnswered > 0 ? Math.round(((state.totalCorrect || 0) / state.totalAnswered) * 100) : 0;
    const gradeTxt = U.$('#examGrade')?.textContent?.trim() || '—';

    let modal = U.$('#exShareModal');
    if (!modal) {
      modal = document.createElement('div');
      modal.id = 'exShareModal';
      modal.className = 'modal-backdrop hidden';
      modal.setAttribute('role', 'dialog');
      modal.setAttribute('aria-modal', 'true');
      modal.innerHTML = `
        <div class="modal-sheet" style="width:min(100%, 420px);max-width:100%;box-sizing:border-box;overflow-x:hidden;">
          <div class="card-head">
            <div>
              <span class="kicker">Compartilhar Conquista</span>
              <h3>Card Arena do Altar</h3>
            </div>
            <button type="button" class="icon-btn" id="exShareClose" aria-label="Fechar">✕</button>
          </div>
          <canvas id="exShareCanvas" class="ex-share-canvas" width="720" height="720" style="width:100%;max-width:340px;height:auto;display:block;margin:0 auto 12px;box-sizing:border-box;"></canvas>
          <div class="btn-row" style="justify-content:center;">
            <button type="button" class="btn btn-primary" id="exShareSend">Compartilhar imagem</button>
            <button type="button" class="btn" id="exShareDl">Baixar PNG</button>
          </div>
        </div>
      `;
      document.body.appendChild(modal);
      U.$('#exShareClose', modal)?.addEventListener('click', () => modal.classList.add('hidden'));
      modal.addEventListener('click', (e) => { if (e.target === modal) modal.classList.add('hidden'); });
    }

    const canvas = U.$('#exShareCanvas', modal);
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const bg = ctx.createLinearGradient(0, 0, 720, 720);
    bg.addColorStop(0, '#0B1324');
    bg.addColorStop(1, '#16294A');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, 720, 720);

    ctx.strokeStyle = 'rgba(240,201,108,0.55)';
    ctx.lineWidth = 4;
    ctx.strokeRect(32, 32, 656, 656);

    ctx.fillStyle = '#F0C96C';
    ctx.font = '700 22px Inter, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('VESTIBULAR BÍBLICO 2027 • IEADPE', 360, 108, 610);

    ctx.fillStyle = '#FFFFFF';
    ctx.font = '800 54px Inter, sans-serif';
    ctx.fillText('Arena do Altar', 360, 180, 610);

    ctx.fillStyle = '#7CE0D8';
    ctx.font = '600 24px Inter, sans-serif';
    ctx.fillText(`Nível ${lvl.level} • ${lvl.rank}`, 360, 226, 610);

    const drawBox = (x, y, lbl, val, color) => {
      ctx.fillStyle = 'rgba(255,255,255,0.06)';
      ctx.fillRect(x, y, 290, 145);
      ctx.strokeStyle = 'rgba(255,255,255,0.14)';
      ctx.lineWidth = 2;
      ctx.strokeRect(x, y, 290, 145);
      ctx.fillStyle = color;
      ctx.font = '800 50px Inter, sans-serif';
      ctx.fillText(val, x + 145, y + 78, 260);
      ctx.fillStyle = '#C7D2E5';
      ctx.font = '600 20px Inter, sans-serif';
      ctx.fillText(lbl, x + 145, y + 116, 260);
    };

    drawBox(56, 286, 'XP TOTAL', String(lvl.xp), '#F0C96C');
    drawBox(374, 286, 'PRECISÃO', `${acc}%`, '#7CE0D8');
    drawBox(56, 454, 'DUELO 60s', `${blitz} pts`, '#F0C96C');
    drawBox(374, 454, 'ÚLTIMO SIMULADO', gradeTxt, '#6EE7B7');

    ctx.fillStyle = '#9FB0CC';
    ctx.font = '500 20px Inter, sans-serif';
    ctx.fillText('Levítico & Malaquias • Lições 01–04', 360, 650, 610);

    modal.classList.remove('hidden');

    U.$('#exShareDl', modal).onclick = () => {
      const a = document.createElement('a');
      a.download = 'arena-do-altar-conquista.png';
      a.href = canvas.toDataURL('image/png');
      a.click();
    };
    U.$('#exShareSend', modal).onclick = () => {
      canvas.toBlob(async (blob) => {
        if (!blob) return;
        const file = new File([blob], 'arena-do-altar-conquista.png', { type: 'image/png' });
        if (navigator.canShare && navigator.canShare({ files: [file] })) {
          try { await navigator.share({ title: 'Arena do Altar', text: 'Meu progresso no Vestibular Bíblico 2027!', files: [file] }); return; }
          catch (_) { /* noop */ }
        }
        U.$('#exShareDl', modal).click();
        toast('Imagem baixada para compartilhar!');
      });
    };
  }

  function injectShareCardTrigger() {
    const resBtn = U.$('#btnShareResult');
    if (resBtn && !U.$('#exBtnShareCard')) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.id = 'exBtnShareCard';
      btn.className = 'btn btn-teal btn-sm';
      btn.textContent = 'Gerar card';
      btn.addEventListener('click', openShareCard);
      resBtn.parentNode?.insertBefore(btn, resBtn.nextSibling);
    }
    const planoShare = U.$('#btnShareApp2');
    if (planoShare && !U.$('#exBtnShareCardPlano')) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.id = 'exBtnShareCardPlano';
      btn.className = 'btn btn-teal btn-sm';
      btn.textContent = 'Card de conquista';
      btn.addEventListener('click', openShareCard);
      planoShare.parentNode?.insertBefore(btn, planoShare.nextSibling);
    }
  }

  /* ==================== BOOT ==================== */
  function init() {
    hookQuizAndBlitzSounds();
    initTrapFilter();
    initFlashcardSwipe();
    initMiniTtsBar();
    initLessonReadBar();
    injectShareCardTrigger();
    injectSessionButton();
    renderExamChart();

    // Mantém botão da Sessão 5m e Gráfico sempre vivos quando Hoje/Plano re-renderizam
    new MutationObserver(() => {
      injectSessionButton();
      renderExamChart();
    }).observe(U.$('#main-content') || document.body, { childList: true, subtree: true });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
