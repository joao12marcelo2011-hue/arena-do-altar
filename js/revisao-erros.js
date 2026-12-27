/* =====================================================================
 * Arena do Altar — Modo Revisão de Erros & Status Offline (v3.3.3)
 * Pluga direto em window.ALTAR_UTILS sem alterar app.js
 * ===================================================================== */
(function (global) {
  'use strict';

  const U = global.ALTAR_UTILS || {};
  const STORAGE_KEY = 'arena_do_altar_erros_v1';

  function loadErrors() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch (_) {
      return [];
    }
  }

  function saveErrors(list) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
    } catch (_) { /* noop */ }
    updateBadge();
  }

  function registrar(item) {
    if (!item || !item.pergunta) return;
    const list = loadErrors();
    const key = String(item.id || item.pergunta).trim();
    if (!list.some((x) => String(x.id || x.pergunta).trim() === key)) {
      list.unshift({
        id: key,
        pergunta: item.pergunta,
        opcoes: Array.isArray(item.opcoes) ? item.opcoes : [],
        correta: item.correta ?? 0,
        explicacao: item.explicacao || '',
        data: new Date().toISOString()
      });
      saveErrors(list.slice(0, 60));
    }
  }

  function remover(idOrPergunta) {
    const key = String(idOrPergunta || '').trim();
    saveErrors(loadErrors().filter((x) => String(x.id || x.pergunta).trim() !== key));
  }

  function limpar() {
    saveErrors([]);
    if (U.toast) U.toast('Lista de erros limpa!');
  }

  function ensureUI() {
    if (!document.getElementById('revBarHost')) {
      const bar = document.createElement('div');
      bar.id = 'revBarHost';
      bar.className = 'rev-bar-host';
      bar.innerHTML = `
        <button id="btnOpenRevisao" type="button" class="rev-pill-btn" aria-label="Abrir revisão de erros">
          <span>Revisar erros</span>
          <strong id="revCountBadge" class="rev-badge">0</strong>
        </button>
        <span id="offlineStatusPill" class="offline-pill" hidden>Offline · salvo local</span>
      `;
      const anchor = document.querySelector('#chaptersGrid') || document.querySelector('main') || document.body;
      if (anchor && anchor.parentNode && anchor.id === 'chaptersGrid') {
        anchor.parentNode.insertBefore(bar, anchor);
      } else if (anchor) {
        anchor.prepend(bar);
      }

      bar.querySelector('#btnOpenRevisao').addEventListener('click', openRevisaoModal);
    }

    if (!document.getElementById('modalRevisaoErros')) {
      const modal = document.createElement('div');
      modal.id = 'modalRevisaoErros';
      modal.className = 'modal-backdrop hidden';
      modal.innerHTML = `
        <div class="rev-modal-card" role="dialog" aria-modal="true" aria-labelledby="revModalTitle">
          <div class="rev-modal-head">
            <h3 id="revModalTitle">Revisão de Erros</h3>
            <button id="btnCloseRevisao" type="button" class="rev-close-btn" aria-label="Fechar">✕</button>
          </div>
          <div id="revModalBody" class="rev-modal-body"></div>
          <div class="rev-modal-foot">
            <button id="btnLimparRevisao" type="button" class="rev-btn-sec">Limpar tudo</button>
            <button id="btnFecharRevisao2" type="button" class="rev-btn-pri">Concluir</button>
          </div>
        </div>
      `;
      document.body.appendChild(modal);

      const close = () => {
        if (U.closeModal) U.closeModal(modal);
        else modal.classList.add('hidden');
      };
      modal.querySelector('#btnCloseRevisao').addEventListener('click', close);
      modal.querySelector('#btnFecharRevisao2').addEventListener('click', close);
      modal.querySelector('#btnLimparRevisao').addEventListener('click', () => {
        limpar();
        renderRevisaoBody();
      });
      modal.addEventListener('click', (e) => {
        if (e.target === modal) close();
      });
    }

    updateBadge();
    updateOnlineStatus();
  }

  function updateBadge() {
    const badge = document.getElementById('revCountBadge');
    const btn = document.getElementById('btnOpenRevisao');
    const count = loadErrors().length;
    if (badge) badge.textContent = String(count);
    if (btn) btn.classList.toggle('is-empty', count === 0);
  }

  function updateOnlineStatus() {
    const pill = document.getElementById('offlineStatusPill');
    if (!pill) return;
    pill.hidden = navigator.onLine;
  }

  function renderRevisaoBody() {
    const body = document.getElementById('revModalBody');
    if (!body) return;
    const list = loadErrors();
    const esc = U.escapeHtml || ((s) => String(s ?? ''));

    if (!list.length) {
      body.innerHTML = `<p class="rev-empty">Nenhum erro pendente por aqui. Mandou bem! 🎉</p>`;
      return;
    }

    const current = list[0];
    const optsHtml = current.opcoes.length
      ? current.opcoes
          .map(
            (opt, idx) =>
              `<button type="button" class="rev-opt-btn" data-rev-idx="${idx}">${esc(opt)}</button>`
          )
          .join('')
      : `<button type="button" class="rev-opt-btn" data-rev-done="1">Marcar como revisada</button>`;

    body.innerHTML = `
      <p class="rev-progress">Restam <strong>${list.length}</strong> ${list.length === 1 ? 'questão' : 'questões'}</p>
      <p class="rev-question">${esc(current.pergunta)}</p>
      <div class="rev-opts">${optsHtml}</div>
      <div id="revFeedback" class="rev-feedback" hidden></div>
    `;

    body.querySelectorAll('[data-rev-idx]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.getAttribute('data-rev-idx'));
        const ok = idx === Number(current.correta);
        const fb = body.querySelector('#revFeedback');

        if (ok) {
          if (U.beep) U.beep(true);
          if (U.haptic) U.haptic(20, true);
          btn.classList.add('is-correct');
          if (fb) {
            fb.hidden = false;
            fb.className = 'rev-feedback is-ok';
            fb.textContent = current.explicacao ? `Acertou! ${current.explicacao}` : 'Acertou! Removida da lista.';
          }
          setTimeout(() => {
            remover(current.id);
            renderRevisaoBody();
          }, 700);
        } else {
          if (U.haptic) U.haptic([35, 30, 35], true);
          btn.classList.add('is-wrong');
          if (fb) {
            fb.hidden = false;
            fb.className = 'rev-feedback is-err';
            fb.textContent = 'Ainda não. Tente outra opção!';
          }
        }
      });
    });

    const doneBtn = body.querySelector('[data-rev-done]');
    if (doneBtn) {
      doneBtn.addEventListener('click', () => {
        if (U.beep) U.beep(true);
        remover(current.id);
        renderRevisaoBody();
      });
    }
  }

  function openRevisaoModal() {
    ensureUI();
    renderRevisaoBody();
    const modal = document.getElementById('modalRevisaoErros');
    if (!modal) return;
    if (U.openModal) U.openModal(modal);
    else modal.classList.remove('hidden');
  }

  window.addEventListener('online', updateOnlineStatus);
  window.addEventListener('offline', updateOnlineStatus);

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', ensureUI);
  } else {
    ensureUI();
  }

  global.REVISAO_ERROS = { registrar, remover, limpar, abrir: openRevisaoModal, listar: loadErrors };
})(window);
