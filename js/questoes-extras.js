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
    // ==================== RESPOSTAS CURTAS EXTRAS (+40: 10 por lição) ====================
  // Cole dentro do array SHORT_ANSWERS de js/questoes-extras.js (após SX401, com vírgula!)
  const SHORT_ANSWERS_LOTE_EXTRA = [
    // Lição 01 (SX102–SX111)
    { id: 'SX102', ch: 'L1', q: 'Qual é o texto base (referência) da Lição 01?', accepted: ['lv 27 28 34', 'lv 27.28-34', 'levitico 27 28 34', '27 28 34'], hint: 'Capítulo 27 de Levítico (ex.: Lv 27.28-34).', exp: 'Lv 27.28-34 (cabeçalho da Lição 01).' },
    { id: 'SX103', ch: 'L1', q: 'Aproximadamente quantas vezes Levítico é citado no Novo Testamento?', accepted: ['40', '40 vezes', 'cerca de 40', 'cerca de 40 vezes'], hint: 'Número redondo entre 35 e 45.', exp: 'Cerca de 40 vezes (L01, item 1.5).' },
    { id: 'SX104', ch: 'L1', q: 'Que referência de Levítico (“amarás o teu próximo”) resume o 2º mandamento citado no NT?', accepted: ['lv 19 18', 'lv 19.18', 'levitico 19 18', '19 18', '19.18'], hint: 'Capítulo 19, versículo 18 (ex.: Lv 19.18).', exp: 'Lv 19.18 (Mc 12.31; Lc 10.27; Rm 13.9; Gl 5.14).' },
    { id: 'SX105', ch: 'L1', q: 'Quem foi separado, junto com seus filhos, para o sacerdócio em Israel (Êx 28.1-3)?', accepted: ['arao', 'aarao'], hint: 'Irmão de Moisés.', exp: 'Arão e seus filhos (os demais levitas faziam tarefas auxiliares).' },
    { id: 'SX106', ch: 'L1', q: 'Qual é o nome da tradução do AT para o grego citada na Lição 01?', accepted: ['septuaginta', 'lxx'], hint: 'Também abreviada como LXX.', exp: 'Septuaginta (LXX). Na apostila: Vulgata Latina ← Septuaginta.' },
    { id: 'SX107', ch: 'L1', q: 'Qual tradução latina da Bíblia é citada na Lição 01 na origem do título “Levítico”?', accepted: ['vulgata', 'vulgata latina'], hint: 'Duas palavras (começa com V).', exp: 'Vulgata Latina. (Fora da apostila: o AT da Vulgata foi traduzido sobretudo do hebraico.)' },
    { id: 'SX108', ch: 'L1', q: 'Em qual capítulo de Levítico está a oferta pela culpa na tabela da Lição 01?', accepted: ['5', 'cap 5', 'capitulo 5', 'lv 5'], hint: 'Último da lista de 1 a 5.', exp: 'Capítulo 5 (Lv 5) — assegurava compensação às partes prejudicadas.' },
    { id: 'SX109', ch: 'L1', q: 'Segundo Lv 17.11 (L01, item 2.2), o que aspergido sobre o altar expia a culpa?', accepted: ['sangue', 'o sangue'], hint: 'Elemento vital do sacrifício.', exp: 'O sangue aspergido sobre o altar (Lv 17.11).' },
    { id: 'SX110', ch: 'L1', q: 'Qual autor citado na L01 (2006, p. 254) não aparece nas Referências finais?', accepted: ['beacon'], hint: 'Sobrenome com 6 letras, começa com B.', exp: 'Beacon (2006, p. 254) — alerta editorial da Lição 01.' },
    { id: 'SX111', ch: 'L1', q: 'Qual autor citado na apostila aparece com três anos diferentes (1984, 1993 e 2004)?', accepted: ['elissen'], hint: 'Começa com E.', exp: 'Elissen (1984 na L01/1.3, 1993 na L01/1.6 e 2004 na L03).' },

    // Lição 02 (SX202–SX211)
    { id: 'SX202', ch: 'L2', q: 'Qual apelido a Lição 02 dá a Levítico por apontar para a obra de Cristo na cruz?', accepted: ['evangelho do antigo testamento', 'evangelho do at', 'o evangelho do antigo testamento'], hint: '“_________ do Antigo Testamento”.', exp: '“Evangelho do Antigo Testamento” (não confundir com Hebreus = comentário de Levítico).' },
    { id: 'SX203', ch: 'L2', q: 'Na oferta de manjares (L02, item 2.2), que elemento simboliza o sofrimento de Cristo na cruz?', accepted: ['trigo esmagado', 'trigo'], hint: 'Grão moído/amassado.', exp: 'Trigo esmagado → sofrimento na cruz.' },
    { id: 'SX204', ch: 'L2', q: 'Na oferta de manjares (L02, item 2.2), que elemento simboliza a provação até a morte?', accepted: ['fogo'], hint: 'Usado no altar.', exp: 'Fogo → provação até a morte (Mt 27.45,46; Hb 2.18).' },
    { id: 'SX205', ch: 'L2', q: 'Na oferta de manjares (L02, item 2.2), que elemento representa a fragrância da vida de Cristo?', accepted: ['incenso'], hint: 'Aroma subindo diante de Deus.', exp: 'Incenso → fragrância da vida dele diante de Deus.' },
    { id: 'SX206', ch: 'L2', q: 'Na oferta de manjares (L02, item 2.2), a ausência de qual ingrediente aponta para a verdade?', accepted: ['fermento'], hint: 'Jo 14.6.', exp: 'Ausência de fermento → compromisso com a verdade (Jo 14.6).' },
    { id: 'SX207', ch: 'L2', q: 'Em qual capítulo de Levítico ocorre o Dia da Expiação (L02, item 1.3)?', accepted: ['16', 'cap 16', 'capitulo 16', 'lv 16'], hint: 'Entre 15 e 17.', exp: 'Levítico 16 (Lv 16) — entrada no Santo dos Santos.' },
    { id: 'SX208', ch: 'L2', q: 'Na oferta pelo pecado (L02, item 2.4), onde ocorria a queima que simboliza a morte fora da cidade?', accepted: ['fora do arraial', 'arraial'], hint: 'Três palavras: “fora do _____”.', exp: 'Fora do arraial (Lv 4.12).' },
    { id: 'SX209', ch: 'L2', q: 'Na Lição 02 (item 2.5), que animal simboliza Cristo como servo paciente e sofredor?', accepted: ['novilho'], hint: 'Is 53.1-7; Hb 12.2,3.', exp: 'Novilho (as aves representam inocência e pobreza).' },
    { id: 'SX210', ch: 'L2', q: 'No princípio 1.1 da L02, quem adorou a Deus com sinceridade por sua fé (em contraste com Caim)?', accepted: ['abel'], hint: 'Irmão de Caim.', exp: 'Abel adorou por fé; Caim praticou apenas atos religiosos.' },
    { id: 'SX211', ch: 'L2', q: 'Quantos princípios da adoração no AT são listados na Lição 02 (itens 1.1 a 1.6)?', accepted: ['6', 'seis', '6 principios'], hint: 'De 1.1 até 1.6.', exp: '6 princípios: verdadeira, exclusiva, sacrificial, reverente, alegre e respeitada (coletiva).' },

    // Lição 03 (SX302–SX311)
    { id: 'SX302', ch: 'L3', q: 'Qual é o significado da forma completa “Malakhyah” na Lição 03?', accepted: ['mensageiro de jeova', 'anjo de jeova', 'anjo ou mensageiro de jeova'], hint: 'Duas ou três palavras ligadas a Jeová.', exp: '“Anjo” ou “mensageiro de Jeová” (Maleachy = “meu mensageiro”).' },
    { id: 'SX303', ch: 'L3', q: 'Em quantas partes (afirmação + pergunta) o livro de Malaquias se organiza segundo a L03?', accepted: ['6', 'seis', '6 partes'], hint: 'O dobro de capítulos na Bíblia Hebraica.', exp: '6 partes (Ml 1.2,6; 2.14,17; 3.7,13).' },
    { id: 'SX304', ch: 'L3', q: 'Em que ano (a.C.) Esdras restaurou o culto em Jerusalém (L03, item 2.2)?', accepted: ['457', '457 ac', '457 a c'], hint: 'Entre 516 (Templo) e 444 (muros).', exp: '457 a.C.' },
    { id: 'SX305', ch: 'L3', q: 'Em que ano (a.C.) os muros de Jerusalém foram reerguidos e Neemias assumiu o governo?', accepted: ['444', '444 ac', '444 a c'], hint: 'Três algarismos iguais.', exp: '444 a.C. (Elissen, 2004, p. 344).' },
    { id: 'SX306', ch: 'L3', q: 'Qual é o sobrenome atribuído ao rei persa Artaxerxes I na Lição 03?', accepted: ['longimano'], hint: 'Começa com L (reinou de 465 a 425 a.C.).', exp: 'Longímano.' },
    { id: 'SX307', ch: 'L3', q: 'Em que ano do reinado de Artaxerxes Neemias voltou à metrópole (Ne 13.6,7)?', accepted: ['32', 'ano 32', 'trinta e dois', 'trigesimo segundo'], hint: 'Número entre 30 e 35.', exp: 'Ano 32 de Artaxerxes (Ne 13.6,7).' },
    { id: 'SX308', ch: 'L3', q: 'Quem é identificado pelo NT com a vinda de Elias prometida em Ml 4.5,6?', accepted: ['joao batista'], hint: 'Precursor de Jesus (Mc 1.2; Mt 11.10,14).', exp: 'João Batista.' },
    { id: 'SX309', ch: 'L3', q: 'Qual versículo de Romanos retoma “Amei a Jacó e aborreci Esaú” (Ml 1.2,3)?', accepted: ['rm 9 13', 'rm 9.13', 'romanos 9 13', '9 13', '9.13'], hint: 'Capítulo 9 de Romanos (ex.: Rm 9.13).', exp: 'Romanos 9.13 (Soares, 2003, p. 221).' },
    { id: 'SX310', ch: 'L3', q: 'Qual promessa aos dizimistas está em Malaquias 3.11 (L03, item 3.4)?', accepted: ['protecao', 'protecao contra o devorador'], hint: '3.10 = multiplicação; 3.12 = prosperidade.', exp: 'Proteção (Ml 3.11).' },
    { id: 'SX311', ch: 'L3', q: 'Segundo a tradição (Moody, sd, p. 26), qual era a terra natal de Malaquias?', accepted: ['sufa de zebulom', 'sufa'], hint: 'Três palavras (tribo de Zebulom).', exp: 'Sufa de Zebulom (tradição, não consta no texto bíblico).' },

    // Lição 04 (SX402–SX411)
    { id: 'SX402', ch: 'L4', q: 'Em Ml 1.12-13 (L04, item 1.2), que exclamação os sacerdotes entediados diziam?', accepted: ['que canseira', 'que tedio'], hint: '“Que _______!”', exp: '“Que canseira!” (ou “Que tédio!”).' },
    { id: 'SX403', ch: 'L4', q: 'Quais dois profetas motivaram a reconstrução do Templo (L04, item 1.3)?', accepted: ['ageu e zacarias', 'zacarias e ageu'], hint: 'Não são Esdras e Neemias.', exp: 'Ageu e Zacarias (Lopes, 2026).' },
    { id: 'SX404', ch: 'L4', q: 'Que tipo de pão os sacerdotes infiéis ofereciam profanando o santuário (L04, item 1.3)?', accepted: ['pao imundo', 'imundo'], hint: '“Pão _______”.', exp: 'Pão imundo.' },
    { id: 'SX405', ch: 'L4', q: 'Em Ml 1.6-7, qual erro consistia em ser o mais mesquinho possível ao sacrificar?', accepted: ['conveniencia'], hint: 'Um dos três erros do item 1.1.', exp: 'Conveniência.' },
    { id: 'SX406', ch: 'L4', q: 'Em Ml 1.6-7, qual erro consistia em não atentar para o modo de oferecer os sacrifícios?', accepted: ['negligencia'], hint: 'Começa com N.', exp: 'Negligência.' },
    { id: 'SX407', ch: 'L4', q: 'Complete Ml 1.10 (L04, item 1.3): “Eu não tenho ______ em vós, diz o Senhor dos Exércitos.”', accepted: ['prazer'], hint: '6 letras, começa com P.', exp: '“Eu não tenho prazer em vós…” (Ml 1.10).' },
    { id: 'SX408', ch: 'L4', q: 'Qual versículo de Atos realmente trata da prostração de Cornélio (não At 10.45)?', accepted: ['at 10 25', 'at 10.25', 'atos 10 25', '10 25', '10.25'], hint: 'Mesmo capítulo 10, 20 versículos antes.', exp: 'Atos 10.25 (At 10.45 trata do dom do Espírito aos gentios).' },
    { id: 'SX409', ch: 'L4', q: 'Que característica da verdadeira adoração coloca Deus no centro?', accepted: ['teocentrica', 'teocentrismo'], hint: 'Oposta a antropocêntrica.', exp: 'Teocêntrica (L04, item 2.2).' },
    { id: 'SX410', ch: 'L4', q: 'Que característica da verdadeira adoração coloca Jesus no centro?', accepted: ['cristocentrica', 'cristocentrismo'], hint: 'L04, item 2.3.', exp: 'Cristocêntrica (L04, item 2.3).' },
    { id: 'SX411', ch: 'L4', q: 'Em qual referência da Conclusão da L04 diz-se que Deus examina a motivação do coração?', accepted: ['1sm 16 7', '1 sm 16 7', '1sm 16.7', '1 samuel 16 7', '1samuel 16 7'], hint: 'Primeiro livro de Samuel (ex.: 1Sm 16.7).', exp: '1Sm 16.7 (oração de Davi: Sl 139.1,2).' }
  ];

  const FLASHCARDS = [
    { id: 'FX101', ch: 'L1', front: 'Lv 19.18 × Lc 10.27 (alerta)', back: 'A apostila diz que Jesus citou Lv 19.18; fora da apostila, em Lc 10.27 quem fala é um doutor da lei.' },
    { id: 'FX201', ch: 'L2', front: 'Erros de ref. na L02 🔎', back: 'Am 4.15 não existe (vai ao v. 13) • Jo 1.1-32 provavelmente queria indicar Jo 1.32.' },
    { id: 'FX301', ch: 'L3', front: 'Tradição sobre Malaquias (Moody)', back: 'Integrava a Grande Sinagoga e era levita de Sufa de Zebulom (não está no texto bíblico).' },
    { id: 'FX401', ch: 'L4', front: '3 erros de Ml 1.6-7', back: 'Conveniência (mesquinhez) • Negligência (modo) • Completa desobediência (própria maneira).' }
    // ==================== FLASHCARDS EXTRAS (+40: 10 por lição) ====================
  // Cole dentro do array FLASHCARDS de js/questoes-extras.js (após FX401, com vírgula!)
  const FLASHCARDS_LOTE_EXTRA = [
    // Lição 01 (FX102–FX111)
    { id: 'FX102', ch: 'L1', front: 'Relação Gênesis → Êxodo → Levítico (Beacon, 2006, p. 254)', back: 'Gênesis: chamado de Abraão e aliança. Êxodo: libertação do Egito, Sinai, leis e Tabernáculo. Levítico: manual dos sacerdotes e do povo para uma adoração eficaz e aceitável.' },
    { id: 'FX103', ch: 'L1', front: 'Objetivos da Lição 01 × alerta editorial', back: 'Os objetivos citam canonicidade, gênero literário, autoria e data, razão do livro e manual do sacerdote — porém o texto da apostila não desenvolve canonicidade nem gênero literário.' },
    { id: 'FX104', ch: 'L1', front: 'Provas do AT e do NT para a autoria mosaica (L01, item 1.2)', back: '56× “Disse o Senhor a Moisés”; livros do AT (Js, Rs, Ed, Ne, Dn); Jesus orientou o leproso curado ao sacerdote (Mt 8.1-4; Lv 14.3,10); o NT chama o conjunto de “lei de Moisés” (At 13.39; 15.5; Hb 10.28).' },
    { id: 'FX105', ch: 'L1', front: 'Cinco esferas do alcance da santidade em Levítico (L01, item 2.2)', back: 'Tabernáculo e móveis (Lv 8.10,11), sacerdotes (8.12,13), vestes (16.4,32), ofertas (22.12) e festas (23.2,4) — tudo santo para que Israel também fosse santo (Lv 20.26).' },
    { id: 'FX106', ch: 'L1', front: 'Ordem de estudo de Levítico: crianças judias × cristãos (L01, item 1.5)', back: 'Era o primeiro livro estudado pelas crianças judias e costuma ser um dos últimos estudados pelos cristãos.' },
    { id: 'FX107', ch: 'L1', front: 'Citações de Lv 19.18 e de santidade no NT (L01, item 1.6)', back: 'Amor ao próximo (Lv 19.18): Jesus (Mc 12.31; Lc 10.27*) e Paulo (Rm 13.9; Gl 5.14). Santidade (Lv 11.44; 20.26): Pedro (1Pe 1.16).' },
    { id: 'FX108', ch: 'L1', front: 'Função dos levitas não sacerdotes × Arão e filhos (L01, item 2.3)', back: 'Levitas não sacerdotes: tarefas auxiliares de limpeza, organização e arrumação (1Cr 15.2). Arão e seus filhos: separados para o sacerdócio (Êx 28.1-3; Lv 8-10).' },
    { id: 'FX109', ch: 'L1', front: 'Autores e alertas bibliográficos da Lição 01', back: 'Champlin (2001, p. 477 e 479), Elissen (1984 p. 25; 1993 p. 41 — e 2004 na L03), Moody (sd), Hoff (1995, p. 77) e Beacon (2006, p. 254 — citado no texto, mas ausente nas Referências).' },
    { id: 'FX110', ch: 'L1', front: 'Vulgata Latina na apostila × conferência externa (L01)', back: 'Na apostila, diz-se que foi traduzida do grego para o latim (via Septuaginta). Fora da apostila, o AT da Vulgata foi traduzido principalmente do hebraico.' },
    { id: 'FX111', ch: 'L1', front: 'Oferta pelo pecado (Lv 4) × oferta pela culpa (Lv 5) na L01', back: 'Pelo pecado (Lv 4): pecados sem intenção (ignorância, negligência ou imprudência) — restaurava comunhão. Pela culpa (Lv 5): pecados contra Deus e pessoas — assegurava compensação às partes prejudicadas.' },

    // Lição 02 (FX202–FX211)
    { id: 'FX202', ch: 'L2', front: 'Reflexão da Lição 02', back: '“Deus não se agrada de um culto que se impõe pelo ritualismo.”' },
    { id: 'FX203', ch: 'L2', front: 'Divergência “restituição” × “substituição” na Lição 02', back: 'Na lista introdutória, a L02 chama Lv 4 (pecado) de “restituição” e Lv 5 (culpa) de “substituição”; mas o item 2.4 diz que Lv 4 tipifica substituição e a L01 coloca a compensação em Lv 5.' },
    { id: 'FX204', ch: 'L2', front: 'Item 2.5 da L02: “oferta de animais” × Lv 5.14-19', back: 'A referência bíblica Lv 5.14-19 fala de carneiro, mas a apostila associa novilho (servo paciente e sofredor) e aves (inocência e pobreza — Lv 5.7).' },
    { id: 'FX205', ch: 'L2', front: 'Tríplice ação da paz de Cristo na oferta pacífica (L02, item 2.3)', back: 'Cristo trouxe a paz (Cl 1.20), anunciou a paz (Ef 2.17) e é a própria paz (Ef 2.14).' },
    { id: 'FX206', ch: 'L2', front: 'Caminho entre o altar do holocausto e o altar do incenso (L02, item 1.3)', back: 'Era marcado pelo sangue: sem o sangue do holocausto, ninguém chegaria ao altar do incenso (Hb 10.22).' },
    { id: 'FX207', ch: 'L2', front: 'Título × conteúdo do item 1.6 na Lição 02', back: 'O título diz “A adoração deve ser respeitada”, mas o texto ensina a adoração coletiva nas “santas convocações” (Lv 23), que a adoração individual não substituía.' },
    { id: 'FX208', ch: 'L2', front: 'Definição de idolatria na Lição 02 (item 1.2)', back: 'Colocar qualquer coisa no lugar de Deus ou ao lado dEle (Êx 20.3-6).' },
    { id: 'FX209', ch: 'L2', front: 'Reverência × alegria no culto levítico (L02, itens 1.4 e 1.5)', back: 'Reverência (sarça, Sinai, temor) não é frieza: caminha com alegria, canto e música instrumental dos levitas (1Cr 15.16; 2Cr 5.12-14; Sl 100; 150).' },
    { id: 'FX210', ch: 'L2', front: 'Pobreza de Cristo representada nas aves (L02, item 2.5)', back: 'As aves (Lv 5.7; 12.8) apontam para inocência e pobreza, iniciada quando Cristo se esvaziou de sua glória (2Co 8.9; Fp 2.6-8; Jo 17.5; Lc 9.58).' },
    { id: 'FX211', ch: 'L2', front: 'Erros de grafia e referências na Lição 02 🔎', back: 'Texto base grafado “Lv 9.15.24” (sem hífen); referências confusas “Lv 22.18-20-25” e “14.7;18”; “Am 4.15” não existe (vai ao v. 13); “Jo 1.1-32” parece visar Jo 1.32.' },

    // Lição 03 (FX302–FX311)
    { id: 'FX302', ch: 'L3', front: 'Reflexão da Lição 03', back: '“É da vontade expressa de Deus que levemos a sério o nosso relacionamento com Ele, com a família e com a sociedade.”' },
    { id: 'FX303', ch: 'L3', front: 'Referências das 6 perguntas retóricas em Malaquias (L03, item 1.2)', back: 'As seis partes trazem afirmação e pergunta (“vós dizeis” / “perguntais”) em Ml 1.2,6; 2.14,17; 3.7,13.' },
    { id: 'FX304', ch: 'L3', front: 'Ausências que ajudam a datar Malaquias (L03, item 1.3)', back: 'O livro não cita os muros, a construção da Casa de Deus, Esdras nem Neemias — concluindo-se que o Templo já estava pronto (pelo menos um século após o retorno).' },
    { id: 'FX305', ch: 'L3', front: 'Efeito da falta de dízimos em Judá (L03, item 2.2)', back: 'O povo reteve os dízimos, as colheitas fracassaram e, sem sustento, os sacerdotes passaram a tratar o Templo com descuido e indiferença (Elissen, 2004, p. 344).' },
    { id: 'FX306', ch: 'L3', front: 'Outras ocorrências de “massa” citadas na L03 (item 3.1)', back: 'Além de Ml 1.1 (“peso, sentença pesada, oráculo, pronunciamento, profecia”), o termo aparece em Hc 1.1 e Zc 9.1; 12.1.' },
    { id: 'FX307', ch: 'L3', front: 'Situação da idolatria de Judá em Malaquias (Introdução da L03)', back: 'Foi definitivamente erradicada durante o exílio na Babilônia; o problema pós-exílico passou a ser o relacionamento com Deus e com a família.' },
    { id: 'FX308', ch: 'L3', front: 'Duplo papel do cristão no culto (L03, item 3.2)', back: 'Somos sacerdotes (1Pe 2.9; Ap 1.6; 5.10) e também oferta: entregar os corpos como sacrifício vivo, santo e agradável é o culto racional (Rm 12.1).' },
    { id: 'FX309', ch: 'L3', front: 'Três princípios finais da Lição 03 (para Judá e a Igreja)', back: '1. Culto verdadeiro • 2. Casamento indissolúvel • 3. Dízimos e ofertas.' },
    { id: 'FX310', ch: 'L3', front: 'Divergência de datas sobre Neemias na Lição 03', back: 'No item 1.3 (Soares, 2003), a ausência é datada em 433–425 a.C.; no item 2.1 (Elissen, 2004), diz-se que governou de 444 até voltar à Pérsia em 432 a.C.' },
    { id: 'FX311', ch: 'L3', front: 'Alertas bibliográficos e de escopo da Lição 03', back: 'Moody (sd, p. 26) é citado sem constar nas Referências; Garner e Adeyemo aparecem nas Referências sem citação no texto; Ml 2.10-16 não é explicado versículo por versículo.' },

    // Lição 04 (FX402–FX411)
    { id: 'FX402', ch: 'L4', front: 'Cansaço espiritual dos sacerdotes em Ml 1.12-13 (L04, item 1.2)', back: 'Eles diziam “Que canseira!” (ou “Que tédio!”), julgando a adoração enfadonha e buscando um “Deus de conveniência” (Aplicação Pessoal, 2007, p. 1202).' },
    { id: 'FX403', ch: 'L4', front: 'Três atitudes pelas quais pecamos no culto (L04, item 1.3)', back: 'Irreverência, superficialidade e leviandade (Lopes, 2026).' },
    { id: 'FX404', ch: 'L4', front: 'Citação literal de Malaquias 1.10 na Lição 04', back: '“Eu não tenho prazer em vós, diz o Senhor dos Exércitos, nem aceitarei da vossa mão a vossa oferta.”' },
    { id: 'FX405', ch: 'L4', front: 'Prostração reverente na adoração teocêntrica (L04, item 2.2)', back: 'AT: Gn 24.26; Êx 12.27; 34.8,9; 2Cr 29.29; Ne 8.6; Sl 95.6. NT e céu: Mt 2.11; 1Co 14.25; Ap 1.17; 19.1-4 (alerta: At 10.45 → At 10.25).' },
    { id: 'FX406', ch: 'L4', front: 'Passagens da adoração ultracircunstancial (L04, item 2.4)', back: '2Cr 20.2-15, Hc 3.17,18, At 16.25 (prisão), Fp 4.12,13 (abundância e escassez), Sl 57.7 e Sl 18.3.' },
    { id: 'FX407', ch: 'L4', front: 'Adoração sincera × mecânica (L04, item 2.1)', back: 'Nasce do desejo de glorificar a Deus (Sl 103.1,2; Jo 4.23); há quem cante sem adorar (Am 5.23; Is 29.13; Mc 7.6,7). Sem sinceridade, é ritual sem valor (Is 1.11-14).' },
    { id: 'FX408', ch: 'L4', front: 'Alerta de texto base × foco temático na Lição 04', back: 'O texto base oficial é Ml 3.10-11 (dízimos e proteção), embora o corpo da lição se concentre nas advertências de Ml 1.6-14.' },
    { id: 'FX409', ch: 'L4', front: '“Culto bíblico ou anátema”: o que Deus rejeita (L04, item 1.3)', back: 'Segunda verdade de Lopes (2026): Deus não aceita fogo estranho, sacrifícios impuros nem menos que o melhor; exige sinceridade, zelo, amor, alegria e deleite.' },
    { id: 'FX410', ch: 'L4', front: 'Autores citados e ausentes nas Referências da Lição 04', back: 'Lopes (2026) e Aplicação Pessoal (2007, p. 1201-1202) aparecem no corpo do texto, mas não constam nas Referências finais da lição.' },
    { id: 'FX411', ch: 'L4', front: 'Contraste entre a reflexão da Lição 01 e a da Lição 04', back: 'L01: serviço voluntário, santo e amoroso ao Reino. L04: adorar “em espírito e em verdade” (Jo 4.23,24), a partir de um “culto racional” (Rm 12.1).' }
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
        ['Bruce, 2010, p. 2026', '2026 é a página (não o ano!)']      ]
    }
  ];

  window.ALTAR_QUESTOES_EXTRAS = {
    QUESTIONS, SHORT_ANSWERS, FLASHCARDS, PAIR_ROUNDS
  };
})();
