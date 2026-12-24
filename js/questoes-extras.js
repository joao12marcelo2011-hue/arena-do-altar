/* Arena do Altar v1.2 — Banco Extra (Nível Prova / Pegadinhas de Banca) */
(function () {
  'use strict';

  const QUESTIONS = [
    // ==================== LIÇÃO 01 (4 extras) ====================
    {
      id: 'QX101', ch: 'L1', type: 'ME',
      q: 'Sobre a estrutura e a origem do livro de Levítico, assinale a alternativa INCORRETA:',
      opts: [
        'Em hebraico, o livro recebe o título Wayyiqra, baseado em suas palavras iniciais.',
        'A tradução grega Septuaginta (LXX) originou o título Leuitikón.',
        'A palavra "santo" e suas derivadas aparecem mais vezes do que a expressão "Disse o Senhor a Moisés".',
        'Os capítulos 1–7 tratam da consagração de Arão e do episódio de Nadabe e Abiú.'
      ],
      ans: [3],
      exp: 'Incorreta! Os caps. 1–7 tratam das leis das cinco ofertas; a consagração sacerdotal e Nadabe/Abiú estão nos caps. 8–10.'
    },
    {
      id: 'QX102', ch: 'L1', type: 'ME',
      q: 'Qual das opções relaciona CORRETAMENTE a contagem aproximada de Levítico apresentada na apostila?',
      opts: [
        '40× "Disse o Senhor a Moisés" • 56× "santo" • 73× citações no NT',
        '56× "Disse o Senhor a Moisés" • 73× "santo" • ~40× citações/alusões no NT',
        '73× "Disse o Senhor a Moisés" • ~40× "santo" • 56× citações no NT',
        '56× "Disse o Senhor a Moisés" • ~40× "santo" • 73× citações no NT'
      ],
      ans: [1],
      exp: 'Memorize a tríade: 56× "Disse o Senhor a Moisés", 73× "santo" (e derivadas) e ~40× citações ou alusões no NT.'
    },
    {
      id: 'QX103', ch: 'L1', type: 'ME',
      q: 'Qual bloco de capítulos de Levítico contém o chamado Código de Santidade, festas solenes e votos?',
      opts: ['Caps. 1–7', 'Caps. 8–10', 'Caps. 17–27', 'Caps. 11–16'],
      ans: [2],
      exp: 'Caps. 17–27 formam o bloco final de Levítico (Código de Santidade, festas e votos).'
    },
    {
      id: 'QX104', ch: 'L1', type: 'MS',
      q: 'Marque TODAS as afirmações corretas sobre a tribo de Levi e o sacerdócio:',
      opts: [
        'Gérson, Coate e Merari eram os três filhos de Levi.',
        'Todos os filhos de Merari podiam entrar no Santo dos Santos anualmente.',
        'O sacerdócio era exercido exclusivamente pela família de Arão (coatitas).',
        'Os demais levitas atuavam no transporte, guarda e serviço do Tabernáculo.'
      ],
      ans: [0, 2, 3],
      exp: 'Somente a linhagem de Arão (dos coatitas) exercia o sacerdócio; os outros levitas cuidavam do serviço auxiliar.'
    },

    // ==================== LIÇÃO 02 (4 extras) ====================
    {
      id: 'QX201', ch: 'L2', type: 'ME',
      q: 'Na Oferta de Manjares (Lv 2), todos os elementos abaixo eram permitidos, EXCETO:',
      opts: ['Sal', 'Azeite', 'Mel', 'Incenso'],
      ans: [2],
      exp: 'O mel (doçura natural transitória) e o fermento (pecado/corrupção) eram expressamente proibidos em Lv 2.'
    },
    {
      id: 'QX202', ch: 'L2', type: 'ME',
      q: 'Qual associação tipológica da Oferta de Manjares (Lv 2) está CORRETA?',
      opts: [
        'Fogo → ação do Espírito Santo; Azeite → juízo e provação',
        'Incenso → oração e adoração agradável; Sal → aliança incorruptível',
        'Mel → aliança eterna; Flor de farinha → corrupção humana',
        'Fermento → pureza de Cristo; Sal → doçura transitória'
      ],
      ans: [1],
      exp: 'Incenso = oração/adoração agradável; sal = aliança incorruptível. (Fogo = juízo; azeite = Espírito Santo).'
    },
    {
      id: 'QX203', ch: 'L2', type: 'ME',
      q: 'Um ofertante sem recursos financeiros tinha acesso ao altar em Lv 5.7 por meio de qual oferta animal?',
      opts: ['Novilho sem defeito', 'Bode da expiação', 'Aves (rolas ou pombinhas)', 'Carneiro de restituição'],
      ans: [2],
      exp: 'Aves (pombinhas ou rolas) representavam a acessibilidade aos pobres — Cristo que se fez pobre por nós.'
    },
    {
      id: 'QX204', ch: 'L2', type: 'MS',
      q: 'Marque TODAS as afirmações corretas comparando as ofertas de Levítico 1–5:',
      opts: [
        'A oferta pelo pecado (Lv 4) foca purificação e expiação de erros.',
        'A oferta pela culpa (Lv 5) enfatiza reparação de danos e restituição.',
        'A oferta pacífica (Lv 3) envolve paz e comunhão em refeição compartilhada.',
        'A oferta de manjares (Lv 2) exigia derramamento obrigatório de sangue.'
      ],
      ans: [0, 1, 2],
      exp: 'A oferta de manjares (Lv 2) era vegetal e sem sangue.'
    },

    // ==================== LIÇÃO 03 (4 extras) ====================
    {
      id: 'QX301', ch: 'L3', type: 'ME',
      q: 'Assinale a sequência cronológica CORRETA do período pós-exílico apresentada na apostila:',
      opts: [
        '516 (Templo) → 537 (Ciro) → 444 (Neemias) → 457 (Esdras)',
        '537 (Ciro) → 457 (Esdras) → 516 (Templo) → 433–425 (Malaquias)',
        '537 (Ciro) → 516 (Templo) → 457 (Esdras) → 444 (Neemias) → 433–425 (Malaquias)',
        '444 (Neemias) → 457 (Esdras) → 516 (Templo) → 537 (Ciro)'
      ],
      ans: [2],
      exp: 'Ordem exata: 537 a.C. (Ciro), 516 a.C. (Templo), 457 a.C. (Esdras), 444 a.C. (Neemias) e 433–425 a.C. (Malaquias).'
    },
    {
      id: 'QX302', ch: 'L3', type: 'ME',
      q: 'Sobre a divisão de capítulos de Malaquias no texto hebraico, é correto afirmar que:',
      opts: [
        'Possui 4 capítulos, exatamente como nas Bíblias em português.',
        'Possui 6 capítulos, um para cada disputa profética.',
        'Possui 3 capítulos, sendo Ml 3.19–24 correspondente a Ml 4.1–6 em português.',
        'Possui apenas 2 capítulos, fundindo juízo e restauração.'
      ],
      ans: [2],
      exp: 'No hebraico original são 3 capítulos; os versículos 3.19–24 equivalem ao capítulo 4 em português.'
    },
    {
      id: 'QX303', ch: 'L3', type: 'ME',
      q: 'Ao comparar passagens de Malaquias, qual par está CORRETAMENTE identificado?',
      opts: [
        'Ml 1.6–14 = dízimos no alfoli • Ml 3.10–11 = ofertas defeituosas',
        'Ml 1.6–14 = ofertas defeituosas • Ml 3.10–11 = dízimos e ofertas',
        'Ml 2.4–7 = Sol da Justiça • Ml 4.2 = aliança com Levi',
        'Ml 1.1 = amor eletivo • Ml 1.2–5 = sentença "massa"'
      ],
      ans: [1],
      exp: 'Não troque na prova: Ml 1.6–14 denuncia ofertas defeituosas; Ml 3.10–11 trata dos dízimos.'
    },
    {
      id: 'QX304', ch: 'L3', type: 'VF',
      q: 'Verdadeiro ou Falso: Malaquias profetizou durante a reconstrução inicial do Templo, antes de Esdras chegar a Jerusalém.',
      opts: ['Verdadeiro', 'Falso'],
      ans: [1],
      exp: 'Falso! Quando Malaquias ministrou (433–425 a.C.), o Templo (516) e os muros (444) já estavam reconstruídos.'
    },

    // ==================== LIÇÃO 04 (4 extras) ====================
    {
      id: 'QX401', ch: 'L4', type: 'ME',
      q: 'Identifique o par que NÃO apresenta erro de referência bíblica segundo os Alertas de Banca:',
      opts: [
        '“Fazer tudo em nome do Senhor” → Fp 3.17',
        'Cornélio prostrando-se diante de Pedro → At 10.45',
        '“Fazer tudo em nome do Senhor” → Cl 3.17',
        '“Culto racional” → Ml 3.10'
      ],
      ans: [2],
      exp: 'Correto é Cl 3.17 (não Fp 3.17), At 10.25 (não At 10.45) e Rm 12.1 para “culto racional”.'
    },
    {
      id: 'QX402', ch: 'L4', type: 'ME',
      q: 'Qual das opções abaixo NÃO faz parte das quatro características da verdadeira adoração em Malaquias?',
      opts: [
        'Reverente (Ml 1.6)',
        'Íntegra e pura, sem defeitos (Ml 1.8, 14)',
        'Fiel nas alianças (Ml 2.10–16)',
        'Limitada a rituais mecânicos externos'
      ],
      ans: [3],
      exp: 'As quatro marcas em Malaquias são: reverente, íntegra/pura, fiel nas alianças e generosa nos dízimos.'
    },
    {
      id: 'QX403', ch: 'L4', type: 'ME',
      q: 'No contexto de Malaquias 4.1–6, qual afirmação descreve corretamente o contraste do Dia do Senhor?',
      opts: [
        'Os soberbos serão julgados como palha; aos tementes nascerá o Sol da Justiça com cura.',
        'Tanto soberbos quanto tementes serão tratados como fermento proibido.',
        'O profeta promete a chegada de Moisés como precursor do Messias.',
        'As ofertas vegetais substituirão definitivamente a fé.'
      ],
      ans: [0],
      exp: 'Ml 4.1–6 contrasta o juízo dos soberbos (como palha) com a promessa do Sol da Justiça aos tementes, e anuncia Elias (João Batista).'
    },
    {
      id: 'QX404', ch: 'L4', type: 'MS',
      q: 'Marque TODAS as afirmações verdadeiras sobre a ponte entre Levítico, Malaquias e o Novo Testamento:',
      opts: [
        'Rm 12.1 resume o culto como sacrifício vivo, santo e agradável (“culto racional”).',
        'A adoração bíblica exige coerência entre o altar e a vida diária.',
        'No NT, João Batista cumpre a figura de Elias que prepara o caminho (Ml 3.1; 4.5).',
        'O termo grego porneia significa oferta voluntária de gratidão.'
      ],
      ans: [0, 1, 2],
      exp: 'Porneia significa imoralidade sexual, lembrada no alerta de santidade familiar (Ml 2.10–16).'
    }
  ];

  const SHORT_ANSWERS = [
    { id: 'SX101', ch: 'L1', q: 'Qual família levítica exercia exclusivamente o sacerdócio em Israel?', accepted: ['arao', 'familia de arao', 'coatitas'], hint: 'Irmão de Moisés.', exp: 'A família de Arão (dos coatitas).' },
    { id: 'SX201', ch: 'L2', q: 'Qual o segundo item proibido na Oferta de Manjares (além do fermento)?', accepted: ['mel'], hint: 'Doçura natural transitória.', exp: 'Mel (Lv 2).' },
    { id: 'SX301', ch: 'L3', q: 'Em que ano (a.C.) Esdras chegou para reforçar o ensino da Lei?', accepted: ['457', '457 ac', '457 a c'], hint: 'Entre 516 e 444 a.C.', exp: '457 a.C.' },
    { id: 'SX401', ch: 'L4', q: 'Termo teológico para adoração direcionada exclusivamente a Deus:', accepted: ['teocentrica', 'teocentrico'], hint: 'Começa com "teo" (Deus).', exp: 'Teocêntrica.' }
  ];

  const FLASHCARDS = [
    { id: 'FX101', ch: 'L1', front: 'Gérson, Coate e Merari × Arão', back: 'Os 3 filhos de Levi serviam no Tabernáculo; só a família de Arão exercia o sacerdócio.' },
    { id: 'FX201', ch: 'L2', front: 'Por que fermento e mel eram proibidos (Lv 2)?', back: 'Fermento = pecado/corrupção • Mel = doçura natural transitória.' },
    { id: 'FX301', ch: 'L3', front: '4 marcos pós-exílicos antes de Malaquias', back: '537 (Ciro) → 516 (Templo) → 457 (Esdras) → 444 (Neemias).' },
    { id: 'FX401', ch: 'L4', front: 'Ml 4.1–6 (Soberbos × Tementes)', back: 'Soberbos = palha • Tementes = Sol da Justiça com cura sob suas asas.' }
  ];

  const PAIR_ROUNDS = [
    {
      title: 'Pegadinhas de Banca & Tipologia',
      pairs: [
        ['Caps. 1–7 (Lv)', 'Leis das cinco ofertas'],
        ['Caps. 8–10 (Lv)', 'Sacerdotes e Nadabe/Abiú'],
        ['Lv 4 (Pecado)', 'Purificação e expiação'],
        ['Lv 5 (Culpa)', 'Reparação e restituição'],
        ['At 10.25', 'Cornélio diante de Pedro'],
        ['F. F. Bruce (apostila)', 'Gralha editorial “p. 2026”']
      ]
    }
  ];

  window.ALTAR_QUESTOES_EXTRAS = {
    QUESTIONS, SHORT_ANSWERS, FLASHCARDS, PAIR_ROUNDS
  };
})();
