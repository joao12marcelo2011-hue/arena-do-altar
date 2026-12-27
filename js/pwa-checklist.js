/* =====================================================================
 * Arena do Altar — Treino Completo de Alertas de Banca (v3.3.3)
 * Arquivo: ./js/alertas-treino.js
 * ===================================================================== */
(function (global) {
  'use strict';

  const U = global.ALTAR_UTILS || {};
  const KEY = 'arena_do_altar_alertas_ok_v1';
  let currentFilter = 'all';
  let focusQueue = [];

  function loadDone() {
    try {
      const raw = localStorage.getItem(KEY);
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed.map(String) : [];
    } catch (_) {
      return [];
    }
  }

  function saveDone(list) {
    try {
      localStorage.setItem(KEY, JSON.stringify(list));
    } catch (_) { /* noop */ }
  }

  function setAlertState(id, active, cardEl, btnEl) {
    const list = loadDone();
    const key = String(id);
    const idx = list.indexOf(key);
    if (active && idx === -1) list.push(key);
    if (!active && idx !== -1) list.splice(idx, 1);
    saveDone(list);

    if (cardEl) cardEl.classList.toggle('alerta-dominado', active);
    if (btnEl) {
      btnEl.setAttribute('aria-pressed', active ? 'true' : 'false');
      btnEl.textContent = active ? '✓ Dominado' : 'Marcar como dominado';
      btnEl.classList.toggle('btn-ok', active);
    }

    if (U.haptic) U.haptic(active ? 18 : 10, true);
    if (active && U.beep) U.beep(true);
    applyFilter(currentFilter);
    updateSummary();
  }

  function getCards() {
    const grid = document.getElementById('alertsGrid');
    if (!grid) return [];
    return Array.from(grid.children).filter((el) => el.dataset.alertaIdx !== undefined);
  }

  function updateSummary() {
    const cards = getCards();
    const done = loadDone();
    const total = cards.length;
    const doneCount = cards.filter((c) => done.includes(c.dataset.alertaIdx)).length;
    const pct = total ? Math.round((doneCount / total) * 100) : 0;

    const summary = document.getElementById('alertasTreinoSummary');
    if (summary) {
      summary.textContent = total
        ? `${doneCount}/${total} dominados (${pct}%)`
        : 'Nenhum alerta carregado';
    }

    const fill = document.getElementById('alertasTreinoFill');
    if (fill) fill.style.width = `${pct}%`;

    const focusBtn = document.getElementById('btnFocusAlertas');
    if (focusBtn) {
      const pending = Math.max(0, total - doneCount);
      focusBtn.textContent = pending ? `Revisar pendentes (${pending})` : 'Tudo dominado!';
      focusBtn.disabled = pending === 0;
    }
  }

  function applyFilter(mode) {
    currentFilter = mode;
    const done = loadDone();
    getCards().forEach((card) => {
      const isDone = done.includes(card.dataset.alertaIdx);
      let show = true;
      if (mode === 'pending') show = !isDone;
      if (mode === 'done') show = isDone;
      card.style.display = show ? '' : 'none';
    });

    document.querySelectorAll('[data-alerta-filter]').forEach((btn) => {
      const active = btn.getAttribute('data-alerta-filter') === mode;
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-pressed', active ? 'true' : 'false');
    });
  }

  function ensureFocusModal() {
    let modal = document.getElementById('modalAlertasFoco');
    if (modal) return modal;

    modal = document.createElement('div');
    modal.id = 'modalAlertasFoco';
    modal.className = 'modal-backdrop hidden';
    modal.setAttribute('role', 'dialog');
    modal.setAttribute('aria-modal', 'true');
    modal.setAttribute('aria-labelledby', 'alertaFocoTitle');
    modal.innerHTML = `
      <div class="modal-sheet" style="max-width:520px;">
        <div class="card-head">
          <div>
            <span class="kicker">Modo Foco • Alertas de Banca</span>
            <h3 id="alertaFocoTitle">Revisão Rápida</h3>
          </div>
          <button type="button" class="icon-btn" id="btnCloseAlertaFoco" aria-label="Fechar">✕</button>
        </div>
        <div id="alertaFocoBody" style="margin:12px 0;"></div>
        <div class="btn-row" style="justify-content:flex-end;">
          <button type="button" class="btn btn-sm" id="btnSkipAlertaFoco">Pular</button>
          <button type="button" class="btn btn-ok btn-sm" id="btnDoneAlertaFoco">✓ Dominar e próximo</button>
        </div>
      </div>
    `;
    document.body.appendChild(modal);

    const close = () => {
      if (U.closeModal) U.closeModal(modal);
      else modal.classList.add('hidden');
    };
    modal.querySelector('#btnCloseAlertaFoco').addEventListener('click', close);
    modal.addEventListener('click', (e) => {
      if (e.target === modal) close();
    });
    modal.querySelector('#btnSkipAlertaFoco').addEventListener('click', () => {
      if (focusQueue.length > 1) focusQueue.push(focusQueue.shift());
      renderFocusItem();
    });
    modal.querySelector('#btnDoneAlertaFoco').addEventListener('click', () => {
      const current = focusQueue.shift();
      if (current) {
        const btn = current.card.querySelector('.btn-alerta-ok');
        setAlertState(current.id, true, current.card, btn);
      }
      renderFocusItem();
    });

    return modal;
  }

  function renderFocusItem() {
    const body = document.getElementById('alertaFocoBody');
    const btnDone = document.getElementById('btnDoneAlertaFoco');
    const btnSkip = document.getElementById('btnSkipAlertaFoco');
    if (!body) return;

    if (!focusQueue.length) {
      body.innerHTML = `<p style="text-align:center;padding:18px 8px;font-weight:600;">Parabéns! Todos os alertas pendentes foram revisados 🎉</p>`;
      if (btnDone) btnDone.style.display = 'none';
      if (btnSkip) btnSkip.style.display = 'none';
      return;
    }

    if (btnDone) btnDone.style.display = '';
    if (btnSkip) btnSkip.style.display = '';

    const item = focusQueue[0];
    const clone = item.card.cloneNode(true);
    clone.querySelectorAll('.btn-alerta-ok').forEach((el) => el.remove());
    clone.style.display = '';

    body.innerHTML = `<p class="muted" style="font-size:0.82rem;margin-bottom:8px;">Restam <strong>${focusQueue.length}</strong> alerta(s) nesta rodada</p>`;
    body.appendChild(clone);
  }

  function openFocusMode() {
    const done = loadDone();
    const pending = getCards()
      .filter((card) => !done.includes(card.dataset.alertaIdx))
      .map((card) => ({ id: card.dataset.alertaIdx, card }));

    if (!pending.length) {
      if (U.toast) U.toast('Todos os alertas já estão dominados!');
      return;
    }

    focusQueue = U.shuffle ? U.shuffle(pending) : pending;
    const modal = ensureFocusModal();
    renderFocusItem();
    if (U.openModal) U.openModal(modal);
    else modal.classList.remove('hidden');
  }

  function ensureToolbar() {
    const pane = document.getElementById('atlas-alertas');
    const grid = document.getElementById('alertsGrid');
    if (!pane || !grid || document.getElementById('alertasTreinoBar')) return;

    const bar = document.createElement('div');
    bar.id = 'alertasTreinoBar';
    bar.style.cssText = 'margin:0 0 14px;padding:12px;border-radius:14px;border:1px solid var(--border,rgba(255,255,255,0.14));background:var(--card-bg,rgba(255,255,255,0.03));';
    bar.innerHTML = `
      <div class="btn-row" style="justify-content:space-between;align-items:center;margin-bottom:8px;">
        <span class="chip teal" id="alertasTreinoSummary">0/0 dominados (0%)</span>
        <div class="btn-row">
          <button type="button" class="btn btn-primary btn-sm" id="btnFocusAlertas">Revisar pendentes</button>
          <button type="button" class="btn btn-sm" id="btnResetAlertasTreino">Resetar</button>
        </div>
      </div>
      <div class="progress-track" style="height:6px;margin-bottom:10px;">
        <div class="progress-fill" id="alertasTreinoFill" style="width:0%;"></div>
      </div>
      <div class="btn-row" role="group" aria-label="Filtrar alertas de banca">
        <button type="button" class="seg-btn active" data-alerta-filter="all" aria-pressed="true">Todos</button>
        <button type="button" class="seg-btn" data-alerta-filter="pending" aria-pressed="false">Pendentes</button>
        <button type="button" class="seg-btn" data-alerta-filter="done" aria-pressed="false">Dominados</button>
      </div>
    `;
    pane.insertBefore(bar, grid);

    bar.querySelector('#btnFocusAlertas').addEventListener('click', openFocusMode);
    bar.querySelector('#btnResetAlertasTreino').addEventListener('click', () => {
      saveDone([]);
      getCards().forEach((card) => {
        card.classList.remove('alerta-dominado');
        const b = card.querySelector('.btn-alerta-ok');
        if (b) {
          b.setAttribute('aria-pressed', 'false');
          b.textContent = 'Marcar como dominado';
          b.classList.remove('btn-ok');
        }
      });
      applyFilter('all');
      updateSummary();
      if (U.toast) U.toast('Marcações dos alertas resetadas.');
    });

    bar.querySelectorAll('[data-alerta-filter]').forEach((btn) => {
      btn.addEventListener('click', () => applyFilter(btn.getAttribute('data-alerta-filter')));
    });
  }

  function decorateAlerts() {
    const grid = document.getElementById('alertsGrid');
    if (!grid) return;

    ensureToolbar();
    const done = loadDone();

    Array.from(grid.children).forEach((card, i) => {
      if (card.dataset.alertaBound === '1') return;
      const id = String(i);
      card.dataset.alertaIdx = id;
      card.dataset.alertaBound = '1';

      const isDone = done.includes(id);
      if (isDone) card.classList.add('alerta-dominado');

      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `btn btn-sm btn-alerta-ok${isDone ? ' btn-ok' : ''}`;
      btn.style.marginTop = '10px';
      btn.setAttribute('aria-pressed', isDone ? 'true' : 'false');
      btn.textContent = isDone ? '✓ Dominado' : 'Marcar como dominado';
      btn.addEventListener('click', () => {
        const next = btn.getAttribute('aria-pressed') !== 'true';
        setAlertState(id, next, card, btn);
      });
      card.appendChild(btn);
    });

    applyFilter(currentFilter);
    updateSummary();
  }

  function init() {
    decorateAlerts();
    const grid = document.getElementById('alertsGrid');
    if (grid && global.MutationObserver) {
      const obs = new MutationObserver(() => decorateAlerts());
      obs.observe(grid, { childList: true });
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

  global.ALERTAS_TREINO = {
    atualizar: decorateAlerts,
    dominados: loadDone,
    revisarPendentes: openFocusMode
  };
})(window);
