/* =====================================================================
 * Arena do Altar — Consulta Rápida: Levítico × Malaquias & Leitura ARC
 * Arquivo: ./js/consulta-rapida.js (v3.3.4)
 * CSP-safe (sem inline handlers) • Plugável sem alterar app.js
 * ===================================================================== */
(function (global) {
  'use strict';

  const U = global.ALTAR_UTILS || {};
  const READING_KEY = 'arena_do_altar_leitura_arc_v1';

  const COMPARATIVO = [
    {
      tema: 'Qualidade da Oferta',
      levitico: 'Lv 1.3; 22.18–25 — Oferta sem defeito, do melhor do rebanho.',
      malaquias: 'Ml 1.7–8, 13–14 — Pão imundo e animais cegos, coxos e doentes.'
    },
    {
      tema: 'Papel dos Sacerdotes',
      levitico: 'Lv 10.10–11 — Ensinar a diferença entre o santo e o profano.',
      malaquias: 'Ml 2.1–9 — Desprezam o nome do Senhor e fazem muitos tropeçar na lei.'
    },
    {
      tema: 'Aliança & Fidelidade Conjugal',
      levitico: 'Lv 18 e 20 — Santidade moral e proteção da família de Israel.',
      malaquias: 'Ml 2.13–16 — Deslealdade à mulher da mocidade e divórcio sem causa.'
    },
    {
      tema: 'Dízimos & Sustentação do Culto',
      levitico: 'Lv 27.30–32 — Todos os dízimos da terra são santos ao Senhor.',
      malaquias: 'Ml 3.8–10 — Acusação de roubar a Deus nos dízimos e nas ofertas.'
    },
    {
      tema: 'Fogo & Pureza no Altar',
      levitico: 'Lv 6.12–13 — O fogo arderá continuamente sobre o altar.',
      malaquias: 'Ml 3.2–3 — O Mensageiro vem como fogo do ourives para purificar os filhos de Levi.'
    },
    {
      tema: 'Adoração Sincera',
      levitico: 'Lv 1–5 — Culto voluntário, obediente e em comunhão.',
      malaquias: 'Ml 1.10–11 — Melhor fechar as portas do que culto falso; culto puro entre as nações.'
    }
  ];

  const CHECKLIST_LEITURA = [
    { id: 'lv1', ref: 'Lv 1', desc: 'Holocausto (Olah)' },
    { id: 'lv2', ref: 'Lv 2', desc: 'Oferta de Manjares (Minchah)' },
    { id: 'lv3', ref: 'Lv 3', desc: 'Oferta Pacífica (Shelamim)' },
    { id: 'lv4', ref: 'Lv 4', desc: 'Oferta pelo Pecado (Chattat)' },
    { id: 'lv5', ref: 'Lv 5', desc: 'Oferta pela Culpa (Asham)' },
    { id: 'lv6_7', ref: 'Lv 6–7', desc: 'Leis dos sacerdotes e fogo contínuo' },
    { id: 'lv10', ref: 'Lv 10', desc: 'Fogo estranho (Nadabe e Abiú)' },
    { id: 'lv16', ref: 'Lv 16', desc: 'Dia da Expiação (Yom Kippur)' },
    { id: 'ml1', ref: 'Ml 1', desc: 'Amor de Deus e ofertas defeituosas' },
    { id: 'ml2', ref: 'Ml 2', desc: 'Sacerdotes infiéis e aliança conjugal' },
    { id: 'ml3', ref: 'Ml 3', desc: 'Mensageiro, refino e dízimos (v. 10)' },
    { id: 'ml4', ref: 'Ml 4', desc: 'Sol da justiça e vinda de Elias' }
  ];

  function loadRead() {
    try {
      const raw = localStorage.getItem(READING_KEY);
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch (_) {
      return [];
    }
  }

  function saveRead(list) {
    try {
      localStorage.setItem(READING_KEY, JSON.stringify(list));
    } catch (_) { /* noop */ }
  }

  function injectSubrailButton() {
    const subrail = document.querySelector('#tab-estudo .subrail');
    if (!subrail || subrail.querySelector('[data-atlas="comparativo"]')) return;

    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'seg-btn';
    btn.setAttribute('data-atlas', 'comparativo');
    btn.textContent = 'Lv × Ml & Leitura';
    subrail.appendChild(btn);

    btn.addEventListener('click', () => {
      document.querySelectorAll('#tab-estudo .subrail .seg-btn').forEach((b) => {
        b.classList.toggle('active', b === btn);
      });
      document.querySelectorAll('#tab-estudo .atlas-pane').forEach((p) => {
        p.classList.toggle('hidden', p.id !== 'atlas-comparativo');
      });
      renderPane();
    });
  }

  function ensurePane() {
    const hostCard = document.querySelector('#tab-estudo .card');
    if (!hostCard) return null;

    let pane = document.getElementById('atlas-comparativo');
    if (!pane) {
      pane = document.createElement('div');
      pane.id = 'atlas-comparativo';
      pane.className = 'atlas-pane hidden';
      hostCard.appendChild(pane);
    }
    return pane;
  }

  function renderPane() {
    const pane = ensurePane();
    if (!pane) return;

    const done = loadRead();
    const total = CHECKLIST_LEITURA.length;
    const pct = total ? Math.round((done.length / total) * 100) : 0;

    const rowsHtml = COMPARATIVO.map((row) => `
      <tr>
        <td><strong>${row.tema}</strong></td>
        <td>${row.levitico}</td>
        <td>${row.malaquias}</td>
      </tr>
    `).join('');

    const checksHtml = CHECKLIST_LEITURA.map((item) => {
      const checked = done.includes(item.id) ? 'checked' : '';
      return `
        <label class="check-item" style="margin:0;cursor:pointer;">
          <input type="checkbox" data-arc-id="${item.id}" ${checked}>
          <span><strong>${item.ref}</strong> — ${item.desc}</span>
        </label>
      `;
    }).join('');

    pane.innerHTML = `
      <div class="card-head" style="margin-bottom:10px;">
        <div>
          <h3>Comparativo Lado a Lado: Levítico × Malaquias</h3>
          <p class="section-lead">Como as falhas condenadas em Malaquias violavam diretamente as exigências originais de Levítico.</p>
        </div>
      </div>
      <div class="table-wrap" style="margin-bottom:16px;">
        <table>
          <thead>
            <tr>
              <th>Tema</th>
              <th>Exigência em Levítico</th>
              <th>Realidade em Malaquias</th>
            </tr>
          </thead>
          <tbody>${rowsHtml}</tbody>
        </table>
      </div>

      <div class="card-head" style="margin-bottom:8px;">
        <div>
          <h3>Checklist de Leitura Bíblica (ARC)</h3>
          <p class="section-lead">Marque os capítulos essenciais conforme for concluindo a leitura.</p>
        </div>
        <span class="chip ok" id="arcReadChip">${done.length}/${total} (${pct}%)</span>
      </div>
      <div class="progress-track" style="height:7px;margin-bottom:12px;">
        <div class="progress-fill" id="arcReadFill" style="width:${pct}%;"></div>
      </div>
      <div class="grid-2" id="arcChecklistGrid" style="gap:8px;">
        ${checksHtml}
      </div>
      <div class="btn-row" style="margin-top:12px;">
        <button type="button" class="btn btn-sm" id="btnResetArcRead">Limpar leitura</button>
      </div>
    `;

    pane.querySelectorAll('[data-arc-id]').forEach((chk) => {
      chk.addEventListener('change', () => {
        const id = chk.getAttribute('data-arc-id');
        let list = loadRead();
        if (chk.checked && !list.includes(id)) list.push(id);
        if (!chk.checked) list = list.filter((x) => x !== id);
        saveRead(list);

        const newPct = total ? Math.round((list.length / total) * 100) : 0;
        const chip = document.getElementById('arcReadChip');
        const fill = document.getElementById('arcReadFill');
        if (chip) chip.textContent = `${list.length}/${total} (${newPct}%)`;
        if (fill) fill.style.width = `${newPct}%`;
        if (U.haptic) U.haptic(12, true);
      });
    });

    const resetBtn = pane.querySelector('#btnResetArcRead');
    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        saveRead([]);
        renderPane();
        if (U.toast) U.toast('Checklist de leitura limpo.');
      });
    }
  }

  function init() {
    injectSubrailButton();
    ensurePane();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

  global.CONSULTA_RAPIDA = { abrir: renderPane, lidos: loadRead };
})(window);
