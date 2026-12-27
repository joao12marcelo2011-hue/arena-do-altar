/* =====================================================================
 * Arena do Altar — Exportação Rápida da Cola de Erros (v3.3.4)
 * Arquivo: ./js/cola-erros.js
 * Gera impressão / PDF enxuto apenas com erros ativos + alertas pendentes
 * ===================================================================== */
(function (global) {
  'use strict';

  const U = global.ALTAR_UTILS || {};
  const ALERTAS_KEY = 'arena_do_altar_alertas_ok_v1';

  function getEsc(s) {
    return U.escapeHtml ? U.escapeHtml(s) : String(s ?? '').replace(/[&<>"']/g, (c) => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    }[c]));
  }

  function collectActiveErrors() {
    const listEl = document.getElementById('errorsList');
    if (!listEl) return [];
    return Array.from(listEl.children)
      .filter((el) => el.textContent && el.textContent.trim().length > 10)
      .map((el) => el.innerText.replace(/\s+/g, ' ').trim());
  }

  function collectPendingAlerts() {
    const grid = document.getElementById('alertsGrid');
    if (!grid) return [];
    let done = [];
    try {
      const raw = localStorage.getItem(ALERTAS_KEY);
      done = raw ? JSON.parse(raw) : [];
    } catch (_) { done = []; }

    return Array.from(grid.children)
      .filter((card, i) => !done.includes(String(card.dataset.alertaIdx ?? i)))
      .map((card) => {
        const clone = card.cloneNode(true);
        clone.querySelectorAll('button').forEach((b) => b.remove());
        return clone.innerText.replace(/\s+/g, ' ').trim();
      })
      .filter(Boolean);
  }

  function printErrorSheet() {
    const errors = collectActiveErrors();
    const alerts = collectPendingAlerts();

    if (!errors.length && !alerts.length) {
      if (U.toast) U.toast('Nenhum erro ativo ou alerta pendente para imprimir.');
      return;
    }

    const sheet = document.getElementById('printCheatSheet');
    if (!sheet) {
      if (U.toast) U.toast('Container de impressão (#printCheatSheet) não encontrado.');
      return;
    }

    const prevHtml = sheet.innerHTML;
    const prevHidden = sheet.getAttribute('aria-hidden');
    const dateStr = new Date().toLocaleDateString('pt-BR');

    const errHtml = errors.length
      ? errors.map((e, i) => `<li style="margin:6px 0;"><strong>${i + 1}.</strong> ${getEsc(e)}</li>`).join('')
      : '<li><em>Nenhum erro ativo no Caderno de Erros.</em></li>';

    const altHtml = alerts.length
      ? alerts.map((a, i) => `<li style="margin:6px 0;"><strong>${i + 1}.</strong> ${getEsc(a)}</li>`).join('')
      : '<li><em>Todos os alertas de banca estão dominados!</em></li>';

    sheet.innerHTML = `
      <div style="font-family:Inter,Arial,sans-serif;color:#111;padding:16px;max-width:780px;margin:0 auto;">
        <h1 style="margin:0 0 4px;font-size:20px;">Arena do Altar — Cola Rápida de Erros &amp; Alertas</h1>
        <p style="margin:0 0 14px;font-size:12px;color:#555;">Gerada em ${getEsc(dateStr)} • Foco na reta final (Levítico &amp; Malaquias)</p>
        <h2 style="font-size:15px;border-bottom:1px solid #ccc;padding-bottom:4px;">Caderno de Erros Ativos (${errors.length})</h2>
        <ul style="padding-left:18px;font-size:12px;line-height:1.45;">${errHtml}</ul>
        <h2 style="font-size:15px;border-bottom:1px solid #ccc;padding-bottom:4px;margin-top:16px;">Alertas de Banca Pendentes (${alerts.length})</h2>
        <ul style="padding-left:18px;font-size:12px;line-height:1.45;">${altHtml}</ul>
      </div>
    `;
    sheet.setAttribute('aria-hidden', 'false');

    const restore = () => {
      sheet.innerHTML = prevHtml;
      sheet.setAttribute('aria-hidden', prevHidden || 'true');
      global.removeEventListener('afterprint', restore);
    };
    global.addEventListener('afterprint', restore);

    if (U.haptic) U.haptic(15, true);
    setTimeout(() => global.print(), 120);
  }

  function injectButton() {
    const practiceBtn = document.getElementById('btnPracticeErrors');
    if (!practiceBtn || document.getElementById('btnPrintErrorSheet')) return;

    const btn = document.createElement('button');
    btn.type = 'button';
    btn.id = 'btnPrintErrorSheet';
    btn.className = 'btn btn-teal btn-sm';
    btn.textContent = 'Cola de Erros (PDF)';
    btn.addEventListener('click', printErrorSheet);
    practiceBtn.parentNode.insertBefore(btn, practiceBtn.nextSibling);
  }

  function init() {
    injectButton();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

  global.COLA_ERROS = { imprimir: printErrorSheet };
})(window);
