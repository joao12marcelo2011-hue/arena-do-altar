/* Arena do Altar v1.1 — Painel de Perfil Local & Backup rápido */
(function () {
  'use strict';
  const U = window.ALTAR_UTILS;
  const S = window.ALTAR_STORAGE;

  function renderAccountModal(state) {
    const body = U.$('#accountBody');
    if (!body) return;
    const info = S.getLevelInfo(state.xp);
    const acc = state.totalAnswered > 0 ? Math.round((state.totalCorrect / state.totalAnswered) * 100) : 0;
    body.innerHTML = `
      <div class="study-block">
        <h4>Armazenamento 100% no seu aparelho</h4>
        <p>Seus estudos, erros, flashcards e simulados ficam salvos localmente em <code>arena_do_altar_v1</code>, sem login obrigatório, sem anúncios e sem rastreadores.</p>
      </div>
      <div class="kpi-row" style="margin-bottom:12px;">
        <div class="kpi"><span class="kpi-lbl">Nível</span><span class="kpi-val gold">${info.level}</span></div>
        <div class="kpi"><span class="kpi-lbl">XP Total</span><span class="kpi-val">${state.xp}</span></div>
        <div class="kpi"><span class="kpi-lbl">Precisão</span><span class="kpi-val teal">${acc}%</span></div>
        <div class="kpi"><span class="kpi-lbl">Tamanho</span><span class="kpi-val">${S.sizeKB()} KB</span></div>
      </div>
      <div class="study-block">
        <h4>Transferir para outro celular/navegador</h4>
        <p>Use os botões abaixo ou a aba <strong>Plano → Backup do Progresso</strong> para copiar seu progresso ou baixar em <code>.json</code>.</p>
      </div>
      <div class="btn-row">
        <button type="button" class="btn btn-primary btn-sm" id="accCopyBtn">Copiar backup</button>
        <button type="button" class="btn btn-sm" id="accExportBtn">Baixar .JSON</button>
        <button type="button" class="btn btn-sm" id="accGoPlanoBtn">Abrir Preferências</button>
      </div>
    `;

    U.$('#accCopyBtn')?.addEventListener('click', () => U.$('#btnCopyBackup')?.click());
    U.$('#accExportBtn')?.addEventListener('click', () => U.$('#btnExport')?.click());
    U.$('#accGoPlanoBtn')?.addEventListener('click', () => {
      U.closeModal('#modalAccount');
      document.querySelector('.nav-btn[data-tab="plano"]')?.click();
    });
  }

  window.ALTAR_AUTH = { renderAccountModal };
})();
