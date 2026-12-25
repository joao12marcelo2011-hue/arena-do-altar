/* Arena do Altar v1.3 — Banco Extra (Estilo Banca 2025 / Pegadinhas da Apostila) */
(function () {
  'use strict';

  const QUESTIONS = [
    // ==================== LIÇÃO 01 (4 extras) ====================
    {
      id: 'QX101', ch: 'L1', type: 'ME',
      q: 'É INCORRETO afirmar sobre Levítico (Lição 01):',
      opts: [
        '“santo” ocorre 73 vezes em Levítico.',
        'O livro foi escrito por volta de 1440 a.C.',
        'O capítulo 16 é chamado de “Sermão do Monte” do AT.',
        'Levítico é citado cerca de quarenta vezes no NT.'
      ],
      ans: [2],
      exp: 'Incorreta! O capítulo 19 (não o 16) é chamado de “Sermão do Monte” do AT (Elissen, 1993, p. 41).'
    },
    {
      id: 'QX102', ch: 'L1', type: 'ME',
      q: 'Qual das opções relaciona CORRETAMENTE as contagens da Lição 01?',
      opts: [
        '40× “Disse o Senhor a Moisés” • 56× “santo” • 73× citações no NT',
        '56× “Disse o Senhor a Moisés” • 73× “santo” • ≈40 citações no NT',
        '73× “Disse o Senhor a Moisés” • ≈40 citações no NT • 56× “santo”',
        '56× “Disse o Senhor a Moisés” • ≈40 “santo” • 73 citações no NT'
      ],
      ans: [1],
      exp: 'Tríade da L01: 56× “Disse o Senhor a Moisés”, 73× “santo”, ≈40 citações no NT.'
    },
    {
      id: 'QX103', ch: 'L1', type: 'ME',
      q: 'Complete: “A verdadeira adoração a Deus é evidenciada mediante o serviço ______, santo e ______ ao Reino.”',
      opts: ['voluntário; amoroso', 'obrigatório; formal', 'frequente; secreto', 'sacerdotal; antigo'],
      ans: [0],
      exp: 'Reflexão exata da Lição 01: “serviço voluntário, santo e amoroso ao Reino”.'
    },
    {
      id: 'QX104', ch: 'L1', type: 'VF',
      q: 'Verdadeiro ou Falso: A Lição 01 desenvolve detalhadamente a canonicidade e o gênero literário de Levítico, cumprindo todos os objetivos listados.',
      opts: ['Verdadeiro', 'Falso'],
      ans: [1],
      exp: 'Falso! Os objetivos citam canonicidade e gênero literário, mas o texto não desenvolve nenhum dos dois (alerta editorial).'
    },

    // ==================== LIÇÃO 02 (4 extras) ====================
    {
      id: 'QX201', ch: 'L2', type: 'ME',
      q: 'Complete (L02, item 2.2): “A ausência de ______ aponta para o compromisso de Cristo com a ______.”',
      opts: ['sal; aliança', 'azeite; unção', 'fermento; verdade', 'incenso; santidade'],
      ans: [2],
      exp: 'Ausência de fermento → compromisso com a verdade (Jo 14.6).'
    },
    {
      id: 'QX202', ch: 'L2', type: 'ME',
      q: 'Assinale a afirmação INCORRETA sobre a Lição 02:',
      opts: [
        'A queima fora do arraial simboliza a morte de Cristo fora da cidade.',
        'O sumo sacerdote sacrificava primeiro por si mesmo e depois pela nação.',
        'Sem o sangue do holocausto ninguém chegaria ao altar do incenso.',
        'Caim adorou por fé, enquanto Abel praticou apenas atos religiosos.'
      ],
      ans: [3],
      exp: 'Incorreta! Abel adorou por fé; Caim apenas com atos religiosos.'
    },
    {
      id: 'QX203', ch: 'L2', type: 'ME',
      q: 'Qual divergência textual existe na própria Lição 02 da apostila?',
      opts: [
        'Chama a oferta pelo pecado de “de restituição” e a pela culpa de “de substituição” na lista inicial.',
        'Atribui a autoria de Levítico a Malaquias.',
        'Cita 3 capítulos para Levítico na Bíblia Hebraica.',
        'Diz que havia 4 princípios da adoração no AT.'
      ],
      ans: [0],
      exp: 'Atenção! Na lista inicial troca “restituição” (Lv 4) e “substituição” (Lv 5), invertendo a L01 e o próprio item 2.4.'
    },
    {
      id: 'QX204', ch: 'L2', type: 'MS',
      q: 'Marque TODAS as afirmações corretas sobre a tipologia na Lição 02:',
      opts: [
        'Novilho → servo paciente e sofredor.',
        'Aves → inocência e pobreza (Lv 5.7; 2Co 8.9).',
        'O holocausto (Olah) era queimado apenas em parte.',
        'Cristo é a própria paz do cristão (Ef 2.14).'
      ],
      ans: [0, 1, 3],
      exp: 'O holocausto era inteiramente queimado no altar (não apenas em parte).'
    },

    // ==================== LIÇÃO 03 (4 extras) ====================
    {
      id: 'QX301', ch: 'L3', type: 'ME',
      q: 'Complete Mt 19.6 (L03, item 3.3): “Portanto, o que Deus ______ não o ______ o homem.”',
      opts: ['uniu; separe', 'ajuntou; aparte', 'ajuntou; separe', 'ligou; divida'],
      ans: [2],
      exp: 'Pegadinha de troca de palavra (estilo prova 2025): “ajuntou; separe”!'
    },
    {
      id: 'QX302', ch: 'L3', type: 'ME',
      q: 'Assinale a alternativa INCORRETA sobre Malaquias (Lição 03):',
      opts: [
        'Segundo a tradição, Malaquias nasceu em Judá e era sacerdote da casa de Arão.',
        'Malaquias encerra o AT e a coleção dos profetas menores.',
        'Na Bíblia Hebraica o livro tem três capítulos.',
        'A idolatria de Judá foi erradicada no exílio.'
      ],
      ans: [0],
      exp: 'Incorreta! Segundo a tradição (Moody, sd, p. 26), era um levita nascido em Sufa de Zebulom (não Judá).'
    },
    {
      id: 'QX303', ch: 'L3', type: 'ME',
      q: 'Qual divergência de datas sobre Neemias aparece entre os itens 1.3 e 2.1 da Lição 03?',
      opts: [
        '432 a.C. (volta à Pérsia, 2.1) × 433–425 a.C. (ausência, 1.3)',
        '537 a.C. × 516 a.C.',
        '457 a.C. × 444 a.C.',
        '1440 a.C. × 465 a.C.'
      ],
      ans: [0],
      exp: 'Fique ligado: item 2.1 cita 432 a.C.; item 1.3 cita 433–425 a.C.'
    },
    {
      id: 'QX304', ch: 'L3', type: 'VF',
      q: 'Verdadeiro ou Falso: A palavra “massa” também ocorre em Hc 1.1 e Zc 9.1; 12.1.',
      opts: ['Verdadeiro', 'Falso'],
      ans: [0],
      exp: 'Verdadeiro! Referências exatas do item 3.1 da Lição 03.'
    },

    // ==================== LIÇÃO 04 (4 extras) ====================
    {
      id: 'QX401', ch: 'L4', type: 'ME',
      q: 'Qual dos itens apresenta uma referência bíblica CORRIGIDA (fora da apostila) em relação ao texto da Lição 04?',
      opts: [
        'Colossenses 3.17 em vez de Filipenses 3.17 (fazer tudo em nome de Cristo).',
        'Malaquias 3.10 para “culto racional”.',
        'Atos 10.45 para Cornélio se prostrando diante de Pedro.',
        'Amós 4.15 para exclusividade da adoração.'
      ],
      ans: [0],
      exp: 'Cl 3.17 (não Fp 3.17) e At 10.25 (não At 10.45); “culto racional” é Rm 12.1; Am 4.15 não existe.'
    },
    {
      id: 'QX402', ch: 'L4', type: 'ME',
      q: 'Qual das opções NÃO pertence às quatro características da verdadeira adoração da Lição 04?',
      opts: ['Sincera', 'Teocêntrica', 'Antropocêntrica', 'Ultracircunstancial'],
      ans: [2],
      exp: 'Antropocêntrica (homem no centro) é o ERRO combatido; as 4 são Sincera, Teocêntrica, Cristocêntrica e Ultracircunstancial.'
    },
    {
      id: 'QX403', ch: 'L4', type: 'ME',
      q: 'Em Ml 1.6-7 (L04, 1.1), qual erro consistia em “ser tão mesquinho quanto possível”?',
      opts: ['Conveniência', 'Negligência', 'Completa desobediência', 'Cansaço espiritual'],
      ans: [0],
      exp: 'Conveniência = mesquinhos; negligência = não atentavam ao modo; completa desobediência = à própria maneira.'
    },
    {
      id: 'QX404', ch: 'L4', type: 'MS',
      q: 'Julgue e marque TODAS as verdadeiras sobre a Lição 04:',
      opts: [
        'A verdadeira adoração é cristocêntrica.',
        'Os sacerdotes ofereciam pão imundo na Casa de Deus.',
        'Ageu e Zacarias motivaram a reconstrução do templo.',
        'Deus examina apenas o gesto exterior de louvor.'
      ],
      ans: [0, 1, 2],
      exp: 'A Conclusão (1Sm 16.7) ensina que Deus examina também a motivação do coração — não apenas o gesto exterior.'
    }
  ];

  const SHORT_ANSWERS = [
    { id: 'SX101', ch: 'L1', q: 'Qual é o livro da Bíblia citado em Hb 7.11 como “sacerdócio ______”?', accepted: ['levitico'], hint: 'Nome do próprio livro estudado.', exp: '“Sacerdócio levítico” (Hb 7.11).' },
    { id: 'SX201', ch: 'L2', q: 'Que profeta citado por engano na L02 não possui o versículo 4.15?', accepted: ['amos', 'am'], hint: 'Vai apenas até o capítulo 4, versículo 13.', exp: 'Amós (Am 4.15 não existe).' },
    { id: 'SX301', ch: 'L3', q: 'Em que ano (a.C.) Neemias volta à Pérsia segundo o item 2.1 da L03?', accepted: ['432', '432 ac', '432 a c'], hint: 'Um ano antes de 433.', exp: '432 a.C. (em 1.3 a ausência é datada em 433–425 a.C.).' },
    { id: 'SX401', ch: 'L4', q: 'Qual é o número da PÁGINA de F. F. Bruce (2010) citado na Lição 04?', accepted: ['2026'], hint: 'Parece um ano recente!', exp: 'Página 2026 (2010 é o ano da obra).' }
  ];

  const FLASHCARDS = [
    { id: 'FX101', ch: 'L1', front: 'Lv 19.18 × Lc 10.27 (alerta)', back: 'A apostila diz que Jesus citou Lv 19.18; fora da apostila, em Lc 10.27 quem fala é um doutor da lei.' },
    { id: 'FX201', ch: 'L2', front: 'Erros de ref. na L02 🔎', back: 'Am 4.15 não existe (vai ao v. 13) • Jo 1.1-32 provavelmente queria indicar Jo 1.32.' },
    { id: 'FX301', ch: 'L3', front: 'Tradição sobre Malaquias (Moody)', back: 'Integrava a Grande Sinagoga e era levita de Sufa de Zebulom (não está no texto bíblico).' },
    { id: 'FX401', ch: 'L4', front: '3 erros de Ml 1.6-7', back: 'Conveniência (mesquinhez) • Negligência (modo) • Completa desobediência (própria maneira).' }
  ];

  const PAIR_ROUNDS = [
    {
      title: 'Alertas & Pegadinhas da Banca',
      pairs: [
        ['Cap. 19 de Levítico', '“Sermão do Monte” do AT'],
        ['Hebreus', '“Comentário de Levítico”'],
        ['Levítico (L02)', '“Evangelho do AT”'],
        ['Ageu e Zacarias', 'Motivaram a reconstrução do templo'],
        ['Cl 3.17 (não Fp 3.17)', 'Tudo em nome de Cristo'],
        ['Bruce, 2010, p. 2026', '2026 é a página (não o ano!)'],
        ['F. F. Bruce (apostila)', '2010 = ano • 2026 = página (não é gralha!)']
      ]
    }
  ];

  window.ALTAR_QUESTOES_EXTRAS = {
    QUESTIONS, SHORT_ANSWERS, FLASHCARDS, PAIR_ROUNDS
  };
})();
