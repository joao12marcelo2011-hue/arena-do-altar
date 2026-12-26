/* =====================================================================
 * Arena do Altar v2.9.3 — Módulo Autônomo: Estudos à parte (4 Módulos)
 * Arquivo: ./js/estudos-aparte.js (100% Offline-First, CSP-safe)
 *  - Visual Pro: Hero strip, ícones SVG por lição, contadores de seção
 *    e acentos ouro (Levítico) / teal (Malaquias).
 *  - Auto-injeta/posiciona #atlas-estudos-aparte junto às demais .atlas-pane.
 *  - Sincroniza body.atlas-non-licoes e estado ativo na .subrail.
 *  - Permite substituir os 4 textos via window.ALTAR_ESTUDOS_PARTE
 *    ou D.ESTUDOS_PARTE sem mexer na interface.
 * ===================================================================== */
(function () {
  'use strict';

  const U = window.ALTAR_UTILS || {
    $: (sel, root = document) => root.querySelector(sel),
    $$: (sel, root = document) => Array.from(root.querySelectorAll(sel)),
    escapeHtml: (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    }[c])),
    normalizeText: (s) => String(s ?? '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim(),
    debounce: (fn, ms = 140) => {
      let t;
      return (...args) => { clearTimeout(t); t = setTimeout(() => fn(...args), ms); };
    },
    toast: (msg) => {
      const el = document.querySelector('#toast');
      if (!el) return;
      el.textContent = msg;
      el.classList.add('show');
      setTimeout(() => el.classList.remove('show'), 2200);
    },
    haptic: (pattern) => {
      try { if (navigator.vibrate) navigator.vibrate(pattern); } catch (_) { /* noop */ }
    }
  };
  const D = window.ALTAR_DATA || {};

  const EP_DONE_KEY = 'arena_do_altar_ep_done_v1';
  const ATLAS_ID = 'estudos-aparte';
  const ATLAS_ALT_ID = 'estudos-parte';
  let epFilter = 'all';
  const epOpenSet = new Set();
  let atlasObserver = null;

  const ICONS = {
    hero: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg>',
    L1: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2c.5 4-2 6-2 9a4 4 0 0 0 8 0c0-3-2-5-2-7 3 2.5 5 5.5 5 9a9 9 0 1 1-18 0c0-4.5 3.5-8 9-11z"/></svg>',
    L2: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v18M5 7h14M5 7l-3 7a4 4 0 0 0 6 0L5 7zm14 0l-3 7a4 4 0 0 0 6 0l-3-7z"/></svg>',
    L3: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 10.5L12 3l9 7.5"/><path d="M5 10v10h14V10"/><path d="M9 20v-6h6v6"/></svg>',
    L4: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2v20M5 9h14"/></svg>',
    alert: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 9v4M12 17h.01"/><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/></svg>',
    check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>'
  };

  const BOOK_META = {
    L1: { book: 'Levítico', tone: 'gold' },
    L2: { book: 'Levítico', tone: 'gold' },
    L3: { book: 'Malaquias', tone: 'teal' },
    L4: { book: 'Malaquias', tone: 'teal' }
  };

  const DEFAULT_ESTUDOS_PARTE = [
    {
      id: 'EP01',
      numero: '01',
      lessonId: 'L1',
      ref: 'Lv 27.28-34',
      titulo: 'Aprofundamento L01 — Autoria, Santidade & Alertas',
      resumo: 'Consolida provas bíblicas de autoria mosaica, a progressão Gênesis → Êxodo → Levítico, a divisão entre levitas e sacerdotes e as conferências editoriais da Lição 01.',
      destaque: 'Objetivos × texto: a apostila promete tratar de canonicidade e gênero literário, mas não desenvolve nenhum dos dois.',
      tags: ['Beacon (2006)', 'Vulgata Latina', 'Lv 19.18', 'Lv 4 × Lv 5'],
      secoes: [
        {
          titulo: 'Pontos-chave de prova',
          itens: [
            'Progressão no Pentateuco (Beacon, 2006, p. 254): Gênesis (chamado de Abraão e aliança), Êxodo (libertação, Sinai, leis e Tabernáculo) e Levítico (manual para uma adoração eficaz e aceitável).',
            'Provas da autoria mosaica: 56× “Disse o Senhor a Moisés”; livros do AT (Js, Rs, Ed, Ne, Dn); Jesus orientou o leproso ao sacerdote (Mt 8.1-4; Lv 14.3,10); NT chama de “lei de Moisés” (At 13.39; 15.5; Hb 10.28).',
            '5 esferas da santidade (73× “santo”): Tabernáculo e móveis (Lv 8.10,11), sacerdotes (8.12,13), vestes (16.4,32), ofertas (22.12) e festas (23.2,4), visando Lv 20.26.',
            'Crianças judias × cristãos: primeiro livro estudado pelas crianças judias e um dos últimos pelos cristãos.',
            'Citações no NT: Lv 19.18 (amor ao próximo) em Mc 12.31, Lc 10.27*, Rm 13.9 e Gl 5.14; santidade (Lv 11.44; 20.26) em 1Pe 1.16.',
            'Levitas não sacerdotes: limpeza, organização e arrumação (1Cr 15.2). Arão e filhos: sacerdócio (Êx 28.1-3; Lv 8–10).'
          ]
        },
        {
          titulo: 'Alertas editoriais e fora da apostila',
          itens: [
            'Vulgata Latina: a apostila afirma tradução do grego (via Septuaginta); fora da apostila, o AT da Vulgata foi traduzido principalmente do hebraico.',
            'Lc 10.27: fora da apostila, quem cita Lv 19.18 é um doutor da lei, não Jesus.',
            'Lv 4 × Lv 5 na L01: oferta pelo pecado (Lv 4) trata de pecados sem intenção (restaura comunhão); oferta pela culpa (Lv 5) assegura compensação às partes prejudicadas.',
            'Bibliografia: Beacon (2006, p. 254) é citado no corpo mas falta nas Referências; Elissen aparece com 3 anos (1984 p. 25; 1993 p. 41; 2004 na L03). Outros: Champlin (2001, p. 477 e 479), Moody (sd), Hoff (1995, p. 77).'
          ]
        }
      ]
    },
    {
      id: 'EP02',
      numero: '02',
      lessonId: 'L2',
      ref: 'Lv 9.15.24',
      titulo: 'Aprofundamento L02 — Tipologia, Culto & Divergências',
      resumo: 'Destaca a crítica ao ritualismo, os contrastes entre os títulos e o texto da Lição 02, a tipologia da paz e das aves e a checagem das referências bíblicas.',
      destaque: '“Deus não se agrada de um culto que se impõe pelo ritualismo.” (Reflexão da Lição 02)',
      tags: ['Lv 4 × Lv 5', 'Oferta Pacífica', 'Aves & Novilho', 'Gralhas'],
      secoes: [
        {
          titulo: 'Tipologia e princípios em destaque',
          itens: [
            'Tríplice ação da paz de Cristo (pacífica — shelami / shalom): trouxe a paz (Cl 1.20), anunciou a paz (Ef 2.17) e é a própria paz (Ef 2.14).',
            'Caminho marcado pelo sangue: sem o sangue do holocausto ninguém chegaria ao altar do incenso (Hb 10.22).',
            'Idolatria (item 1.2): colocar qualquer coisa no lugar de Deus ou ao lado dEle (Êx 20.3-6).',
            'Reverência × alegria: reverência não é frieza; caminha com canto e instrumentos dos levitas (1Cr 15.16; 2Cr 5.12-14; Sl 100; 150).',
            'Pobreza de Cristo nas aves (Lv 5.7; 12.8): inocência e pobreza iniciadas no esvaziamento de glória (2Co 8.9; Fp 2.6-8; Jo 17.5; Lc 9.58).'
          ]
        },
        {
          titulo: 'Divergências internas e conferência de refs.',
          itens: [
            'Inversão “restituição” × “substituição”: a lista introdutória da L02 chama Lv 4 de “restituição” e Lv 5 de “substituição”, mas o item 2.4 diz que Lv 4 tipifica substituição e a L01 coloca compensação em Lv 5.',
            'Item 2.5 (“oferta de animais”): referencia Lv 5.14-19 (carneiro), mas descreve novilho (servo paciente e sofredor) e aves (Lv 5.7).',
            'Título × conteúdo (item 1.6): o título diz “A adoração deve ser respeitada”, mas o texto ensina adoração coletiva nas “santas convocações” (Lv 23).',
            'Grafias e passagens: “Lv 9.15.24” (sem hífen), “Lv 22.18-20-25”, “14.7;18”; Am 4.15 não existe (vai ao v. 13); “Jo 1.1-32” parece visar Jo 1.32.'
          ]
        }
      ]
    },
    {
      id: 'EP03',
      numero: '03',
      lessonId: 'L3',
      ref: 'Ml 1.1; 2.10-16',
      titulo: 'Aprofundamento L03 — Malaquias, Cronologia & Família',
      resumo: 'Reúne a estrutura das 6 perguntas retóricas, as pistas cronológicas pós-exílicas, o impacto da retenção dos dízimos, o divórcio (porneia) e as divergências de datas.',
      destaque: '“É da vontade expressa de Deus que levemos a sério o nosso relacionamento com Ele, com a família e com a sociedade.” (Reflexão da Lição 03)',
      tags: ['6 perguntas', 'Neemias 432 × 433', 'Porneia', 'Ml 3.10-12'],
      secoes: [
        {
          titulo: 'Estrutura, história e família',
          itens: [
            '6 perguntas retóricas (“vós dizeis” / “perguntais”): Ml 1.2,6; 2.14,17; 3.7,13 (duas em cada capítulo).',
            'Ausências que datam o livro: não cita os muros, a construção da Casa de Deus, Esdras nem Neemias — indicando Templo pronto, ao menos um século após o retorno (Mears, 1997, p. 295).',
            'Efeito da falta de dízimos em Judá (Elissen, 2004, p. 344): colheitas fracassaram e, sem sustento, os sacerdotes trataram o Templo com descuido e indiferença.',
            'Cronologia base: 537 (Zorobabel) → 516 (Templo) → 465–425 (Artaxerxes I) → 457 (Esdras) → 444 a.C. (muros e governo de Neemias).',
            'Nomes: Malakhyah (“mensageiro de Jeová”), Maleachy (“meu mensageiro”) e massa (“peso, sentença pesada, oráculo”).',
            'Matrimônio e dízimos: Mt 19.6 (“ajuntou; separe”); exceção porneia (Mt 5.32; 19.9), com preferência divina pelo perdão e restauração (Ml 2.16); 3 promessas em Ml 3.10-12 (multiplicação, proteção e prosperidade material).'
          ]
        },
        {
          titulo: 'Alertas de banca da Lição 03',
          itens: [
            'Datas de Neemias: o item 2.1 cita volta à Pérsia em 432 a.C. (Ne 5.14), enquanto o item 1.3 situa sua ausência em 433–425 a.C. (Ne 13.6,7).',
            'Texto base: inclui Ml 2.10-16, mas a apostila não explica essa passagem versículo a versículo — leia diretamente na Bíblia (ARC).',
            'Bibliografia: Moody (p. 26 — Sufa de Zebulom / Grande Sinagoga) falta nas Referências da L03; Garner e Adeyemo constam nas Referências sem citação no texto.'
          ]
        }
      ]
    },
    {
      id: 'EP04',
      numero: '04',
      lessonId: 'L4',
      ref: 'Ml 3.10-11',
      titulo: 'Aprofundamento L04 — Adoração Verdadeira & Referências',
      resumo: 'Sintetiza os 3 erros no altar, o cansaço espiritual, as 2 verdades de Lopes (2026), as 4 características da verdadeira adoração e as trocas de referência.',
      destaque: '“Devemos adorar a Deus ‘em espírito e em verdade’, a partir de um ‘culto racional’.” (Reflexão da Lição 04)',
      tags: ['3 erros', '4 marcas', 'Cl 3.17*', 'Bruce p. 2026'],
      secoes: [
        {
          titulo: 'Diagnóstico e marcas da adoração',
          itens: [
            '3 erros ao sacrificar (Ml 1.6-7; Aplicação Pessoal, 2007, p. 1201): (1) conveniência (mesquinhez), (2) negligência (modo de ofertar) e (3) completa desobediência (à própria maneira).',
            'Cansaço espiritual (Ml 1.12-13; p. 1202): sacerdotes diziam “Que canseira!” / “Que tédio!”, achando a adoração “muito enfadonha”.',
            '2 verdades (Lopes, 2026): 1ª) a vida do adorador vem antes da oferta (Ageu e Zacarias; pão imundo; Ml 1.10); 2ª) o culto “é bíblico ou é anátema” (sem fogo estranho ou menos que o melhor).',
            '4 características: Sincera (Sl 103.1-2; Jo 4.23), Teocêntrica (sem espelho; prostração reverente), Cristocêntrica (Jesus no centro; Rm 11.33-36; Ap 4–5; 7) e Ultracircunstancial (Sl 57.7; Hc 3.17,18; At 16.25; Fp 4.12,13).'
          ]
        },
        {
          titulo: 'Alertas de texto e conferência bibliográfica',
          itens: [
            'Deslocamento de texto base: a lição lista Ml 3.10-11 (dízimos), mas o desenvolvimento foca em Ml 1.6-14.',
            'Fp 3.17 × Cl 3.17: fora da apostila, fazer tudo em nome de Cristo corresponde a Colossenses 3.17 (Cl 3.17).',
            'At 10.45 × At 10.25: fora da apostila, At 10.45 não trata de prostração (provável At 10.25).',
            'Bruce, 2010, p. 2026: não é gralha — 2010 é o ano da obra e 2026 é o número da página.',
            'Referências finais da L04: Aplicação Pessoal (2007) e Hernandes Dias Lopes (2026) aparecem no corpo, mas faltam nas Referências.'
          ]
        }
      ]
    }
  ];

  function isEpId(id) {
    return id === ATLAS_ID || id === ATLAS_ALT_ID;
  }

  function getEpPane() {
    return U.$(`#atlas-${ATLAS_ID}`) || U.$(`#atlas-${ATLAS_ALT_ID}`);
  }

  function getEpSubrailBtn() {
    return U.$(`#tab-estudo .subrail [data-atlas="${ATLAS_ID}"], #tab-estudo .subrail [data-atlas="${ATLAS_ALT_ID}"]`);
  }

  function getList() {
    if (Array.isArray(D.ESTUDOS_PARTE) && D.ESTUDOS_PARTE.length) return D.ESTUDOS_PARTE;
    if (Array.isArray(window.ALTAR_ESTUDOS_PARTE) && window.ALTAR_ESTUDOS_PARTE.length) return window.ALTAR_ESTUDOS_PARTE;
    return DEFAULT_ESTUDOS_PARTE;
  }

  function loadDone() {
    try {
      const raw = JSON.parse(localStorage.getItem(EP_DONE_KEY) || '[]');
      return Array.isArray(raw) ? raw.map(String) : [];
    } catch (_) {
      return [];
    }
  }

  function saveDone(list) {
    try { localStorage.setItem(EP_DONE_KEY, JSON.stringify(list)); } catch (_) { /* noop */ }
  }

  function toggleDone(id) {
    const done = new Set(loadDone());
    if (done.has(id)) {
      done.delete(id);
      U.toast('Módulo desmarcado.');
    } else {
      done.add(id);
      U.toast('Módulo concluído!');
      U.haptic?.([15, 25, 15], true);
    }
    const arr = Array.from(done);
    saveDone(arr);
    render();
    try {
      const all = getList();
      const doneCount = all.filter((m) => done.has(m.id)).length;
      window.dispatchEvent(new CustomEvent('altar:estudos-aparte-change', {
        detail: { id, doneCount, total: all.length }
      }));
    } catch (_) { /* noop */ }
  }

  async function copySummary(mod) {
    const lines = [
      `Estudos à parte — Módulo ${mod.numero} (${mod.ref}): ${mod.titulo}`,
      mod.resumo,
      '',
      `Destaque: ${mod.destaque}`,
      ...(mod.secoes || []).flatMap((s) => ['', `${s.titulo}:`, ...(s.itens || []).map((it) => `• ${it}`)])
    ];
    const txt = lines.join('\n');
    try {
      await navigator.clipboard.writeText(txt);
      U.toast('Resumo do módulo copiado!');
    } catch (_) {
      window.prompt('Copie o resumo abaixo:', txt);
    }
  }

  function getActiveAtlasId() {
    const panes = U.$$('#tab-estudo .atlas-pane');
    const visible = panes.find((p) => !p.classList.contains('hidden'));
    if (visible && visible.id && visible.id.startsWith('atlas-')) {
      return visible.id.slice('atlas-'.length);
    }
    const activeBtn = U.$('#tab-estudo .subrail [data-atlas].active');
    return activeBtn ? activeBtn.dataset.atlas : 'licoes';
  }

  function syncBodyAtlasState() {
    const panes = U.$$('#tab-estudo .atlas-pane');
    if (!panes.length) return;
    const activeId = getActiveAtlasId();
    const isEp = isEpId(activeId);
    const nonLicoes = activeId !== 'licoes';

    if (document.body.classList.contains('atlas-non-licoes') !== nonLicoes) {
      document.body.classList.toggle('atlas-non-licoes', nonLicoes);
    }

    U.$$('#tab-estudo .subrail [data-atlas]').forEach((b) => {
      const bId = b.dataset.atlas;
      const isTarget = isEp ? isEpId(bId) : bId === activeId;
      if (b.classList.contains('active') !== isTarget) {
        b.classList.toggle('active', isTarget);
      }
      if (b.hasAttribute('aria-selected')) {
        b.setAttribute('aria-selected', isTarget ? 'true' : 'false');
      }
    });
  }

  function openPane() {
    const epPane = getEpPane();
    U.$$('#tab-estudo .atlas-pane').forEach((p) => {
      p.classList.toggle('hidden', p !== epPane);
    });
    U.$$('#tab-estudo .subrail [data-atlas]').forEach((b) => {
      const active = isEpId(b.dataset.atlas);
      b.classList.toggle('active', active);
      if (b.hasAttribute('aria-selected')) {
        b.setAttribute('aria-selected', active ? 'true' : 'false');
      }
    });
    document.body.classList.add('atlas-non-licoes');
    try {
      window.dispatchEvent(new CustomEvent('altar:atlas-change', {
        detail: { id: ATLAS_ID }
      }));
    } catch (_) { /* noop */ }
  }

  function findModulesHost(subrail) {
    const otherPane = U.$$('#tab-estudo .atlas-pane').find(
      (p) => p.id !== `atlas-${ATLAS_ID}` && p.id !== `atlas-${ATLAS_ALT_ID}`
    );
    if (otherPane && otherPane.parentElement) return otherPane.parentElement;
    return subrail.closest('.card') || U.$('#tab-estudo .card');
  }

  function placePaneInHost(host, pane) {
    const siblingPanes = U.$$('.atlas-pane', host).filter((p) => p !== pane && p.parentElement === host);
    const lastSibling = siblingPanes[siblingPanes.length - 1];
    if (lastSibling) lastSibling.insertAdjacentElement('afterend', pane);
    else host.appendChild(pane);
  }

  function getPaneMarkup() {
    return `
      <div class="atlas-hero-strip ep-hero-strip">
        <div class="atlas-hero-icon" aria-hidden="true">${ICONS.hero}</div>
        <div class="atlas-hero-text">
          <strong>Estudos à parte — 4 Módulos Complementares</strong>
          <span>Aprofundamento, alertas editoriais e conferências bíblicas (Lições 01–04)</span>
        </div>
        <span class="chip teal" id="epDoneChip">0/4 concluídos</span>
      </div>

      <div class="ep-progress-box">
        <div class="ep-progress-head">
          <strong id="epProgressLabel">Progresso nos estudos à parte</strong>
          <span id="epProgressPct">0%</span>
        </div>
        <div class="progress-track" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0" id="epProgressWrap">
          <div class="progress-fill" id="epProgressBar"></div>
        </div>
      </div>

      <div class="ep-toolbar">
        <div class="search-row ep-search-row">
          <label for="epSearchInput" class="sr-only">Buscar nos estudos à parte</label>
          <input type="search" id="epSearchInput" placeholder="Buscar nos 4 módulos: Beacon, Vulgata, restituição, Neemias, Cl 3.17, Bruce…" autocomplete="off">
        </div>
        <div class="ep-filters" role="group" aria-label="Filtrar módulos">
          <button type="button" class="seg-btn active" data-ep-filter="all">Todos (4)</button>
          <button type="button" class="seg-btn" data-ep-filter="L1">Mód. 01 • L01</button>
          <button type="button" class="seg-btn" data-ep-filter="L2">Mód. 02 • L02</button>
          <button type="button" class="seg-btn" data-ep-filter="L3">Mód. 03 • L03</button>
          <button type="button" class="seg-btn" data-ep-filter="L4">Mód. 04 • L04</button>
          <button type="button" class="seg-btn" data-ep-filter="pending">Só pendentes</button>
        </div>
      </div>

      <div class="ep-grid" id="estudosParteGrid"></div>
    `;
  }

  function ensureDom() {
    const subrail = U.$('#tab-estudo .subrail');
    if (!subrail) return false;
    const host = findModulesHost(subrail);
    if (!host) return false;

    const midiaBtn = U.$('.subrail [data-atlas="midia"]');
    if (!getEpSubrailBtn()) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'seg-btn';
      btn.dataset.atlas = ATLAS_ID;
      btn.textContent = 'Estudos à parte';
      if (midiaBtn?.hasAttribute('role')) btn.setAttribute('role', midiaBtn.getAttribute('role'));
      if (subrail.getAttribute('role') === 'tablist' && !btn.hasAttribute('role')) btn.setAttribute('role', 'tab');
      if (btn.getAttribute('role') === 'tab') {
        btn.setAttribute('aria-selected', 'false');
        btn.setAttribute('aria-controls', `atlas-${ATLAS_ID}`);
      }
      if (midiaBtn && midiaBtn.nextSibling) subrail.insertBefore(btn, midiaBtn.nextSibling);
      else subrail.appendChild(btn);
    }

    let pane = getEpPane();
    if (!pane) {
      pane = document.createElement('div');
      pane.id = `atlas-${ATLAS_ID}`;
      pane.className = 'atlas-pane hidden';
      pane.innerHTML = getPaneMarkup();
      placePaneInHost(host, pane);
    } else {
      if (pane.parentElement !== host) placePaneInHost(host, pane);
      if (!U.$('#estudosParteGrid', pane)) pane.innerHTML = getPaneMarkup();
    }

    if (subrail.dataset.epBound !== '1') {
      subrail.dataset.epBound = '1';
      subrail.addEventListener('click', (e) => {
        const clicked = e.target.closest?.('[data-atlas]');
        if (!clicked) return;
        const id = clicked.dataset.atlas || '';
        if (isEpId(id)) {
          openPane();
          return;
        }
        const epPane = getEpPane();
        if (epPane) epPane.classList.add('hidden');
        const epBtn = getEpSubrailBtn();
        if (epBtn) {
          epBtn.classList.remove('active');
          if (epBtn.hasAttribute('aria-selected')) epBtn.setAttribute('aria-selected', 'false');
        }
        queueMicrotask(syncBodyAtlasState);
      });
    }

    observeAtlasPanes();
    syncBodyAtlasState();
    return true;
  }

  function observeAtlasPanes() {
    if (atlasObserver || typeof MutationObserver === 'undefined') return;
    const panes = U.$$('#tab-estudo .atlas-pane');
    if (!panes.length) return;
    atlasObserver = new MutationObserver((records) => {
      const epPane = getEpPane();
      if (epPane) {
        const otherShown = records.some((r) => {
          const el = r.target;
          return el !== epPane && el.classList && el.classList.contains('atlas-pane') && !el.classList.contains('hidden');
        });
        if (otherShown && !epPane.classList.contains('hidden')) {
          epPane.classList.add('hidden');
        }
      }
      syncBodyAtlasState();
    });
    panes.forEach((p) => {
      atlasObserver.observe(p, { attributes: true, attributeFilter: ['class'] });
    });
  }

  function render() {
    const grid = U.$('#estudosParteGrid');
    if (!grid) return;

    const allMods = getList();
    const doneSet = new Set(loadDone());
    const doneCount = allMods.filter((m) => doneSet.has(m.id)).length;
    const pct = allMods.length ? Math.round((doneCount / allMods.length) * 100) : 0;

    const chip = U.$('#epDoneChip');
    if (chip) {
      chip.textContent = `${doneCount}/${allMods.length} concluído${doneCount === 1 ? '' : 's'}`;
      chip.className = `chip ${doneCount === allMods.length && allMods.length > 0 ? 'ok' : 'teal'}`;
    }
    if (U.$('#epProgressPct')) U.$('#epProgressPct').textContent = `${pct}%`;
    if (U.$('#epProgressBar')) U.$('#epProgressBar').style.width = `${pct}%`;
    if (U.$('#epProgressWrap')) U.$('#epProgressWrap').setAttribute('aria-valuenow', String(pct));

    U.$$('[data-ep-filter]').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.epFilter === epFilter);
    });

    const q = U.normalizeText(U.$('#epSearchInput')?.value || '');
    const items = allMods.filter((m) => {
      if (epFilter === 'pending' && doneSet.has(m.id)) return false;
      if (epFilter !== 'all' && epFilter !== 'pending' && m.lessonId !== epFilter) return false;
      if (!q) return true;
      const hay = U.normalizeText([
        m.numero, m.ref, m.titulo, m.resumo, m.destaque,
        ...(m.tags || []),
        ...(m.secoes || []).flatMap((s) => [s.titulo, ...(s.itens || [])])
      ].join(' '));
      return hay.includes(q);
    });

    if (!items.length) {
      grid.innerHTML = `<div class="study-block ep-empty"><p class="muted">${epFilter === 'pending' && doneCount === allMods.length ? 'Todos os 4 módulos foram concluídos! Parabéns!' : 'Nenhum módulo encontrado para este filtro.'}</p></div>`;
      return;
    }

    grid.innerHTML = items.map((m) => {
      const isDone = doneSet.has(m.id);
      const isOpen = epOpenSet.has(m.id);
      const meta = BOOK_META[m.lessonId] || { book: 'Estudo', tone: 'gold' };
      const modIcon = isDone ? ICONS.check : (ICONS[m.lessonId] || ICONS.hero);
      const totalItems = (m.secoes || []).reduce((acc, s) => acc + (s.itens?.length || 0), 0);

      return `
        <article class="ep-card ep-pro-card ep-tone-${meta.tone}${isDone ? ' is-done' : ''}" data-ep-card="${U.escapeHtml(m.id)}">
          <div class="ep-card-top">
            <div class="ep-icon-box" aria-hidden="true">${modIcon}</div>
            <div class="ep-card-top-meta">
              <div class="ep-card-head">
                <span class="mod-num-pill${meta.tone === 'teal' ? ' teal' : ''}">Módulo ${U.escapeHtml(m.numero)} · ${U.escapeHtml(meta.book)}</span>
                <span class="chip ${isDone ? 'ok' : 'teal'}">${isDone ? '✓ Concluído' : U.escapeHtml(m.ref)}</span>
              </div>
              <h4 class="ep-title">${U.escapeHtml(m.titulo)}</h4>
            </div>
          </div>

          <p class="ep-summary">${U.escapeHtml(m.resumo)}</p>

          <div class="ep-callout ep-pro-callout">
            <span class="ep-callout-icon" aria-hidden="true">${ICONS.alert}</span>
            <span><strong>Atenção:</strong> ${U.escapeHtml(m.destaque)}</span>
          </div>

          <div class="ep-tags">
            ${(m.tags || []).map((t) => `<span class="ep-tag ep-pro-tag">${U.escapeHtml(t)}</span>`).join('')}
          </div>

          <details class="ep-details ep-pro-details" data-ep-details="${U.escapeHtml(m.id)}"${isOpen ? ' open' : ''}>
            <summary>
              <span>Ver conteúdo completo do módulo</span>
              <span class="ep-count-badge">${totalItems} itens</span>
            </summary>
            <div class="ep-details-body">
              ${(m.secoes || []).map((sec, idx) => `
                <div class="ep-section ep-pro-section${idx === 1 ? ' is-alert' : ''}">
                  <div class="ep-section-head">
                    <h4>${U.escapeHtml(sec.titulo)}</h4>
                    <span class="ep-sec-count">${(sec.itens || []).length}</span>
                  </div>
                  <ul class="ep-list ep-pro-list">
                    ${(sec.itens || []).map((it) => `<li>${U.escapeHtml(it)}</li>`).join('')}
                  </ul>
                </div>
              `).join('')}
            </div>
          </details>

          <div class="ep-actions">
            <button type="button" class="btn btn-sm ${isDone ? 'btn-ok' : 'btn-primary'}" data-ep-done="${U.escapeHtml(m.id)}">${isDone ? '✓ Estudado' : 'Marcar concluído'}</button>
            <button type="button" class="btn btn-sm" data-ep-open-lesson="${U.escapeHtml(m.lessonId)}">Abrir ${U.escapeHtml(m.lessonId)}</button>
            <button type="button" class="btn btn-sm btn-teal" data-ep-quiz="${U.escapeHtml(m.lessonId)}">Quiz</button>
            <button type="button" class="btn btn-sm" data-ep-copy="${U.escapeHtml(m.id)}">Copiar</button>
          </div>
        </article>
      `;
    }).join('');

    U.$$('[data-ep-details]', grid).forEach((det) => {
      det.addEventListener('toggle', () => {
        const id = det.dataset.epDetails;
        if (det.open) epOpenSet.add(id);
        else epOpenSet.delete(id);
      });
    });

    U.$$('[data-ep-done]', grid).forEach((btn) => {
      btn.addEventListener('click', () => toggleDone(btn.dataset.epDone));
    });

    U.$$('[data-ep-open-lesson]', grid).forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.dataset.epOpenLesson;
        U.$$('#chaptersGrid [data-open-lesson]').find((el) => el.dataset.openLesson === id)?.click();
      });
    });

    U.$$('[data-ep-quiz]', grid).forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.dataset.epQuiz;
        U.$$('#chaptersGrid [data-quiz-lesson]').find((el) => el.dataset.quizLesson === id)?.click();
      });
    });

    U.$$('[data-ep-copy]', grid).forEach((btn) => {
      btn.addEventListener('click', () => {
        const mod = allMods.find((x) => x.id === btn.dataset.epCopy);
        if (mod) copySummary(mod);
      });
    });
  }

  function bindToolbar() {
    const pane = getEpPane();
    if (!pane || pane.dataset.epToolbarBound === '1') return;
    pane.dataset.epToolbarBound = '1';
    U.$('#epSearchInput')?.addEventListener('input', U.debounce(render, 140));
    U.$$('[data-ep-filter]').forEach((btn) => {
      btn.addEventListener('click', () => {
        epFilter = btn.dataset.epFilter || 'all';
        render();
      });
    });
  }

  function init() {
    if (!ensureDom()) return;
    bindToolbar();
    render();
    window.ALTAR_ESTUDOS_APARTE = {
      render,
      open: openPane,
      getList,
      syncBodyState: syncBodyAtlasState
    };
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
