/* =====================================================================
 * Arena do Altar — Mini-treino "Alertas de Banca" (Revisão Pré-Prova)
 * ===================================================================== */
(function () {
  'use strict';

  const ALERTAS = [
    {
      id: 'lv-9-15-24',
      tema: 'Referência Cruzada · Levítico',
      pergunta: 'Qual é o alerta de banca sobre a sequência Lv 9.15.24?',
      opcoes: [
        'Confundir a oferta pelo pecado com a manifestação da glória e fogo do Senhor no v. 24',
        'Achar que o fogo do v. 24 pertence ao episódio de Nadabe e Abiú (Lv 10)',
        'Trocar a autoria de Moisés por Arão na inauguração do Tabernáculo'
      ],
      correta: 0,
      nota: 'Atenção à leitura precisa da referência: em Lv 9.15 ocorre a oferta pelo pecado, e em Lv 9.24 sai fogo de diante do Senhor consumindo o holocausto (não confunda com o fogo estranho de Lv 10).'
    },
    {
      id: 'licao-02-apelidos',
      tema: 'Pegadinha · Lição 02',
      pergunta: 'O que a banca costuma trocar nos apelidos/termos da Lição 02?',
      opcoes: [
        'Inverter os rótulos/apelidos entre as ofertas e termos originais hebraicos',
        'Remover completamente o livro de Malaquias da apostila',
        'Atribuir o holocausto apenas ao período pós-exílico'
      ],
      correta: 0,
      nota: 'Revise sempre cada termo hebraico junto ao seu título em português para não cair na troca de apelidos dentro da Lição 02.'
    },
    {
      id: 'bruce-2010',
      tema: 'Citação · Autor & Ano',
      pergunta: 'Qual erro de referência pode aparecer em questão envolvendo Bruce, 2010?',
      opcoes: [
        'Trocar o ano/página da edição citada na apostila (ex.: confundir paginação)',
        'Negar que Bruce seja uma referência bibliográfica da apostila',
        'Atribuir a citação ao Antigo Testamento diretamente'
      ],
      correta: 0,
      nota: 'Em questões literais de banca, confira exatamente autor, ano (2010) e paginação citada na apostila (ex.: p. 2026 se houver erro de digitação/impressão na fonte).'
    }
  ];

  let idx = 0;
  let acertos = 0;
  let travado = false;

  function render() {
    const root = document.getElementById('alertasTreinoMount');
    if (!root) return;

    if (idx >= ALERTAS.length) {
      root.innerHTML =
        `<div class="card" style="padding:16px;text-align:center;">` +
          `<h3 style="margin:0 0 8px;">Mini-treino concluído! 🎯</h3>` +
          `<p style="margin:0 0 12px;">Você acertou <strong>${acertos}/${ALERTAS.length}</strong> alertas de banca.</p>` +
          `<button type="button" class="btn btn-primary btn-sm" id="btnAlertaRestart">Refazer mini-treino</button>` +
        `</div>`;
      root.querySelector('#btnAlertaRestart').addEventListener('click', () => {
        idx = 0;
        acertos = 0;
        travado = false;
        render();
      });
      return;
    }

    const q = ALERTAS[idx];
    const optsHtml = q.opcoes
      .map(
        (opt, i) =>
          `<button type="button" class="btn btn-sm" data-alerta-opt="${i}" ` +
          `style="width:100%;text-align:left;justify-content:flex-start;margin-bottom:8px;padding:10px 12px;white-space:normal;">` +
          `${opt}</button>`
      )
      .join('');

    root.innerHTML =
      `<div class="card" style="padding:16px;">` +
        `<div style="display:flex;justify-content:space-between;font-size:0.75rem;opacity:0.75;margin-bottom:6px;">` +
          `<span>⚠️ ${q.tema}</span><span>${idx + 1} / ${ALERTAS.length}</span>` +
        `</div>` +
        `<h4 style="margin:0 0 12px;font-size:0.98rem;">${q.pergunta}</h4>` +
        `<div>${optsHtml}</div>` +
        `<div id="alertaFeedback" style="margin-top:8px;font-size:0.84rem;"></div>` +
      `</div>`;

    root.querySelectorAll('[data-alerta-opt]').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (travado) return;
        travado = true;
        const choice = Number(btn.getAttribute('data-alerta-opt'));
        const ok = choice === q.correta;
        if (ok) acertos += 1;

        btn.style.borderColor = ok ? '#10b981' : '#ef4444';
        const fb = root.querySelector('#alertaFeedback');
        fb.innerHTML =
          `<p style="margin:0 0 10px;"><strong>${ok ? '✅ Correto!' : '❌ Atenção!'}</strong> ${q.nota}</p>` +
          `<button type="button" class="btn btn-primary btn-sm" id="btnAlertaNext">` +
            `${idx + 1 < ALERTAS.length ? 'Próximo alerta →' : 'Ver resultado'}` +
          `</button>`;

        fb.querySelector('#btnAlertaNext').addEventListener('click', () => {
          idx += 1;
          travado = false;
          render();
        });
      });
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', render);
  } else {
    render();
  }
})();
