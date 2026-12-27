/* =====================================================================
 * Arena do Altar v3.4.0 — UI Upgrade, Prontidão Real & Feedback Tátil
 * Arquivo: ./js/ui-upgrade-v34.js
 * Carregar APÓS ./js/cola-erros.js (23º script defer no index.html)
 * 100% offline-first • CSP-safe (zero inline handlers) • 4 temas
 * ===================================================================== */
(function (global) {
  'use strict';

  const APP_VERSION_V34 = 'v3.4.0';
  const U = global.ALTAR_UTILS || {};
  const D = global.ALTAR_DATA || {};
  const S = global.ALTAR_STORAGE || {};

  const $ = (sel, root = document) => (root ? root.querySelector(sel) : null);
  const $$ = (sel, root = document) => (root ? Array.from(root.querySelectorAll(sel)) : []);
  const esc = (str) =>
    typeof U.escapeHtml === 'function'
      ? U.escapeHtml(str)
      : String(str ?? '')
          .replace(/&/g, '&amp;')
          .replace(/</g, '&lt;')
          .replace(/>/g, '&gt;')
          .replace(/"/g, '&quot;')
          .replace(/'/g, '&#39;');

  let burstTimer = null;
  let lastMcAnswerKey = '';
  let lastShortAnswerKey = '';
  let renderQueued = false;
  let lastRenderedStateKey = '';

  /* -------------------------------------------------------------------
   * 1. SINCRONIZAÇÃO DE VERSÃO (CORRIGE OVERWRITE v2.4 DO hoje-nav.js)
   * ------------------------------------------------------------------- */
  function syncVersion() {
    if (U && typeof U === 'object') {
      U.APP_VERSION = APP_VERSION_V34;
    }
    $$('[data-app-version]').forEach((el) => {
      if (el.textContent !== APP_VERSION_V34) el.textContent = APP_VERSION_V34;
    });
    const diag = $('#diagVersion');
    if (diag && diag.textContent !== APP_VERSION_V34) {
      diag.textContent = APP_VERSION_V34;
    }
    const footerStrong = $('.site-footer strong');
    if (footerStrong) {
      const targetTxt = `Arena do Altar ${APP_VERSION_V34}`;
      if (footerStrong.textContent.trim() !== targetTxt) {
        footerStrong.textContent = targetTxt;
      }
    }
  }

  /* -------------------------------------------------------------------
   * 2. TOPBAR COMPACTA AO ROLAR (BODY.UI-SCROLLED)
   * ------------------------------------------------------------------- */
  function initCompactScroll() {
    let ticking = false;
    const update = () => {
      ticking = false;
      const y = global.scrollY || document.documentElement.scrollTop || 0;
      document.body.classList.toggle('ui-scrolled', y > 48);
    };
    global.addEventListener(
      'scroll',
      () => {
        if (!ticking) {
          ticking = true;
          requestAnimationFrame(update);
        }
      },
      { passive: true }
    );
    update();
  }

  /* -------------------------------------------------------------------
   * 3. SUB-ABAS (.subrail) EM CARROSSEL COM FADE LATERAL E AUTO-CENTER
   * ------------------------------------------------------------------- */
  function initSubrailCarousel() {
    const subrail = $('#tab-estudo .subrail');
    if (!subrail) return;

    let wrap = subrail.parentElement;
    if (!wrap || !wrap.classList.contains('ui-subrail-wrap')) {
      wrap = document.createElement('div');
      wrap.className = 'ui-subrail-wrap';
      subrail.parentNode.insertBefore(wrap, subrail);
      wrap.appendChild(subrail);
    }

    const updateFade = () => {
      const maxScroll = Math.max(0, subrail.scrollWidth - subrail.clientWidth);
      const sl = subrail.scrollLeft;
      wrap.classList.toggle('has-fade-left', sl > 6);
      wrap.classList.toggle('has-fade-right', maxScroll > 6 && sl < maxScroll - 6);
    };

    subrail.addEventListener('scroll', updateFade, { passive: true });
    global.addEventListener('resize', updateFade, { passive: true });
    subrail.addEventListener('click', (e) => {
      const btn = e.target.closest('.seg-btn');
      if (!btn) return;
      requestAnimationFrame(() => {
        if (typeof btn.scrollIntoView === 'function') {
          btn.scrollIntoView({ inline: 'center', block: 'nearest', behavior: 'smooth' });
        }
        setTimeout(updateFade, 160);
      });
    });

    updateFade();
  }

  /* -------------------------------------------------------------------
   * 4. CÁLCULO DE PRONTIDÃO REAL POR LIÇÃO
   * ------------------------------------------------------------------- */
  function getSafeState() {
    if (S && typeof S.load === 'function') {
      try { return S.load(); } catch (_) { /* noop */ }
    }
    try {
      return JSON.parse(localStorage.getItem('arena_do_altar_v1') || '{}') || {};
    } catch (_) {
      return {};
    }
  }

  function computeReadinessData(state) {
    const lessons = Array.isArray(D.LESSONS) ? D.LESSONS : [];
    const questions = Array.isArray(D.QUESTIONS) ? D.QUESTIONS : [];
    const stats = state.chapterStats && typeof state.chapterStats === 'object' ? state.chapterStats : {};
    const reads = new Set(Array.isArray(state.readLessons) ? state.readLessons : []);
    const errorsObj = state.errors && typeof state.errors === 'object' ? state.errors : {};

    const qById = new Map();
    const totalByLesson = {};
    questions.forEach((q) => {
      if (!q || q.id == null) return;
      qById.set(String(q.id), q);
      totalByLesson[q.ch] = (totalByLesson[q.ch] || 0) + 1;
    });

    const errByLesson = {};
    Object.keys(errorsObj).forEach((id) => {
      const q = qById.get(String(id));
      if (q && q.ch) errByLesson[q.ch] = (errByLesson[q.ch] || 0) + 1;
    });

    const items = lessons.map((l) => {
      const st = stats[l.id] || { answered: 0, correct: 0 };
      const answered = Math.max(0, Number(st.answered) || 0);
      const correct = Math.min(answered, Math.max(0, Number(st.correct) || 0));
      const acc = answered > 0 ? Math.round((correct / answered) * 100) : 0;
      const isRead = reads.has(l.id);
      const errCount = errByLesson[l.id] || 0;
      const totalQ = totalByLesson[l.id] || 10;
      const targetVol = Math.max(8, Math.min(totalQ, 20));
      const coverage = Math.min(1, answered / targetVol);

      const readScore = isRead ? 25 : 0;
      const accScore = answered > 0 ? (correct / answered) * 55 * Math.min(1, 0.45 + coverage * 0.55) : 0;
      const volScore = coverage * 20;
      const penalty = Math.min(15, errCount * 3);
      const score = Math.max(0, Math.min(100, Math.round(readScore + accScore + volScore - penalty)));

      let status = 'Não iniciada';
      let tone = 'is-idle';
      if (answered === 0 && !isRead) {
        status = 'Não iniciada';
        tone = 'is-idle';
      } else if (score >= 75 && errCount === 0) {
        status = 'Forte';
        tone = 'is-strong';
      } else if (score >= 75) {
        status = 'Quase lá';
        tone = 'is-good';
      } else if (score >= 50) {
        status = 'Evoluindo';
        tone = 'is-mid';
      } else {
        status = 'Prioridade';
        tone = 'is-weak';
      }

      return {
        id: l.id,
        numero: l.numero || '',
        livro: l.livro || '',
        titulo: l.titulo || '',
        answered,
        correct,
        acc,
        isRead,
        errCount,
        score,
        status,
        tone
      };
    });

    const overall = items.length
      ? Math.round(items.reduce((acc, it) => acc + it.score, 0) / items.length)
      : 0;

    /* Ponto fraco: prioriza lição com erros ativos, depois menor prontidão entre as não dominadas */
    const weakSorted = items.slice().sort((a, b) => {
      const aScore = a.score - a.errCount * 8 - (a.answered > 0 && a.acc < 60 ? 12 : 0);
      const bScore = b.score - b.errCount * 8 - (b.answered > 0 && b.acc < 60 ? 12 : 0);
      return aScore - bScore;
    });

    const weakest = weakSorted[0] || null;
    const totalErrors = Object.keys(errorsObj).length;
    return { items, overall, weakest, totalErrors };
  }

  function attackLesson(lessonObj) {
    if (!lessonObj || !lessonObj.id) return;
    const app = global.ALTAR_APP;
    if (app) {
      if (typeof app.setTrapMode === 'function' && app.isTrapMode?.()) app.setTrapMode(false, true);
      if (typeof app.setFavMode === 'function' && app.isFavMode?.()) app.setFavMode(false, true);
      if (typeof app.setGuessMode === 'function' && app.isGuessMode?.()) app.setGuessMode(false, true);
    }

    const cf = $('#chapterFilter');
    if (cf) {
      cf.value = lessonObj.id;
      cf.dispatchEvent(new Event('change', { bubbles: true }));
    }

    const tf = $('#typeFilter');
    if (tf && tf.value !== 'all') {
      tf.value = 'all';
      tf.dispatchEvent(new Event('change', { bubbles: true }));
    }

    const quizTabBtn = $('#nav-dock .nav-btn[data-tab="quiz"]');
    if (quizTabBtn) quizTabBtn.click();
    const mcBtn = $('[data-qmode="mc"]');
    if (mcBtn) mcBtn.click();

    setTimeout(() => {
      const target = $('#quizMode-mc') || $('#tab-quiz');
      target?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 90);

    if (typeof U.toast === 'function') {
      const msg = lessonObj.answered > 0
        ? `Foco: L${lessonObj.numero} — ${lessonObj.acc}% de acerto (${lessonObj.errCount} erro${lessonObj.errCount === 1 ? '' : 's'})`
        : `Começando Lição ${lessonObj.numero} — ${lessonObj.livro}`;
      U.toast(msg, 2400);
    }
  }

  function buildReadinessCardHtml(data, compact) {
    const overallCls = data.overall >= 75 ? ' is-strong' : data.overall < 40 ? ' is-low' : '';
    const listHtml = data.items
      .map((it) => {
        const errTxt = it.errCount > 0 ? ` • ${it.errCount} erro${it.errCount === 1 ? '' : 's'}` : '';
        const accTxt = it.answered > 0 ? `${it.correct}/${it.answered} (${it.acc}%)` : 'Sem treino';
        const readTxt = it.isRead ? 'Lida' : 'Não lida';
        return `
          <button type="button" class="ui-rd-item ${it.tone === 'is-weak' ? 'is-weak' : it.tone === 'is-strong' ? 'is-strong' : ''}" data-ui-rd-lesson="${esc(it.id)}" aria-label="Praticar Lição ${esc(it.numero)}: prontidão ${it.score}%">
            <span class="ui-rd-top">
              <span class="ui-rd-name">L${esc(it.numero)} · ${esc(it.livro || it.titulo)}</span>
              <span class="ui-rd-pct ${it.tone}">${it.score}%</span>
            </span>
            <span class="ui-rd-track" aria-hidden="true">
              <span class="ui-rd-fill ${it.tone}" style="width:${it.score}%;"></span>
            </span>
            <span class="ui-rd-meta">
              <span>${esc(it.status)} · ${esc(readTxt)}</span>
              <span>${esc(accTxt)}${esc(errTxt)}</span>
            </span>
          </button>
        `;
      })
      .join('');

    const weak = data.weakest;
    const attackLabel = weak
      ? `Atacar Ponto Fraco: L${weak.numero} (${weak.score}%)`
      : 'Praticar Quiz';

    const subtitle = compact
      ? 'Precisão real + leitura + erros ativos por lição'
      : 'Combina leitura (25%), precisão ajustada por volume (55%) e prática (20%), descontando erros ativos.';

    return `
      <div class="ui-readiness-head">
        <div>
          <span class="kicker">Diagnóstico Ponderado</span>
          <h3 class="ui-readiness-title">Prontidão Real por Lição</h3>
          <p class="ui-readiness-sub">${esc(subtitle)}</p>
        </div>
        <span class="ui-readiness-score${overallCls}" aria-label="Prontidão real média ${data.overall}%">${data.overall}%</span>
      </div>
      <div class="ui-rd-list">${listHtml}</div>
      <div class="ui-rd-actions">
        <button type="button" class="btn btn-primary btn-sm ui-rd-attack-btn" data-ui-attack="1">${esc(attackLabel)}</button>
        ${data.totalErrors > 0 ? `<button type="button" class="btn btn-danger btn-sm ui-rd-err-btn" data-ui-train-errors="1">Treinar Erros (${data.totalErrors})</button>` : ''}
      </div>
    `;
  }

  function bindReadinessEvents(container, data) {
    $$('[data-ui-rd-lesson]', container).forEach((btn) => {
      btn.addEventListener('click', () => {
        const found = data.items.find((x) => x.id === btn.dataset.uiRdLesson);
        if (found) attackLesson(found);
      });
    });

    const attackBtn = $('[data-ui-attack]', container);
    if (attackBtn && data.weakest) {
      attackBtn.addEventListener('click', () => attackLesson(data.weakest));
    }

    const errBtn = $('[data-ui-train-errors]', container);
    if (errBtn) {
      errBtn.addEventListener('click', () => {
        const legacyBtn = $('#btnPracticeErrors');
        if (legacyBtn) legacyBtn.click();
        else {
          const tabErr = $('#nav-dock .nav-btn[data-tab="erros"]');
          if (tabErr) tabErr.click();
        }
      });
    }
  }

  function renderReadinessDashboards(force) {
    if (!Array.isArray(D.LESSONS) || !D.LESSONS.length) return;
    const state = getSafeState();
    const data = computeReadinessData(state);
    const sig = JSON.stringify({
      o: data.overall,
      e: data.totalErrors,
      i: data.items.map((x) => [x.id, x.score, x.answered, x.correct, x.isRead, x.errCount])
    });

    /* 1. Aba Erros (visão completa no topo) */
    const errosTab = $('#tab-erros');
    if (errosTab) {
      let card = $('#uiReadinessErros');
      if (!card) {
        card = document.createElement('div');
        card.id = 'uiReadinessErros';
        card.className = 'ui-readiness-card';
        errosTab.insertBefore(card, errosTab.firstChild);
        force = true;
      }
      if (force || sig !== card.dataset.uiSig) {
        card.dataset.uiSig = sig;
        card.innerHTML = buildReadinessCardHtml(data, false);
        bindReadinessEvents(card, data);
      }
    }

    /* 2. Aba Hoje (versão compacta dentro de .hn-home, logo antes do versículo) */
    const hnHome = $('#tab-hoje .hn-home');
    if (hnHome) {
      let hCard = $('#uiReadinessHoje');
      if (!hCard) {
        hCard = document.createElement('div');
        hCard.id = 'uiReadinessHoje';
        hCard.className = 'ui-readiness-card is-compact';
        const verseCard = hnHome.querySelector('.hn-verse-card');
        if (verseCard) hnHome.insertBefore(hCard, verseCard);
        else hnHome.appendChild(hCard);
        force = true;
      }
      if (force || sig !== hCard.dataset.uiSig) {
        hCard.dataset.uiSig = sig;
        hCard.innerHTML = buildReadinessCardHtml(data, true);
        bindReadinessEvents(hCard, data);
      }
    }

    lastRenderedStateKey = sig;
  }

  function scheduleReadinessRender(force) {
    if (renderQueued && !force) return;
    renderQueued = true;
    requestAnimationFrame(() => {
      renderQueued = false;
      renderReadinessDashboards(Boolean(force));
    });
  }

  /* -------------------------------------------------------------------
   * 5. QUIZ: BARRAS DE PROGRESSO, RESTAURAR RISCADAS & FEEDBACK TÁTIL
   * ------------------------------------------------------------------- */
  function parseProgress(text) {
    const m = String(text || '').match(/(\d+)\s*\/\s*(\d+)/);
    if (!m) return { cur: 0, total: 0, pct: 0 };
    const cur = Math.max(0, Number(m[1]) || 0);
    const total = Math.max(0, Number(m[2]) || 0);
    const pct = total > 0 ? Math.min(100, Math.round((cur / total) * 100)) : 0;
    return { cur, total, pct };
  }

  function ensureProgressBar(paneSel, progSel, barId) {
    const pane = $(paneSel);
    const prog = $(progSel);
    if (!pane || !prog) return null;

    let track = $(`#${barId}`);
    if (!track) {
      const head = pane.querySelector('.quiz-head');
      if (!head) return null;
      track = document.createElement('div');
      track.id = barId;
      track.className = 'ui-qprog-track';
      track.setAttribute('role', 'progressbar');
      track.setAttribute('aria-valuemin', '0');
      track.setAttribute('aria-valuemax', '100');
      track.setAttribute('aria-valuenow', '0');
      track.setAttribute('aria-label', 'Progresso nesta fila');
      const fill = document.createElement('div');
      fill.className = 'ui-qprog-fill';
      track.appendChild(fill);
      head.parentNode.insertBefore(track, head.nextSibling);
    }

    const sync = () => {
      const info = parseProgress(prog.textContent);
      const fill = track.firstElementChild;
      if (fill) {
        fill.style.width = `${info.pct}%`;
        fill.classList.toggle('is-done', info.total > 0 && info.cur >= info.total);
      }
      track.setAttribute('aria-valuenow', String(info.pct));
    };

    new MutationObserver(sync).observe(prog, { childList: true, characterData: true, subtree: true });
    sync();
    return track;
  }

  function ensureElimBar() {
    const optsEl = $('#mcOptions');
    if (!optsEl) return;

    let bar = $('#uiElimBar');
    if (!bar) {
      bar = document.createElement('div');
      bar.id = 'uiElimBar';
      bar.className = 'ui-elim-bar hidden';
      bar.innerHTML = `<span id="uiElimLabel">0 eliminadas</span><button type="button" id="uiElimRestoreBtn">Restaurar opções</button>`;
      optsEl.parentNode.insertBefore(bar, optsEl);

      $('#uiElimRestoreBtn', bar)?.addEventListener('click', () => {
        const activeBtns = $$('#mcOptions .opt-elim-btn.is-active:not(:disabled)');
        activeBtns.forEach((b) => b.click());
        if (typeof U.toast === 'function') U.toast('Alternativas restauradas.', 1600);
      });
    }

    const syncElim = () => {
      const activeBtns = $$('#mcOptions .opt-elim-btn.is-active:not(:disabled)');
      const count = activeBtns.length;
      bar.classList.toggle('hidden', count === 0);
      const lbl = $('#uiElimLabel', bar);
      if (lbl) {
        lbl.textContent = count === 1 ? '1 alternativa riscada' : `${count} alternativas riscadas`;
      }
    };

    new MutationObserver(syncElim).observe(optsEl, {
      childList: true,
      subtree: true,
      attributes: true,
      attributeFilter: ['class', 'disabled']
    });
    syncElim();
  }

  function showBurst(text, isOk) {
    let el = $('#uiStreakBurst');
    if (!el) {
      el = document.createElement('div');
      el.id = 'uiStreakBurst';
      el.className = 'ui-streak-burst';
      el.setAttribute('role', 'status');
      el.setAttribute('aria-live', 'polite');
      document.body.appendChild(el);
    }
    el.textContent = text;
    el.classList.toggle('is-ok', Boolean(isOk));
    el.classList.add('is-show');
    clearTimeout(burstTimer);
    burstTimer = setTimeout(() => {
      el.classList.remove('is-show');
    }, 1500);
  }

  function pulseClass(el, cls) {
    if (!el) return;
    el.classList.remove(cls);
    void el.offsetWidth;
    el.classList.add(cls);
    setTimeout(() => el.classList.remove(cls), 460);
  }

  function initQuizFeedback() {
    ensureProgressBar('#quizMode-mc', '#mcProgress', 'uiMcProgTrack');
    ensureProgressBar('#quizMode-short', '#shortProgress', 'uiShortProgTrack');
    ensureProgressBar('#quizMode-flash', '#fcProgress', 'uiFlashProgTrack');
    ensureElimBar();

    const mcFb = $('#mcFeedback');
    if (mcFb) {
      const handleMcFb = () => {
        const isHidden = mcFb.classList.contains('hidden');
        const qKey = `${($('#mcProgress')?.textContent || '').trim()}|${($('#mcQuestion')?.textContent || '').slice(0, 60)}`;
        if (isHidden) {
          lastMcAnswerKey = '';
          return;
        }
        if (qKey === lastMcAnswerKey) return;
        lastMcAnswerKey = qKey;

        const state = getSafeState();
        const vibOn = state.prefs ? Boolean(state.prefs.vibrate) : true;

        if (mcFb.classList.contains('ok')) {
          pulseClass($('#mcOptions .opt-btn.correct') || $('#mcQuestion'), 'ui-quiz-pulse-ok');
          const streak = Number(state.streak) || 0;
          if (streak >= 3) showBurst(`Sequência: ${streak} seguidas!`, false);
          else showBurst('Resposta certa!', true);
          if (typeof U.haptic === 'function') U.haptic(18, vibOn);
        } else if (mcFb.classList.contains('bad')) {
          pulseClass($('#mcOptions .opt-btn.wrong') || mcFb, 'ui-quiz-shake-bad');
          if (typeof U.haptic === 'function') U.haptic([28, 30, 28], vibOn);
        }
        scheduleReadinessRender(false);
      };
      new MutationObserver(handleMcFb).observe(mcFb, { attributes: true, attributeFilter: ['class'] });
    }

    const shortFb = $('#shortFeedback');
    if (shortFb) {
      const handleShortFb = () => {
        const isHidden = shortFb.classList.contains('hidden');
        const sKey = `${($('#shortProgress')?.textContent || '').trim()}|${($('#shortQuestion')?.textContent || '').slice(0, 60)}`;
        if (isHidden) {
          lastShortAnswerKey = '';
          return;
        }
        if (sKey === lastShortAnswerKey) return;
        lastShortAnswerKey = sKey;

        if (shortFb.classList.contains('ok')) {
          pulseClass(shortFb, 'ui-quiz-pulse-ok');
          showBurst('Resposta certa!', true);
        } else if (shortFb.classList.contains('bad')) {
          pulseClass(shortFb, 'ui-quiz-shake-bad');
        }
        scheduleReadinessRender(false);
      };
      new MutationObserver(handleShortFb).observe(shortFb, { attributes: true, attributeFilter: ['class'] });
    }
  }

  /* -------------------------------------------------------------------
   * 6. OBSERVADORES DE SINCRONIZAÇÃO EM TEMPO REAL
   * ------------------------------------------------------------------- */
  function initObservers() {
    const hojeTab = $('#tab-hoje');
    if (hojeTab) {
      new MutationObserver(() => {
        if (!hojeTab.querySelector('#uiReadinessHoje')) {
          scheduleReadinessRender(true);
        }
      }).observe(hojeTab, { childList: true, subtree: true });
    }

    ['#kpiCorrect', '#kpiAcc', '#readCountChip', '#errBadge', '#xpLabel'].forEach((sel) => {
      const el = $(sel);
      if (el) {
        new MutationObserver(() => scheduleReadinessRender(false)).observe(el, {
          childList: true,
          characterData: true,
          subtree: true
        });
      }
    });

    const diagVer = $('#diagVersion');
    if (diagVer) {
      new MutationObserver(syncVersion).observe(diagVer, { childList: true, characterData: true, subtree: true });
    }
  }

  /* -------------------------------------------------------------------
   * 7. BOOT
   * ------------------------------------------------------------------- */
  function boot() {
    syncVersion();
    initCompactScroll();
    initSubrailCarousel();
    initQuizFeedback();
    initObservers();
    scheduleReadinessRender(true);
    setTimeout(() => {
      syncVersion();
      initSubrailCarousel();
      scheduleReadinessRender(false);
    }, 350);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }

  global.ALTAR_UI_V34 = {
    version: APP_VERSION_V34,
    refreshReadiness: () => scheduleReadinessRender(true),
    attackWeakest: () => {
      const data = computeReadinessData(getSafeState());
      if (data.weakest) attackLesson(data.weakest);
    }
  };
})(window);
