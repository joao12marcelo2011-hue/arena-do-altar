/* =====================================================================
 * Arena do Altar v2.4 — Controlador Principal (100% Offline-First)
 *  - Riscar / eliminar alternativas (× / desfazer) no Quiz e Simulado
 *  - Cronômetro por questão no Quiz
 *  - Botão "Explicar na IA" (copia prompt pronto p/ ChatGPT/Gemini)
 *  - Erros recuperados ("Volta por cima") persistido em state
 *  - Tema unificado (dark, light, emerald, oled) via window.ALTAR_THEME
 *  - Ponte window.ALTAR_APP p/ extras-v23.js
 *  - Sub-aba Estudos à parte (4 módulos complementares offline)
 * ===================================================================== */
(function () {
  'use strict';

  const U = window.ALTAR_UTILS;
  const D = window.ALTAR_DATA;
  const S = window.ALTAR_STORAGE;
  const A = window.ALTAR_AUTH;

  const THEME_KEY = 'arena_do_altar_theme_v1';
  const THEMES = [
    {
      id: 'dark', label: 'Safira', full: 'Safira & Ouro', meta: '#080E1B',
      icon: '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>'
    },
    {
      id: 'light', label: 'Pergaminho', full: 'Pergaminho Claro', meta: '#F5EFE3',
      icon: '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/></svg>'
    },
    {
      id: 'emerald', label: 'Esmeralda', full: 'Esmeralda & Ouro', meta: '#07120F',
      icon: '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z"/><path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"/></svg>'
    },
    {
      id: 'oled', label: 'Ônix', full: 'Ônix OLED', meta: '#000000',
      icon: '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M12 3v18a9 9 0 0 0 0-18Z" fill="currentColor" stroke="none"/></svg>'
    }
  ];

  let state = S.load();
  let storageWarned = false;

  // Quiz state
  let currentQuizMode = 'mc';
  let mcQueue = [];
  let mcIdx = 0;
  let mcAnsweredMap = {};
  let mcOptionOrder = {};
  let mcPendingMS = new Set();
  let mcEliminated = {}; // { [qid]: Set<origIdx> }
  let practiceErrorsOnly = false;
  let trapOnly = false;

  // Per-question timer state
  let qTimerId = null;
  let qTimerQid = null;
  let qElapsedSec = 0;

  // Short answer state
  let shortQueue = [];
  let shortIdx = 0;
  let shortAnsweredSet = new Set();
  let shortRevealedSet = new Set();
  let shortAttempts = {};

  // Flashcards state
  let fcSource = 'fast';
  let fcQueue = [];
  let fcIdx = 0;
  let fcResetRaf1 = null;
  let fcResetRaf2 = null;

  // Pairs game state
  let pairRound = 0;
  let pairSelLeft = null;
  let pairSelRight = null;
  let pairMatched = new Set();
  let pairMistakes = 0;
  let pairElapsed = 0;
  let pairTimerId = null;

  // Chrono game state
  let chronoRound = 0;
  let chronoOrder = [];

  // Exam state
  let examLen = 10;
  let exam = null;
  let examEliminated = {}; // { [qid]: Set<origIdx> }
  let examTimerId = null;
  let lastExamResult = null;
  let gabFilter = 'all';

  // Free timer state
  let freePresetSec = 3600;
  let freeRemainSec = 3600;
  let freeTimerId = null;
  let freeRunning = false;

  // Confirm modal state
  let confirmResolver = null;

  // PWA state
  let deferredInstallPrompt = null;
  let swRegistration = null;

  // ==================== ESTUDOS À PARTE (4 MÓDULOS) ====================
  const EP_DONE_KEY = 'arena_do_altar_ep_done_v1';
  let epFilter = 'all';
  const epOpenSet = new Set();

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

  function getEstudosParteList() {
    if (Array.isArray(D.ESTUDOS_PARTE) && D.ESTUDOS_PARTE.length) return D.ESTUDOS_PARTE;
    if (Array.isArray(window.ALTAR_ESTUDOS_PARTE) && window.ALTAR_ESTUDOS_PARTE.length) return window.ALTAR_ESTUDOS_PARTE;
    return DEFAULT_ESTUDOS_PARTE;
  }

  function loadEpDone() {
    try {
      const raw = JSON.parse(localStorage.getItem(EP_DONE_KEY) || '[]');
      return Array.isArray(raw) ? raw.map(String) : [];
    } catch (_) {
      return [];
    }
  }

  function saveEpDone(list) {
    try { localStorage.setItem(EP_DONE_KEY, JSON.stringify(list)); } catch (_) { /* noop */ }
  }

  function toggleEpDone(id) {
    const done = new Set(loadEpDone());
    if (done.has(id)) {
      done.delete(id);
      U.toast('Módulo desmarcado.');
    } else {
      done.add(id);
      U.toast('Módulo concluído!');
      U.haptic([15, 25, 15], state.prefs.vibrate);
    }
    saveEpDone(Array.from(done));
    renderEstudosParte();
  }

  async function copyEpSummary(mod) {
    const lines = [
      `Estudos à parte — Módulo ${mod.numero} (${mod.ref}): ${mod.titulo}`,
      mod.resumo,
      '',
      `Destaque: ${mod.destaque}`,
      ...mod.secoes.flatMap((s) => ['', `${s.titulo}:`, ...s.itens.map((it) => `• ${it}`)])
    ];
    const txt = lines.join('\n');
    try {
      await navigator.clipboard.writeText(txt);
      U.toast('Resumo do módulo copiado!');
    } catch (_) {
      window.prompt('Copie o resumo abaixo:', txt);
    }
  }

  function renderEstudosParte() {
    const grid = U.$('#estudosParteGrid');
    if (!grid) return;

    const allMods = getEstudosParteList();
    const doneIds = loadEpDone();
    const doneSet = new Set(doneIds);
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
      return `
        <article class="ep-card${isDone ? ' is-done' : ''}" data-ep-card="${U.escapeHtml(m.id)}">
          <div class="ep-card-head">
            <span class="chip ${isDone ? 'ok' : 'gold'}">Módulo ${U.escapeHtml(m.numero)} • ${U.escapeHtml(m.lessonId)}</span>
            <span class="chip teal">${U.escapeHtml(m.ref)}</span>
          </div>
          <h4 class="ep-title">${U.escapeHtml(m.titulo)}</h4>
          <p class="ep-summary">${U.escapeHtml(m.resumo)}</p>
          <p class="ep-callout">${U.escapeHtml(m.destaque)}</p>
          ${Array.isArray(m.tags) && m.tags.length ? `<div class="ep-tags">${m.tags.map((t) => `<span class="ep-tag">${U.escapeHtml(t)}</span>`).join('')}</div>` : ''}
          <details class="ep-details" data-ep-details="${U.escapeHtml(m.id)}"${isOpen ? ' open' : ''}>
            <summary>Ver aprofundamento e alertas (${(m.secoes || []).reduce((acc, s) => acc + (s.itens?.length || 0), 0)} itens)</summary>
            <div class="ep-details-body">
              ${(m.secoes || []).map((s) => `
                <div class="ep-section">
                  <h4>${U.escapeHtml(s.titulo)}</h4>
                  <ul class="ep-list">${(s.itens || []).map((it) => `<li>${U.escapeHtml(it)}</li>`).join('')}</ul>
                </div>
              `).join('')}
            </div>
          </details>
          <div class="ep-actions">
            <button type="button" class="btn btn-sm ${isDone ? 'btn-ok' : 'btn-primary'}" data-ep-done="${U.escapeHtml(m.id)}">${isDone ? '✓ Concluído' : 'Marcar concluído'}</button>
            <button type="button" class="btn btn-sm" data-ep-copy="${U.escapeHtml(m.id)}">Copiar resumo</button>
            <button type="button" class="btn btn-sm btn-teal" data-ep-quiz="${U.escapeHtml(m.lessonId)}">Quiz ${U.escapeHtml(m.numero)}</button>
            <button type="button" class="btn btn-sm" data-ep-lesson="${U.escapeHtml(m.lessonId)}">Abrir lição</button>
          </div>
        </article>
      `;
    }).join('');
  }

  function getValidTheme(raw) {
    return THEMES.some((t) => t.id === raw) ? raw : 'dark';
  }

  function syncInitialTheme() {
    let saved = null;
    try { saved = localStorage.getItem(THEME_KEY); } catch (_) { /* noop */ }
    if (saved && THEMES.some((t) => t.id === saved)) {
      state.prefs.theme = saved;
    } else {
      state.prefs.theme = getValidTheme(state.prefs.theme);
      try { localStorage.setItem(THEME_KEY, state.prefs.theme); } catch (_) { /* noop */ }
    }
  }

  function setTheme(themeId, persistSave = true, showFeedback = false) {
    const id = getValidTheme(themeId);
    state.prefs.theme = id;
    if (persistSave) {
      try { localStorage.setItem(THEME_KEY, id); } catch (_) { /* noop */ }
      safeSave();
    }
    applyPrefs();
    if (showFeedback) {
      const t = THEMES.find((x) => x.id === id);
      if (t) U.toast(`Tema: ${t.label}`);
    }
  }

  function cycleTheme() {
    const cur = getValidTheme(state.prefs.theme);
    const idx = THEMES.findIndex((t) => t.id === cur);
    const next = THEMES[(idx + 1) % THEMES.length];
    setTheme(next.id, true, true);
  }

  window.ALTAR_THEME = {
    get: () => getValidTheme(state.prefs.theme),
    set: (id, feedback = false) => setTheme(id, true, feedback),
    cycle: cycleTheme
  };

  // ==================== HELPERS DE IA & CRONÔMETRO POR QUESTÃO ====================
  function buildAiPrompt(qObj, selectedOrigIndices) {
    const letters = ['A', 'B', 'C', 'D', 'E'];
    const les = D.LESSONS.find((l) => l.id === qObj.ch);
    const lesLabel = les ? `Lição ${les.numero} (${les.livro} - ${les.titulo})` : qObj.ch;
    const optsTxt = (qObj.opts || []).map((opt, i) => {
      const lbl = qObj.type === 'VF' ? (i === 0 ? 'V' : 'F') : (letters[i] || String(i + 1));
      return `${lbl}) ${opt}`;
    }).join('\n');
    const pickedTxt = (selectedOrigIndices || []).map((i) => qObj.opts[i]).filter(Boolean).join(' / ') || 'nenhuma';
    const ansTxt = (qObj.ans || []).map((i) => qObj.opts[i]).filter(Boolean).join(' / ');
    return [
      `Estou estudando ${lesLabel} para o Vestibular Bíblico 2027 (IEADPE).`,
      `Me explique de forma clara e objetiva esta questão, por que a resposta correta está certa e por que as outras (ou minha escolha) estão erradas:`,
      ``,
      `Questão: ${qObj.q}`,
      optsTxt,
      ``,
      `O que eu marquei: ${pickedTxt}`,
      `Gabarito oficial: ${ansTxt}`,
      qObj.exp ? `Resumo da apostila: ${qObj.exp}` : ''
    ].filter(Boolean).join('\n');
  }

  async function copyAndOpenAi(promptText, target) {
    try {
      await navigator.clipboard.writeText(promptText);
      U.toast('Prompt copiado! Cole na IA.');
    } catch (_) {
      window.prompt('Copie o prompt abaixo e cole na IA:', promptText);
    }
    if (target === 'chatgpt') {
      window.open('https://chatgpt.com/', '_blank', 'noopener');
    } else if (target === 'gemini') {
      window.open('https://gemini.google.com/', '_blank', 'noopener');
    }
  }

  function stopQuestionTimer() {
    if (qTimerId) {
      clearInterval(qTimerId);
      qTimerId = null;
    }
  }

  function startQuestionTimer(qid, alreadyAnswered) {
    stopQuestionTimer();
    if (alreadyAnswered) {
      qTimerQid = qid;
      return;
    }
    if (qTimerQid !== qid) {
      qTimerQid = qid;
      qElapsedSec = 0;
    }
    qTimerId = setInterval(() => {
      qElapsedSec += 1;
      const el = U.$('#mcQTimer');
      if (el) el.textContent = `⏱ ${qElapsedSec}s`;
    }, 1000);
  }

  function ensureConfirmModal() {
    let el = U.$('#modalConfirm');
    if (el) return el;
    el = document.createElement('div');
    el.id = 'modalConfirm';
    el.className = 'modal-backdrop hidden';
    el.setAttribute('role', 'alertdialog');
    el.setAttribute('aria-modal', 'true');
    el.setAttribute('aria-labelledby', 'confirmTitle');
    el.setAttribute('aria-describedby', 'confirmMessage');
    el.innerHTML = `
      <div class="modal-sheet" style="max-width:440px;">
        <div class="card-head">
          <div>
            <span class="kicker" id="confirmKicker">Confirmação</span>
            <h3 id="confirmTitle">Confirmar ação</h3>
          </div>
          <button type="button" class="icon-btn" id="btnCloseConfirm" aria-label="Cancelar">✕</button>
        </div>
        <p id="confirmMessage" class="readable" style="color:var(--text-soft);margin-bottom:16px;"></p>
        <div class="btn-row" style="justify-content:flex-end;">
          <button type="button" class="btn btn-sm" id="btnCancelConfirm">Cancelar</button>
          <button type="button" class="btn btn-primary btn-sm" id="btnOkConfirm">Confirmar</button>
        </div>
      </div>
    `;
    document.body.appendChild(el);
    U.$('#btnCloseConfirm', el)?.addEventListener('click', () => resolveConfirm(false));
    U.$('#btnCancelConfirm', el)?.addEventListener('click', () => resolveConfirm(false));
    U.$('#btnOkConfirm', el)?.addEventListener('click', () => resolveConfirm(true));
    el.addEventListener('click', (e) => {
      if (e.target === el) resolveConfirm(false);
    });
    return el;
  }

  function resolveConfirm(result) {
    if (U.$('#modalConfirm')) U.closeModal('#modalConfirm');
    if (confirmResolver) {
      const fn = confirmResolver;
      confirmResolver = null;
      fn(Boolean(result));
    }
  }

  function confirmDialog({
    kicker = 'Confirmação',
    title = 'Confirmar ação',
    message = '',
    confirmLabel = 'Confirmar',
    cancelLabel = 'Cancelar',
    danger = false
  } = {}) {
    if (confirmResolver) resolveConfirm(false);
    const el = ensureConfirmModal();
    U.$('#confirmKicker', el).textContent = kicker;
    U.$('#confirmTitle', el).textContent = title;
    U.$('#confirmMessage', el).textContent = message;
    U.$('#btnCancelConfirm', el).textContent = cancelLabel;
    const okBtn = U.$('#btnOkConfirm', el);
    okBtn.textContent = confirmLabel;
    okBtn.classList.toggle('btn-danger', Boolean(danger));
    okBtn.classList.toggle('btn-primary', !danger);
    U.openModal('#modalConfirm');
    setTimeout(() => { if (confirmResolver) okBtn.focus(); }, 20);
    return new Promise((resolve) => {
      confirmResolver = resolve;
    });
  }

  function ensureToday() {
    const today = U.todayKey();
    if (state.goalDate !== today) {
      state.goalDate = today;
      state.goalDone = 0;
    }
    if (typeof state.recoveredErrors !== 'number') {
      state.recoveredErrors = 0;
    }
    if (!state.claimed || typeof state.claimed !== 'object') {
      state.claimed = {
        lessons: [],
        schedule: [],
        quizFirst: [],
        dailyDate: today,
        pairRounds: [],
        chronoRounds: [],
        shortPaid: [],
        flashPaid: []
      };
    } else if (state.claimed.dailyDate !== today) {
      state.claimed.dailyDate = today;
      state.claimed.pairRounds = [];
      state.claimed.chronoRounds = [];
      state.claimed.shortPaid = [];
      state.claimed.flashPaid = [];
    } else if (!Array.isArray(state.claimed.flashPaid)) {
      state.claimed.flashPaid = [];
    }
  }

  function safeSave() {
    const ok = S.save(state);
    if (!ok && !storageWarned) {
      storageWarned = true;
      U.toast('Armazenamento local cheio.');
    }
    return ok;
  }

  function persist() {
    ensureToday();
    safeSave();
    renderHeaderKPIs();
    updateDiagnostics();
  }

  function getLessonReadLabel(id) {
    ensureToday();
    const isRead = state.readLessons.includes(id);
    const alreadyClaimed = state.claimed.lessons.includes(id);
    if (isRead) return '✓ Já concluída';
    return alreadyClaimed ? 'Marcar como lida' : 'Marcar como lida (+25 XP)';
  }

  function normalizeRefKey(raw) {
    return String(raw || '')
      .replace(/[–—−]/g, '-')
      .replace(/\s+/g, '')
      .toLowerCase();
  }

  function getShortId(s) {
    if (s && s.id) return String(s.id);
    const slug = U.normalizeText(`${s?.ch || ''}_${s?.q || ''}`).slice(0, 48);
    return `SH_${slug}`;
  }

  function normalizeShortInput(raw) {
    const cleaned = String(raw || '')
      .replace(/(\d)\.(\d{3})(?!\d)/g, '$1$2')
      .replace(/\ba\s*\.\s*c\s*\.?/gi, 'ac')
      .replace(/\bd\s*\.\s*c\s*\.?/gi, 'dc')
      .trim();
    return U.normalizeText(cleaned);
  }

  function isShortMatch(raw, acceptedList) {
    const norm = normalizeShortInput(raw);
    if (!norm) return false;
    return (acceptedList || []).some((acc) => {
      const aNorm = normalizeShortInput(acc);
      if (!aNorm) return false;
      if (norm === aNorm) return true;
      if (/^\d+$/.test(aNorm)) return false;
      if (aNorm.length >= 4 && /[a-z]/.test(aNorm)) {
        return U.levenshtein(norm, aNorm) <= 1;
      }
      return false;
    });
  }

  function isTrapQuestion(q) {
    if (!q) return false;
    if (q.trap === true || q.pegadinha === true) return true;
    if (Array.isArray(q.tags) && q.tags.some((t) => /pegadinha|trap|alerta/i.test(String(t)))) return true;
    if (q.type === 'MS') return true;
    const text = U.normalizeText(`${q.q || ''} ${q.exp || ''}`);
    return /\b(exceto|incorret|nao e|nao faz|nao era|nao foi|pegadinha|cuidado|atencao|alerta|falso|errad|apenas|somente|nunca|jamais|ao contrario|diferente de|inverte|confund|divergen|gralha)\b/.test(text);
  }

  function syncTrapButton() {
    const btn = U.$('#exTrapBtn');
    if (!btn) return;
    btn.classList.toggle('is-active', trapOnly);
    btn.setAttribute('aria-pressed', trapOnly ? 'true' : 'false');
  }

  function setTrapMode(on, silent = false) {
    trapOnly = Boolean(on);
    if (trapOnly) practiceErrorsOnly = false;
    syncTrapButton();
    rebuildMcQueue(false);
    if (!silent) {
      if (trapOnly) {
        U.toast(mcQueue.length
          ? `Só Pegadinhas: ${mcQueue.length} questão${mcQueue.length === 1 ? '' : 'ões'}`
          : 'Nenhuma pegadinha encontrada para este filtro.');
      } else {
        U.toast('Mostrando todas as questões.');
      }
    }
  }

  function resetCurrentMcQueue() {
    if (!mcQueue.length) return;
    mcQueue.forEach((item) => {
      delete mcAnsweredMap[item.id];
      delete mcEliminated[item.id];
    });
    mcPendingMS.clear();
    qTimerQid = null;
    qElapsedSec = 0;
    mcIdx = 0;
    renderMC();
    U.toast(trapOnly ? 'Pegadinhas zeradas!' : 'Respostas zeradas!');
  }

  function formatQuizFlashFront(q) {
    if (!q) return '';
    if ((q.type === 'ME' || q.type === 'MS') && Array.isArray(q.opts) && q.opts.length) {
      const letters = ['A', 'B', 'C', 'D', 'E'];
      const lines = q.opts.map((opt, i) => `${letters[i] || i + 1}) ${opt}`);
      return `${q.q}\n\n${lines.join('\n')}`;
    }
    return q.q;
  }

  function formatQuizFlashBack(q) {
    const ansText = (q.ans || []).map((i) => q.opts[i]).filter(Boolean).join(' / ').trim();
    const expText = String(q.exp || '').trim();
    if (!expText) return ansText;
    if (!ansText) return expText;
    if (q.type === 'VF') {
      const escaped = ansText.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      const re = new RegExp(`^${escaped}(?=[\\s!.:;—–\\-,]|$)`, 'i');
      if (re.test(expText)) return expText;
    }
    return `${ansText} — ${expText}`;
  }

  // ==================== TEMA, FONTE & PREFERÊNCIAS ====================
  function applyPrefs() {
    const html = document.documentElement;
    const body = document.body;
    const theme = getValidTheme(state.prefs.theme);
    const themeObj = THEMES.find((t) => t.id === theme) || THEMES[0];
    const font = state.prefs.font === 'serif' ? 'serif' : 'sans';
    const scale = Math.min(1.25, Math.max(0.85, Number(state.prefs.fontScale) || 1));

    state.prefs.theme = theme;
    html.setAttribute('data-theme', theme);
    body.setAttribute('data-theme', theme);
    html.setAttribute('data-font', font);
    body.setAttribute('data-font', font);
    html.style.setProperty('--font-scale', String(scale));

    const metaTheme = U.$('#metaThemeColor');
    if (metaTheme) metaTheme.setAttribute('content', themeObj.meta);

    const toggleBtn = U.$('#btnThemeToggle');
    if (toggleBtn) {
      toggleBtn.innerHTML = themeObj.icon;
      toggleBtn.setAttribute('aria-label', `Tema atual: ${themeObj.full}. Toque para trocar.`);
      toggleBtn.setAttribute('title', `Tema: ${themeObj.full} (toque para alternar)`);
    }

    U.$$('[data-hn-theme]').forEach((btn) => {
      btn.classList.toggle('is-active', btn.dataset.hnTheme === theme);
    });

    const themeSel = U.$('#themeSelect');
    if (themeSel && themeSel.value !== theme) themeSel.value = theme;
    const fontSel = U.$('#fontSelect');
    if (fontSel) fontSel.value = font;
    const goalSel = U.$('#dailyGoalSelect');
    if (goalSel) goalSel.value = String(state.prefs.dailyGoal || 10);
    const examDateEl = U.$('#examDateInput');
    if (examDateEl) examDateEl.value = state.prefs.examDate || '';
    const prefSound = U.$('#prefSound');
    if (prefSound) prefSound.checked = Boolean(state.prefs.sound);
    const prefVib = U.$('#prefVibrate');
    if (prefVib) prefVib.checked = Boolean(state.prefs.vibrate);
    const prefShuf = U.$('#prefShuffleOpts');
    if (prefShuf) prefShuf.checked = Boolean(state.prefs.shuffleOpts);
    const chkShuf = U.$('#chkShuffleOpts');
    if (chkShuf) chkShuf.checked = Boolean(state.prefs.shuffleOpts);

    updateCountdown();
  }

  function updateCountdown() {
    const pill = U.$('#countdownPill');
    if (!pill) return;
    const raw = state.prefs.examDate;
    const m = String(raw || '').match(/^(\d{4})-(\d{2})-(\d{2})$/);
    if (!m) {
      pill.textContent = '100% Offline • Local';
      return;
    }
    const targetDay = new Date(Number(m[1]), Number(m[2]) - 1, Number(m[3]));
    const now = new Date();
    const todayDay = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const diffDays = Math.round((targetDay.getTime() - todayDay.getTime()) / (1000 * 60 * 60 * 24));

    if (Number.isNaN(diffDays)) {
      pill.textContent = '100% Offline • Local';
    } else if (diffDays > 1) {
      pill.textContent = `Faltam ${diffDays} dias p/ a prova`;
    } else if (diffDays === 1) {
      pill.textContent = 'Falta 1 dia p/ a prova!';
    } else if (diffDays === 0) {
      pill.textContent = 'Dia da Prova! Boa sorte!';
    } else {
      pill.textContent = 'Prova realizada';
    }
  }

  // ==================== HEADER & KPIs ====================
  function renderHeaderKPIs() {
    ensureToday();
    const lvl = S.getLevelInfo(state.xp);
    const ready = S.getReadiness(state, D.LESSONS.length, D.SCHEDULE_ITEMS.length);
    const acc = state.totalAnswered > 0 ? Math.round((state.totalCorrect / state.totalAnswered) * 100) : 0;

    const elLvl = U.$('#xpLevel');
    const elRank = U.$('#xpRank');
    const elLbl = U.$('#xpLabel');
    const elBar = U.$('#xpBar');
    const elWrap = U.$('#xpBarWrap');
    if (elLvl) elLvl.textContent = String(lvl.level);
    if (elRank) {
      elRank.textContent = lvl.isMax
        ? `${lvl.rank} — Nível máximo alcançado!`
        : `${lvl.rank} — Faltam ${lvl.nextIn} XP para Nível ${lvl.level + 1}`;
    }
    if (elLbl) elLbl.textContent = `${state.xp} XP • Prontidão ${ready}%`;
    if (elBar) elBar.style.width = `${lvl.pct}%`;
    if (elWrap) elWrap.setAttribute('aria-valuenow', String(lvl.pct));

    if (U.$('#kpiCorrect')) U.$('#kpiCorrect').textContent = String(state.totalCorrect);
    if (U.$('#kpiAcc')) U.$('#kpiAcc').textContent = `${acc}%`;
    if (U.$('#kpiStreak')) U.$('#kpiStreak').textContent = String(state.streak);
    if (U.$('#kpiGoal')) U.$('#kpiGoal').textContent = `${state.goalDone}/${state.prefs.dailyGoal || 10}`;

    const errCount = Object.keys(state.errors).length;
    const badge = U.$('#errBadge');
    if (badge) {
      badge.textContent = String(errCount);
      badge.classList.toggle('hidden', errCount === 0);
    }
    const readChip = U.$('#readCountChip');
    if (readChip) readChip.textContent = `${state.readLessons.length}/${D.LESSONS.length} lidas`;
  }

  // ==================== BUSCA GLOBAL (HELPER) ====================
  function hideGlobalSearchResults() {
    const out = U.$('#globalSearchResults');
    if (!out) return;
    out.innerHTML = '';
    out.classList.add('hidden');
  }

  // ==================== NAVEGAÇÃO PRINCIPAL ====================
  function switchTab(tabId) {
    hideGlobalSearchResults();
    U.$$('.nav-btn[data-tab]').forEach((btn) => {
      const active = btn.dataset.tab === tabId;
      btn.setAttribute('aria-selected', active ? 'true' : 'false');
    });
    ['estudo', 'quiz', 'jogo', 'prova', 'erros', 'plano'].forEach((name) => {
      const panel = U.$('#tab-' + name);
      if (panel) panel.classList.toggle('hidden', name !== tabId);
    });
    if (tabId === 'erros') renderErrorsTab();
    if (tabId === 'plano') renderPlanoTab();
    if (tabId === 'jogo') ensurePairsTimerRunning();
    else pausePairsTimer();
    if (tabId !== 'quiz') stopQuestionTimer();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function switchAtlas(paneId) {
    hideGlobalSearchResults();
    U.$$('.subrail [data-atlas]').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.atlas === paneId);
    });
    U.$$('.atlas-pane').forEach((pane) => {
      pane.classList.toggle('hidden', pane.id !== `atlas-${paneId}`);
    });
    if (paneId === 'estudos-parte') renderEstudosParte();
  }

  // ==================== ESTUDO: LIÇÕES, MAPA, TABELAS, BUSCA ====================
  function renderKeyNumbers() {
    const grid = U.$('#keyNumbersGrid');
    if (!grid) return;
    grid.innerHTML = D.KEY_NUMBERS.map((n) => `
      <div class="kpi">
        <span class="kpi-val gold" style="font-size:1.05rem;">${U.escapeHtml(n.val)}</span>
        <span class="kpi-lbl" style="font-size:0.68rem;text-transform:none;letter-spacing:0;">${U.escapeHtml(n.lbl)}</span>
      </div>
    `).join('');
  }

  function renderLessons() {
    const grid = U.$('#chaptersGrid');
    if (!grid) return;
    grid.innerHTML = D.LESSONS.map((l) => {
      const isRead = state.readLessons.includes(l.id);
      return `
        <article class="lesson-card${isRead ? ' is-read' : ''}">
          <div class="quiz-head">
            <span class="lesson-num">Lição ${U.escapeHtml(l.numero)} • ${U.escapeHtml(l.livro)}</span>
            <span class="chip ${isRead ? 'ok' : 'teal'}">${isRead ? '✓ Lida' : U.escapeHtml(l.referencia)}</span>
          </div>
          <h3>${U.escapeHtml(l.titulo)}</h3>
          <p class="muted" style="font-size:0.87rem;">${U.escapeHtml(l.resumo)}</p>
          <p class="lesson-destaque">${U.escapeHtml(l.destaque)}</p>
          <div class="hebrew-inline">
            <strong>${U.escapeHtml(l.hebraico.termo)}</strong>
            ${l.hebraico.glifo ? `<span class="hebrew-glyph"> ${U.escapeHtml(l.hebraico.glifo)}</span>` : ''} — ${U.escapeHtml(l.hebraico.significado)}
          </div>
          <div class="btn-row" style="margin-top:auto;padding-top:6px;">
            <button type="button" class="btn btn-primary btn-sm" data-open-lesson="${U.escapeHtml(l.id)}">Estudar lição</button>
            <button type="button" class="btn btn-sm ${isRead ? 'btn-ok' : ''}" data-toggle-read="${U.escapeHtml(l.id)}">${isRead ? '✓ Concluída' : 'Marcar lida'}</button>
            <button type="button" class="btn btn-sm btn-teal" data-quiz-lesson="${U.escapeHtml(l.id)}">Quiz ${U.escapeHtml(l.numero)}</button>
          </div>
        </article>
      `;
    }).join('');

    U.$$('[data-open-lesson]', grid).forEach((btn) => {
      btn.addEventListener('click', () => openLessonModal(btn.dataset.openLesson));
    });
    U.$$('[data-toggle-read]', grid).forEach((btn) => {
      btn.addEventListener('click', () => toggleLessonRead(btn.dataset.toggleRead));
    });
    U.$$('[data-quiz-lesson]', grid).forEach((btn) => {
      btn.addEventListener('click', () => {
        trapOnly = false;
        syncTrapButton();
        const ch = btn.dataset.quizLesson;
        practiceErrorsOnly = false;
        const cf = U.$('#chapterFilter');
        if (cf) cf.value = ch;
        rebuildMcQueue();
        rebuildShortQueue();
        rebuildFlashQueue();
        switchTab('quiz');
        switchQuizMode('mc');
      });
    });
  }

  function syncModalReadButton(id) {
    const btn = U.$('#modalMarkReadBtn');
    if (!btn || btn.dataset.markRead !== id) return;
    const isRead = state.readLessons.includes(id);
    btn.classList.toggle('btn-ok', isRead);
    btn.classList.toggle('btn-primary', !isRead);
    btn.textContent = getLessonReadLabel(id);
  }

  function toggleLessonRead(id) {
    ensureToday();
    const idx = state.readLessons.indexOf(id);
    if (idx === -1) {
      state.readLessons.push(id);
      if (!state.claimed.lessons.includes(id)) {
        state.claimed.lessons.push(id);
        state.xp += 25;
        U.toast('Lição lida! +25 XP');
      } else {
        U.toast('Marcada como lida.');
      }
      U.haptic([15, 25, 15], state.prefs.vibrate);
    } else {
      state.readLessons.splice(idx, 1);
      U.toast('Desmarcada.');
    }
    persist();
    renderLessons();
    syncModalReadButton(id);
    document.dispatchEvent(new CustomEvent('altar:lesson-state', {
      detail: {
        id,
        isRead: state.readLessons.includes(id),
        label: getLessonReadLabel(id)
      }
    }));
  }

  function openLessonModal(id) {
    ensureToday();
    const l = D.LESSONS.find((x) => x.id === id);
    if (!l) return;
    if (U.$('#modalLessonKicker')) U.$('#modalLessonKicker').textContent = `Lição ${l.numero} • ${l.livro} • ${l.referencia}`;
    if (U.$('#modalLessonTitle')) U.$('#modalLessonTitle').textContent = l.titulo;
    const isRead = state.readLessons.includes(l.id);
    const label = getLessonReadLabel(l.id);
    const body = U.$('#modalLessonBody');
    if (body) {
      body.innerHTML = `
        <div class="alert-banner" style="margin-bottom:10px;"><strong>Alerta de Banca:</strong> ${U.escapeHtml(l.alerta)}</div>
        ${l.blocos.map((b, i) => `<div class="study-block"><h4>Tópico ${i + 1}</h4><p>${U.escapeHtml(b)}</p></div>`).join('')}
        <div class="study-block">
          <h4>Pontos-Chave</h4>
          <ul>${l.pontosChave.map((p) => `<li>${U.escapeHtml(p)}</li>`).join('')}</ul>
        </div>
        <div class="btn-row" style="margin-bottom:12px;">
          ${l.refs.map((r) => `<button type="button" class="ref-chip" data-open-ref="${U.escapeHtml(r)}">${U.escapeHtml(r)}</button>`).join('')}
        </div>
        <div class="btn-row" id="modalLessonActions">
          <button type="button" class="btn ${isRead ? 'btn-ok' : 'btn-primary'} btn-sm btn-mark-read" id="modalMarkReadBtn" data-mark-read="${U.escapeHtml(l.id)}">${U.escapeHtml(label)}</button>
          <button type="button" class="btn btn-teal btn-sm" id="modalGoQuizBtn">Treinar Quiz desta lição</button>
        </div>
      `;
      U.$$('[data-open-ref]', body).forEach((b) => {
        b.addEventListener('click', () => openRefModal(b.dataset.openRef));
      });
      U.$('#modalMarkReadBtn')?.addEventListener('click', () => {
        toggleLessonRead(l.id);
      });
      U.$('#modalGoQuizBtn')?.addEventListener('click', () => {
        U.closeModal('#modalLesson');
        practiceErrorsOnly = false;
        trapOnly = false;
        syncTrapButton();
        if (U.$('#chapterFilter')) U.$('#chapterFilter').value = l.id;
        rebuildMcQueue();
        rebuildShortQueue();
        rebuildFlashQueue();
        switchTab('quiz');
        switchQuizMode('mc');
      });
    }
    U.openModal('#modalLesson');
    document.dispatchEvent(new CustomEvent('altar:lesson-state', {
      detail: { id: l.id, isRead, label }
    }));
  }

  function lookupByNormalizedKey(map, ref) {
    if (!map || typeof map !== 'object') return null;
    if (map[ref]) return map[ref];
    const target = normalizeRefKey(ref);
    const matchKey = Object.keys(map).find((k) => normalizeRefKey(k) === target);
    return matchKey ? map[matchKey] : null;
  }

  function openRefModal(ref) {
    const rich = lookupByNormalizedKey(window.ALTAR_TEXTOS, ref);
    if (U.$('#modalRefTitle')) U.$('#modalRefTitle').textContent = rich ? rich.titulo : ref;
    const body = U.$('#modalRefBody');
    if (!body) return;

    if (rich) {
      body.innerHTML = `
        <div class="study-block">
          <h4>Contexto</h4>
          <p>${U.escapeHtml(rich.contexto)}</p>
        </div>
        <div class="study-block">
          <h4>Síntese para Estudo</h4>
          <p>${U.escapeHtml(rich.resumo)}</p>
        </div>
        <div class="study-block" style="margin-bottom:0;">
          <h4>Pontos-Chave de Prova</h4>
          <ul>${(rich.pontos || []).map((p) => `<li>${U.escapeHtml(p)}</li>`).join('')}</ul>
        </div>
      `;
    } else {
      const text =
        lookupByNormalizedKey(D.BIBLICAL_REFS, ref) ||
        'Referência citada na apostila oficial — confira na sua Bíblia de estudo (ARC).';
      body.innerHTML = `<div class="study-block" style="margin-bottom:0;"><p>${U.escapeHtml(text)}</p></div>`;
    }
    U.openModal('#modalRef');
  }

  function renderAltar(activeId = 'altar-holocausto') {
    if (!Array.isArray(D.ALTAR_PLACES) || !D.ALTAR_PLACES.length) return;
    const place = D.ALTAR_PLACES.find((p) => p.id === activeId) || D.ALTAR_PLACES[0];
    U.$$('.altar-pin').forEach((pin) => {
      const isActive = pin.dataset.place === place.id;
      pin.classList.toggle('active', isActive);
      pin.setAttribute('aria-pressed', isActive ? 'true' : 'false');
    });
    const list = U.$('#altarPinList');
    if (list) {
      list.style.display = 'grid';
      list.style.gridTemplateColumns = 'repeat(2, minmax(0, 1fr))';
      list.style.gap = '8px';
      list.innerHTML = D.ALTAR_PLACES.map((p) => `
        <button type="button" class="seg-btn${p.id === place.id ? ' active' : ''}" data-pin-btn="${U.escapeHtml(p.id)}" style="width:100%;min-height:40px;font-size:0.79rem;padding:6px 10px;white-space:normal;line-height:1.25;">
          ${U.escapeHtml(p.nome.split('&')[0].trim())}
        </button>
      `).join('');
      U.$$('[data-pin-btn]', list).forEach((b) => {
        b.addEventListener('click', () => renderAltar(b.dataset.pinBtn));
      });
    }
    const detail = U.$('#altarDetail');
    if (detail) {
      detail.innerHTML = `
        <span class="chip gold" style="margin-bottom:8px;">${U.escapeHtml(place.badge)}</span>
        <h3 style="margin-bottom:6px;">${U.escapeHtml(place.nome)}</h3>
        <p class="muted" style="font-size:0.9rem;margin-bottom:10px;">${U.escapeHtml(place.desc)}</p>
        <div class="study-block" style="margin-bottom:0;">
          <h4>Cumprimento em Cristo</h4>
          <p>${U.escapeHtml(place.cristo)}</p>
        </div>
      `;
    }
    const tbody = U.$('#offeringsTableBody');
    if (tbody) {
      tbody.innerHTML = D.OFFERINGS_TABLE.map((o) => `
        <tr>
          <td data-label="Oferta">${U.escapeHtml(o.oferta)}</td>
          <td data-label="Hebraico">${U.escapeHtml(o.hebraico)}</td>
          <td data-label="Significado (L01)">${U.escapeHtml(o.significado)}</td>
          <td data-label="Tipologia em Cristo">${U.escapeHtml(o.cristo)}</td>
        </tr>
      `).join('');
    }
  }

  function renderTypology() {
    const grid = U.$('#typologyGrid');
    if (grid) {
      grid.innerHTML = D.TYPOLOGY_CARDS.map((t) => `
        <div class="lesson-card">
          <div class="quiz-head">
            <h3>${U.escapeHtml(t.titulo)}</h3>
            <span class="chip gold">${U.escapeHtml(t.ref)}</span>
          </div>
          <p class="muted" style="font-size:0.89rem;">${U.escapeHtml(t.texto)}</p>
        </div>
      `).join('');
    }
    const mGrid = U.$('#manjaresGrid');
    if (mGrid) {
      mGrid.innerHTML = D.MANJARES_ELEMENTS.map((m) => `
        <div class="study-block" style="margin-bottom:0;border-color:${m.tipo.includes('PROIBIDO') ? 'var(--bad-border)' : 'var(--border)'};">
          <span class="chip ${m.tipo.includes('PROIBIDO') ? 'bad' : 'ok'}" style="margin-bottom:6px;">${U.escapeHtml(m.tipo)}</span>
          <h4 style="color:var(--text);text-transform:none;letter-spacing:0;font-size:0.92rem;">${U.escapeHtml(m.elem)}</h4>
          <p style="font-size:0.83rem;">${U.escapeHtml(m.desc)}</p>
        </div>
      `).join('');
    }
  }

  function renderWorshipCompare() {
    const grid = U.$('#worshipCompareGrid');
    if (!grid) return;
    const w = D.WORSHIP_COMPARE;
    grid.innerHTML = `
      <div class="lesson-card">
        <span class="chip gold">Lição 02 • 6 Princípios no AT</span>
        <h3>Princípios da adoração no AT</h3>
        <div class="study-block" style="margin-bottom:0;">
          <ul>${w.principiosAT.map((p) => `<li>${U.escapeHtml(p)}</li>`).join('')}</ul>
        </div>
      </div>
      <div class="lesson-card">
        <span class="chip teal">Lição 04 • 4 Características</span>
        <h3>Marcas da verdadeira adoração</h3>
        <div class="study-block" style="margin-bottom:8px;">
          <ul>${w.marcasMalaquias.map((m) => `<li>${U.escapeHtml(m)}</li>`).join('')}</ul>
        </div>
        <div class="alert-banner">
          <strong>2 Verdades (Lopes, 2026):</strong> ${U.escapeHtml(w.duasVerdades.join(' '))}
        </div>
      </div>
    `;
  }

  function renderTimeline(filter = 'all') {
    const el = U.$('#timelineList');
    if (!el) return;
    const items = D.TIMELINE.filter((t) => filter === 'all' || t.livro === filter);
    el.innerHTML = items.map((t) => `
      <div class="tl-item ${t.livro}">
        <div class="tl-meta">
          <span class="chip ${t.livro === 'ml' ? 'teal' : 'gold'}">${U.escapeHtml(t.ano)}</span>
          <span class="chip">${t.livro === 'ml' ? 'Malaquias / Pós-Exílio' : 'Levítico'}</span>
        </div>
        <div class="tl-title">${U.escapeHtml(t.titulo)}</div>
        <div class="tl-desc">${U.escapeHtml(t.desc)}</div>
        <div class="tl-note">${U.escapeHtml(t.nota)}</div>
      </div>
    `).join('');
  }

  function renderGlossary() {
    const grid = U.$('#glossaryGrid');
    if (!grid) return;
    const q = U.normalizeText(U.$('#glossarySearch')?.value || '');
    const f = U.$('#glossaryFilter')?.value || 'all';
    const items = D.GLOSSARY.filter((g) => {
      if (f !== 'all' && g.idioma !== f) return false;
      if (!q) return true;
      return U.normalizeText(`${g.termo} ${g.def} ${g.idioma}`).includes(q);
    });
    if (!items.length) {
      grid.innerHTML = `<div class="study-block" style="grid-column:1/-1;text-align:center;"><p class="muted">Nenhum termo encontrado.</p></div>`;
      return;
    }
    grid.innerHTML = items.map((g) => `
      <div class="lesson-card" style="gap:6px;">
        <div class="quiz-head">
          <h3>${U.escapeHtml(g.termo)}</h3>
          <span class="chip ${g.idioma === 'Grego' ? 'teal' : 'gold'}">${U.escapeHtml(g.idioma)}</span>
        </div>
        ${g.glifo ? `<div class="hebrew-glyph" style="font-size:1.3rem;">${U.escapeHtml(g.glifo)}</div>` : ''}
        <p class="muted" style="font-size:0.88rem;">${U.escapeHtml(g.def)}</p>
      </div>
    `).join('');
  }

  function renderAuthors() {
    const tbody = U.$('#authorsTableBody');
    if (!tbody) return;
    tbody.innerHTML = D.AUTHORS.map((a) => `
      <tr>
        <td data-label="Autor / Obra">${U.escapeHtml(a.autor)}</td>
        <td data-label="Ano">${U.escapeHtml(a.ano)}</td>
        <td data-label="Lição">${U.escapeHtml(a.licao)}</td>
        <td data-label="Destaque">${U.escapeHtml(a.tema)}</td>
      </tr>
    `).join('');
  }

  function renderAlerts() {
    const grid = U.$('#alertsGrid');
    if (!grid) return;
    grid.innerHTML = D.ALERTS.map((a) => `
      <div class="lesson-card" style="border-color:${a.gravidade === 'Alta' || a.gravidade === 'Pegadinha' ? 'var(--warn-border)' : 'var(--border)'};">
        <div class="quiz-head">
          <h3>${U.escapeHtml(a.titulo)}</h3>
          <span class="chip ${a.gravidade === 'Alta' ? 'bad' : a.gravidade === 'Pegadinha' ? 'warn' : 'teal'}">${U.escapeHtml(a.gravidade)}</span>
        </div>
        <p class="muted" style="font-size:0.88rem;">${U.escapeHtml(a.texto)}</p>
      </div>
    `).join('');
  }

  function runGlobalSearch() {
    const qRaw = U.$('#globalSearchInput')?.value || '';
    const q = U.normalizeText(qRaw);
    const out = U.$('#globalSearchResults');
    if (!out) return;
    if (q.length < 2) {
      hideGlobalSearchResults();
      return;
    }
    const hits = [];
    D.LESSONS.forEach((l) => {
      const hay = U.normalizeText([l.titulo, l.resumo, l.alerta, ...l.blocos, ...l.pontosChave].join(' '));
      if (hay.includes(q)) hits.push({ tag: `Lição ${l.numero}`, title: l.titulo, sub: l.resumo, action: () => openLessonModal(l.id) });
    });
    D.GLOSSARY.forEach((g) => {
      if (U.normalizeText(`${g.termo} ${g.def}`).includes(q)) {
        hits.push({
          tag: `Glossário (${g.idioma})`,
          title: g.termo,
          sub: g.def,
          action: () => {
            switchAtlas('glossario');
            const gf = U.$('#glossaryFilter');
            if (gf) gf.value = 'all';
            const gs = U.$('#glossarySearch');
            if (gs) gs.value = g.termo;
            renderGlossary();
          }
        });
      }
    });
    D.ALERTS.forEach((a) => {
      if (U.normalizeText(`${a.titulo} ${a.texto}`).includes(q)) {
        hits.push({ tag: `Alerta • ${a.gravidade}`, title: a.titulo, sub: a.texto, action: () => switchAtlas('alertas') });
      }
    });
    D.TIMELINE.forEach((t) => {
      if (U.normalizeText(`${t.ano} ${t.titulo} ${t.desc}`).includes(q)) {
        hits.push({ tag: `Linha do Tempo • ${t.ano}`, title: t.titulo, sub: t.desc, action: () => switchAtlas('timeline') });
      }
    });
    D.KEY_NUMBERS.forEach((k) => {
      if (U.normalizeText(`${k.val} ${k.lbl}`).includes(q)) {
        hits.push({ tag: 'Número rápido', title: k.val, sub: k.lbl, action: () => switchAtlas('licoes') });
      }
    });

    out.classList.remove('hidden');
    if (!hits.length) {
      out.innerHTML = `<div class="study-block" style="margin:0;"><p class="muted">Nenhum resultado para “${U.escapeHtml(qRaw)}”.</p></div>`;
      return;
    }
    out.innerHTML = hits.slice(0, 14).map((h, i) => `
      <button type="button" class="search-hit" data-hit="${i}">
        <div class="search-hit-top"><span class="chip gold">${U.escapeHtml(h.tag)}</span><strong>${U.escapeHtml(h.title)}</strong></div>
        <span class="muted" style="font-size:0.82rem;">${U.escapeHtml(h.sub.slice(0, 130))}${h.sub.length > 130 ? '…' : ''}</span>
      </button>
    `).join('');
    U.$$('[data-hit]', out).forEach((btn) => {
      btn.addEventListener('click', () => hits[Number(btn.dataset.hit)].action());
    });
  }

  // ==================== QUIZ, RESPOSTA CURTA & FLASHCARDS ====================
  function populateChapterFilters() {
    const opts = [
      `<option value="all">Todas as lições (01–04)</option>`,
      ...D.LESSONS.map((l) => `<option value="${U.escapeHtml(l.id)}">Lição ${U.escapeHtml(l.numero)} — ${U.escapeHtml(l.livro)}</option>`)
    ].join('');
    if (U.$('#chapterFilter')) U.$('#chapterFilter').innerHTML = opts;
    if (U.$('#errFilter')) U.$('#errFilter').innerHTML = opts;
  }

  function switchQuizMode(mode) {
    currentQuizMode = mode;
    U.$$('[data-qmode]').forEach((b) => b.classList.toggle('active', b.dataset.qmode === mode));
    ['mc', 'short', 'flash'].forEach((m) => U.$('#quizMode-' + m)?.classList.toggle('hidden', m !== mode));

    const isMc = mode === 'mc';
    U.$('#typeFilter')?.classList.toggle('hidden', !isMc);
    U.$('#chkShuffleOptsWrap')?.classList.toggle('hidden', !isMc);
    U.$('#exTrapBtn')?.classList.toggle('hidden', !isMc);

    if (mode !== 'mc') stopQuestionTimer();
    if (mode === 'mc') renderMC();
    if (mode === 'short') renderShort();
    if (mode === 'flash') {
      rebuildFlashQueue(false);
      renderFlash();
    }
  }

  function getOptionOrder(qObj, useShuffle) {
    if (!mcOptionOrder[qObj.id]) {
      const idxs = qObj.opts.map((_, i) => i);
      mcOptionOrder[qObj.id] = (useShuffle && qObj.type !== 'VF') ? U.shuffle(idxs.slice()) : idxs;
    }
    return mcOptionOrder[qObj.id];
  }

  function rebuildMcQueue(doShuffle = false) {
    const ch = U.$('#chapterFilter')?.value || 'all';
    const type = U.$('#typeFilter')?.value || 'all';
    let list = D.QUESTIONS.filter((q) => {
      if (practiceErrorsOnly && !state.errors[q.id]) return false;
      if (ch !== 'all' && q.ch !== ch) return false;
      if (trapOnly && !isTrapQuestion(q)) return false;
      if (type !== 'all' && q.type !== type) return false;
      return true;
    });
    if (doShuffle) {
      list = U.shuffle(list.slice());
      Object.keys(mcOptionOrder).forEach((qid) => {
        if (!mcAnsweredMap[qid]) delete mcOptionOrder[qid];
      });
    }
    mcQueue = list;
    mcIdx = 0;
    mcPendingMS.clear();
    renderMC();
  }

  function recordAnswer(qObj, isOk) {
    ensureToday();
    state.totalAnswered += 1;
    state.goalDone += 1;
    if (!state.chapterStats[qObj.ch]) state.chapterStats[qObj.ch] = { answered: 0, correct: 0 };
    state.chapterStats[qObj.ch].answered += 1;

    let xpEarned = 0;
    let comboBonus = false;
    let recovered = false;

    if (isOk) {
      state.totalCorrect += 1;
      state.chapterStats[qObj.ch].correct += 1;
      state.streak += 1;
      state.bestStreak = Math.max(state.bestStreak, state.streak);

      if (!state.claimed.quizFirst.includes(qObj.id)) {
        state.claimed.quizFirst.push(qObj.id);
        xpEarned = 10;
      } else {
        xpEarned = 4;
      }

      if (state.streak > 0 && state.streak % 5 === 0) {
        xpEarned += 5;
        comboBonus = true;
      }

      state.xp += xpEarned;
      if (state.errors[qObj.id]) {
        delete state.errors[qObj.id];
        state.recoveredErrors = (state.recoveredErrors || 0) + 1;
        recovered = true;
      }
      U.haptic(15, state.prefs.vibrate);
    } else {
      state.streak = 0;
      const prev = state.errors[qObj.id] || { note: '', count: 0 };
      state.errors[qObj.id] = { note: prev.note || '', count: prev.count + 1, last: new Date().toISOString() };
      U.haptic([30, 30, 30], state.prefs.vibrate);
    }
    persist();
    return { xpEarned, comboBonus, recovered };
  }

  function renderMC() {
    const meta = U.$('#mcMeta');
    const prog = U.$('#mcProgress');
    const qEl = U.$('#mcQuestion');
    const optsEl = U.$('#mcOptions');
    const msHint = U.$('#msHint');
    const btnMS = U.$('#btnConfirmMS');
    const fb = U.$('#mcFeedback');

    if (!mcQueue.length) {
      stopQuestionTimer();
      if (meta) meta.innerHTML = '';
      if (prog) prog.textContent = '0 / 0';
      if (qEl) qEl.textContent = practiceErrorsOnly
        ? 'Parabéns! Nenhum erro ativo neste filtro.'
        : trapOnly
          ? 'Nenhuma pegadinha encontrada para este filtro.'
          : 'Nenhuma questão encontrada para este filtro.';
      if (optsEl) optsEl.innerHTML = '';
      if (msHint) msHint.classList.add('hidden');
      if (btnMS) btnMS.classList.add('hidden');
      if (fb) fb.classList.add('hidden');
      syncResetQueueButton();
      return;
    }

    mcIdx = Math.max(0, Math.min(mcQueue.length - 1, mcIdx));
    const q = mcQueue[mcIdx];
    const les = D.LESSONS.find((l) => l.id === q.ch);
    const ansState = mcAnsweredMap[q.id];
    const order = getOptionOrder(q, state.prefs.shuffleOpts);
    const letters = ['A', 'B', 'C', 'D', 'E'];
    const elimSet = mcEliminated[q.id] || new Set();

    startQuestionTimer(q.id, Boolean(ansState));
    const displaySec = ansState && typeof ansState.timeSec === 'number' ? ansState.timeSec : qElapsedSec;

    if (meta) {
      meta.innerHTML = `
        <span class="chip teal">${U.escapeHtml(les ? `Lição ${les.numero}` : q.ch)}</span>
        <span class="chip">${U.escapeHtml(q.type === 'ME' ? 'Múltipla escolha' : q.type === 'VF' ? 'V / F' : 'Múltipla seleção')}</span>
        <span class="chip q-timer-chip" id="mcQTimer">⏱ ${displaySec}s</span>
        ${practiceErrorsOnly ? '<span class="chip bad">Treinando erros</span>' : ''}
        ${trapOnly ? '<span class="chip warn">Só Pegadinhas</span>' : ''}
      `;
    }
    if (prog) prog.textContent = `${mcIdx + 1} / ${mcQueue.length}`;
    if (qEl) qEl.textContent = q.q;
    if (msHint) msHint.classList.toggle('hidden', q.type !== 'MS' || Boolean(ansState));
    if (btnMS) btnMS.classList.toggle('hidden', q.type !== 'MS' || Boolean(ansState));

    if (optsEl) {
      optsEl.innerHTML = order.map((origIdx, dispIdx) => {
        const cls = ['opt-btn'];
        const isCorrectOrig = q.ans.includes(origIdx);
        const wasPicked = ansState ? ansState.selected.includes(origIdx) : false;
        const isElim = !ansState && elimSet.has(origIdx);
        let inlineStyle = '';
        let tagHtml = '';

        if (isElim) cls.push('is-eliminated');

        if (ansState) {
          if (q.type === 'MS') {
            if (isCorrectOrig && wasPicked) {
              cls.push('correct');
              tagHtml = '<span style="margin-left:auto;font-size:0.72rem;font-weight:700;padding:2px 7px;border-radius:999px;background:var(--ok-bg);color:var(--ok);border:1px solid var(--ok-border);white-space:nowrap;">✓ marcada</span>';
            } else if (isCorrectOrig && !wasPicked) {
              cls.push('selected');
              inlineStyle = 'border-style:dashed;border-color:var(--warn-border);background:var(--warn-bg);';
              tagHtml = '<span style="margin-left:auto;font-size:0.72rem;font-weight:700;padding:2px 7px;border-radius:999px;background:var(--warn-bg);color:var(--warn);border:1px solid var(--warn-border);white-space:nowrap;">+ faltou</span>';
            } else if (wasPicked) {
              cls.push('wrong');
              tagHtml = '<span style="margin-left:auto;font-size:0.72rem;font-weight:700;padding:2px 7px;border-radius:999px;background:var(--bad-bg);color:var(--bad);border:1px solid var(--bad-border);white-space:nowrap;">✕ errada</span>';
            }
          } else {
            if (isCorrectOrig) cls.push('correct');
            else if (wasPicked) cls.push('wrong');
          }
        } else if (q.type === 'MS' && mcPendingMS.has(origIdx)) {
          cls.push('selected');
        }

        const keyLbl = q.type === 'VF' ? (origIdx === 0 ? 'V' : 'F') : (letters[dispIdx] || String(dispIdx + 1));

        return `
          <div class="opt-row">
            <button type="button" class="${cls.join(' ')}" style="${inlineStyle}" data-orig="${origIdx}"${ansState ? ' disabled' : ''}>
              <span class="opt-key">${keyLbl}</span>
              <span class="opt-text" style="flex:1;min-width:0;text-align:left;">${U.escapeHtml(q.opts[origIdx])}</span>
              ${tagHtml}
            </button>
            ${q.type !== 'VF' ? `<button type="button" class="opt-elim-btn${isElim ? ' is-active' : ''}" data-elim="${origIdx}" title="${isElim ? 'Restaurar alternativa' : 'Riscar alternativa'}" aria-label="${isElim ? 'Restaurar alternativa' : 'Riscar alternativa'}"${ansState ? ' disabled' : ''}>${isElim ? '↶' : '×'}</button>` : ''}
          </div>
        `;
      }).join('');

      U.$$('.opt-btn', optsEl).forEach((btn) => {
        btn.addEventListener('click', () => {
          if (mcAnsweredMap[q.id]) return;
          const orig = Number(btn.dataset.orig);
          if (q.type === 'MS') {
            if (mcPendingMS.has(orig)) mcPendingMS.delete(orig);
            else mcPendingMS.add(orig);
            renderMC();
          } else {
            stopQuestionTimer();
            const ok = q.ans.includes(orig);
            const res = recordAnswer(q, ok);
            window.ALTAR_SFX?.play(ok ? (res.comboBonus ? 'combo' : 'correct') : 'wrong');
            mcAnsweredMap[q.id] = {
              selected: [orig],
              ok,
              xpEarned: res.xpEarned,
              comboBonus: res.comboBonus,
              recovered: res.recovered,
              timeSec: qElapsedSec
            };
            renderMC();
          }
        });
      });

      U.$$('[data-elim]', optsEl).forEach((btn) => {
        btn.addEventListener('click', () => {
          if (mcAnsweredMap[q.id]) return;
          const orig = Number(btn.dataset.elim);
          if (!mcEliminated[q.id]) mcEliminated[q.id] = new Set();
          if (mcEliminated[q.id].has(orig)) mcEliminated[q.id].delete(orig);
          else mcEliminated[q.id].add(orig);
          if (q.type === 'MS' && mcEliminated[q.id].has(orig)) mcPendingMS.delete(orig);
          renderMC();
        });
      });
    }

    if (fb) {
      if (ansState) {
        fb.classList.remove('hidden', 'ok', 'bad');
        fb.classList.add(ansState.ok ? 'ok' : 'bad');
        const xpTxt = ansState.comboBonus
          ? `+${ansState.xpEarned} XP (combo!)`
          : `+${ansState.xpEarned || 0} XP`;
        const recTxt = ansState.recovered ? ' • Volta por cima!' : '';
        const tTxt = typeof ansState.timeSec === 'number' ? ` em ${ansState.timeSec}s` : '';
        let msSummary = '';
        if (q.type === 'MS') {
          const dispOf = (origIdx) => {
            const pos = order.indexOf(origIdx);
            return pos >= 0 ? (letters[pos] || String(pos + 1)) : '?';
          };
          const pickedLetters = ansState.selected.map(dispOf).sort().join(', ') || 'nenhuma';
          const correctLetters = q.ans.map(dispOf).sort().join(', ');
          msSummary = `<div style="font-size:0.84rem;margin:4px 0 6px;opacity:0.95;"><strong>Você marcou:</strong> ${pickedLetters} &nbsp;•&nbsp; <strong>Corretas:</strong> ${correctLetters}</div>`;
        }
        fb.innerHTML = `
          <strong>${ansState.ok ? `✓ Correta${tTxt}! (${xpTxt}${recTxt})` : `✕ Incorreta${tTxt} — foi para Erros`}</strong><br>
          ${msSummary}${U.escapeHtml(q.exp)}
          <div class="ai-help-row">
            <button type="button" class="btn btn-sm" id="btnAiCopy">Copiar prompt p/ IA</button>
            <button type="button" class="btn btn-sm btn-teal" id="btnAiGemini">Explicar no Gemini</button>
            <button type="button" class="btn btn-sm" id="btnAiChatGpt">Explicar no ChatGPT</button>
          </div>
        `;
        const prompt = buildAiPrompt(q, ansState.selected);
        U.$('#btnAiCopy', fb)?.addEventListener('click', () => copyAndOpenAi(prompt, 'copy'));
        U.$('#btnAiGemini', fb)?.addEventListener('click', () => copyAndOpenAi(prompt, 'gemini'));
        U.$('#btnAiChatGpt', fb)?.addEventListener('click', () => copyAndOpenAi(prompt, 'chatgpt'));
      } else {
        fb.classList.add('hidden');
      }
    }
    function syncResetQueueButton() {
      const nextBtn = U.$('#btnNextQ');
      if (!nextBtn || !nextBtn.parentElement) return;
      let btn = U.$('#btnResetMcQueue');
      if (!btn) {
        btn = document.createElement('button');
        btn.type = 'button';
        btn.id = 'btnResetMcQueue';
        btn.className = 'btn btn-sm';
        btn.style.marginLeft = 'auto';
        btn.addEventListener('click', resetCurrentMcQueue);
        nextBtn.parentElement.appendChild(btn);
      }
      const hasProgress = mcQueue.some((item) =>
        Boolean(mcAnsweredMap[item.id]) || (mcEliminated[item.id] && mcEliminated[item.id].size > 0)
      );
      btn.textContent = trapOnly ? 'Zerar pegadinhas' : 'Zerar respostas';
      btn.classList.toggle('hidden', !hasProgress);
    }
    syncResetQueueButton();
  }

  function confirmMS() {
    const q = mcQueue[mcIdx];
    if (!q || q.type !== 'MS' || mcAnsweredMap[q.id]) return;
    if (mcPendingMS.size === 0) {
      U.toast('Marque ao menos uma opção.');
      return;
    }
    stopQuestionTimer();
    const sel = Array.from(mcPendingMS).sort((a, b) => a - b);
    const tgt = q.ans.slice().sort((a, b) => a - b);
    const ok = sel.length === tgt.length && sel.every((v, i) => v === tgt[i]);
    const res = recordAnswer(q, ok);
    window.ALTAR_SFX?.play(ok ? (res.comboBonus ? 'combo' : 'correct') : 'wrong');
    mcAnsweredMap[q.id] = {
      selected: sel,
      ok,
      xpEarned: res.xpEarned,
      comboBonus: res.comboBonus,
      recovered: res.recovered,
      timeSec: qElapsedSec
    };
    mcPendingMS.clear();
    renderMC();
  }

  // Resposta curta
  function rebuildShortQueue(doShuffle = false) {
    const ch = U.$('#chapterFilter')?.value || 'all';
    const list = D.SHORT_ANSWERS.filter((s) => ch === 'all' || s.ch === ch);
    shortQueue = doShuffle ? U.shuffle(list.slice()) : list;
    shortIdx = 0;
  }

  function renderShort() {
    const chEl = U.$('#shortChapter');
    const prog = U.$('#shortProgress');
    const qEl = U.$('#shortQuestion');
    const inp = U.$('#shortInput');
    const fb = U.$('#shortFeedback');
    if (!shortQueue.length) {
      if (chEl) chEl.textContent = '—';
      if (prog) prog.textContent = '0 / 0';
      if (qEl) qEl.textContent = 'Nenhum desafio para este filtro.';
      if (inp) inp.value = '';
      if (fb) fb.classList.add('hidden');
      return;
    }
    shortIdx = Math.max(0, Math.min(shortQueue.length - 1, shortIdx));
    const s = shortQueue[shortIdx];
    const les = D.LESSONS.find((l) => l.id === s.ch);
    if (chEl) chEl.textContent = les ? `Lição ${les.numero} — ${les.livro}` : s.ch;
    if (prog) prog.textContent = `${shortIdx + 1} / ${shortQueue.length}`;
    if (qEl) qEl.textContent = s.q;
    if (inp) inp.value = '';
    if (fb) fb.classList.add('hidden');
  }

  function checkShort() {
    ensureToday();
    const s = shortQueue[shortIdx];
    if (!s) return;
    const raw = (U.$('#shortInput')?.value || '').trim();
    const fb = U.$('#shortFeedback');
    if (!raw) {
      U.toast('Digite sua resposta primeiro.');
      return;
    }

    const ok = isShortMatch(raw, s.accepted);
    const sid = getShortId(s);
    const wasRevealed = shortRevealedSet.has(sid);
    const alreadySession = shortAnsweredSet.has(sid);
    let xpMsg = '';

    if (wasRevealed && !alreadySession) {
      xpMsg = ' (revelada — 0 XP)';
    } else if (!alreadySession) {
      shortAnsweredSet.add(sid);
      state.totalAnswered += 1;
      state.goalDone += 1;
      if (ok) {
        state.totalCorrect += 1;
        state.streak += 1;
        state.bestStreak = Math.max(state.bestStreak, state.streak);
        if (!state.claimed.shortPaid.includes(sid)) {
          state.claimed.shortPaid.push(sid);
          state.xp += 12;
          xpMsg = ' (+12 XP)';
        } else {
          xpMsg = ' (já pontuado)';
        }
        U.haptic(15, state.prefs.vibrate);
      } else {
        state.streak = 0;
        U.haptic([30, 30], state.prefs.vibrate);
      }
      persist();
    } else if (ok) {
      xpMsg = ' (1ª tentativa já salva)';
    }

    if (!ok) {
      shortAttempts[sid] = (shortAttempts[sid] || 0) + 1;
    }

    if (fb) {
      fb.classList.remove('hidden', 'ok', 'bad');
      fb.classList.add(ok ? 'ok' : 'bad');
      if (ok) {
        const heading = alreadySession && !wasRevealed
          ? `✓ Agora correto!${xpMsg}`
          : `✓ Excelente!${xpMsg}`;
        fb.innerHTML = `<strong>${heading}</strong> ${U.escapeHtml(s.exp)}`;
      } else if (wasRevealed) {
        fb.innerHTML = `<strong>✕ Ainda não.</strong> ${U.escapeHtml(s.exp)}`;
      } else {
        const hintLine = s.hint
          ? `<br><span class="muted" style="font-size:0.84rem;"><strong>Dica:</strong> ${U.escapeHtml(s.hint)}</span>`
          : '';
        fb.innerHTML = `<strong>✕ Ainda não.</strong> Tente novamente ou toque em <em>Revelar resposta</em>.${hintLine}`;
      }
    }
  }

  // Flashcards SRS
  function rebuildFlashQueue(doShuffle = false) {
    const ch = U.$('#chapterFilter')?.value || 'all';
    const base = fcSource === 'fast'
      ? D.FLASHCARDS.map((c) => ({ ...c, hasOpts: false }))
      : D.QUESTIONS.map((q) => ({
          id: `QFC_${q.id}`,
          ch: q.ch,
          front: formatQuizFlashFront(q),
          hasOpts: (q.type === 'ME' || q.type === 'MS') && Array.isArray(q.opts) && q.opts.length > 0,
          back: formatQuizFlashBack(q)
        }));
    const today = U.todayKey();
    const filtered = base.filter((c) => ch === 'all' || c.ch === ch);
    fcQueue = doShuffle
      ? U.shuffle(filtered.slice())
      : filtered.sort((a, b) => {
          const da = (state.srs[a.id]?.due || today) <= today ? 0 : 1;
          const db = (state.srs[b.id]?.due || today) <= today ? 0 : 1;
          return da - db;
        });
    fcIdx = 0;
  }

  function clearFcResetAnim() {
    if (fcResetRaf1) { cancelAnimationFrame(fcResetRaf1); fcResetRaf1 = null; }
    if (fcResetRaf2) { cancelAnimationFrame(fcResetRaf2); fcResetRaf2 = null; }
  }

  function resetFlashFaceInstant(card) {
    if (!card) return;
    clearFcResetAnim();
    if (card.classList.contains('flipped')) {
      card.classList.add('no-anim');
      card.classList.remove('flipped');
      void card.offsetWidth;
      fcResetRaf1 = requestAnimationFrame(() => {
        fcResetRaf1 = null;
        fcResetRaf2 = requestAnimationFrame(() => {
          fcResetRaf2 = null;
          card.classList.remove('no-anim');
        });
      });
    }
  }

  function renderFlash() {
    ensureToday();
    const card = U.$('#fcCard');
    resetFlashFaceInstant(card);

    const today = U.todayKey();
    const due = fcQueue.filter((c) => (state.srs[c.id]?.due || today) <= today).length;
    if (U.$('#fcDueChip')) U.$('#fcDueChip').textContent = `${due} p/ hoje`;
    if (U.$('#fcProgress')) U.$('#fcProgress').textContent = fcQueue.length ? `${fcIdx + 1} / ${fcQueue.length}` : '0 / 0';

    const btnFail = U.$('#btnFcFail');
    const btnHard = U.$('#btnFcHard');
    const btnOk = U.$('#btnFcOk');
    if (btnFail) { btnFail.textContent = 'Errei'; btnFail.setAttribute('aria-label', 'Errei — voltar para Caixa 1'); }
    if (btnHard) { btnHard.textContent = 'Difícil'; btnHard.setAttribute('aria-label', 'Difícil — repetir em breve'); }

    const c = fcQueue.length ? fcQueue[fcIdx % fcQueue.length] : null;
    if (!c) {
      if (card) card.classList.remove('tall');
      if (U.$('#fcFrontTag')) U.$('#fcFrontTag').textContent = 'Vazio';
      const ft = U.$('#fcFrontText');
      if (ft) {
        ft.classList.remove('has-opts');
        ft.textContent = 'Sem cards para este filtro.';
      }
      if (U.$('#fcBackText')) U.$('#fcBackText').textContent = '';
      if (U.$('#fcBackMeta')) U.$('#fcBackMeta').textContent = '';
      if (btnOk) { btnOk.textContent = 'Lembrei'; btnOk.setAttribute('aria-label', 'Lembrei'); }
      return;
    }

    const srs = state.srs[c.id] || { box: 1, due: today };
    const eligible = S.isFlashXpEligible(state, c.id);
    if (card) card.classList.toggle('tall', Boolean(c.hasOpts));
    if (U.$('#fcFrontTag')) U.$('#fcFrontTag').textContent = `Caixa ${srs.box} • ${c.ch}`;
    const ft = U.$('#fcFrontText');
    if (ft) {
      ft.classList.toggle('has-opts', Boolean(c.hasOpts));
      ft.textContent = c.front;
    }
    if (U.$('#fcBackText')) U.$('#fcBackText').textContent = c.back;
    if (U.$('#fcBackMeta')) {
      const dueStr = srs.due && srs.due.includes('-') ? `${srs.due}T12:00:00` : srs.due;
      U.$('#fcBackMeta').textContent = `Próxima revisão: ${U.formatDateBR(dueStr)}`;
    }
    if (btnOk) {
      btnOk.textContent = eligible ? 'Lembrei +5' : 'Lembrei';
      btnOk.setAttribute('aria-label', eligible ? 'Lembrei — ganhar 5 XP' : 'Lembrei — registrar revisão');
    }
  }

  function rateFlash(outcome) {
    ensureToday();
    if (!fcQueue.length) return;
    const c = fcQueue[fcIdx % fcQueue.length];
    if (!c) return;
    const earned = S.updateSrs(state, c.id, outcome);
    persist();
    if (outcome === 'ok') {
      U.toast(earned > 0 ? `Avançou! +${earned} XP` : 'Revisão salva.');
    } else if (outcome === 'fail') {
      U.toast('Voltou p/ Caixa 1.');
    }
    fcIdx = (fcIdx + 1) % fcQueue.length;
    renderFlash();
  }

  // ==================== PONTE PÚBLICA P/ EXTRAS v2.3 ====================
  window.ALTAR_APP = {
    recordQuickAnswer: (qObj, isOk) => {
      if (!qObj || !qObj.id) return { xpEarned: 0, comboBonus: false };
      return recordAnswer(qObj, Boolean(isOk));
    },
    recordQuickFlash: (cardId, outcome) => {
      if (!cardId) return 0;
      ensureToday();
      const earned = S.updateSrs(state, cardId, outcome);
      persist();
      return earned;
    },
    getLastExamGrade: () => {
      const hist = state.examHistory || [];
      if (hist.length && Number.isFinite(Number(hist[0].grade))) {
        return Number(hist[0].grade).toFixed(1).replace('.', ',');
      }
      return '—';
    },
    getQuizMode: () => currentQuizMode,
    getLessonReadState: (id) => ({
      isRead: state.readLessons.includes(id),
      label: getLessonReadLabel(id)
    }),
    toggleLessonRead,
    refreshState: () => {
      state = S.load();
      ensureToday();
      renderHeaderKPIs();
      updateDiagnostics();
    },
    setTrapMode,
    isTrapMode: () => trapOnly,
    isTrapQuestion
  };

  // ==================== JOGOS: PARES & CRONOLOGIA ====================
  function pausePairsTimer() {
    if (pairTimerId) {
      clearInterval(pairTimerId);
      pairTimerId = null;
    }
  }

  function ensurePairsTimerRunning() {
    const pairsPane = U.$('#gameMode-pairs');
    const jogoTab = U.$('#tab-jogo');
    const round = D.PAIR_ROUNDS && D.PAIR_ROUNDS[pairRound];
    if (!round || !pairsPane || !jogoTab || jogoTab.classList.contains('hidden') || pairsPane.classList.contains('hidden')) return;
    if (pairTimerId || pairMatched.size >= round.pairs.length) return;
    pairTimerId = setInterval(() => {
      pairElapsed += 1;
      if (U.$('#pairTimer')) U.$('#pairTimer').textContent = U.formatTime(pairElapsed);
    }, 1000);
  }

  function initPairsRound(roundIdx = pairRound) {
    pausePairsTimer();
    if (!Array.isArray(D.PAIR_ROUNDS) || !D.PAIR_ROUNDS.length) return;
    pairRound = (roundIdx + D.PAIR_ROUNDS.length) % D.PAIR_ROUNDS.length;
    pairSelLeft = null;
    pairSelRight = null;
    pairMatched = new Set();
    pairMistakes = 0;
    pairElapsed = 0;

    const round = D.PAIR_ROUNDS[pairRound];
    const leftArr = U.shuffle(round.pairs.map((p, i) => ({ idx: i, txt: p[0] })));
    const rightArr = U.shuffle(round.pairs.map((p, i) => ({ idx: i, txt: p[1] })));

    if (U.$('#pairRoundLabel')) U.$('#pairRoundLabel').textContent = `Rodada ${pairRound + 1} / ${D.PAIR_ROUNDS.length}`;
    if (U.$('#pairFound')) U.$('#pairFound').textContent = `Pares: 0/${round.pairs.length}`;
    if (U.$('#pairMistakes')) U.$('#pairMistakes').textContent = 'Erros: 0';
    if (U.$('#pairTimer')) U.$('#pairTimer').textContent = '00:00';
    const best = state.pairBest[pairRound];
    if (U.$('#pairBest')) U.$('#pairBest').textContent = best ? `Recorde: ${U.formatTime(best)}` : 'Recorde: —';

    const leftEl = U.$('#pairsLeft');
    const rightEl = U.$('#pairsRight');
    if (leftEl) leftEl.innerHTML = leftArr.map((it) => `<button type="button" class="tile" data-side="L" data-pidx="${it.idx}">${U.escapeHtml(it.txt)}</button>`).join('');
    if (rightEl) rightEl.innerHTML = rightArr.map((it) => `<button type="button" class="tile" data-side="R" data-pidx="${it.idx}">${U.escapeHtml(it.txt)}</button>`).join('');

    U.$$('#pairsLeft .tile, #pairsRight .tile').forEach((tile) => {
      tile.addEventListener('click', () => onPairClick(tile));
    });
    ensurePairsTimerRunning();
  }

  function onPairClick(tile) {
    if (tile.classList.contains('matched')) return;
    ensurePairsTimerRunning();
    const side = tile.dataset.side;
    const idx = Number(tile.dataset.pidx);
    if (side === 'L') {
      U.$$('#pairsLeft .tile').forEach((t) => t.classList.remove('selected'));
      tile.classList.add('selected');
      pairSelLeft = { idx, tile };
    } else {
      U.$$('#pairsRight .tile').forEach((t) => t.classList.remove('selected'));
      tile.classList.add('selected');
      pairSelRight = { idx, tile };
    }
    if (pairSelLeft && pairSelRight) {
      const a = pairSelLeft;
      const b = pairSelRight;
      pairSelLeft = null;
      pairSelRight = null;
      a.tile.classList.remove('selected');
      b.tile.classList.remove('selected');
      if (a.idx === b.idx) {
        a.tile.classList.add('matched');
        b.tile.classList.add('matched');
        pairMatched.add(a.idx);
        const total = D.PAIR_ROUNDS[pairRound].pairs.length;
        if (U.$('#pairFound')) U.$('#pairFound').textContent = `Pares: ${pairMatched.size}/${total}`;
        U.haptic(15, state.prefs.vibrate);
        if (pairMatched.size === total) {
          pausePairsTimer();
          ensureToday();
          const rKey = String(pairRound);
          let xpGain = 5;
          if (!state.claimed.pairRounds.includes(rKey)) {
            state.claimed.pairRounds.push(rKey);
            xpGain = 20;
          }
          state.xp += xpGain;
          const prevBest = state.pairBest[pairRound];
          if (!prevBest || pairElapsed < prevBest) state.pairBest[pairRound] = pairElapsed;
          persist();
          if (U.$('#pairBest')) U.$('#pairBest').textContent = `Recorde: ${U.formatTime(state.pairBest[pairRound])}`;
          U.toast(`Concluída em ${U.formatTime(pairElapsed)}! +${xpGain} XP`);
        }
      } else {
        pairMistakes += 1;
        if (U.$('#pairMistakes')) U.$('#pairMistakes').textContent = `Erros: ${pairMistakes}`;
        a.tile.classList.add('wrong');
        b.tile.classList.add('wrong');
        U.haptic([30, 30], state.prefs.vibrate);
        setTimeout(() => {
          a.tile.classList.remove('wrong');
          b.tile.classList.remove('wrong');
        }, 380);
      }
    }
  }

  function initChronoRound(idx = chronoRound, doShuffle = true) {
    if (!Array.isArray(D.CHRONO_ROUNDS) || !D.CHRONO_ROUNDS.length) return;
    chronoRound = (idx + D.CHRONO_ROUNDS.length) % D.CHRONO_ROUNDS.length;
    const round = D.CHRONO_ROUNDS[chronoRound];
    const base = round.items.map((txt, orig) => ({ orig, txt }));
    chronoOrder = doShuffle ? U.shuffle(base.slice()) : base;
    if (U.$('#chronoRoundLabel')) U.$('#chronoRoundLabel').textContent = `Rodada ${chronoRound + 1} / ${D.CHRONO_ROUNDS.length}`;
    if (U.$('#chronoTitle')) U.$('#chronoTitle').textContent = round.title;
    U.$('#chronoFeedback')?.classList.add('hidden');
    renderChronoList(null);
  }

  function renderChronoList(markResult) {
    const list = U.$('#chronoList');
    if (!list) return;
    list.innerHTML = chronoOrder.map((it, pos) => {
      const cls = markResult ? (it.orig === pos ? ' ok' : ' bad') : '';
      return `
        <div class="chrono-item${cls}">
          <div style="display:flex;align-items:center;gap:10px;min-width:0;">
            <span class="chrono-num">${pos + 1}</span>
            <span style="font-size:0.89rem;font-weight:600;">${U.escapeHtml(it.txt)}</span>
          </div>
          <div class="chrono-actions">
            <button type="button" class="icon-btn" data-cmove="${pos}" data-dir="-1" aria-label="Mover para cima"${pos === 0 ? ' disabled' : ''}>↑</button>
            <button type="button" class="icon-btn" data-cmove="${pos}" data-dir="1" aria-label="Mover para baixo"${pos === chronoOrder.length - 1 ? ' disabled' : ''}>↓</button>
          </div>
        </div>
      `;
    }).join('');
    U.$$('[data-cmove]', list).forEach((btn) => {
      btn.addEventListener('click', () => {
        const pos = Number(btn.dataset.cmove);
        const dir = Number(btn.dataset.dir);
        const tgt = pos + dir;
        if (tgt < 0 || tgt >= chronoOrder.length) return;
        const tmp = chronoOrder[pos];
        chronoOrder[pos] = chronoOrder[tgt];
        chronoOrder[tgt] = tmp;
        renderChronoList(null);
      });
    });
  }

  function checkChrono() {
    ensureToday();
    const okCount = chronoOrder.filter((it, pos) => it.orig === pos).length;
    const allOk = okCount === chronoOrder.length;
    renderChronoList(true);
    const fb = U.$('#chronoFeedback');

    let xpMsg = '';
    if (allOk) {
      const rKey = String(chronoRound);
      if (!state.claimed.chronoRounds.includes(rKey)) {
        state.claimed.chronoRounds.push(rKey);
        state.xp += 20;
        xpMsg = ' +20 XP';
      } else {
        xpMsg = ' (já pontuada hoje)';
      }
      persist();
      U.haptic([15, 25, 15], state.prefs.vibrate);
    }

    if (fb) {
      fb.classList.remove('hidden', 'ok', 'bad');
      fb.classList.add(allOk ? 'ok' : 'bad');
      fb.innerHTML = allOk
        ? `<strong>✓ Ordem perfeita! (${okCount}/${chronoOrder.length})${xpMsg}</strong>`
        : `<strong>${okCount}/${chronoOrder.length} na posição correta.</strong> Ajuste os itens em vermelho usando ↑ / ↓.`;
    }
  }

  // ==================== SIMULADO & CRONÔMETRO ====================
  function stopExamTimer() {
    if (examTimerId) {
      clearInterval(examTimerId);
      examTimerId = null;
    }
  }

  function stopFreeTimer() {
    if (freeTimerId) {
      clearInterval(freeTimerId);
      freeTimerId = null;
    }
    freeRunning = false;
  }

  function startExam(saved) {
    stopExamTimer();
    examEliminated = {};
    if (saved && Array.isArray(saved.questions) && saved.questions.length) {
      exam = saved;
    } else {
      const qs = U.shuffle(D.QUESTIONS.slice()).slice(0, Math.min(examLen, D.QUESTIONS.length));
      const orders = {};
      qs.forEach((q) => {
        const idxs = q.opts.map((_, i) => i);
        orders[q.id] = q.type === 'VF' ? idxs : U.shuffle(idxs.slice());
      });
      const totalSec = qs.length * 90;
      exam = { questions: qs, optOrders: orders, answers: {}, flags: [], cur: 0, remainSec: totalSec, totalSec };
    }
    state.savedExam = exam;
    persist();
    U.$('#examSetup')?.classList.add('hidden');
    U.$('#examResult')?.classList.add('hidden');
    U.$('#examActive')?.classList.remove('hidden');
    renderExamQuestion();
    examTimerId = setInterval(() => {
      if (!exam) return;
      exam.remainSec -= 1;
      if (U.$('#examTimer')) U.$('#examTimer').textContent = U.formatTime(exam.remainSec);
      if (exam.remainSec % 5 === 0) {
        state.savedExam = exam;
        safeSave();
      }
      if (exam.remainSec <= 0) submitExam();
    }, 1000);
  }

  function renderExamQuestion() {
    if (!exam) return;
    exam.cur = Math.max(0, Math.min(exam.questions.length - 1, exam.cur));
    const q = exam.questions[exam.cur];
    const order = exam.optOrders[q.id] || q.opts.map((_, i) => i);
    const chosen = exam.answers[q.id] || [];
    const elimSet = examEliminated[q.id] || new Set();
    const letters = ['A', 'B', 'C', 'D', 'E'];
    if (U.$('#examTimer')) U.$('#examTimer').textContent = U.formatTime(exam.remainSec);
    if (U.$('#examQText')) U.$('#examQText').textContent = `${exam.cur + 1}. ${q.q}`;
    U.$('#examMsHint')?.classList.toggle('hidden', q.type !== 'MS');
    const flagBtn = U.$('#btnExamFlag');
    if (flagBtn) flagBtn.textContent = exam.flags.includes(q.id) ? '★ Marcada' : 'Marcar p/ revisar';

    const dots = U.$('#examDots');
    if (dots) {
      dots.innerHTML = exam.questions.map((item, i) => {
        const cls = ['q-dot'];
        if ((exam.answers[item.id] || []).length) cls.push('answered');
        if (exam.flags.includes(item.id)) cls.push('flagged');
        if (i === exam.cur) cls.push('cur');
        return `<button type="button" class="${cls.join(' ')}" data-edot="${i}">${i + 1}</button>`;
      }).join('');
      U.$$('[data-edot]', dots).forEach((b) => {
        b.addEventListener('click', () => {
          exam.cur = Number(b.dataset.edot);
          renderExamQuestion();
        });
      });
    }

    const opts = U.$('#examQOpts');
    if (opts) {
      opts.innerHTML = order.map((origIdx, dispIdx) => {
        const keyLbl = q.type === 'VF' ? (origIdx === 0 ? 'V' : 'F') : (letters[dispIdx] || String(dispIdx + 1));
        const isElim = elimSet.has(origIdx);
        return `
        <div class="opt-row">
          <button type="button" class="opt-btn${chosen.includes(origIdx) ? ' selected' : ''}${isElim ? ' is-eliminated' : ''}" data-eorig="${origIdx}">
            <span class="opt-key">${keyLbl}</span>
            <span class="opt-text" style="flex:1;min-width:0;text-align:left;">${U.escapeHtml(q.opts[origIdx])}</span>
          </button>
          ${q.type !== 'VF' ? `<button type="button" class="opt-elim-btn${isElim ? ' is-active' : ''}" data-eelim="${origIdx}" title="${isElim ? 'Restaurar alternativa' : 'Riscar alternativa'}" aria-label="${isElim ? 'Restaurar alternativa' : 'Riscar alternativa'}">${isElim ? '↶' : '×'}</button>` : ''}
        </div>
      `;
      }).join('');
      U.$$('[data-eorig]', opts).forEach((btn) => {
        btn.addEventListener('click', () => {
          const orig = Number(btn.dataset.eorig);
          if (q.type === 'MS') {
            const set = new Set(exam.answers[q.id] || []);
            if (set.has(orig)) set.delete(orig);
            else set.add(orig);
            exam.answers[q.id] = Array.from(set).sort((a, b) => a - b);
          } else {
            exam.answers[q.id] = [orig];
          }
          state.savedExam = exam;
          safeSave();
          renderExamQuestion();
        });
      });
      U.$$('[data-eelim]', opts).forEach((btn) => {
        btn.addEventListener('click', () => {
          const orig = Number(btn.dataset.eelim);
          if (!examEliminated[q.id]) examEliminated[q.id] = new Set();
          if (examEliminated[q.id].has(orig)) examEliminated[q.id].delete(orig);
          else examEliminated[q.id].add(orig);
          renderExamQuestion();
        });
      });
    }
  }

  function submitExam() {
    if (!exam) return;
    ensureToday();
    stopExamTimer();
    let correct = 0;
    const details = exam.questions.map((q, idx) => {
      const sel = (exam.answers[q.id] || []).slice().sort((a, b) => a - b);
      const tgt = q.ans.slice().sort((a, b) => a - b);
      const ok = sel.length === tgt.length && sel.every((v, i) => v === tgt[i]);
      if (ok) {
        correct += 1;
        if (state.errors[q.id]) {
          delete state.errors[q.id];
          state.recoveredErrors = (state.recoveredErrors || 0) + 1;
        }
      } else {
        const prev = state.errors[q.id] || { note: '', count: 0 };
        state.errors[q.id] = { note: prev.note || '', count: prev.count + 1, last: new Date().toISOString() };
      }
      state.totalAnswered += 1;
      if (ok) state.totalCorrect += 1;
      if (!state.chapterStats[q.ch]) state.chapterStats[q.ch] = { answered: 0, correct: 0 };
      state.chapterStats[q.ch].answered += 1;
      if (ok) state.chapterStats[q.ch].correct += 1;
      return { q, sel, ok, origPos: idx + 1 };
    });

    const total = exam.questions.length;
    const wrong = total - correct;
    const spent = Math.max(1, exam.totalSec - exam.remainSec);
    const grade = Math.round((correct / total) * 100) / 10;
    const completionBonus = grade >= 6 ? 25 : 0;
    state.xp += correct * 8 + completionBonus;
    state.goalDone += total;
    state.savedExam = null;
    state.examHistory.unshift({ date: new Date().toISOString(), total, correct, grade, seconds: spent });
    state.examHistory = state.examHistory.slice(0, 30);
    lastExamResult = { total, correct, wrong, grade, spent, details };
    exam = null;
    persist();

    U.beep(state.prefs.sound);
    U.haptic([25, 40, 25], state.prefs.vibrate);
    U.$('#examActive')?.classList.add('hidden');
    U.$('#examResult')?.classList.remove('hidden');
    if (U.$('#examGrade')) U.$('#examGrade').textContent = grade.toFixed(1).replace('.', ',');
    if (U.$('#resCorrect')) U.$('#resCorrect').textContent = String(correct);
    if (U.$('#resWrong')) U.$('#resWrong').textContent = String(wrong);
    if (U.$('#resTime')) U.$('#resTime').textContent = U.formatTime(spent);
    if (U.$('#resPace')) U.$('#resPace').textContent = `${Math.round(spent / total)}s`;
    gabFilter = 'all';
    renderGabarito();
  }

  function renderGabarito() {
    const el = U.$('#examGabarito');
    if (!el || !lastExamResult) return;
    U.$('#btnGabAll')?.classList.toggle('active', gabFilter === 'all');
    U.$('#btnGabWrong')?.classList.toggle('active', gabFilter === 'wrong');
    const list = lastExamResult.details.filter((d) => gabFilter === 'all' || !d.ok);
    if (!list.length) {
      el.innerHTML = `<div class="study-block" style="margin-top:10px;text-align:center;"><p class="muted">Nenhum erro neste simulado! Parabéns!</p></div>`;
      return;
    }
    el.innerHTML = list.map((d, i) => `
      <div class="gabarito-item ${d.ok ? 'ok' : 'bad'}">
        <div class="quiz-head" style="margin-bottom:6px;">
          <span class="chip ${d.ok ? 'ok' : 'bad'}">${d.ok ? '✓ Acerto' : '✕ Erro'}</span>
          <span class="chip teal">${U.escapeHtml(d.q.ch)}</span>
        </div>
        <p style="font-weight:700;margin-bottom:6px;">${d.origPos}. ${U.escapeHtml(d.q.q)}</p>
        <p class="muted" style="font-size:0.86rem;"><strong>Correta:</strong> ${U.escapeHtml(d.q.ans.map((x) => d.q.opts[x]).join(' / '))}</p>
        ${!d.ok && d.sel.length ? `<p class="muted" style="font-size:0.86rem;"><strong>Sua escolha:</strong> ${U.escapeHtml(d.sel.map((x) => d.q.opts[x]).join(' / '))}</p>` : ''}
        <p style="font-size:0.86rem;margin-top:6px;">${U.escapeHtml(d.q.exp)}</p>
        <div class="ai-help-row">
          <button type="button" class="btn btn-sm" data-gab-ai="${i}" data-target="gemini">Explicar no Gemini</button>
          <button type="button" class="btn btn-sm" data-gab-ai="${i}" data-target="chatgpt">ChatGPT</button>
        </div>
      </div>
    `).join('');
    U.$$('[data-gab-ai]', el).forEach((btn) => {
      btn.addEventListener('click', () => {
        const d = list[Number(btn.dataset.gabAi)];
        if (d) copyAndOpenAi(buildAiPrompt(d.q, d.sel), btn.dataset.target);
      });
    });
  }

  function updateFreeTimerDisplay() {
    if (U.$('#freeTimerDisplay')) U.$('#freeTimerDisplay').textContent = U.formatTime(freeRemainSec);
    if (U.$('#btnFreeStart')) U.$('#btnFreeStart').textContent = freeRunning ? 'Pausar' : 'Iniciar';
  }

  function toggleFreeTimer() {
    if (freeRunning) {
      stopFreeTimer();
      updateFreeTimerDisplay();
      return;
    }
    freeRunning = true;
    updateFreeTimerDisplay();
    freeTimerId = setInterval(() => {
      freeRemainSec -= 1;
      if (freeRemainSec <= 0) {
        stopFreeTimer();
        freeRemainSec = 0;
        U.beep(state.prefs.sound);
        U.haptic([120, 80, 120], state.prefs.vibrate);
        U.toast('Tempo encerrado!');
      }
      updateFreeTimerDisplay();
    }, 1000);
  }

  // ==================== ERROS & DESEMPENHO ====================
  function renderErrorsTab() {
    const statsEl = U.$('#chapterStats');
    const adviceEl = U.$('#weakAdvice');
    if (statsEl) {
      let weakest = null;
      statsEl.innerHTML = D.LESSONS.map((l) => {
        const st = state.chapterStats[l.id] || { answered: 0, correct: 0 };
        const pct = st.answered > 0 ? Math.round((st.correct / st.answered) * 100) : 0;
        if (st.answered >= 2 && (!weakest || pct < weakest.pct)) weakest = { nome: `Lição ${l.numero}`, pct };
        return `
          <div class="stat-row">
            <div class="stat-top">
              <strong>Lição ${U.escapeHtml(l.numero)} — ${U.escapeHtml(l.livro)}</strong>
              <span class="chip ${st.answered === 0 ? '' : pct >= 75 ? 'ok' : pct >= 50 ? 'warn' : 'bad'}">${st.correct}/${st.answered} (${pct}%)</span>
            </div>
            <div class="progress-track"><div class="progress-fill" style="width:${pct}%;"></div></div>
          </div>
        `;
      }).join('');
      if (adviceEl) {
        const rec = state.recoveredErrors || 0;
        const recMsg = rec > 0 ? ` • Volta por cima: ${rec} erro${rec === 1 ? '' : 's'} recuperado${rec === 1 ? '' : 's'}.` : '';
        adviceEl.textContent = (weakest
          ? `Prioridade sugerida: revise ${weakest.nome} (atualmente ${weakest.pct}% de precisão).`
          : 'Responda questões para mapear seus pontos fortes e lições prioritárias.') + recMsg;
      }
    }

    const filter = U.$('#errFilter')?.value || 'all';
    const allErrIds = Object.keys(state.errors);
    const errIds = allErrIds.filter((id) => {
      const q = D.QUESTIONS.find((x) => x.id === id);
      if (!q) return false;
      return filter === 'all' || q.ch === filter;
    });

    if (U.$('#errCountChip')) {
      U.$('#errCountChip').textContent = `${allErrIds.length} erro${allErrIds.length === 1 ? '' : 's'} ativo${allErrIds.length === 1 ? '' : 's'}`;
    }

    const listEl = U.$('#errorsList');
    if (!listEl) return;
    if (!errIds.length) {
      listEl.innerHTML = `<div class="study-block" style="text-align:center;"><p class="muted">Nenhum erro ativo neste filtro. Continue firme!</p></div>`;
      return;
    }
    listEl.innerHTML = errIds.map((id) => {
      const q = D.QUESTIONS.find((x) => x.id === id);
      const err = state.errors[id];
      return `
        <div class="gabarito-item bad">
          <div class="quiz-head" style="margin-bottom:6px;">
            <span class="chip teal">${U.escapeHtml(q.ch)}</span>
            <button type="button" class="btn btn-sm" data-rm-err="${U.escapeHtml(id)}">Marcar dominada</button>
          </div>
          <p style="font-weight:700;margin-bottom:6px;">${U.escapeHtml(q.q)}</p>
          <p class="muted" style="font-size:0.85rem;margin-bottom:6px;"><strong>Correta:</strong> ${U.escapeHtml(q.ans.map((i) => q.opts[i]).join(' / '))}</p>
          <p style="font-size:0.85rem;margin-bottom:8px;">${U.escapeHtml(q.exp)}</p>
          <label class="sr-only" for="note_${U.escapeHtml(id)}">Anotação pessoal</label>
          <input type="text" id="note_${U.escapeHtml(id)}" data-err-note="${U.escapeHtml(id)}" placeholder="Sua anotação para não errar mais…" value="${U.escapeHtml(err.note || '')}">
        </div>
      `;
    }).join('');
    U.$$('[data-rm-err]', listEl).forEach((b) => {
      b.addEventListener('click', () => {
        delete state.errors[b.dataset.rmErr];
        state.recoveredErrors = (state.recoveredErrors || 0) + 1;
        persist();
        renderErrorsTab();
      });
    });
    U.$$('[data-err-note]', listEl).forEach((inp) => {
      inp.addEventListener('input', U.debounce(() => {
        const id = inp.dataset.errNote;
        if (state.errors[id]) {
          state.errors[id].note = inp.value;
          safeSave();
        }
      }, 250));
    });
  }

  // ==================== PLANO, MEDALHAS, HISTÓRICO & DIAGNÓSTICO ====================
  function renderPlanoTab() {
    ensureToday();
    const schedEl = U.$('#scheduleList');
    if (schedEl) {
      schedEl.innerHTML = D.SCHEDULE_ITEMS.map((item) => {
        const done = state.scheduleDone.includes(item.id);
        return `
          <label class="check-item${done ? ' done' : ''}">
            <input type="checkbox" data-sched="${U.escapeHtml(item.id)}"${done ? ' checked' : ''}>
            <span>${U.escapeHtml(item.label)}</span>
          </label>
        `;
      }).join('');
      U.$$('[data-sched]', schedEl).forEach((chk) => {
        chk.addEventListener('change', () => {
          const id = chk.dataset.sched;
          const idx = state.scheduleDone.indexOf(id);
          if (chk.checked && idx === -1) {
            state.scheduleDone.push(id);
            if (!state.claimed.schedule.includes(id)) {
              state.claimed.schedule.push(id);
              state.xp += 15;
              U.toast('Etapa concluída! +15 XP');
            } else {
              U.toast('Etapa remarcada.');
            }
          } else if (!chk.checked && idx !== -1) {
            state.scheduleDone.splice(idx, 1);
          }
          persist();
          renderPlanoTab();
        });
      });
    }
    if (U.$('#scheduleProgress')) U.$('#scheduleProgress').textContent = `${state.scheduleDone.length}/${D.SCHEDULE_ITEMS.length}`;

    const medEl = U.$('#medalsGrid');
    if (medEl) {
      medEl.innerHTML = D.MEDALS.map((m) => {
        const ok = m.check(state);
        return `
          <div class="medal-card${ok ? ' unlocked' : ''}">
            <div style="font-size:1.5rem;margin-bottom:4px;">${U.escapeHtml(m.icon)}</div>
            <strong style="font-size:0.88rem;display:block;">${U.escapeHtml(m.title)}</strong>
            <span class="muted" style="font-size:0.77rem;">${U.escapeHtml(m.desc)}</span>
          </div>
        `;
      }).join('');
    }

    const histEl = U.$('#examHistory');
    if (histEl) {
      if (!state.examHistory.length) {
        histEl.innerHTML = `<p class="muted" style="font-size:0.86rem;">Nenhum simulado entregue ainda.</p>`;
      } else {
        histEl.innerHTML = state.examHistory.map((h) => `
          <div class="history-row">
            <strong>${U.formatDateBR(h.date)}</strong>
            <span>${h.correct}/${h.total} acertos • ${U.formatTime(h.seconds)}</span>
            <span class="chip ${h.grade >= 8 ? 'ok' : h.grade >= 6 ? 'gold' : 'bad'}">Nota ${h.grade.toFixed(1).replace('.', ',')}</span>
          </div>
        `).join('');
      }
    }
    updateDiagnostics();
  }

  function updateDiagnostics() {
    if (U.$('#diagOnline')) U.$('#diagOnline').textContent = navigator.onLine ? 'Online' : 'Offline';
    if (U.$('#diagSize')) U.$('#diagSize').textContent = `${S.sizeKB()} KB`;
  }

  function syncAllAfterStateReplace() {
    stopExamTimer();
    stopFreeTimer();
    stopQuestionTimer();
    pausePairsTimer();
    exam = null;
    examEliminated = {};
    lastExamResult = null;
    mcAnsweredMap = {};
    mcOptionOrder = {};
    mcEliminated = {};
    mcPendingMS.clear();
    shortAnsweredSet.clear();
    shortRevealedSet.clear();
    shortAttempts = {};
    practiceErrorsOnly = false;
    trapOnly = false;
    syncTrapButton();
    state.prefs.theme = getValidTheme(state.prefs.theme);
    try { localStorage.setItem(THEME_KEY, state.prefs.theme); } catch (_) { /* noop */ }
    persist();
    applyPrefs();
    renderLessons();
    renderEstudosParte();
    rebuildMcQueue();
    rebuildShortQueue();
    renderShort();
    rebuildFlashQueue();
    renderFlash();
    initPairsRound(0);
    initChronoRound(0, true);
    U.$('#examActive')?.classList.add('hidden');
    U.$('#examResult')?.classList.add('hidden');
    U.$('#examSetup')?.classList.remove('hidden');
    U.$('#btnResumeExam')?.classList.toggle('hidden', !state.savedExam);
    renderErrorsTab();
    renderPlanoTab();
  }

  // ==================== BACKUP & COMPARTILHAR ====================
  async function copyBackup() {
    const json = S.exportJSON(state);
    try {
      await navigator.clipboard.writeText(json);
      U.toast('Backup copiado!');
    } catch (_) {
      window.prompt('Copie o JSON de backup abaixo:', json);
    }
  }

  async function pasteBackup() {
    try {
      const txt = await navigator.clipboard.readText();
      if (!txt) throw new Error('vazio');
      state = S.parseBackup(txt);
      syncAllAfterStateReplace();
      U.toast('Backup restaurado!');
    } catch (_) {
      const manual = window.prompt('Cole aqui o texto JSON do backup:');
      if (!manual) return;
      try {
        state = S.parseBackup(manual);
        syncAllAfterStateReplace();
        U.toast('Backup restaurado!');
      } catch (e) {
        U.toast('JSON inválido.');
      }
    }
  }

  function exportJson() {
    const blob = new Blob([S.exportJSON(state)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `arena-do-altar-backup-${U.todayKey()}.json`;
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    U.toast('.JSON baixado!');
  }

  function shareText(text) {
    if (navigator.share) {
      navigator.share({ title: 'Arena do Altar', text, url: location.href }).catch(() => {});
    } else if (navigator.clipboard) {
      navigator.clipboard.writeText(`${text}\n${location.href}`).then(() => U.toast('Link copiado!'));
    } else {
      U.toast('Copie o endereço do navegador.');
    }
  }

  // ==================== SERVICE WORKER & PWA ====================
  function initPWA() {
    window.addEventListener('beforeinstallprompt', (e) => {
      e.preventDefault();
      deferredInstallPrompt = e;
      U.$('#btnInstall')?.classList.remove('hidden');
    });
    U.$('#btnInstall')?.addEventListener('click', async () => {
      if (!deferredInstallPrompt) return;
      deferredInstallPrompt.prompt();
      await deferredInstallPrompt.userChoice;
      deferredInstallPrompt = null;
      U.$('#btnInstall')?.classList.add('hidden');
    });
    window.addEventListener('online', updateDiagnostics);
    window.addEventListener('offline', updateDiagnostics);

    const swEl = U.$('#diagSw');
    if (!('serviceWorker' in navigator)) {
      if (swEl) swEl.textContent = 'Indisponível';
      return;
    }
    navigator.serviceWorker.register('./sw.js')
      .then((reg) => {
        swRegistration = reg;
        if (swEl) swEl.textContent = reg.active ? 'Ativo (Offline)' : 'Instalando…';
        reg.addEventListener('updatefound', () => {
          const nw = reg.installing;
          if (!nw) return;
          nw.addEventListener('statechange', () => {
            if (nw.state === 'installed' && navigator.serviceWorker.controller) {
              U.$('#updateBar')?.classList.remove('hidden');
            }
            if (swEl && reg.active) swEl.textContent = 'Ativo (Offline)';
          });
        });
      })
      .catch(() => {
        if (swEl) swEl.textContent = 'Erro no SW';
      });
  }

  // ==================== BIND DE EVENTOS ====================
  function bindEvents() {
    U.$$('.nav-btn[data-tab]').forEach((btn) => {
      btn.addEventListener('click', () => switchTab(btn.dataset.tab));
    });

    U.$$('.subrail [data-atlas]').forEach((btn) => {
      btn.addEventListener('click', () => switchAtlas(btn.dataset.atlas));
    });

    // Estudos à parte
    U.$('#epSearchInput')?.addEventListener('input', U.debounce(renderEstudosParte, 120));
    U.$$('[data-ep-filter]').forEach((btn) => {
      btn.addEventListener('click', () => {
        epFilter = btn.dataset.epFilter || 'all';
        renderEstudosParte();
      });
    });
    const epGrid = U.$('#estudosParteGrid');
    if (epGrid) {
      epGrid.addEventListener('click', (e) => {
        const doneBtn = e.target.closest('[data-ep-done]');
        if (doneBtn) {
          toggleEpDone(doneBtn.dataset.epDone);
          return;
        }
        const copyBtn = e.target.closest('[data-ep-copy]');
        if (copyBtn) {
          const mod = getEstudosParteList().find((m) => m.id === copyBtn.dataset.epCopy);
          if (mod) copyEpSummary(mod);
          return;
        }
        const quizBtn = e.target.closest('[data-ep-quiz]');
        if (quizBtn) {
          trapOnly = false;
          syncTrapButton();
          practiceErrorsOnly = false;
          const cf = U.$('#chapterFilter');
          if (cf) cf.value = quizBtn.dataset.epQuiz;
          rebuildMcQueue();
          rebuildShortQueue();
          rebuildFlashQueue();
          switchTab('quiz');
          switchQuizMode('mc');
          return;
        }
        const lessonBtn = e.target.closest('[data-ep-lesson]');
        if (lessonBtn) {
          openLessonModal(lessonBtn.dataset.epLesson);
        }
      });
      epGrid.addEventListener('toggle', (e) => {
        const det = e.target.closest('details[data-ep-details]');
        if (!det) return;
        const id = det.dataset.epDetails;
        if (det.open) epOpenSet.add(id);
        else epOpenSet.delete(id);
      }, true);
    }

    // Topbar
    U.$('#btnFontDec')?.addEventListener('click', () => {
      state.prefs.fontScale = Math.max(0.85, Number(((state.prefs.fontScale || 1) - 0.05).toFixed(2)));
      applyPrefs();
      safeSave();
    });
    U.$('#btnFontInc')?.addEventListener('click', () => {
      state.prefs.fontScale = Math.min(1.25, Number(((state.prefs.fontScale || 1) + 0.05).toFixed(2)));
      applyPrefs();
      safeSave();
    });
    U.$('#btnFontToggle')?.addEventListener('click', () => {
      state.prefs.font = state.prefs.font === 'serif' ? 'sans' : 'serif';
      applyPrefs();
      safeSave();
      U.toast(state.prefs.font === 'serif' ? 'Fonte Serif' : 'Fonte Sans');
    });
    U.$('#btnThemeToggle')?.addEventListener('click', cycleTheme);
    U.$('#btnAccount')?.addEventListener('click', () => {
      A.renderAccountModal(state);
      U.openModal('#modalAccount');
    });
    U.$('#btnShareApp')?.addEventListener('click', () => shareText('Estude Levítico & Malaquias na Arena do Altar (Vestibular Bíblico 2027)!'));
    U.$('#btnShareApp2')?.addEventListener('click', () => shareText('Estude Levítico & Malaquias na Arena do Altar (Vestibular Bíblico 2027)!'));

    // Modais
    U.$('#btnCloseLesson')?.addEventListener('click', () => U.closeModal('#modalLesson'));
    U.$('#btnCloseRef')?.addEventListener('click', () => U.closeModal('#modalRef'));
    U.$('#btnCloseAccount')?.addEventListener('click', () => U.closeModal('#modalAccount'));
    ['modalLesson', 'modalRef', 'modalAccount'].forEach((id) => {
      U.$('#' + id)?.addEventListener('click', (e) => {
        if (e.target.id === id) U.closeModal('#' + id);
      });
    });

    // Busca global
    U.$('#globalSearchInput')?.addEventListener('input', U.debounce(runGlobalSearch, 140));
    U.$('#globalSearchInput')?.addEventListener('focus', () => {
      if ((U.$('#globalSearchInput')?.value || '').trim().length >= 2) runGlobalSearch();
    });
    U.$('#btnClearSearch')?.addEventListener('click', () => {
      if (U.$('#globalSearchInput')) U.$('#globalSearchInput').value = '';
      hideGlobalSearchResults();
    });

    // Diagrama do Altar
    U.$$('.altar-pin').forEach((pin) => {
      pin.addEventListener('click', () => renderAltar(pin.dataset.place));
      pin.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); renderAltar(pin.dataset.place); }
      });
    });

    // Timeline filter
    U.$$('[data-tl]').forEach((btn) => {
      btn.addEventListener('click', () => {
        U.$$('[data-tl]').forEach((b) => b.classList.toggle('active', b === btn));
        renderTimeline(btn.dataset.tl);
      });
    });

    // Glossário
    U.$('#glossarySearch')?.addEventListener('input', U.debounce(renderGlossary, 120));
    U.$('#glossaryFilter')?.addEventListener('change', renderGlossary);

    // Quiz
    U.$$('[data-qmode]').forEach((btn) => {
      btn.addEventListener('click', () => switchQuizMode(btn.dataset.qmode));
    });
    U.$('#chapterFilter')?.addEventListener('change', () => {
      practiceErrorsOnly = false;
      rebuildMcQueue();
      rebuildShortQueue();
      renderShort();
      rebuildFlashQueue();
      renderFlash();
    });
    U.$('#typeFilter')?.addEventListener('change', () => {
      practiceErrorsOnly = false;
      rebuildMcQueue();
    });
    U.$('#exTrapBtn')?.addEventListener('click', () => setTrapMode(!trapOnly));
    U.$('#btnShuffle')?.addEventListener('click', () => {
      if (currentQuizMode === 'short') {
        rebuildShortQueue(true);
        renderShort();
        U.toast('Desafios embaralhados!');
      } else if (currentQuizMode === 'flash') {
        rebuildFlashQueue(true);
        renderFlash();
        U.toast('Cards embaralhados!');
      } else {
        rebuildMcQueue(true);
        U.toast('Questões embaralhadas!');
      }
    });
    U.$('#chkShuffleOpts')?.addEventListener('change', (e) => {
      state.prefs.shuffleOpts = e.target.checked;
      mcOptionOrder = {};
      safeSave();
      applyPrefs();
      renderMC();
    });
    U.$('#btnConfirmMS')?.addEventListener('click', confirmMS);
    U.$('#btnPrevQ')?.addEventListener('click', () => { if (mcIdx > 0) { mcIdx -= 1; mcPendingMS.clear(); renderMC(); } });
    U.$('#btnNextQ')?.addEventListener('click', () => { if (mcIdx < mcQueue.length - 1) { mcIdx += 1; mcPendingMS.clear(); renderMC(); } });

    // Resposta curta
    U.$('#btnCheckShort')?.addEventListener('click', checkShort);
    U.$('#shortInput')?.addEventListener('keydown', (e) => { if (e.key === 'Enter') checkShort(); });
    U.$('#btnHintShort')?.addEventListener('click', () => {
      const s = shortQueue[shortIdx];
      if (s) U.toast(`Dica: ${s.hint}`);
    });
    U.$('#btnRevealShort')?.addEventListener('click', () => {
      const s = shortQueue[shortIdx];
      const fb = U.$('#shortFeedback');
      if (!s || !fb) return;
      const sid = getShortId(s);
      if (shortAnsweredSet.has(sid)) {
        fb.classList.remove('hidden', 'ok', 'bad');
        fb.innerHTML = `<strong>Resposta:</strong> ${U.escapeHtml(s.exp)}`;
        return;
      }
      shortRevealedSet.add(sid);
      fb.classList.remove('hidden', 'ok', 'bad');
      fb.innerHTML = `<strong>Resposta (0 XP):</strong> ${U.escapeHtml(s.exp)}`;
    });
    U.$('#btnPrevShort')?.addEventListener('click', () => {
      if (!shortQueue.length) return;
      shortIdx = (shortIdx - 1 + shortQueue.length) % shortQueue.length;
      renderShort();
    });
    U.$('#btnNextShort')?.addEventListener('click', () => {
      if (!shortQueue.length) return;
      shortIdx = (shortIdx + 1) % shortQueue.length;
      renderShort();
    });

    // Flashcards
    U.$$('[data-fcsource]').forEach((b) => {
      b.addEventListener('click', () => {
        U.$$('[data-fcsource]').forEach((x) => x.classList.toggle('active', x === b));
        fcSource = b.dataset.fcsource;
        rebuildFlashQueue();
        renderFlash();
      });
    });
    const flipCard = () => {
      const card = U.$('#fcCard');
      if (!card) return;
      clearFcResetAnim();
      card.classList.remove('no-anim');
      void card.offsetWidth;
      card.classList.toggle('flipped');
    };
    U.$('#fcCard')?.addEventListener('click', flipCard);
    U.$('#fcCard')?.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); flipCard(); }
    });
    U.$('#btnFcFail')?.addEventListener('click', () => rateFlash('fail'));
    U.$('#btnFcHard')?.addEventListener('click', () => rateFlash('hard'));
    U.$('#btnFcOk')?.addEventListener('click', () => rateFlash('ok'));
    U.$('#btnFcPrev')?.addEventListener('click', () => {
      if (!fcQueue.length) return;
      fcIdx = (fcIdx - 1 + fcQueue.length) % fcQueue.length;
      renderFlash();
    });
    U.$('#btnFcNext')?.addEventListener('click', () => {
      if (!fcQueue.length) return;
      fcIdx = (fcIdx + 1) % fcQueue.length;
      renderFlash();
    });

    // Jogos
    U.$$('[data-gmode]').forEach((b) => {
      b.addEventListener('click', () => {
        U.$$('[data-gmode]').forEach((x) => x.classList.toggle('active', x === b));
        const mode = b.dataset.gmode;
        U.$('#gameMode-pairs')?.classList.toggle('hidden', mode !== 'pairs');
        U.$('#gameMode-chrono')?.classList.toggle('hidden', mode !== 'chrono');
        if (mode === 'pairs') ensurePairsTimerRunning();
        else pausePairsTimer();
      });
    });
    U.$('#btnPairsReset')?.addEventListener('click', () => initPairsRound(pairRound));
    U.$('#btnPairsNext')?.addEventListener('click', () => initPairsRound(pairRound + 1));
    U.$('#btnChronoShuffle')?.addEventListener('click', () => initChronoRound(chronoRound, true));
    U.$('#btnChronoCheck')?.addEventListener('click', checkChrono);
    U.$('#btnChronoNext')?.addEventListener('click', () => initChronoRound(chronoRound + 1, true));

    // Prova & Cronômetro
    U.$$('[data-pmode]').forEach((b) => {
      b.addEventListener('click', () => {
        U.$$('[data-pmode]').forEach((x) => x.classList.toggle('active', x === b));
        U.$('#provaMode-exam')?.classList.toggle('hidden', b.dataset.pmode !== 'exam');
        U.$('#provaMode-timer')?.classList.toggle('hidden', b.dataset.pmode !== 'timer');
      });
    });
    U.$$('[data-elen]').forEach((b) => {
      b.addEventListener('click', () => {
        U.$$('[data-elen]').forEach((x) => x.classList.toggle('active', x === b));
        examLen = Number(b.dataset.elen) || 10;
      });
    });
    U.$('#btnStartExam')?.addEventListener('click', () => startExam(null));
    U.$('#btnResumeExam')?.addEventListener('click', () => {
      if (state.savedExam) startExam(state.savedExam);
    });
    U.$('#btnExamFlag')?.addEventListener('click', () => {
      if (!exam) return;
      const id = exam.questions[exam.cur].id;
      const idx = exam.flags.indexOf(id);
      if (idx === -1) exam.flags.push(id);
      else exam.flags.splice(idx, 1);
      state.savedExam = exam;
      safeSave();
      renderExamQuestion();
    });
    U.$('#btnExamPrev')?.addEventListener('click', () => { if (exam && exam.cur > 0) { exam.cur -= 1; renderExamQuestion(); } });
    U.$('#btnExamNext')?.addEventListener('click', () => { if (exam && exam.cur < exam.questions.length - 1) { exam.cur += 1; renderExamQuestion(); } });
    U.$('#btnSubmitExam')?.addEventListener('click', async () => {
      if (!exam) return;
      const answered = Object.values(exam.answers).filter((a) => a.length > 0).length;
      if (answered < exam.questions.length) {
        const ok = await confirmDialog({
          kicker: 'Entregar Simulado',
          title: 'Questões em branco',
          message: `Você respondeu ${answered} de ${exam.questions.length} questões. Deseja entregar e corrigir agora mesmo?`,
          confirmLabel: 'Entregar agora',
          cancelLabel: 'Continuar prova'
        });
        if (!ok || !exam) return;
      }
      submitExam();
    });
    U.$('#btnGabAll')?.addEventListener('click', () => { gabFilter = 'all'; renderGabarito(); });
    U.$('#btnGabWrong')?.addEventListener('click', () => { gabFilter = 'wrong'; renderGabarito(); });
    U.$('#btnNewExam')?.addEventListener('click', () => {
      U.$('#examResult')?.classList.add('hidden');
      U.$('#examSetup')?.classList.remove('hidden');
      U.$('#btnResumeExam')?.classList.toggle('hidden', !state.savedExam);
    });
    U.$('#btnPrintResult')?.addEventListener('click', () => window.print());
    U.$('#btnShareResult')?.addEventListener('click', () => {
      if (!lastExamResult) return;
      shareText(`Tirei nota ${lastExamResult.grade.toFixed(1).replace('.', ',')} (${lastExamResult.correct}/${lastExamResult.total}) no simulado Arena do Altar!`);
    });

    // Cronômetro livre
    U.$$('[data-preset]').forEach((b) => {
      b.addEventListener('click', () => {
        if (freeRunning) toggleFreeTimer();
        freePresetSec = (Number(b.dataset.preset) || 60) * 60;
        freeRemainSec = freePresetSec;
        updateFreeTimerDisplay();
      });
    });
    U.$('#btnFreeStart')?.addEventListener('click', toggleFreeTimer);
    U.$('#btnFreeReset')?.addEventListener('click', () => {
      if (freeRunning) toggleFreeTimer();
      freeRemainSec = freePresetSec;
      updateFreeTimerDisplay();
    });

    // Erros
    U.$('#errFilter')?.addEventListener('change', renderErrorsTab);
    U.$('#btnPracticeErrors')?.addEventListener('click', () => {
      const errIds = Object.keys(state.errors);
      if (!errIds.length) { U.toast('Sem erros ativos!'); return; }
      errIds.forEach((id) => delete mcAnsweredMap[id]);
      practiceErrorsOnly = true;
      trapOnly = false;
      syncTrapButton();
      if (U.$('#chapterFilter')) U.$('#chapterFilter').value = 'all';
      if (U.$('#typeFilter')) U.$('#typeFilter').value = 'all';
      rebuildMcQueue(true);
      switchTab('quiz');
      switchQuizMode('mc');
    });

    // Preferências
    U.$('#examDateInput')?.addEventListener('change', (e) => { state.prefs.examDate = e.target.value; applyPrefs(); safeSave(); });
    U.$('#dailyGoalSelect')?.addEventListener('change', (e) => { state.prefs.dailyGoal = Math.max(1, Number(e.target.value) || 10); persist(); });
    U.$('#themeSelect')?.addEventListener('change', (e) => setTheme(e.target.value, true, false));
    U.$('#fontSelect')?.addEventListener('change', (e) => { state.prefs.font = e.target.value; applyPrefs(); safeSave(); });
    U.$('#prefSound')?.addEventListener('change', (e) => { state.prefs.sound = e.target.checked; safeSave(); });
    U.$('#prefVibrate')?.addEventListener('change', (e) => { state.prefs.vibrate = e.target.checked; safeSave(); });
    U.$('#prefShuffleOpts')?.addEventListener('change', (e) => {
      state.prefs.shuffleOpts = e.target.checked;
      mcOptionOrder = {};
      applyPrefs();
      safeSave();
      renderMC();
    });

    // Backup & Reset
    U.$('#btnCopyBackup')?.addEventListener('click', copyBackup);
    U.$('#btnPasteBackup')?.addEventListener('click', pasteBackup);
    U.$('#btnExport')?.addEventListener('click', exportJson);
    U.$('#importJsonInput')?.addEventListener('change', (e) => {
      const file = e.target.files?.[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        try {
          state = S.parseBackup(String(reader.result || ''));
          syncAllAfterStateReplace();
          U.toast('.JSON importado!');
        } catch (_) {
          U.toast('Arquivo inválido.');
        }
      };
      reader.readAsText(file);
      e.target.value = '';
    });
    U.$('#btnResetAll')?.addEventListener('click', async () => {
      const ok = await confirmDialog({
        kicker: 'Atenção',
        title: 'Resetar todo o progresso?',
        message: 'Isso apaga XP, lições lidas, histórico de simulados e caderno de erros salvos neste aparelho. Essa ação não pode ser desfeita.',
        confirmLabel: 'Apagar tudo',
        cancelLabel: 'Manter dados',
        danger: true
      });
      if (!ok) return;
      state = S.resetAll();
      syncAllAfterStateReplace();
      U.toast('Progresso reiniciado.');
    });

    // Update Bar & Force Update
    U.$('#btnApplyUpdate')?.addEventListener('click', () => {
      if ('serviceWorker' in navigator && swRegistration && swRegistration.waiting) {
        let reloaded = false;
        const doReload = () => {
          if (!reloaded) {
            reloaded = true;
            location.reload();
          }
        };
        navigator.serviceWorker.addEventListener('controllerchange', doReload, { once: true });
        swRegistration.waiting.postMessage({ type: 'SKIP_WAITING' });
        setTimeout(doReload, 1200);
      } else {
        location.reload();
      }
    });
    U.$('#btnDismissUpdate')?.addEventListener('click', () => U.$('#updateBar')?.classList.add('hidden'));
    U.$('#btnForceUpdate')?.addEventListener('click', async () => {
      try {
        if ('caches' in window) {
          const keys = await caches.keys();
          await Promise.all(keys.map((k) => caches.delete(k)));
        }
        if ('serviceWorker' in navigator) {
          const regs = await navigator.serviceWorker.getRegistrations();
          await Promise.all(regs.map((r) => r.unregister()));
        }
        U.toast('Cache limpo! Recarregando…');
        setTimeout(() => location.reload(), 450);
      } catch (_) {
        location.reload();
      }
    });

    // Escape fecha apenas o modal do topo
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        const openModals = U.$$('.modal-backdrop:not(.hidden)');
        if (!openModals.length) return;
        const top = openModals[openModals.length - 1];
        if (top.id === 'modalConfirm') {
          resolveConfirm(false);
          return;
        }
        if (top.id === 'modalStudyText' && window.ALTAR_MIDIA && typeof window.ALTAR_MIDIA.stopTts === 'function') {
          window.ALTAR_MIDIA.stopTts();
        }
        U.closeModal(top);
      }
    });
  }

  // ==================== INICIALIZAÇÃO ====================
  function boot() {
    ensureToday();
    syncInitialTheme();
    if (typeof state.prefs.shuffleOpts !== 'boolean') {
      state.prefs.shuffleOpts = true;
      safeSave();
    }
    applyPrefs();
    renderHeaderKPIs();
    populateChapterFilters();
    renderKeyNumbers();
    renderLessons();
    renderAltar('altar-holocausto');
    renderTypology();
    renderWorshipCompare();
    renderTimeline('all');
    renderGlossary();
    renderAuthors();
    renderAlerts();
    renderEstudosParte();
    syncTrapButton();
    rebuildMcQueue();
    rebuildShortQueue();
    rebuildFlashQueue();
    switchQuizMode('mc');
    initPairsRound(0);
    initChronoRound(0, true);
    updateFreeTimerDisplay();
    if (state.savedExam) U.$('#btnResumeExam')?.classList.remove('hidden');
    renderPlanoTab();
    bindEvents();
    initPWA();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})();
