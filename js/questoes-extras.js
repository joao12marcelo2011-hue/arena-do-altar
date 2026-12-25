/* Arena do Altar v2.6 — Banco Extra Expandido (176 questões: 44/lição • 80 resp. curtas: 20/lição • 120 flashcards: 30/lição • 6 rodadas de pares) */
/* UTF-8 limpo | Fechamento })(); corrigido | Flag trap: true p/ filtro "Só Pegadinhas" */
(function () {
  'use strict';

  const QUESTIONS = [
    // ==================== LIÇÃO 01 — 4 extras originais (QX101–QX104) + 40 novas (QX105–QX144) = 44 ====================
    {
      id: 'QX101', ch: 'L1', type: 'ME', trap: true,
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
      id: 'QX102', ch: 'L1', type: 'ME', trap: true,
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
      opts: [
        'voluntário; amoroso',
        'obrigatório; formal',
        'frequente; secreto',
        'sacerdotal; antigo'
      ],
      ans: [0],
      exp: 'Reflexão exata da Lição 01: “serviço voluntário, santo e amoroso ao Reino”.'
    },
    {
      id: 'QX104', ch: 'L1', type: 'VF', trap: true,
      q: 'Verdadeiro ou Falso: A Lição 01 desenvolve detalhadamente a canonicidade e o gênero literário de Levítico, cumprindo todos os objetivos listados.',
      opts: [
        'Verdadeiro',
        'Falso'
      ],
      ans: [1],
      exp: 'Falso! Os objetivos citam canonicidade e gênero literário, mas o texto não desenvolve nenhum dos dois (alerta editorial).'
    },
    {
      id: 'QX105', ch: 'L1', type: 'ME',
      q: 'Segundo o Manual do Vestibular Bíblico 2027 (capa e expediente), quem é o Pastor Presidente da IEADPE e qual é a sigla da coordenação responsável?',
      opts: [
        'Pr. Esequias Soares; COADPE',
        'Pr. Ailton José Alves; COUADEPE',
        'Pr. Ailton José Alves; CONADPE',
        'Pr. Claudionor de Andrade; COUADEPE'
      ],
      ans: [1],
      exp: 'Na capa do Manual: Pastor Presidente Ailton José Alves e COUADEPE (Coordenação das Uniões de Adolescentes das Assembleias de Deus em Pernambuco).'
    },
    {
      id: 'QX106', ch: 'L1', type: 'ME',
      q: 'De acordo com o Sumário do Manual oficial, em quais páginas iniciam, respectivamente, a Lição 01 e a Lição 02?',
      opts: [
        'Pág. 01 e pág. 06',
        'Pág. 02 e pág. 09',
        'Pág. 03 e pág. 08',
        'Pág. 03 e pág. 10'
      ],
      ans: [2],
      exp: 'O Sumário traz Lição 01 na pág. 03 e Lição 02 na pág. 08. (As Lições 03 e 04 aparecem com o marcador “pág. xx” e os números 13 e 18 sobrepostos.)'
    },
    {
      id: 'QX107', ch: 'L1', type: 'ME',
      q: 'No Plano de Aula da Lição 01, qual objetivo sintetiza a função prática de Levítico para quem ministrava no santuário?',
      opts: [
        'Compreender que o livro de Levítico era o manual do sacerdote.',
        'Memorizar todas as leis alimentares de Levítico 11.',
        'Comparar Levítico com os profetas pós-exílicos.',
        'Estudar a construção física da Arca da Aliança.'
      ],
      ans: [0],
      exp: 'O 3º objetivo literal da L01 é: “Compreender que o livro de Levítico era o manual do sacerdote.”'
    },
    {
      id: 'QX108', ch: 'L1', type: 'ME',
      q: 'Segundo a Introdução da Lição 01, Levítico possui grande relevância para compreender o Novo Testamento, especialmente qual obra de Cristo?',
      opts: [
        'Sua obra de reconstrução do templo.',
        'Sua obra profética e política em Israel.',
        'Sua obra de ensino por parábolas na Galileia.',
        'Sua obra sacerdotal e redentora.'
      ],
      ans: [3],
      exp: 'Introdução da L01: “especialmente da obra sacerdotal e redentora de Cristo”.'
    },
    {
      id: 'QX109', ch: 'L1', type: 'ME',
      q: 'No item 1.1 da Lição 01, quais duas passagens são citadas como exemplos do costume judeu de nomear livros do AT pelas suas primeiras palavras?',
      opts: [
        'Gn 1.1; Hb 1.1',
        'Nm 1.1; Dt 1.1',
        'Gn 1.1; Êx 1.1',
        'Js 1.1; Ml 1.1'
      ],
      ans: [2],
      exp: 'O item 1.1 cita literalmente “(Gn 1.1; Êx 1.1)” para ilustrar o costume judaico.'
    },
    {
      id: 'QX110', ch: 'L1', type: 'ME', trap: true,
      q: 'Como a própria apostila (L01, item 1.1) define a “Vulgata Latina” e a “Septuaginta”?',
      opts: [
        'Vulgata Latina: AT do hebraico para o latim; Septuaginta: NT para o grego.',
        'Vulgata Latina: tradução do grego para o latim; Septuaginta: tradução do AT para o grego.',
        'Vulgata Latina: tradução do aramaico para o grego; Septuaginta: tradução para o latim.',
        'Vulgata Latina: tradução da Bíblia do latim para o grego; Septuaginta: AT para o latim.'
      ],
      ans: [1],
      exp: 'Atenção à definição da apostila: “Vulgata Latina (tradução da Bíblia do grego para o latim)” e “Septuaginta (tradução do AT para o grego)”. (Fora da apostila: o AT da Vulgata foi traduzido principalmente do hebraico.)'
    },
    {
      id: 'QX111', ch: 'L1', type: 'ME',
      q: 'Qual comentarista e página fundamentam a explicação do título “Levítico” (“relativo aos levitas”) no item 1.1 da Lição 01?',
      opts: [
        'Elissen, 1984, p. 25',
        'Hoff, 1995, p. 77',
        'Beacon, 2006, p. 254',
        'Champlin, 2001, p. 477'
      ],
      ans: [3],
      exp: 'Champlin, 2001, p. 477 (título “Levítico”). Já Champlin, 2001, p. 479 trata de Hebreus como comentário de Levítico.'
    },
    {
      id: 'QX112', ch: 'L1', type: 'ME', trap: true,
      q: 'Qual das passagens abaixo NÃO aparece na lista do item 1.2 (L01) de livros do AT que atribuem os cinco primeiros livros a Moisés?',
      opts: [
        'Ml 4.4',
        'Dn 9.11-13',
        'Js 1.7,8; 23.6',
        'Ed 3.2; 6.18'
      ],
      ans: [0],
      exp: 'Pegadinha! A lista exata do item 1.2 é: Js 1.7,8; 23.6; 1Rs 2.3; 2Rs 14.6; Ed 3.2; 6.18; Ne 8.1; Dn 9.11-13. Ml 4.4 não é citada ali!'
    },
    {
      id: 'QX113', ch: 'L1', type: 'ME',
      q: 'No item 1.2 da Lição 01, após curar um leproso, quais passagens conectam a ordem de Jesus ao procedimento prescrito em Levítico?',
      opts: [
        'Mc 12.31 e Lv 19.18',
        'Mt 8.1-4 e Lv 14.3,10',
        'At 13.39 e Lv 16.2',
        'Hb 10.28 e Lv 21.1'
      ],
      ans: [1],
      exp: 'Jesus mandou o leproso curado procurar o sacerdote (Mt 8.1-4), conforme o procedimento de Lv 14.3,10.'
    },
    {
      id: 'QX114', ch: 'L1', type: 'ME',
      q: 'Quais três referências do Novo Testamento são citadas na Lição 01 (item 1.2) para a expressão “a lei de Moisés”?',
      opts: [
        'Rm 13.9; Gl 5.14; 1Pe 1.16',
        'Mt 8.1-4; Mc 12.31; Lc 10.27',
        'At 10.25; Hb 7.11; Hb 10.22',
        'At 13.39; 15.5; Hb 10.28'
      ],
      ans: [3],
      exp: 'No item 1.2 da L01, o NT chama os cinco primeiros livros de “a lei de Moisés” em At 13.39; 15.5; Hb 10.28.'
    },
    {
      id: 'QX115', ch: 'L1', type: 'ME', trap: true,
      q: 'Ao apresentar a autoria de Moisés pela repetição de “Disse o Senhor a Moisés” (L01, item 1.2), qual trio de referências é colocado entre parênteses pela apostila?',
      opts: [
        'Lv 1.1; 19.18; 27.34',
        'Lv 8.1; 10.1; 16.1',
        'Lv 16.2; 21.1; Dt 1.1',
        'Êx 28.1; Lv 14.3; Nm 8.14'
      ],
      ans: [2],
      exp: 'A apostila cita literalmente “(Lv 16.2; 21.1; Dt 1.1)” — repare na curiosidade de Dt 1.1 figurar nesse parêntese!'
    },
    {
      id: 'QX116', ch: 'L1', type: 'ME', trap: true,
      q: 'Qual autor é citado no item 1.4 da Lição 01 (“Beacon, 2006, p. 254”) acerca da relação de Levítico com o Pentateuco, mas apresenta qual falha editorial?',
      opts: [
        'É citado no corpo da lição, mas não consta nas Referências finais da L01.',
        'Confunde o ano da obra com o número da página.',
        'Aparece com o nome trocado para “Moody”.',
        'Atribui Levítico ao período pós-exílico.'
      ],
      ans: [0],
      exp: 'Alerta de banca! “Beacon, 2006, p. 254” é citado no item 1.4, mas não aparece na lista de Referências finais da Lição 01.'
    },
    {
      id: 'QX117', ch: 'L1', type: 'ME',
      q: 'Segundo o item 1.4 da Lição 01 (Beacon, 2006, p. 254), qual é o papel específico de Gênesis e de Êxodo antes de Levítico?',
      opts: [
        'Gênesis: chamado de Abraão e escolha de sua família; Êxodo: libertação do Egito, aliança no Sinai, leis, Tabernáculo e culto.',
        'Gênesis: leis de pureza; Êxodo: manual dos sacerdotes.',
        'Gênesis: vocação levítica; Êxodo: retorno do exílio.',
        'Gênesis: Tabernáculo e leis; Êxodo: chamado de Abraão.'
      ],
      ans: [0],
      exp: 'Gênesis prepara o propósito da aliança via Abraão; Êxodo descreve libertação, aliança no Sinai, leis, Tabernáculo e culto; Levítico serve como manual.'
    },
    {
      id: 'QX118', ch: 'L1', type: 'ME', trap: true,
      q: 'Complete a citação literal de Lv 19.18 na Lição 01 (item 1.6): “Não te ______ nem guardarás ______ contra os filhos do teu povo; mas amarás o teu próximo como a ti mesmo.”',
      opts: [
        'indignarás; ódio',
        'irás; rancor',
        'vingarás; ira',
        'queixarás; culpa'
      ],
      ans: [2],
      exp: 'Pegadinha literal (estilo 2025): “Não te vingarás nem guardarás ira contra os filhos do teu povo; mas amarás o teu próximo como a ti mesmo. Eu sou o SENHOR.”'
    },
    {
      id: 'QX119', ch: 'L1', type: 'ME', trap: true,
      q: 'Sobre a citação de Lv 19.18 em Lc 10.27 mencionada no item 1.6 da Lição 01, qual observação “Fora da apostila” deve ser lembrada?',
      opts: [
        'Em Lc 10.27, quem cita o texto é o apóstolo Pedro.',
        'Lc 10.27 trata apenas do dízimo e não do amor ao próximo.',
        'O versículo não existe em Lucas 10.',
        'Em Lc 10.27, quem cita Lv 19.18 é um doutor da lei, e não Jesus diretamente.'
      ],
      ans: [3],
      exp: 'Fora da apostila: em Mc 12.31 Jesus cita diretamente; em Lc 10.27 é um doutor da lei (intérprete da Lei) quem recita o mandamento.'
    },
    {
      id: 'QX120', ch: 'L1', type: 'ME',
      q: 'Quais referências das cartas de Paulo são citadas na Lição 01 (item 1.6) para o mandamento de amar o próximo (Lv 19.18)?',
      opts: [
        'Rm 12.1 e 1Co 9.9',
        'Rm 13.9 e Gl 5.14',
        'Rm 9.13 e Ef 2.14',
        'Cl 1.20 e Fp 4.12'
      ],
      ans: [1],
      exp: 'Paulo citou Lv 19.18 em Romanos 13.9 e Gálatas 5.14.'
    },
    {
      id: 'QX121', ch: 'L1', type: 'ME', trap: true,
      q: 'O autor Stanley Elissen é citado com três anos diferentes ao longo da apostila oficial. Quais são eles?',
      opts: [
        '1993, 1995 e 2010',
        '1980, 1993 e 2003',
        '1984, 1993 e 2004',
        '1984, 2001 e 2006'
      ],
      ans: [2],
      exp: 'Alerta editorial! Elissen aparece como 1984 (L01, item 1.3), 1993 (L01, item 1.6) e 2004 (L03, itens 2.1 e 2.2).'
    },
    {
      id: 'QX122', ch: 'L1', type: 'ME',
      q: 'De acordo com a tabela de sacrifícios da Lição 01 (item 2.1), qual era o propósito da Oferta de Manjares (Lv 2)?',
      opts: [
        'Manifestar honra e respeito por Deus.',
        'Fazer expiação pelos pecados em geral.',
        'Demonstrar agradecimento a Deus.',
        'Expiar pecados contra Deus e contra as pessoas.'
      ],
      ans: [0],
      exp: 'Na tabela da L01 (2.1): Oferta de manjares (Lv 2) — Propósito: “Manifestar honra e respeito por Deus”; Significado: “Reconhecimento de que todos pertencemos a Deus”.'
    },
    {
      id: 'QX123', ch: 'L1', type: 'ME', trap: true,
      q: 'Segundo a tabela da Lição 01 (item 2.1), quais três condições caracterizavam o pecado sem intenção expiado pela Oferta pelo Pecado (Lv 4)?',
      opts: [
        'Orgulho, idolatria ou mentira.',
        'Ignorância, negligência ou imprudência.',
        'Conveniência, negligência ou desobediência.',
        'Irreverência, superficialidade ou leviandade.'
      ],
      ans: [1],
      exp: 'Não confunda as tríades! L01 (Lv 4): ignorância, negligência ou imprudência. L04 (Ml 1.6-7): conveniência, negligência e desobediência. L04 (1.3): irreverência, superficialidade e leviandade.'
    },
    {
      id: 'QX124', ch: 'L1', type: 'ME',
      q: 'Na Lição 01 (item 2.2), associe as 5 esferas da santidade às respectivas referências indicadas pela apostila. Qual par está ERRADO?',
      opts: [
        'Tabernáculo e seus móveis — Lv 8.10,11',
        'Vestimentas sacerdotais — Lv 16.4,32',
        'Festas — Lv 23.2,4',
        'Ofertas — Lv 17.11'
      ],
      ans: [3],
      exp: 'Pegadinha! No item 2.2, “as ofertas” recebem a ref. Lv 22.12 (não Lv 17.11). Lv 17.11 trata do sangue aspergido sobre o altar que expia a culpa.'
    },
    {
      id: 'QX125', ch: 'L1', type: 'ME',
      q: 'Qual comentarista e obra afirmam, no item 2.2 da Lição 01, que Levítico apresenta “a santidade e a graça: a possibilidade de obter perdão mediante sacrifícios”?',
      opts: [
        'R. N. Champlin, 2001, p. 477',
        'D. L. Moody, sd, p. 01',
        'Stanley Elissen, 1993, p. 41',
        'Paul Hoff, 1995, p. 77 (O Pentateuco)'
      ],
      ans: [3],
      exp: 'Item 2.2 da L01: Hoff, 1995, p. 77 (HOFF, Paul. O Pentateuco. VIDA.).'
    },
    {
      id: 'QX126', ch: 'L1', type: 'ME',
      q: 'Na Conclusão da Lição 01, quais três ações o estudante deve dedicar ao livro de Levítico “a fim de que possamos progredir agradando a Deus”?',
      opts: [
        'Leitura, meditação e prática.',
        'Estudo, jejum e oferta.',
        'Tradução, oração e sacrifício.',
        'Cópia, memorização e debate.'
      ],
      ans: [0],
      exp: 'Conclusão literal da L01: “devemos nos dedicar a sua leitura, meditação e prática”.'
    },
    {
      id: 'QX127', ch: 'L1', type: 'ME', trap: true,
      q: 'Qual editora publicou a obra de R. N. Champlin (“O Antigo Testamento Interpretado - Gênesis a Números”) listada nas Referências da Lição 01?',
      opts: [
        'CPAD',
        'VIDA',
        'HAGNOS',
        'OBJETIVA'
      ],
      ans: [2],
      exp: 'Nas Referências da L01: Champlin → HAGNOS; Andrade e Aplicação Pessoal → CPAD; Elissen e Hoff → VIDA; Moody → PDF.'
    },
    {
      id: 'QX128', ch: 'L1', type: 'ME', trap: true,
      q: 'Quais referências bíblicas da Lição 01 (item 2.3) sustentam, respectivamente, a separação da tribo de Levi e a separação de Arão e seus filhos para o sacerdócio?',
      opts: [
        'Levi: Lv 23.2,4 | Arão: Lv 22.12',
        'Levi: Nm 8.14-17; 18.2-4,6 | Arão: Êx 28.1-3; Lv 8-10; Dt 18.5,7',
        'Levi: 1Cr 15.2 | Arão: Nm 26.57',
        'Levi: Lv 11.44; 20.26 | Arão: Lv 14.3,10'
      ],
      ans: [1],
      exp: 'No item 2.3: separação de Levi (Nm 8.14-17; 18.2-4,6); tarefas auxiliares (1Cr 15.2); três filhos (Nm 26.57); sacerdócio de Arão e filhos (Êx 28.1-3; Lv 8-10 — grafado com letra “o” no PDF; Dt 18.5,7).'
    },
    {
      id: 'QX129', ch: 'L1', type: 'VF', trap: true,
      q: 'Verdadeiro ou Falso: Segundo a Lição 01 (item 1.5), Levítico costumava ser o último livro estudado pelas crianças judias e o primeiro que os cristãos estudam.',
      opts: [
        'Verdadeiro',
        'Falso'
      ],
      ans: [1],
      exp: 'Falso! É exatamente o oposto: era o PRIMEIRO livro estudado pelas crianças judias e costuma ser um dos ÚLTIMOS que os cristãos estudam.'
    },
    {
      id: 'QX130', ch: 'L1', type: 'VF',
      q: 'Verdadeiro ou Falso: Na Lição 01 (item 1.3), a expressão “sacerdócio levítico” citada por Moody (sd) é remetida ao versículo de Hebreus 7.11.',
      opts: [
        'Verdadeiro',
        'Falso'
      ],
      ans: [0],
      exp: 'Verdadeiro! Hb 7.11 menciona a expressão “sacerdócio levítico” (no PDF aparece o erro tipográfico “p. o1” com letra “o”).'
    },
    {
      id: 'QX131', ch: 'L1', type: 'VF', trap: true,
      q: 'Verdadeiro ou Falso: De acordo com o item 2.1 da Lição 01, o Holocausto (Lv 1) expressava devoção a Deus e tinha o propósito de fazer expiação pelos pecados em geral.',
      opts: [
        'Verdadeiro',
        'Falso'
      ],
      ans: [0],
      exp: 'Verdadeiro! Confere exatamente com a primeira linha da tabela do item 2.1 da L01.'
    },
    {
      id: 'QX132', ch: 'L1', type: 'VF', trap: true,
      q: 'Verdadeiro ou Falso: Na Lição 01 (item 2.1), a Oferta pelo Pecado (Lv 4) assegurava compensação às partes prejudicadas.',
      opts: [
        'Verdadeiro',
        'Falso'
      ],
      ans: [1],
      exp: 'Falso! A compensação às partes prejudicadas pertencia à Oferta pela CULPA (Lv 5). A Oferta pelo Pecado (Lv 4) restaurava a comunhão e evidenciava a gravidade do pecado.'
    },
    {
      id: 'QX133', ch: 'L1', type: 'VF',
      q: 'Verdadeiro ou Falso: As leis sobre ofertas, alimentos, purificação, castidade e festividades são associadas no item 2.2 da L01 a “Lv 1-5; 11-14,18”.',
      opts: [
        'Verdadeiro',
        'Falso'
      ],
      ans: [0],
      exp: 'Verdadeiro! Essas referências exatas aparecem no item 2.2 da L01 (“O livro da santidade”).'
    },
    {
      id: 'QX134', ch: 'L1', type: 'VF',
      q: 'Verdadeiro ou Falso: Segundo a Lição 01 (item 2.2), para se aproximar do Deus santo, o povo pecador dependia da mediação dos sacerdotes.',
      opts: [
        'Verdadeiro',
        'Falso'
      ],
      ans: [0],
      exp: 'Verdadeiro! Item 2.2: “Para se aproximar do Deus santo, o povo pecador depende da mediação dos sacerdotes.”'
    },
    {
      id: 'QX135', ch: 'L1', type: 'VF', trap: true,
      q: 'Verdadeiro ou Falso: Nas Referências da Lição 01, o livro “O Pentateuco”, de Paul Hoff, é listado com a editora CPAD.',
      opts: [
        'Verdadeiro',
        'Falso'
      ],
      ans: [1],
      exp: 'Falso! Nas Referências da L01, Hoff (O Pentateuco) é publicado pela editora VIDA (assim como Elissen).'
    },
    {
      id: 'QX136', ch: 'L1', type: 'VF', trap: true,
      q: 'Verdadeiro ou Falso: Na Lição 01 (item 1.2), o texto afirma que nenhum outro livro bíblico ressalta tanto a autoria de Moisés quanto Levítico.',
      opts: [
        'Verdadeiro',
        'Falso'
      ],
      ans: [0],
      exp: 'Verdadeiro! São 56 repetições da expressão “Disse o Senhor a Moisés” (L01, 1.2).'
    },
    {
      id: 'QX137', ch: 'L1', type: 'MS', trap: true,
      q: 'Marque TODAS as afirmações corretas sobre os três objetivos listados no Plano de Aula da Lição 01:',
      opts: [
        'Detalhar os seis princípios da adoração no AT (Lv 1–23).',
        'Apontar a canonicidade, o gênero literário, autoria e data do livro de Levítico.',
        'Explicar a razão do livro de Levítico.',
        'Compreender que o livro de Levítico era o manual do sacerdote.'
      ],
      ans: [1, 2, 3],
      exp: 'Os seis princípios da adoração no AT são conteúdo da Lição 02, não objetivo da Lição 01.'
    },
    {
      id: 'QX138', ch: 'L1', type: 'MS', trap: true,
      q: 'Marque TODAS as esferas explicitamente citadas como abrangidas pela santidade em Levítico (L01, item 2.2):',
      opts: [
        'O tabernáculo e seus móveis (Lv 8.10,11).',
        'Os muros reconstruídos de Jerusalém (Ne 4).',
        'Os sacerdotes (Lv 8.12,13) e suas vestimentas (Lv 16.4,32).',
        'As ofertas (Lv 22.12) e as festas (Lv 23.2,4).'
      ],
      ans: [0, 2, 3],
      exp: 'Os muros de Jerusalém pertencem ao contexto histórico de Malaquias (Lição 03), não ao item 2.2 de Levítico.'
    },
    {
      id: 'QX139', ch: 'L1', type: 'MS', trap: true,
      q: 'Julgue e marque TODAS as afirmações corretas sobre o item 1.2 (Autoria de Moisés) da Lição 01:',
      opts: [
        'A expressão “Disse o Senhor a Moisés” repete-se 56 vezes em Levítico.',
        'Jesus orientou o leproso curado a apresentar a oferta determinada por Moisés (Mt 8.1-4; Lv 14.3,10).',
        'Entre os livros do AT citados em 1.2 está o livro de Malaquias (Ml 4.4).',
        'O NT refere-se aos cinco primeiros livros como “a lei de Moisés” (At 13.39; 15.5; Hb 10.28).'
      ],
      ans: [0, 1, 3],
      exp: 'A lista de 1.2 inclui Josué, 1 e 2 Reis, Esdras, Neemias e Daniel — mas não menciona Malaquias.'
    },
    {
      id: 'QX140', ch: 'L1', type: 'MS', trap: true,
      q: 'Marque TODAS as referências que constam na lista de Referências finais da Lição 01:',
      opts: [
        'ANDRADE, Claudionor Corrêa de. Dicionário Teológico. CPAD.',
        'HOFF, Paul. O Pentateuco. VIDA.',
        'MOODY, D. L. Comentário Bíblico de Levítico. PDF.',
        'BEACON (2006, p. 254) — citado no item 1.4.'
      ],
      ans: [0, 1, 2],
      exp: 'Beacon (2006, p. 254) é citado no item 1.4, mas ficou AUSENTE da lista de Referências finais da L01!'
    },
    {
      id: 'QX141', ch: 'L1', type: 'MS',
      q: 'Sobre o Sacrifício Pacífico (Lv 3) e a Oferta de Manjares (Lv 2) na tabela da Lição 01 (2.1), marque TODAS as afirmações corretas:',
      opts: [
        'A oferta de manjares expiava os pecados cometidos por ignorância.',
        'O sacrifício pacífico demonstrava agradecimento a Deus.',
        'O sacrifício pacífico representava a paz e a comunhão com Deus.',
        'A oferta de manjares manifestava honra e respeito por Deus.'
      ],
      ans: [1, 2, 3],
      exp: 'Expiar pecado cometido por ignorância, negligência ou imprudência era o propósito da Oferta pelo Pecado (Lv 4).'
    },
    {
      id: 'QX142', ch: 'L1', type: 'MS',
      q: 'Marque TODAS as afirmações verdadeiras sobre a tribo de Levi e o sacerdócio (L01, item 2.3):',
      opts: [
        'Levi era inicialmente uma tribo como as demais antes de ser separada.',
        'Todos os descendentes de Merari exerciam o ofício sacerdotal de Arão.',
        'Levitas não sacerdotes cuidavam de trabalhos manuais de limpeza, organização e arrumação.',
        'Os três filhos de Levi eram Gérson, Coate e Merari (Nm 26.57).'
      ],
      ans: [0, 2, 3],
      exp: 'Apenas Arão e seus filhos foram separados para o sacerdócio; os demais levitas faziam tarefas auxiliares.'
    },
    {
      id: 'QX143', ch: 'L1', type: 'MS', trap: true,
      q: 'Sobre as citações e alusões do NT a Levítico (L01, item 1.6), marque TODAS as corretas:',
      opts: [
        'Paulo citou Lv 19.18 em Rm 13.9 e Gl 5.14.',
        'Pedro remeteu à santidade de Levítico em 1Pe 1.16 (Lv 11.44; 20.26).',
        'Em Mc 12.31, Lv 19.18 é citado como o primeiro e maior mandamento.',
        'O capítulo 19 é chamado de “Sermão do Monte” do AT (Elissen, 1993, p. 41).'
      ],
      ans: [0, 1, 3],
      exp: 'Lv 19.18 (amar o próximo) é apresentado como o SEGUNDO mandamento que resume a Lei (não o primeiro).'
    },
    {
      id: 'QX144', ch: 'L1', type: 'MS', trap: true,
      q: 'Marque TODOS os pontos de atenção / inconsistências editoriais presentes na Lição 01:',
      opts: [
        'A introdução geral do Manual grafa “Levíticos” (plural), mas a lição usa “Levítico” (singular).',
        '“Beacon, 2006” é citado no texto, mas não está nas Referências finais.',
        '“Lv 8-1o” e “Moody, sd, p. o1” usam a letra “o” no lugar do algarismo zero.',
        'O livro de Levítico é atribuído a Esdras no item 1.2.'
      ],
      ans: [0, 1, 2],
      exp: 'No item 1.2 a autoria é atribuída inequivocamente a Moisés (56 repetições), nunca a Esdras.'
    },

    // ==================== LIÇÃO 02 — 4 extras originais (QX201–QX204) + 40 novas (QX205–QX244) = 44 ====================
    {
      id: 'QX201', ch: 'L2', type: 'ME',
      q: 'Complete (L02, item 2.2): “A ausência de ______ aponta para o compromisso de Cristo com a ______.”',
      opts: [
        'sal; aliança',
        'azeite; unção',
        'fermento; verdade',
        'incenso; santidade'
      ],
      ans: [2],
      exp: 'Ausência de fermento → compromisso com a verdade (Jo 14.6).'
    },
    {
      id: 'QX202', ch: 'L2', type: 'ME', trap: true,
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
      id: 'QX203', ch: 'L2', type: 'ME', trap: true,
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
      id: 'QX204', ch: 'L2', type: 'MS', trap: true,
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
    {
      id: 'QX205', ch: 'L2', type: 'ME',
      q: 'Qual é a Reflexão literal do Plano de Aula da Lição 02 (“A beleza e a glória do culto levítico”)?',
      opts: [
        '“É da vontade expressa de Deus que levemos a sério o nosso relacionamento com Ele.”',
        '“A verdadeira adoração a Deus é evidenciada mediante o serviço voluntário, santo e amoroso ao Reino.”',
        '“Deus não se agrada de um culto que se impõe pelo ritualismo.”',
        '“Devemos adorar a Deus em espírito e em verdade, a partir de um culto racional.”'
      ],
      ans: [2],
      exp: 'Reflexão da L02: “Deus não se agrada de um culto que se impõe pelo ritualismo.” (As outras são L03, L01 e L04.)'
    },
    {
      id: 'QX206', ch: 'L2', type: 'ME',
      q: 'Segundo a Introdução da Lição 02, além da oferta de animais, que outros elementos faziam parte dos sacrifícios hebreus?',
      opts: [
        'Alimentos e incenso',
        'Pedras preciosas e azeite',
        'Ouro e prata',
        'Vinho e leite'
      ],
      ans: [0],
      exp: 'Introdução da L02: “que também incluía ofertas de alimentos e incenso”.'
    },
    {
      id: 'QX207', ch: 'L2', type: 'ME',
      q: 'Ainda na Introdução da Lição 02, nem todos os sacrifícios expiavam pecados. Quais outras três finalidades são citadas?',
      opts: [
        'Prosperidade, vitória militar e proteção contra pragas.',
        'Consagração do templo, coroação real e perdão civil.',
        'Ensino da Lei, canto coral e leitura pública.',
        'Gratidão, reconciliação com Deus e purificação.'
      ],
      ans: [3],
      exp: 'Introdução literal da L02: “havia ofertas de gratidão, reconciliação com Deus e purificação”.'
    },
    {
      id: 'QX208', ch: 'L2', type: 'ME',
      q: 'No princípio 1.1 (“A adoração deve ser verdadeira”), que passagem do AT é citada para mostrar que os profetas condenavam o formalismo religioso?',
      opts: [
        '2Sm 6',
        '1Sm 15.22',
        'Êx 20.3',
        'Ec 5.1-20'
      ],
      ans: [1],
      exp: 'Item 1.1: “Os profetas condenavam o formalismo religioso (1Sm 15.22).” Também cita Dt 6.5; Is 1.10-17; 58; Ml 1.7,8; Am 5.24-27.'
    },
    {
      id: 'QX209', ch: 'L2', type: 'ME',
      q: 'Na Lição 02 (item 1.2), como é definida a “idolatria”?',
      opts: [
        'Colocar qualquer coisa no lugar de Deus ou ao lado dele.',
        'Adorar individualmente em casa em vez de ir ao Tabernáculo.',
        'Entregar ofertas vegetais em lugar de animais.',
        'Oferecer sacrifícios sem a presença dos levitas músicos.'
      ],
      ans: [0],
      exp: 'Definição exata do item 1.2: “A idolatria consiste em colocar qualquer coisa no lugar de Deus ou ao lado dele”.'
    },
    {
      id: 'QX210', ch: 'L2', type: 'ME', trap: true,
      q: 'Qual referência citada no item 1.2 da Lição 02 (“A adoração deve ser exclusiva a Deus”) NÃO existe na Bíblia (alerta Fora da apostila)?',
      opts: [
        'Os 8.1',
        'Mq 5.13',
        'Am 4.15',
        'Êx 20.3'
      ],
      ans: [2],
      exp: 'Pegadinha! Amós 4 termina no versículo 13 — logo, Am 4.15 não existe!'
    },
    {
      id: 'QX211', ch: 'L2', type: 'ME',
      q: 'No princípio 1.3 (“A adoração deve ser sacrificial”), qual versículo do Novo Testamento resume que “Deus aceita a adoração de quem já foi lavado”?',
      opts: [
        'Hb 7.11',
        'Hb 10.22',
        'Rm 12.1',
        'Cl 1.20'
      ],
      ans: [1],
      exp: 'Item 1.3 da L02: “Deus aceita a adoração de quem já foi lavado (Hb 10.22).” (Também citado na L03, item 3.2.)'
    },
    {
      id: 'QX212', ch: 'L2', type: 'ME',
      q: 'No princípio 1.3 da Lição 02, o caminho marcado pelo sangue do sacrifício ligava quais dois elementos do culto?',
      opts: [
        'A pia de bronze e a Arca da Aliança.',
        'A mesa dos pães e o castiçal de ouro.',
        'A porta do pátio e o Santo dos Santos.',
        'O altar do holocausto e o altar do incenso.'
      ],
      ans: [3],
      exp: '“O caminho entre o altar do holocausto e o altar do incenso, associado à adoração, era marcado pelo sangue do sacrifício.”'
    },
    {
      id: 'QX213', ch: 'L2', type: 'ME',
      q: 'No princípio 1.4 (“A adoração deve ser reverente”), quais dois episódios iniciais de Êxodo exemplificam o temor diante da presença divina?',
      opts: [
        'A travessia do Mar Vermelho (Êx 14) e o maná (Êx 16).',
        'A consagração de Arão (Êx 29) e o incenso (Êx 30).',
        'Moisés tirando as sandálias na sarça (Êx 3.1-5) e o povo sem poder aproximar-se do Sinai (Êx 19.16-25; 20.18-19).',
        'A páscoa no Egito (Êx 12) e a construção da Arca (Êx 25).'
      ],
      ans: [2],
      exp: 'Item 1.4 cita sarça (Êx 3.1-5), Sinai (Êx 19.16-25; 20.18-19), além de 1Rs 18.38-39; 2Cr 7.1-3; Sl 95.6; Is 6.1-5; Ec 5.1-20.'
    },
    {
      id: 'QX214', ch: 'L2', type: 'ME',
      q: 'No princípio 1.5 (“A adoração deve ser alegre”), qual grupo cuidava do canto e da música instrumental no culto?',
      opts: [
        'Apenas o sumo sacerdote',
        'Os profetas menores',
        'Os anciãos das tribos',
        'Os levitas'
      ],
      ans: [3],
      exp: 'Item 1.5: “Os levitas eram responsáveis pelo canto e pela música instrumental (1Cr 15.16; 16.4-6; 2Cr 5.12-14).”'
    },
    {
      id: 'QX215', ch: 'L2', type: 'ME',
      q: 'No princípio 1.6 da Lição 02, qual expressão de Levítico 23 designa as reuniões obrigatórias de adoração coletiva do povo?',
      opts: [
        '“Santas convocações”',
        '“Alianças eternas”',
        '“Vigilias do altar”',
        '“Ofertas voluntárias”'
      ],
      ans: [0],
      exp: 'Item 1.6: “Todo o povo devia atender às ‘santas convocações’ de Deus e se reunir para adorá-lo (Lv 23).”'
    },
    {
      id: 'QX216', ch: 'L2', type: 'ME', trap: true,
      q: 'Na lista tipológica introdutória da Lição 02, qual outro nome é dado respectivamente à oferta de manjares (Lv 2) e à oferta pacífica (Lv 3)?',
      opts: [
        'Oferta de animais; oferta de aroma',
        'Oblação; oferta da paz',
        'De restituição; de substituição',
        'Sacrifício queimado; oblação'
      ],
      ans: [1],
      exp: 'Manjares = “oblação” (Lv 2.1-16); Pacífica = “oferta da paz” (Lv 3.1-17).'
    },
    {
      id: 'QX217', ch: 'L2', type: 'ME',
      q: 'Na oferta de holocausto (L02, item 2.1), como Levítico 1.3-5 a descreve e o que exigia Lv 22.18-20-25 quanto aos animais?',
      opts: [
        '“Sacrifício pacífico e coletivo”; animais do rebanho de Arão.',
        '“Sacrifício vegetal”; farinha esmagada sem fermento.',
        '“Sacrifício obrigatório e anual”; animais de grande porte.',
        '“Sacrifício queimado e voluntário”; animais “fisicamente perfeitos”.'
      ],
      ans: [3],
      exp: 'Item 2.1: “sacrifício queimado e voluntário” (Lv 1.3-5) e animais “fisicamente perfeitos” (Lv 22.18-20-25 — grafia confusa da apostila).'
    },
    {
      id: 'QX218', ch: 'L2', type: 'ME',
      q: 'Na oferta de holocausto (L02, item 2.1), o que simbolizavam “as ofertas queimadas de aroma agradável” (Lv 1.8-9)?',
      opts: [
        'A reconciliação entre judeus e gentios.',
        'As perfeições de Cristo e sua dedicação amorosa à vontade do Pai.',
        'A morte de Cristo fora dos muros de Jerusalém.',
        'A pobreza de Cristo ao deixar sua glória.'
      ],
      ans: [1],
      exp: 'Item 2.1: “simbolizam suas perfeições e sua dedicação amorosa à vontade do Pai”.'
    },
    {
      id: 'QX219', ch: 'L2', type: 'ME',
      q: 'Na oferta de manjares (L02, item 2.2), o que representa o “trigo esmagado” para produzir farinha de qualidade?',
      opts: [
        'A fragrância da vida de Cristo.',
        'A unção do Espírito Santo.',
        'O sofrimento de Cristo na cruz.',
        'A aliança eterna e incorruptível.'
      ],
      ans: [2],
      exp: 'Item 2.2: trigo esmagado = sofrimento na cruz; fogo = provação até a morte (Mt 27.45,46; Hb 2.18).'
    },
    {
      id: 'QX220', ch: 'L2', type: 'ME', trap: true,
      q: 'Na oferta de manjares (L02, item 2.2), a apostila associa o azeite (unção do Espírito Santo) a “Jo 1.1-32; 6.27”. Qual é a observação “Fora da apostila” sobre a primeira referência?',
      opts: [
        'Jo 1.1-32 provavelmente queria indicar apenas Jo 1.32.',
        'Jo 1 não fala sobre o Espírito Santo.',
        'Jo 1.1-32 trata da oferta de manjares no Templo.',
        'Deveria ser 1Jo 1.32, que trata do sal.'
      ],
      ans: [0],
      exp: 'Fora da apostila: Jo 1.32 relata o testemunho de João Batista vendo o Espírito descer sobre Jesus (não o bloco 1.1-32 inteiro).'
    },
    {
      id: 'QX221', ch: 'L2', type: 'ME',
      q: 'Na tipologia da oferta pacífica (L02, item 2.3), associe corretamente os três versículos do NT sobre Cristo e a paz:',
      opts: [
        'Trouxe a paz (Ef 2.14) • Anunciou a paz (Cl 1.20) • É a paz (Ef 2.17)',
        'Trouxe a paz (Cl 1.20) • Anunciou a paz (Ef 2.17) • É a própria paz (Ef 2.14)',
        'Trouxe a paz (Ef 2.17) • Anunciou a paz (Ef 2.14) • É a paz (Cl 1.20)',
        'Trouxe a paz (Rm 12.1) • Anunciou a paz (Hb 10.22) • É a paz (Cl 1.20)'
      ],
      ans: [1],
      exp: 'Ordem exata da L02 (item 2.3): trouxe (Cl 1.20), anunciou (Ef 2.17) e é a própria paz do cristão (Ef 2.14).'
    },
    {
      id: 'QX222', ch: 'L2', type: 'ME',
      q: 'Na oferta pelo pecado (L02, item 2.4), quais três adjetivos qualificam o caráter das ofertas pelo pecado (Lv 4.12,29,35)?',
      opts: [
        'Expiatório, substitutivo e eficaz.',
        'Ritual, simbólico e provisório.',
        'Alegre, reverente e exclusivo.',
        'Voluntário, festivo e coletivo.'
      ],
      ans: [0],
      exp: 'Item 2.4 literal: “As ofertas pelo pecado tinham caráter expiatório, substitutivo e eficaz (Lv 4.12,29,35).”'
    },
    {
      id: 'QX223', ch: 'L2', type: 'ME', trap: true,
      q: 'No item 2.5 da Lição 02 (“A oferta de animais”), a apostila cita Lv 5.14-19 e explica novilho e aves. Qual alerta “Fora da apostila” você deve saber?',
      opts: [
        'Lv 5.14-19 descreve o Dia da Expiação com dois bodes.',
        'Lv 5.14-19 foi retirado da versão ARC.',
        'Lv 5.14-19 não trata de animais, mas apenas de ofertas vegetais.',
        'Lv 5.14-19 menciona um carneiro; a associação às aves vem de Lv 5.7 (e novilho é associação da apostila).'
      ],
      ans: [3],
      exp: 'Fora da apostila: Lv 5.14-19 fala especificamente de carneiro (oferta pela culpa). As aves aparecem em Lv 5.7 (e 12.8).'
    },
    {
      id: 'QX224', ch: 'L2', type: 'ME',
      q: 'No item 2.5 da Lição 02, quais duas características de Cristo são simbolizadas pelas “aves”?',
      opts: [
        'Soberania e majestade.',
        'Aliança eterna e santidade.',
        'Inocência e pobreza.',
        'Fragrância e alegria.'
      ],
      ans: [2],
      exp: 'Aves = inocência (Is 38.14; 59.11; Mt 23.37; Hb 7.26) e pobreza (Lv 5.7; 12.8; Lc 9.58; 2Co 8.9; Fp 2.6-8; Jo 17.5).'
    },
    {
      id: 'QX225', ch: 'L2', type: 'ME',
      q: 'Segundo o item 2.5 da Lição 02, quando começou o caminho de pobreza de Cristo lembrado pelas aves?',
      opts: [
        'Quando Ele se esvaziou de sua glória (2Co 8.9; Fp 2.6-8; Jo 17.5).',
        'Quando Ele purificou o Templo.',
        'Quando Ele jejuou por quarenta dias.',
        'Quando Ele foi levado ao Calvário.'
      ],
      ans: [0],
      exp: 'Item 2.5: “Esse caminho de pobreza começou quando Ele se esvaziou de sua glória (2Co 8.9; Fp 2.6-8; Jo 17.5).”'
    },
    {
      id: 'QX226', ch: 'L2', type: 'ME',
      q: 'Na Conclusão da Lição 02, quais três atitudes do povo diante de Deus retratam como nossa adoração deve ser hoje?',
      opts: [
        'Medo servil, oferta cara e cumprimento rígido da letra.',
        'Jejum contínuo, música instrumental e silêncio absoluto.',
        'Culto individual, separação social e peregrinação anual.',
        'Reconhecimento do pecado, confiança em Sua graça e apreciação por Sua bondade.'
      ],
      ans: [3],
      exp: 'Conclusão literal da L02: “um reconhecimento de seu pecado, uma confiança em Sua graça e uma apreciação por Sua bondade”.'
    },
    {
      id: 'QX227', ch: 'L2', type: 'ME', trap: true,
      q: 'Qual obra e editora constam nas Referências finais da Lição 02 (sendo um dicionário da língua portuguesa)?',
      opts: [
        'CHAMPLIN, R. N. Dicionário de Bíblia. VIDA.',
        'HOUAISS, Antônio. Dicionário da Língua Portuguesa. OBJETIVA.',
        'ANDRADE, Claudionor Corrêa de. Dicionário Teológico. HAGNOS.',
        'VINE, W. E. Dicionário Vine. CPAD.'
      ],
      ans: [1],
      exp: 'Nas Referências da L02 constam: Andrade (CPAD), Houaiss (OBJETIVA), Stamps (CPAD) e Kessler (O culto e suas formas, CPAD).'
    },
    {
      id: 'QX228', ch: 'L2', type: 'ME', trap: true,
      q: 'Complete a frase sobre a oferta pelo pecado (L02, item 2.4): “Nesse sentido, Ele foi ‘______ ______ pelo pecador’.”',
      opts: [
        'tornado sacerdote',
        'chamado justo',
        'feito pecado',
        'oferecido cordeiro'
      ],
      ans: [2],
      exp: 'Expressão exata do item 2.4 da L02: “feito pecado pelo pecador” (Lv 4.1-35; Is 53; Sl 22; Mt 26.28; 1Pe 2.24).'
    },
    {
      id: 'QX229', ch: 'L2', type: 'VF', trap: true,
      q: 'Verdadeiro ou Falso: A Lição 02 cita expressamente os comentaristas Champlin e Elissen no corpo do texto.',
      opts: [
        'Verdadeiro',
        'Falso'
      ],
      ans: [1],
      exp: 'Falso! A Lição 02 não cita nenhum autor no corpo do texto (apenas traz 4 obras nas Referências finais).'
    },
    {
      id: 'QX230', ch: 'L2', type: 'VF',
      q: 'Verdadeiro ou Falso: A Lição 02 traz diversas datas históricas em anos a.C., como 1440 a.C. e 516 a.C.',
      opts: [
        'Verdadeiro',
        'Falso'
      ],
      ans: [1],
      exp: 'Falso! A Lição 02 não traz nenhum ano/data histórica (1440 a.C. é da L01; 516 a.C. é da L03).'
    },
    {
      id: 'QX231', ch: 'L2', type: 'VF',
      q: 'Verdadeiro ou Falso: Na oferta de manjares (L02, item 2.2), o fogo representa a provação do sofrimento de Cristo até a morte (Mt 27.45,46; Hb 2.18).',
      opts: [
        'Verdadeiro',
        'Falso'
      ],
      ans: [0],
      exp: 'Verdadeiro! Trigo esmagado = sofrimento na cruz; fogo = provação até a morte.'
    },
    {
      id: 'QX232', ch: 'L2', type: 'VF', trap: true,
      q: 'Verdadeiro ou Falso: Segundo o princípio 1.6 da Lição 02, a adoração individual era tão completa que substituía a adoração coletiva no Tabernáculo ou no Templo.',
      opts: [
        'Verdadeiro',
        'Falso'
      ],
      ans: [1],
      exp: 'Falso! A adoração individual era importante, mas NÃO substituía a adoração coletiva (Lv 23).'
    },
    {
      id: 'QX233', ch: 'L2', type: 'VF',
      q: 'Verdadeiro ou Falso: No princípio 1.4 da Lição 02, afirma-se que somente os sacerdotes oficiavam no Tabernáculo e no Templo, e os objetos sagrados exigiam extremo cuidado.',
      opts: [
        'Verdadeiro',
        'Falso'
      ],
      ans: [0],
      exp: 'Verdadeiro! Princípio da reverência (L02, item 1.4).'
    },
    {
      id: 'QX234', ch: 'L2', type: 'VF', trap: true,
      q: 'Verdadeiro ou Falso: Na tipologia da oferta de manjares apresentada na Lição 02 (item 2.2), o mel é explicado como símbolo da doçura da graça de Cristo.',
      opts: [
        'Verdadeiro',
        'Falso'
      ],
      ans: [1],
      exp: 'Falso! A Lição 02 NÃO cita o mel no item 2.2 — são exatamente 6 elementos: trigo esmagado, fogo, incenso, ausência de fermento, azeite e sal.'
    },
    {
      id: 'QX235', ch: 'L2', type: 'VF',
      q: 'Verdadeiro ou Falso: A obra “O culto e suas formas”, de N. Kessler (CPAD), consta nas Referências finais da Lição 02.',
      opts: [
        'Verdadeiro',
        'Falso'
      ],
      ans: [0],
      exp: 'Verdadeiro! Junto com Andrade, Houaiss e Stamps.'
    },
    {
      id: 'QX236', ch: 'L2', type: 'VF',
      q: 'Verdadeiro ou Falso: A oferta pacífica (Lv 3.1-17) era uma celebração daqueles que viviam em harmonia com o Senhor e com o próximo.',
      opts: [
        'Verdadeiro',
        'Falso'
      ],
      ans: [0],
      exp: 'Verdadeiro! L02, item 2.3 (referência adicional: Lv 7.11-33).'
    },
    {
      id: 'QX237', ch: 'L2', type: 'MS', trap: true,
      q: 'Marque TODOS os objetivos declarados no Plano de Aula da Lição 02:',
      opts: [
        'Mostrar como era o culto no Antigo Testamento.',
        'Elencar os elementos do culto levítico.',
        'Explicar as finalidades do culto levítico.',
        'Descrever a volta de Neemias à Pérsia em 432 a.C.'
      ],
      ans: [0, 1, 2],
      exp: 'Neemias e 432 a.C. são da Lição 03 (Malaquias).'
    },
    {
      id: 'QX238', ch: 'L2', type: 'MS',
      q: 'Marque TODAS as referências do AT citadas no princípio 1.1 (Adoração verdadeira) da Lição 02:',
      opts: [
        'Hb 10.22',
        '1Sm 15.22',
        'Is 1.10-17 e Is 58',
        'Am 5.24-27 e Ml 1.7,8'
      ],
      ans: [1, 2, 3],
      exp: 'Hb 10.22 é do NT e aparece no item 1.3 (Adoração sacrificial), não no item 1.1.'
    },
    {
      id: 'QX239', ch: 'L2', type: 'MS',
      q: 'Marque TODOS os elementos da oferta de manjares explicados no item 2.2 da Lição 02:',
      opts: [
        'Trigo esmagado e fogo.',
        'Mel e sangue de novilho.',
        'Incenso e ausência de fermento.',
        'Azeite e sal.'
      ],
      ans: [0, 2, 3],
      exp: 'Exatamente 6 elementos: trigo esmagado, fogo, incenso, ausência de fermento, azeite e sal. Não há mel nem sangue.'
    },
    {
      id: 'QX240', ch: 'L2', type: 'MS', trap: true,
      q: 'Sobre a oferta pelo pecado (L02, item 2.4), marque TODAS as afirmações corretas:',
      opts: [
        'Tipificava a substituição de Cristo (Lv 4.1-35).',
        'Cita Is 53, Sl 22, Mt 26.28 e 1Pe 2.24.',
        'Era queimada dentro do Santo dos Santos, junto ao propiciatório.',
        'Tinha caráter expiatório, substitutivo e eficaz.'
      ],
      ans: [0, 1, 3],
      exp: 'A oferta pelo pecado era queimada FORA do arraial (simbolizando a morte de Cristo fora da cidade).'
    },
    {
      id: 'QX241', ch: 'L2', type: 'MS', trap: true,
      q: 'Marque TODAS as referências do item 2.5 da Lição 02 corretamente associadas às aves (inocência e pobreza):',
      opts: [
        'Inocência: Is 38.14; 59.11; Mt 23.37; Hb 7.26.',
        'Pobreza: Lv 5.7; 12.8; Lc 9.58.',
        'Esvaziamento de glória: 2Co 8.9; Fp 2.6-8; Jo 17.5.',
        'Novilho: Ef 2.14 e Cl 1.20.'
      ],
      ans: [0, 1, 2],
      exp: 'Ef 2.14 e Cl 1.20 referem-se à oferta pacífica (item 2.3). O novilho é associado a Hb 12.2,3; Is 53.1-7; At 8.32-35.'
    },
    {
      id: 'QX242', ch: 'L2', type: 'MS',
      q: 'Marque TODAS as características que a Lição 02 afirma sobre o culto no item 1.5 (Adoração alegre):',
      opts: [
        'Os levitas eram proibidos de usar instrumentos musicais.',
        'Reverência e alegria caminham juntas.',
        'Ser reverente não significa adotar postura sem vida, formal ou fria.',
        'O povo tocava instrumentos, cantava e se alegrava (2Sm 6; Sl 100; 150).'
      ],
      ans: [1, 2, 3],
      exp: 'Os levitas eram justamente os responsáveis pelo canto e pela música instrumental (1Cr 15.16; 16.4-6; 2Cr 5.12-14).'
    },
    {
      id: 'QX243', ch: 'L2', type: 'MS', trap: true,
      q: 'Marque TODOS os pontos de atenção / divergências editoriais presentes na Lição 02:',
      opts: [
        'Texto base grafado “Lv 9.15.24” (parece faltar um hífen).',
        'Datação incorreta de Levítico para 433 a.C.',
        'Referência inexistente “Am 4.15” (Amós 4 vai até o v. 13).',
        'Troca dos apelidos “de restituição” (Lv 4) e “de substituição” (Lv 5) na lista inicial.'
      ],
      ans: [0, 2, 3],
      exp: 'A Lição 02 não traz nenhuma data em anos a.C. (433–425 a.C. aparece na Lição 03).'
    },
    {
      id: 'QX244', ch: 'L2', type: 'MS',
      q: 'Marque TODAS as afirmações verdadeiras sobre o Dia da Expiação descrito no item 1.3 da Lição 02:',
      opts: [
        'Ocorre em Levítico 16.',
        'Era o momento mais importante da adoração nacional.',
        'O sumo sacerdote oferecia sacrifício apenas pela nação, nunca por si mesmo.',
        'O sumo sacerdote entrava no Santo dos Santos junto ao propiciatório (tampa da Arca da Aliança).'
      ],
      ans: [0, 1, 3],
      exp: 'Ele sacrificava PRIMEIRO por si mesmo e DEPOIS pelo pecado da nação!'
    },

    // ==================== LIÇÃO 03 — 4 extras originais (QX301–QX304) + 40 novas (QX305–QX344) = 44 ====================
    {
      id: 'QX301', ch: 'L3', type: 'ME', trap: true,
      q: 'Complete Mt 19.6 (L03, item 3.3): “Portanto, o que Deus ______ não o ______ o homem.”',
      opts: [
        'uniu; separe',
        'ajuntou; aparte',
        'ajuntou; separe',
        'ligou; divida'
      ],
      ans: [2],
      exp: 'Pegadinha de troca de palavra (estilo prova 2025): “ajuntou; separe”!'
    },
    {
      id: 'QX302', ch: 'L3', type: 'ME', trap: true,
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
      id: 'QX303', ch: 'L3', type: 'ME', trap: true,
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
      opts: [
        'Verdadeiro',
        'Falso'
      ],
      ans: [0],
      exp: 'Verdadeiro! Referências exatas do item 3.1 da Lição 03.'
    },
    {
      id: 'QX305', ch: 'L3', type: 'ME',
      q: 'Qual é a Reflexão literal do Plano de Aula da Lição 03 (“Malaquias: a sacralidade da família”)?',
      opts: [
        '“Devemos adorar a Deus em espírito e em verdade, a partir de um culto racional.”',
        '“A verdadeira adoração a Deus é evidenciada mediante o serviço voluntário.”',
        '“Deus não se agrada de um culto que se impõe pelo ritualismo.”',
        '“É da vontade expressa de Deus que levemos a sério o nosso relacionamento com Ele, com a família e com a sociedade.”'
      ],
      ans: [3],
      exp: 'Reflexão exata da L03: relacionamento com Ele (Deus), com a família e com a sociedade.'
    },
    {
      id: 'QX306', ch: 'L3', type: 'ME',
      q: 'Segundo o item 1.1 da Lição 03 (Soares, 2003, p. 220), por que se entende que “Malaquias” é um nome próprio e não apenas uma designação?',
      opts: [
        'Porque o livro identifica explicitamente seus pais e sua cidade natal.',
        'Porque todos os livros proféticos apresentam o nome de seu autor no início.',
        'Porque o apóstolo Paulo o chama de nome próprio em Rm 9.13.',
        'Porque a Bíblia Hebraica o coloca fora dos profetas menores.'
      ],
      ans: [1],
      exp: 'Item 1.1: “entende-se que seja um nome próprio, pois todos os livros proféticos apresentam o nome de seu autor no início (Soares, 2003, p. 220)”.'
    },
    {
      id: 'QX307', ch: 'L3', type: 'ME',
      q: 'De acordo com a tradição citada na Lição 03 (Moody, sd, p. 26), a qual grupo Malaquias pertencia e qual era sua origem?',
      opts: [
        '“Grande Sinagoga”; levita nascido em Sufa de Zebulom.',
        'Corte de Artaxerxes I; descendente de Zorobabel.',
        'Sinédrio de Jerusalém; sacerdote de Belém de Judá.',
        'Escola dos profetas de Jericó; tribo de Benjamim.'
      ],
      ans: [0],
      exp: 'Tradição (não texto bíblico!): “Grande Sinagoga” e levita nascido em Sufa de Zebulom (Moody, sd, p. 26).'
    },
    {
      id: 'QX308', ch: 'L3', type: 'ME', trap: true,
      q: 'Segundo o item 1.2 da Lição 03, as denúncias contra a infidelidade dos sacerdotes (Ml 1.12,13) prosseguem até qual versículo?',
      opts: [
        'Ml 3.6',
        'Ml 1.14',
        'Ml 2.9',
        'Ml 2.16'
      ],
      ans: [2],
      exp: 'Item 1.2 literal: “As denúncias contra a infidelidade dos sacerdotes (Ml 1.12,13) prosseguem até Ml 2.9.”'
    },
    {
      id: 'QX309', ch: 'L3', type: 'ME', trap: true,
      q: 'Qual das referências abaixo NÃO integra as seis perguntas (“vós dizeis” / “perguntais”) que organizam as seis partes de Malaquias (L03, item 1.2)?',
      opts: [
        'Ml 3.7,13',
        'Ml 4.2,5',
        'Ml 1.2,6',
        'Ml 2.14,17'
      ],
      ans: [1],
      exp: 'As seis partes listadas no item 1.2 são: Ml 1.2, 1.6, 2.14, 2.17, 3.7 e 3.13! Ml 4.2,5 trata do Sol da Justiça e da vinda de Elias.'
    },
    {
      id: 'QX310', ch: 'L3', type: 'ME',
      q: 'Na esfera social, o que o profeta Malaquias censura no item 1.2 da Lição 03?',
      opts: [
        'A venda de terrenos em anos de jubileu.',
        'A proibição de festas religiosas.',
        'A idolatria babilônica e os altos de Baal.',
        'Os casamentos mistos e o elevado número de divórcios.'
      ],
      ans: [3],
      exp: 'Item 1.2: social = casamentos mistos e elevado número de divórcios; espiritual = descaso com dízimos e ofertas (Ml 3.7-11).'
    },
    {
      id: 'QX311', ch: 'L3', type: 'ME',
      q: 'Qual título messiânico aparece em Ml 4.2, citado no item 1.2 da Lição 03?',
      opts: [
        '“Servo Sofredor”',
        '“Príncipe da Paz”',
        '“Sol da Justiça”',
        '“Estrela da Manhã”'
      ],
      ans: [2],
      exp: 'Ml 4.2 anuncia o “Sol da Justiça”, precedido pela vinda de Elias (Ml 4.5,6).'
    },
    {
      id: 'QX312', ch: 'L3', type: 'ME',
      q: 'Quais referências do NT são citadas na Lição 03 (item 1.2) para identificar Elias (Ml 3.1; 4.6) com João Batista?',
      opts: [
        'Mc 1.2; Mt 11.10,14; 17.11',
        'Mc 12.31; Lc 10.27; Rm 9.13',
        'Mt 5.32; 19.6,9; Mc 10.6-9',
        '1Pe 2.9; Ap 1.6; 5.10'
      ],
      ans: [0],
      exp: 'Item 1.2: “identifica Elias com João Batista, o precursor do Messias (Ml 3.1; 4.6; Mc 1.2; Mt 11.10,14; 17.11)”.'
    },
    {
      id: 'QX313', ch: 'L3', type: 'ME',
      q: 'Segundo Mears (1997, p. 295) citado no item 1.3 da Lição 03, quanto tempo no mínimo já havia se passado desde o retorno dos judeus a Jerusalém quando Malaquias profetizou?',
      opts: [
        'Um século',
        'Dois séculos',
        'Quatro séculos',
        'Meio século'
      ],
      ans: [0],
      exp: 'Item 1.3: “já havia passado pelo menos um século desde o retorno dos judeus a Jerusalém, após o exílio na Babilônia (Mears, 1997, p. 295)”.'
    },
    {
      id: 'QX314', ch: 'L3', type: 'ME', trap: true,
      q: 'Em qual ano do reinado de Artaxerxes I Neemias retornou à metrópole persa, conforme Ne 13.6,7 citado na Lição 03?',
      opts: [
        'Ano sete',
        'Ano vinte',
        'Ano trinta e dois',
        'Ano quarenta'
      ],
      ans: [2],
      exp: 'Item 1.3: “no ano trinta e dois de Artaxerxes” (Ne 13.6,7). Artaxerxes I (Longímano) reinou de 465 a 425 a.C.'
    },
    {
      id: 'QX315', ch: 'L3', type: 'ME',
      q: 'No item 2.2 da Lição 03 (Elissen, 2004, p. 344), em que ano Esdras “restaurara dignamente o culto”?',
      opts: [
        '444 a.C.',
        '537 a.C.',
        '516 a.C.',
        '457 a.C.'
      ],
      ans: [3],
      exp: '537 (Zorobabel) → 516 (Templo reconstruído) → 457 (Esdras restaura o culto) → 444 a.C. (muros reerguidos e Neemias assume).'
    },
    {
      id: 'QX316', ch: 'L3', type: 'ME',
      q: 'Segundo o item 2.2 da Lição 03, que cadeia de consequências levou os sacerdotes a tratar suas funções no Templo com descuido e indiferença?',
      opts: [
        'Os muros caíram → os babilônios invadiram → o Templo fechou.',
        'O povo deixou de entregar os dízimos → as colheitas fracassaram → sem sustento, os sacerdotes passaram ao descuido.',
        'Artaxerxes proibiu o culto → Esdras partiu → o povo voltou à idolatria.',
        'Zorobabel morreu → não houve sucessor → os levitas abandonaram Judá.'
      ],
      ans: [1],
      exp: 'Encadeamento literal do item 2.2: falta de dízimos → fracasso das colheitas → falta de sustento → descuido e indiferença dos sacerdotes.'
    },
    {
      id: 'QX317', ch: 'L3', type: 'ME',
      q: 'No item 3.1 da Lição 03, o assunto de Malaquias (denúncia contra a formalidade religiosa) é comparado à prática de quais grupos no tempo de Jesus?',
      opts: [
        'Saduceus e zelotes (At 23.6)',
        'Essênios e herodianos (Mc 3.6)',
        'Fariseus e escribas (Mt 23.2-7)',
        'Publicanos e samaritanos (Jo 4.9)'
      ],
      ans: [2],
      exp: 'Item 3.1: “prática generalizada com os fariseus e escribas na época do ministério terreno de Jesus (Mt 23.2-7)”.'
    },
    {
      id: 'QX318', ch: 'L3', type: 'ME', trap: true,
      q: 'Na Bíblia Hebraica, quantos versículos do capítulo 4 de Malaquias foram deslocados para o final do capítulo 3?',
      opts: [
        'Seis versículos',
        'Doze versículos',
        'Três versículos',
        'Quatro versículos'
      ],
      ans: [0],
      exp: 'Item 3.1: “São três os seus capítulos na Bíblia Hebraica, pois seis versículos do capítulo quatro foram deslocados para o final do capítulo três.”'
    },
    {
      id: 'QX319', ch: 'L3', type: 'ME',
      q: 'No item 3.2 da Lição 03, quais três referências do NT confirmam que, pelo sacrifício de Cristo, fomos constituídos sacerdotes?',
      opts: [
        'Mc 10.6-9; Mt 19.6; 23.23',
        '1Pe 2.9; Ap 1.6; 5.10',
        'Rm 12.1; Hb 10.22; 1Pe 1.16',
        'At 13.39; 15.5; Hb 7.11'
      ],
      ans: [1],
      exp: 'Item 3.2: “Pelo sacrifício de Jesus Cristo, fomos constituídos sacerdotes (1Pe 2.9; Ap 1.6; 5.10).”'
    },
    {
      id: 'QX320', ch: 'L3', type: 'ME',
      q: 'No item 3.2 da Lição 03, somos apresentados simultaneamente sob quais dois papéis em Romanos 12.1?',
      opts: [
        'Levitas e dizimistas',
        'Profetas e reis',
        'Juízes e testemunhas',
        'Sacerdotes e oferta'
      ],
      ans: [3],
      exp: 'Item 3.2 literal: “Assim, somos tanto sacerdotes quanto oferta: ‘...apresenteis os vossos corpos em sacrifício vivo, santo e agradável a Deus, que é o vosso culto racional’ (Rm 12.1).”'
    },
    {
      id: 'QX321', ch: 'L3', type: 'ME',
      q: 'Complete Hb 10.22 citado no item 3.2 da Lição 03: “Cheguemo-nos com verdadeiro coração, em inteira certeza de fé, tendo os corações purificados da ______ consciência, e o corpo lavado com ______ limpa.”',
      opts: [
        'culpada; fonte',
        'má; chuva',
        'velha; água',
        'má; água'
      ],
      ans: [3],
      exp: 'Citação literal de Hb 10.22 na L03 (3.2): “má consciência” e “água limpa”.'
    },
    {
      id: 'QX322', ch: 'L3', type: 'ME',
      q: 'De acordo com o item 3.3 da Lição 03, por que o casamento antecede culturas, tradições, povos e nações?',
      opts: [
        'Porque é uma instituição divina, não fruto de lei humana nem de civilização (Gn 1.27-31; Mc 10.6-9).',
        'Porque foi restaurado por Esdras em 457 a.C.',
        'Porque foi codificado por Moisés em Levítico 19.',
        'Porque foi confirmado pelo rei Artaxerxes I.'
      ],
      ans: [0],
      exp: 'Item 3.3: “O casamento não surgiu de uma lei humana nem foi criado por uma civilização. Por ser uma instituição divina...”'
    },
    {
      id: 'QX323', ch: 'L3', type: 'ME', trap: true,
      q: 'Na exceção mencionada por Jesus para o divórcio (L03, item 3.3), quais duas passagens são citadas junto ao termo grego “porneia”?',
      opts: [
        'Mt 23.2-7; Mt 23.23',
        'Ml 2.16; Rm 9.13',
        'Mt 5.32; 19.9',
        'Mc 10.6; Gn 2.24'
      ],
      ans: [2],
      exp: 'Exceção (“prostituição” / porneia): Mt 5.32 e 19.9. Já Ml 2.16 fundamenta que perdão e restauração são possíveis e preferência de Deus.'
    },
    {
      id: 'QX324', ch: 'L3', type: 'ME',
      q: 'No item 3.4 da Lição 03, quais referências sustentam que Jesus recomendou o dízimo e que Paulo ensinou que o obreiro merece seu sustento?',
      opts: [
        'Jesus: Mt 19.6 | Paulo: Rm 9.13',
        'Jesus: Mt 23.23 | Paulo: 1Co 9.9-14 (c/ Lv 6.16,26; Dt 18.1)',
        'Jesus: Mc 12.31 | Paulo: Rm 13.9',
        'Jesus: Mt 11.10 | Paulo: Gl 5.14'
      ],
      ans: [1],
      exp: 'Item 3.4: Jesus (Mt 23.23) e Paulo aos coríntios (1Co 9.9-14; Lv 6.16,26; Dt 18.1).'
    },
    {
      id: 'QX325', ch: 'L3', type: 'ME', trap: true,
      q: 'Qual autor é citado no corpo da Lição 03 (item 1.1), mas NÃO aparece na lista de Referências finais dessa lição?',
      opts: [
        'Stanley Elissen',
        'D. L. Moody',
        'Esequias Soares',
        'Henrietta C. Mears'
      ],
      ans: [1],
      exp: 'Alerta editorial! “Moody, sd, p. 26” é citado no item 1.1, mas não consta nas Referências finais da Lição 03.'
    },
    {
      id: 'QX326', ch: 'L3', type: 'ME', trap: true,
      q: 'Quais dois autores constam nas Referências finais da Lição 03, embora NÃO tenham sido citados no corpo do texto?',
      opts: [
        'Stanley Elissen e Henrietta Mears',
        'D. L. Moody e F. F. Bruce',
        'Paul Garner e Tokunboh Adeyemo',
        'Donald Stamps e Esequias Soares'
      ],
      ans: [2],
      exp: 'Nas Referências da L03 aparecem Garner (“Quem é quem na Bíblia Sagrada”, VIDA) e Adeyemo (“Comentário Bíblico Africano”, MC) sem citação no corpo.'
    },
    {
      id: 'QX327', ch: 'L3', type: 'ME', trap: true,
      q: 'Sobre o texto base da Lição 03 (“Ml 1.1; 2.10-16”), qual ponto de atenção editorial se destaca na apostila?',
      opts: [
        'A lição inclui Ml 2.10-16 no texto base, mas não explica esses versículos um a um no corpo do estudo.',
        'Ml 2.10-16 não existe na Bíblia Hebraica.',
        'O texto base troca os capítulos 3 e 4.',
        'O texto base é na verdade Levítico 27.'
      ],
      ans: [0],
      exp: 'Alerta de estudo! Convém ler Ml 2.10-16 diretamente na Bíblia (ARC), pois a apostila não os comenta versículo por versículo.'
    },
    {
      id: 'QX328', ch: 'L3', type: 'ME',
      q: 'Segundo o item 2.1 da Lição 03, qual é a informação sobre a sucessão de Zorobabel após sua nomeação em 537 a.C.?',
      opts: [
        'Foi substituído por Artaxerxes I em 465 a.C.',
        'Foi sucedido diretamente pelo seu filho mais velho.',
        'Foi sucedido por Esdras no ano seguinte.',
        'Não se sabe ao certo quando morreu, e nenhum de seus filhos foi escolhido para sucedê-lo.'
      ],
      ans: [3],
      exp: 'Item 2.1 literal (Elissen, 2004, p. 344): “Não se sabe ao certo quando ele morreu, mas nenhum de seus filhos foi escolhido para sucedê-lo.”'
    },
    {
      id: 'QX329', ch: 'L3', type: 'VF', trap: true,
      q: 'Verdadeiro ou Falso: A forma completa “Malakhyah” significa “meu mensageiro”, e a forma abreviada “Maleachy” significa “mensageiro de Jeová”.',
      opts: [
        'Verdadeiro',
        'Falso'
      ],
      ans: [1],
      exp: 'Falso! Está invertido: Malakhyah = “anjo” ou “mensageiro de Jeová”; Maleachy (abreviada) = “meu mensageiro”.'
    },
    {
      id: 'QX330', ch: 'L3', type: 'VF',
      q: 'Verdadeiro ou Falso: O livro de Malaquias é descrito na Lição 03 (item 3.1) como “um sermão contínuo com perguntas retóricas que formam uma só unidade literária”.',
      opts: [
        'Verdadeiro',
        'Falso'
      ],
      ans: [0],
      exp: 'Verdadeiro! Definição exata do item 3.1 da L03.'
    },
    {
      id: 'QX331', ch: 'L3', type: 'VF', trap: true,
      q: 'Verdadeiro ou Falso: A prosperidade material prometida aos dizimistas na Lição 03 (item 3.4) corresponde a Malaquias 3.10.',
      opts: [
        'Verdadeiro',
        'Falso'
      ],
      ans: [1],
      exp: 'Falso! Ml 3.10 = multiplicação; Ml 3.11 = proteção; Ml 3.12 = prosperidade material.'
    },
    {
      id: 'QX332', ch: 'L3', type: 'VF',
      q: 'Verdadeiro ou Falso: Mesmo diante da exceção de porneia, a Lição 03 ensina que o perdão e a restauração do casamento são possíveis e correspondem à preferência de Deus (Ml 2.16).',
      opts: [
        'Verdadeiro',
        'Falso'
      ],
      ans: [0],
      exp: 'Verdadeiro! L03, item 3.3.'
    },
    {
      id: 'QX333', ch: 'L3', type: 'VF', trap: true,
      q: 'Verdadeiro ou Falso: No item 1.1 da Lição 03, o texto bíblico de Malaquias 1.1 informa que o profeta nasceu em Sufa de Zebulom.',
      opts: [
        'Verdadeiro',
        'Falso'
      ],
      ans: [1],
      exp: 'Falso! Ml 1.1 NÃO informa pais, cidade natal nem época; “Sufa de Zebulom” e “Grande Sinagoga” vêm da TRADIÇÃO (Moody, sd, p. 26).'
    },
    {
      id: 'QX334', ch: 'L3', type: 'VF',
      q: 'Verdadeiro ou Falso: A referência “Ne 5.14” acompanha o governo de Neemias (444–432 a.C.) no item 2.1 da Lição 03.',
      opts: [
        'Verdadeiro',
        'Falso'
      ],
      ans: [0],
      exp: 'Verdadeiro! Enquanto “Ne 13.6,7” aparece no item 1.3 (ano 32 de Artaxerxes).'
    },
    {
      id: 'QX335', ch: 'L3', type: 'VF', trap: true,
      q: 'Verdadeiro ou Falso: No item 3.4 da Lição 03, o apóstolo Paulo ensinou que o obreiro não deve receber sustento pelo seu serviço ao Senhor.',
      opts: [
        'Verdadeiro',
        'Falso'
      ],
      ans: [1],
      exp: 'Falso! No item 3.4, Paulo ensinou que o obreiro merece o seu sustento (1Co 9.9-14; Lv 6.16,26; Dt 18.1).'
    },
    {
      id: 'QX336', ch: 'L3', type: 'VF', trap: true,
      q: 'Verdadeiro ou Falso: Nas Considerações Finais da Lição 03, os judeus que retornaram do exílio são descritos como fervorosos e plenamente confiantes na justiça divina.',
      opts: [
        'Verdadeiro',
        'Falso'
      ],
      ans: [1],
      exp: 'Falso! Eles se mostravam “indiferentes e colocavam em dúvida a justiça divina”.'
    },
    {
      id: 'QX337', ch: 'L3', type: 'MS', trap: true,
      q: 'Marque TODOS os elementos que o livro de Malaquias NÃO menciona (servindo de indício histórico de que o Templo já estava pronto — L03, 1.3):',
      opts: [
        'Os muros de Jerusalém.',
        'A construção da Casa de Deus.',
        'Esdras ou Neemias.',
        'O descaso com dízimos e ofertas.'
      ],
      ans: [0, 1, 2],
      exp: 'O descaso com dízimos e ofertas É amplamente mencionado (Ml 3.7-11)!'
    },
    {
      id: 'QX338', ch: 'L3', type: 'MS',
      q: 'Marque TODAS as afirmações corretas sobre a palavra hebraica “massa” (L03, item 3.1):',
      opts: [
        'É um termo grego que abrange adultério e imoralidades sexuais.',
        'Abre a profecia de Malaquias (Ml 1.1).',
        'Pode significar peso, sentença pesada, oráculo, pronunciamento ou profecia.',
        'Ocorre também em Hc 1.1 e Zc 9.1; 12.1.'
      ],
      ans: [1, 2, 3],
      exp: 'O termo grego para adultério/imoralidades sexuais é “porneia” (item 3.3), não “massa”.'
    },
    {
      id: 'QX339', ch: 'L3', type: 'MS',
      q: 'Marque TODAS as promessas feitas aos dizimistas corretamente associadas aos versículos (L03, item 3.4):',
      opts: [
        'Multiplicação — Ml 3.10.',
        'Reconstrução dos muros — Ml 3.13.',
        'Proteção — Ml 3.11.',
        'Prosperidade material — Ml 3.12.'
      ],
      ans: [0, 2, 3],
      exp: 'Ml 3.13 é a sexta objeção (“vós dizeis”), não promessa sobre muros.'
    },
    {
      id: 'QX340', ch: 'L3', type: 'MS', trap: true,
      q: 'Sobre a obra “Estudo Panorâmico da Bíblia” e demais referências da Lição 03, marque TODAS as associações corretas:',
      opts: [
        'Mears, 1997, p. 295 → pelo menos um século após o retorno.',
        'Soares, 2003, p. 220–221 → nome próprio, data (433–425 a.C.) e Rm 9.13.',
        'Moody, sd, p. 26 → casamento indissolúvel e porneia.',
        'Elissen, 2004, p. 344 → contexto político, social e espiritual.'
      ],
      ans: [0, 1, 3],
      exp: 'Moody (sd, p. 26) refere-se à tradição sobre Malaquias (Grande Sinagoga, levita de Sufa de Zebulom).'
    },
    {
      id: 'QX341', ch: 'L3', type: 'MS',
      q: 'Marque TODOS os marcos da cronologia de Malaquias (L03, itens 2.1 e 2.2):',
      opts: [
        '537 a.C. — Zorobabel nomeado governador da Judeia.',
        '516 a.C. — Templo reconstruído.',
        '457 a.C. — Esdras restaura dignamente o culto.',
        '444 a.C. — Neemias volta definitivamente à Pérsia.'
      ],
      ans: [0, 1, 2],
      exp: 'Em 444 a.C., os muros foram reerguidos e Neemias ASSUMIU o governo. Ele voltou à Pérsia em 432 a.C. (2.1).'
    },
    {
      id: 'QX342', ch: 'L3', type: 'MS', trap: true,
      q: 'Sobre o matrimônio (L03, item 3.3), marque TODAS as afirmações corretas:',
      opts: [
        'Porneia abrange apenas abandono material, sem relação com adultério.',
        'É instituição divina anterior a culturas, tradições, povos e nações.',
        'No plano de Deus, é união indissolúvel (Mt 19.6).',
        'Os cônjuges devem ser unidos e exclusivos até a morte (Mc 10.7-9; Gn 2.24).'
      ],
      ans: [1, 2, 3],
      exp: '“Porneia” traduzida por “prostituição” abrange o adultério e outras formas de imoralidade sexual.'
    },
    {
      id: 'QX343', ch: 'L3', type: 'MS',
      q: 'Marque TODAS as afirmações verdadeiras sobre a relevância de Malaquias no Novo Testamento (L03):',
      opts: [
        '“Amei a Jacó e aborreci Esaú” (Ml 1.2,3) reaparece em Rm 9.13.',
        'A profecia sobre os dízimos é revogada expressamente em Mt 23.23.',
        'O NT identifica Elias com João Batista (Mc 1.2; Mt 11.10,14; 17.11).',
        'A formalidade religiosa reaparece entre fariseus e escribas (Mt 23.2-7).'
      ],
      ans: [0, 2, 3],
      exp: 'Em Mt 23.23 Jesus reconheceu a importância do dízimo e recomendou sua prática!'
    },
    {
      id: 'QX344', ch: 'L3', type: 'MS', trap: true,
      q: 'Marque TODOS os objetivos declarados no Plano de Aula da Lição 03:',
      opts: [
        'Explicar o contexto social, a estrutura e a mensagem do livro de Malaquias.',
        'Reconhecer as implicações de um péssimo relacionamento familiar.',
        'Listar os seis elementos da oferta de manjares em Levítico 2.',
        'Conscientizar-se que é vontade de Deus vivermos um bom relacionamento na família e na sociedade.'
      ],
      ans: [0, 1, 3],
      exp: 'Os seis elementos da oferta de manjares são conteúdo da Lição 02.'
    },

    // ==================== LIÇÃO 04 — 4 extras originais (QX401–QX404) + 40 novas (QX405–QX444) = 44 ====================
    {
      id: 'QX401', ch: 'L4', type: 'ME', trap: true,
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
      id: 'QX402', ch: 'L4', type: 'ME', trap: true,
      q: 'Qual das opções NÃO pertence às quatro características da verdadeira adoração da Lição 04?',
      opts: [
        'Sincera',
        'Teocêntrica',
        'Antropocêntrica',
        'Ultracircunstancial'
      ],
      ans: [2],
      exp: 'Antropocêntrica (homem no centro) é o ERRO combatido; as 4 são Sincera, Teocêntrica, Cristocêntrica e Ultracircunstancial.'
    },
    {
      id: 'QX403', ch: 'L4', type: 'ME',
      q: 'Em Ml 1.6-7 (L04, 1.1), qual erro consistia em “ser tão mesquinho quanto possível”?',
      opts: [
        'Conveniência',
        'Negligência',
        'Completa desobediência',
        'Cansaço espiritual'
      ],
      ans: [0],
      exp: 'Conveniência = mesquinhos; negligência = não atentavam ao modo; completa desobediência = à própria maneira.'
    },
    {
      id: 'QX404', ch: 'L4', type: 'MS', trap: true,
      q: 'Julgue e marque TODAS as verdadeiras sobre a Lição 04:',
      opts: [
        'A verdadeira adoração é cristocêntrica.',
        'Os sacerdotes ofereciam pão imundo na Casa de Deus.',
        'Ageu e Zacarias motivaram a reconstrução do templo.',
        'Deus examina apenas o gesto exterior de louvor.'
      ],
      ans: [0, 1, 2],
      exp: 'A Conclusão (1Sm 16.7) ensina que Deus examina também a motivação do coração — não apenas o gesto exterior.'
    },
    {
      id: 'QX405', ch: 'L4', type: 'ME',
      q: 'Qual é a Reflexão literal do Plano de Aula da Lição 04?',
      opts: [
        '“Devemos adorar a Deus ‘em espírito e em verdade’, a partir de um ‘culto racional’.”',
        '“A verdadeira adoração a Deus é evidenciada mediante o serviço voluntário, santo e amoroso ao Reino.”',
        '“É da vontade expressa de Deus que levemos a sério o nosso relacionamento com Ele.”',
        '“Deus não se agrada de um culto que se impõe pelo ritualismo.”'
      ],
      ans: [0],
      exp: 'Reflexão literal da L04: “em espírito e em verdade” (Jo 4.23,24), a partir de um “culto racional” (Rm 12.1).'
    },
    {
      id: 'QX406', ch: 'L4', type: 'ME',
      q: 'Na Introdução da Lição 04, após o fim do exílio e a reconstrução do Templo, o que o povo e os sacerdotes haviam perdido?',
      opts: [
        'A proteção militar da Pérsia.',
        'A língua hebraica e os rolos da Lei.',
        'O conhecimento da genealogia de Levi.',
        'A reverência e o temor diante do Senhor.'
      ],
      ans: [3],
      exp: 'Introdução da L04: “tinham perdido a reverência e o temor diante do Senhor”, oferecendo adoração por obrigação, ofertas de segunda categoria e coração indiferente (Ml 1.6-14).'
    },
    {
      id: 'QX407', ch: 'L4', type: 'ME',
      q: 'Em Ml 1.6-7 (L04, item 1.1), em que consistia a “completa desobediência” ao sacrificar?',
      opts: [
        'Em não atentar para o modo como ofereciam.',
        'Em sacrificar de sua própria maneira e não da forma que o Senhor ordenara.',
        'Em suspirar de enfado diante do altar.',
        'Em ser tão mesquinho quanto possível.'
      ],
      ans: [1],
      exp: 'Item 1.1 (Aplicação Pessoal, 2007, p. 1201): (1) conveniência = mesquinhos; (2) negligência = não atentavam ao modo; (3) completa desobediência = à própria maneira.'
    },
    {
      id: 'QX408', ch: 'L4', type: 'ME', trap: true,
      q: 'Segundo a Bíblia de Estudo Aplicação Pessoal (2007, p. 1201) citada no item 1.1 da L04, o que revelavam os métodos de ofertar do povo?',
      opts: [
        'A riqueza herdada de Zorobabel.',
        'O tamanho da colheita daquele ano.',
        'Suas verdadeiras atitudes em relação a Deus.',
        'A quantidade de levitas no Templo.'
      ],
      ans: [2],
      exp: 'Item 1.1 literal: “Seus métodos de ofertar mostravam suas verdadeiras atitudes em relação a Deus.”'
    },
    {
      id: 'QX409', ch: 'L4', type: 'ME',
      q: 'No item 1.2 da Lição 04 (Ml 1.12-13; Aplicação Pessoal, 2007, p. 1202), que tipo de Deus algumas pessoas procuram ao pensar que segui-Lo torna a vida mais confortável?',
      opts: [
        'Um Deus de rituais',
        'Um Deus de guerra',
        'Um Deus de conveniência',
        'Um Deus distante'
      ],
      ans: [2],
      exp: 'Item 1.2: “Procuram um Deus de conveniência. A verdade é que é necessário compromisso e trabalho árduo...”'
    },
    {
      id: 'QX410', ch: 'L4', type: 'ME',
      q: 'Ainda no item 1.2 da Lição 04, o que ganhamos que não se compara àquilo de que desistimos (mesmo enfrentando pobreza ou sofrimento)?',
      opts: [
        'A vida eterna com o Senhor.',
        'A isenção de provas e lutas.',
        'A prosperidade material imediata.',
        'A reconstrução do Templo.'
      ],
      ans: [0],
      exp: 'Item 1.2 literal: “aquilo de que desistimos não se compara ao que ganhamos — a vida eterna com o Senhor”.'
    },
    {
      id: 'QX411', ch: 'L4', type: 'ME',
      q: 'No item 1.3 da Lição 04 (Lopes, 2026), qual frase contrasta a obra física de Ageu e Zacarias com a vida espiritual do povo?',
      opts: [
        '“Melhor é construir muros do que oferecer dízimos.”',
        '“A Casa de Deus se sustenta apenas pelas ofertas de segunda categoria.”',
        '“Não há necessidade de templo quando há sinceridade.”',
        '“É mais fácil reconstruir a Casa de Deus do que viver nela para a glória de Deus.”'
      ],
      ans: [3],
      exp: 'Item 1.3 literal (Lopes, 2026): “é mais fácil reconstruir a Casa de Deus do que viver nela para a glória de Deus”.'
    },
    {
      id: 'QX412', ch: 'L4', type: 'ME',
      q: 'Segundo Lopes (2026) no item 1.3 da Lição 04, se Deus não aceitar nossa ______, Ele também não aceitará nossa ______.',
      opts: [
        'família; oferta',
        'vida; oferta',
        'oração; música',
        'oferenda; vida'
      ],
      ans: [1],
      exp: '1ª verdade: “Se Deus não aceitar nossa vida, Ele também não aceitará nossa oferta. A oferta, muitas vezes, revela a vida do ofertante.”'
    },
    {
      id: 'QX413', ch: 'L4', type: 'ME',
      q: 'Na 2ª verdade de Lopes (2026) na Lição 04 (item 1.3), quais duas coisas Deus NÃO aceita no altar (além de “nada menos que o melhor”)?',
      opts: [
        'Sal eterno e azeite puro.',
        'Fogo estranho e sacrifícios impuros.',
        'Cânticos alegres e orações em voz alta.',
        'Incenso aromático e oferta vegetal.'
      ],
      ans: [1],
      exp: 'Item 1.3 literal: “Deus não aceita fogo estranho no altar. Deus não aceita sacrifícios impuros no altar. Deus não aceita nada menos que o melhor!”'
    },
    {
      id: 'QX414', ch: 'L4', type: 'ME',
      q: 'No final do item 1.3 da Lição 04, quais cinco qualidades marcam o culto oferecido “de todo o coração”?',
      opts: [
        'Prosperidade, canto, instrumentos, oferta e jejum.',
        'Sacrifício, estudo, disciplina, união e honra.',
        'Sinceridade, zelo, amor, alegria e deleite.',
        'Reverência, formalidade, silêncio, temor e hábito.'
      ],
      ans: [2],
      exp: 'Final literal do item 1.3 (Lopes, 2026): “de todo o coração, com sinceridade, com zelo, com amor, com alegria, com deleite”.'
    },
    {
      id: 'QX415', ch: 'L4', type: 'ME',
      q: 'No item 2.1 da Lição 04 (“A verdadeira adoração é sincera”), de onde nasce a adoração genuína (Sl 103.1-2) e que erro ocorre quando falta sinceridade?',
      opts: [
        'Nasce do desejo de glorificar a Deus em tudo; sem sinceridade, torna-se apenas um ritual sem valor (Is 1.11; Jo 4.23).',
        'Nasce do medo da condenação; sem sinceridade, atrai a idolatria babilônica.',
        'Nasce da tradição judaica; sem sinceridade, perde apenas a alegria musical.',
        'Nasce das circunstâncias favoráveis; sem sinceridade, torna-se antropocêntrica.'
      ],
      ans: [0],
      exp: 'Item 2.1 literal: nasce do desejo de glorificar a Deus em tudo (Sl 103.1-2); sem sinceridade, vira ritual sem valor (Is 1.11; Jo 4.23).'
    },
    {
      id: 'QX416', ch: 'L4', type: 'ME',
      q: 'No item 2.1 da Lição 04, que duas passagens ilustram a advertência de que “há quem cante, mas não louve nem adore ao Senhor”?',
      opts: [
        'Mc 12.31 e Lc 10.27',
        'At 16.25 e Fp 4.12',
        'Sl 100 e Sl 150',
        'Am 5.23 e Is 29.13'
      ],
      ans: [3],
      exp: 'Item 2.1: “Há quem cante, mas não louve nem adore ao Senhor (Am 5.23; Is 29.13).” (E Mc 7.6,7 junto de Is 29.13 contra formalidade vazia.)'
    },
    {
      id: 'QX417', ch: 'L4', type: 'ME',
      q: 'Na Lição 04 (item 2.2), que expressão figurada abre a explicação da adoração teocêntrica?',
      opts: [
        '“O altar é maior do que a oferta.”',
        '“O canto substitui o sacrifício.”',
        '“O templo é o reflexo do céu.”',
        '“Na verdadeira adoração não há lugar para o espelho.”'
      ],
      ans: [3],
      exp: 'Item 2.2: “Segundo a Bíblia, na verdadeira adoração não há lugar para o espelho.” Deus no centro, não o homem.'
    },
    {
      id: 'QX418', ch: 'L4', type: 'ME',
      q: 'No item 2.2 da Lição 04, qual é o “traço marcante da adoração” tanto no Antigo Testamento quanto reafirmado no NT e no céu (Ap 19.4)?',
      opts: [
        'A leitura pública dos profetas.',
        'A prostração reverente diante do Senhor.',
        'O uso exclusivo de instrumentos de corda.',
        'A oferta de incenso aromático.'
      ],
      ans: [1],
      exp: 'Item 2.2: “o traço marcante da adoração é a prostração reverente diante do Senhor” (Gn 24.26; Êx 12.27; 34.8,9; 2Cr 20.18; 29.29; Ne 8.6; Jó 1.20; Sl 95.6; Mt 2.11; 1Co 14.25; Ap 1.17; 19.1-4).'
    },
    {
      id: 'QX419', ch: 'L4', type: 'ME',
      q: 'No item 2.2 da Lição 04, quais duas referências do livro de Apocalipse reforçam que a adoração se dirige somente a Deus, e não ao homem ou a qualquer outro ser?',
      opts: [
        'Ap 1.6 e 5.10',
        'Ap 4.8 e 7.9',
        'Ap 19.10 e 22.9',
        'Ap 1.17 e 19.4'
      ],
      ans: [2],
      exp: 'Item 2.2 final: “(Is 42.8; Mt 4.10; Ap 19.10; 22.9)”. Já Ap 4.8-11; 5.9-14; 7.9-12 são do item 2.3 (cristocentrismo).'
    },
    {
      id: 'QX420', ch: 'L4', type: 'ME',
      q: 'No item 2.3 da Lição 04 (“A verdadeira adoração é cristocêntrica”), que trio de passagens de Apocalipse mostra Cristo como foco da adoração revelada ao apóstolo João?',
      opts: [
        'Ap 4.8-11; 5.9-14; 7.9-12',
        'Ap 2.1-7; 3.14-22; 21.1',
        'Ap 1.17; 5.10; 19.4',
        'Ap 1.6; 19.10; 22.9'
      ],
      ans: [0],
      exp: 'Item 2.3: “O Senhor revelou ao apóstolo João que o conteúdo da adoração deve ter Cristo como foco (Ap 4.8-11; 5.9-14; 7.9-12).”'
    },
    {
      id: 'QX421', ch: 'L4', type: 'ME',
      q: 'Segundo F. F. Bruce (2010, p. 2026) no item 2.3 da Lição 04, para que a Igreja primitiva usava o momento de louvor no culto?',
      opts: [
        'Para destacar a soberania de Cristo.',
        'Para ensinar a cronologia dos reis persas.',
        'Para arrecadar dízimos e ofertas para o templo.',
        'Para substituir a leitura das Escrituras.'
      ],
      ans: [0],
      exp: 'Item 2.3: “A Igreja primitiva logo aprendeu a exaltá-lo e a usar o momento de louvor no culto para destacar a soberania de Cristo (Bruce, 2010, p. 2026).”'
    },
    {
      id: 'QX422', ch: 'L4', type: 'ME', trap: true,
      q: 'Qual passagem de Romanos abre a seção 2.3 (“A verdadeira adoração é cristocêntrica”) na Lição 04?',
      opts: [
        'Rm 13.9',
        'Rm 9.13',
        'Rm 11.33-36',
        'Rm 12.1'
      ],
      ans: [2],
      exp: 'Não confunda as 4 passagens de Romanos na apostila! Rm 13.9 (L01, amar o próximo); Rm 9.13 (L03, Jacó/Esaú); Rm 12.1 (L03/L04, culto racional); Rm 11.33-36 (L04, 2.3, cristocentrismo).'
    },
    {
      id: 'QX423', ch: 'L4', type: 'ME',
      q: 'No item 2.4 da Lição 04 (“A verdadeira adoração é ultracircunstancial”), quais duas realidades são reconhecidas simultaneamente nesse estado de consciência?',
      opts: [
        'O ritualismo do AT e o simbolismo do NT.',
        'A conveniência pessoal e a prosperidade material.',
        'A culpa sacerdotal e o cansaço espiritual.',
        'A grandeza de Deus e a fragilidade humana.'
      ],
      ans: [3],
      exp: 'Item 2.4 literal: “reconhece, ao mesmo tempo, a grandeza de Deus e a fragilidade humana (Jo 4.23), numa busca incansável pela pessoa de Deus, sem outro interesse.”'
    },
    {
      id: 'QX424', ch: 'L4', type: 'ME',
      q: 'No item 2.4 da Lição 04, qual passagem de Habacuque exemplifica a adoração que independe de circunstâncias favoráveis (e qual versículo encerra o item falando dos livramentos)?',
      opts: [
        'Hc 1.1 e Sl 139.1,2',
        'Hc 3.17,18 e Sl 18.3',
        'Hc 2.4 e Sl 57.7',
        'Hc 3.17,18 e Sl 103.1-2'
      ],
      ans: [1],
      exp: 'Item 2.4: Hc 3.17,18 (junto de 2Cr 20.2,12,15) mostra independência das circunstâncias; Sl 18.3 fecha o item (grato pelos livramentos); Sl 57.7 abre (coração disposto e agradecido).'
    },
    {
      id: 'QX425', ch: 'L4', type: 'ME', trap: true,
      q: 'Qual das referências abaixo pertence à Lição 04 (item 2.4 — ultracircunstancial) e NÃO ao item 1.2 da Lição 02?',
      opts: [
        'Mq 5.13',
        'Êx 20.3',
        'At 16.25 e Fp 4.12,13',
        'Am 4.15'
      ],
      ans: [2],
      exp: 'Item 2.4 cita 2Cr 20.3,4; At 16.25; Fp 4.12,13 (adorar na abundância/alegria e na escassez/tristeza).'
    },
    {
      id: 'QX426', ch: 'L4', type: 'ME',
      q: 'Complete a oração de Davi citada na Conclusão da Lição 04 (Sl 139.1,2): “Senhor, tu me ______ e me conheces. Tu conheces o meu ______ e o meu se levantar; de longe entendes o meu ______.”',
      opts: [
        'examinaste; caminhar; espírito',
        'sondaste; dormir; desejo',
        'provaste; deitar; coração',
        'sondaste; assentar; pensamento'
      ],
      ans: [3],
      exp: 'Texto literal da Conclusão da L04 (Sl 139.1,2): “sondaste”, “assentar” e “pensamento”.'
    },
    {
      id: 'QX427', ch: 'L4', type: 'ME', trap: true,
      q: 'Quais dois autores citados no corpo da Lição 04 estão AUSENTES da lista de Referências finais dessa lição?',
      opts: [
        'F. F. Bruce e R. N. Champlin',
        'Lopes (2026) e Bíblia de Estudo Aplicação Pessoal (2007)',
        'W. E. Vine e Warren W. Wiersbe',
        'D. Jeremiah e Landon Jones'
      ],
      ans: [1],
      exp: 'Alerta editorial! Lopes (2026) e Aplicação Pessoal (2007) são citados no corpo da L04, mas não aparecem nas Referências finais dela.'
    },
    {
      id: 'QX428', ch: 'L4', type: 'ME', trap: true,
      q: 'Nas Referências finais da Lição 04, qual é a editora e o ano da obra “Comentário Bíblico Expositivo, vol. 5”, de Warren W. Wiersbe?',
      opts: [
        'GEOGRÁFICA, 2010',
        'CPAD, 2007',
        'VIDA, 2010',
        'HAGNOS, 2018'
      ],
      ans: [0],
      exp: 'Referências finais da L04: Wiersbe (GEOGRÁFICA, 2010); Bruce (VIDA, 2010); Champlin (HAGNOS, 2002); Jeremiah (CPAD, 2006); Jones (HAGNOS, 2018); Stamps (CPAD, 1997); Vine/Unger/White Jr. (CPAD, 2007).'
    },
    {
      id: 'QX429', ch: 'L4', type: 'VF', trap: true,
      q: 'Verdadeiro ou Falso: A Lição 04 traz três objetivos distintos no Plano de Aula, assim como as Lições 01, 02 e 03.',
      opts: [
        'Verdadeiro',
        'Falso'
      ],
      ans: [1],
      exp: 'Falso! As Lições 01, 02 e 03 trazem três objetivos cada; a Lição 04 traz apenas UM objetivo unificado.'
    },
    {
      id: 'QX430', ch: 'L4', type: 'VF', trap: true,
      q: 'Verdadeiro ou Falso: Na Lição 04 (item 1.1), o erro chamado “negligência” era sacrificar de sua própria maneira, e “completa desobediência” era não atentar para o modo.',
      opts: [
        'Verdadeiro',
        'Falso'
      ],
      ans: [1],
      exp: 'Falso! Está invertido: negligência = não atentar para o modo; completa desobediência = sacrificar de sua própria maneira.'
    },
    {
      id: 'QX431', ch: 'L4', type: 'VF',
      q: 'Verdadeiro ou Falso: Em Ml 1.10, citado no item 1.3 da Lição 04, Deus declara não ter prazer neles nem aceitar da mão deles a sua oferta.',
      opts: [
        'Verdadeiro',
        'Falso'
      ],
      ans: [0],
      exp: 'Verdadeiro! “Eu não tenho prazer em vós, diz o Senhor dos Exércitos, nem aceitarei da vossa mão a vossa oferta” (1.10).'
    },
    {
      id: 'QX432', ch: 'L4', type: 'VF', trap: true,
      q: 'Verdadeiro ou Falso: De acordo com o item 2.3 da Lição 04, o louvor cristocêntrico é orientado principalmente pelo ritualismo e pelo simbolismo.',
      opts: [
        'Verdadeiro',
        'Falso'
      ],
      ans: [1],
      exp: 'Falso! Item 2.3: “o que a orienta NÃO é o ritualismo nem o simbolismo, mas Jesus: Ele é o centro, o tudo, o nosso Salvador”.'
    },
    {
      id: 'QX433', ch: 'L4', type: 'VF', trap: true,
      q: 'Verdadeiro ou Falso: Segundo a conferência “Fora da apostila” da Lição 04, At 10.45 descreve a prostração de Cornélio diante de Pedro.',
      opts: [
        'Verdadeiro',
        'Falso'
      ],
      ans: [1],
      exp: 'Falso! Cornélio se prostra aos pés de Pedro em At 10.25. At 10.45 trata do dom do Espírito Santo derramado sobre os gentios.'
    },
    {
      id: 'QX434', ch: 'L4', type: 'VF',
      q: 'Verdadeiro ou Falso: A obra “O desejo do meu coração”, de D. Jeremiah (RJ: CPAD, 2006), consta nas Referências finais da Lição 04.',
      opts: [
        'Verdadeiro',
        'Falso'
      ],
      ans: [0],
      exp: 'Verdadeiro! Assim como Landon Jones (2018), Bruce (2010), Champlin (2002), Stamps (1997), Vine et al. (2007) e Wiersbe (2010).'
    },
    {
      id: 'QX435', ch: 'L4', type: 'VF',
      q: 'Verdadeiro ou Falso: No item 2.1 da Lição 04, o texto diz que a adoração sincera é “o amor a Deus expresso em louvor e gratidão, e não um sentimento mudo nem uma formalidade vazia” (Is 29.13; Mc 7.6,7).',
      opts: [
        'Verdadeiro',
        'Falso'
      ],
      ans: [0],
      exp: 'Verdadeiro! Trecho literal do item 2.1 da L04.'
    },
    {
      id: 'QX436', ch: 'L4', type: 'VF', trap: true,
      q: 'Verdadeiro ou Falso: Em “Filipenses 3.17”, citado entre aspas no item 2.3 da Lição 04, o conteúdo sobre fazer tudo em nome de Cristo corresponde, na Bíblia, a Colossenses 3.17.',
      opts: [
        'Verdadeiro',
        'Falso'
      ],
      ans: [0],
      exp: 'Verdadeiro! É um dos alertas clássicos de banca da L04.'
    },
    {
      id: 'QX437', ch: 'L4', type: 'MS', trap: true,
      q: 'Marque TODOS os três erros pelos quais o povo sacrificava erradamente em Ml 1.6-7 (L04, item 1.1):',
      opts: [
        'Ignorância ou imprudência (Lv 4).',
        'Conveniência (mesquinhos quanto possível).',
        'Negligência (não atentavam para o modo).',
        'Completa desobediência (à própria maneira).'
      ],
      ans: [1, 2, 3],
      exp: '“Ignorância, negligência ou imprudência” refere-se à Oferta pelo Pecado na Lição 01 (Lv 4).'
    },
    {
      id: 'QX438', ch: 'L4', type: 'MS',
      q: 'Marque TODAS as cinco qualidades citadas por Lopes (2026) para o culto de todo o coração (L04, item 1.3):',
      opts: [
        'Sinceridade e zelo.',
        'Formalidade e enfado.',
        'Amor e alegria.',
        'Deleite.'
      ],
      ans: [0, 2, 3],
      exp: 'Literal do item 1.3: sinceridade, zelo, amor, alegria e deleite — jamais formalidade e enfado!'
    },
    {
      id: 'QX439', ch: 'L4', type: 'MS',
      q: 'Sobre o item 2.2 da Lição 04 (Adoração teocêntrica), marque TODAS as afirmações corretas:',
      opts: [
        'Prioriza o Senhor, não as nossas necessidades (Jó 1.20-22; Mt 15.25).',
        'Não coloca o homem no centro (antropocêntrico), mas Deus (teocêntrico).',
        'A adoração pode ser dirigida a anjos fiéis, conforme Ap 19.10 e 22.9.',
        'A prostração reverente permanece até no céu (Ap 19.4).'
      ],
      ans: [0, 1, 3],
      exp: 'Em Ap 19.10 e 22.9 o anjo recusa adoração: ela se dirige SOMENTE a Deus!'
    },
    {
      id: 'QX440', ch: 'L4', type: 'MS',
      q: 'Marque TODAS as referências corretamente ligadas ao item 2.4 (Adoração ultracircunstancial) da Lição 04:',
      opts: [
        'Sl 57.7 — coração disposto e agradecido.',
        '2Cr 20.3,4; At 16.25; Fp 4.12,13 — abundância/alegria e escassez/tristeza.',
        'Hc 3.17,18 — não depende de circunstâncias favoráveis.',
        'Sl 18.3 — adoração em momentos difíceis, grato pelos livramentos.'
      ],
      ans: [0, 1, 2, 3],
      exp: 'Todas as quatro referências estão exatas conforme o item 2.4 da L04!'
    },
    {
      id: 'QX441', ch: 'L4', type: 'MS', trap: true,
      q: 'Sobre as duas verdades destacadas por Lopes (2026) na Lição 04 (item 1.3), marque TODAS as corretas:',
      opts: [
        '1ª verdade: a vida do adorador precisa vir antes da oferta.',
        '2ª verdade: o culto precisa ser em espírito e em verdade (“bíblico ou é anátema”).',
        'Deus não busca adoração, mas adoradores que o adorem em Espírito e em verdade.',
        'Deus aceita a oferta mesmo quando não aceita a vida do ofertante.'
      ],
      ans: [0, 1, 2],
      exp: 'Lopes afirma expressamente: “Se Deus não aceitar nossa vida, Ele também não aceitará nossa oferta.”'
    },
    {
      id: 'QX442', ch: 'L4', type: 'MS', trap: true,
      q: 'Marque TODOS os autores e anos corretamente registrados nas Referências finais da Lição 04:',
      opts: [
        'BRUCE, F. F. Comentário Bíblico NVI (VIDA, 2010).',
        'JONES, Landon. O Deus de Israel (HAGNOS, 2018).',
        'STAMPS, Donald C. Bíblia de Estudo Pentecostal (CPAD, 1997).',
        'LOPES (2026) — citado no corpo do item 1.3.'
      ],
      ans: [0, 1, 2],
      exp: 'Lopes (2026) é citado no corpo do item 1.3, mas NÃO consta na lista de Referências finais da L04!'
    },
    {
      id: 'QX443', ch: 'L4', type: 'MS',
      q: 'Marque TODAS as afirmações verdadeiras sobre o item 2.1 (Adoração sincera) da Lição 04:',
      opts: [
        'É definida como um sentimento mudo e interior que dispensa louvor.',
        'Muitos buscam a Deus interessados no que podem receber, e não na sua presença.',
        'A adoração não pode ser mecânica: ela vem do íntimo do coração (Is 1.11-14).',
        'Começa no coração como amor a Deus expresso em louvor e gratidão.'
      ],
      ans: [1, 2, 3],
      exp: 'Item 2.1 afirma o oposto: “e não um sentimento mudo nem uma formalidade vazia”!'
    },
    {
      id: 'QX444', ch: 'L4', type: 'MS', trap: true,
      q: 'Marque TODOS os alertas de banca / conferências “Fora da apostila” válidos para a Lição 04:',
      opts: [
        'O texto base é Ml 3.10-11, embora o corpo concentre-se em Ml 1.6-14.',
        '“At 10.45” trata da prostração de Cornélio diante de Pedro.',
        '“Filipenses 3.17” corresponde biblicamente a Colossenses 3.17.',
        'Em “(Bruce, 2010, p. 2026)”, 2026 é o número da página, não o ano.'
      ],
      ans: [0, 2, 3],
      exp: 'A prostração de Cornélio está em At 10.25 (não em At 10.45).'
    }

  ];

  const SHORT_ANSWERS = [
    // ==================== L1 (20 respostas curtas) ====================
    { id: 'SX101', ch: 'L1', q: 'Qual é o livro da Bíblia citado em Hb 7.11 como “sacerdócio ______”?', accepted: ['levitico'], hint: 'Nome do próprio livro estudado.', exp: '“Sacerdócio levítico” (Hb 7.11).' },
    { id: 'SX102', ch: 'L1', q: 'Qual é o nome do pastor presidente da IEADPE na capa do Manual 2027?', accepted: ['ailton jose alves', 'ailton alves'], hint: 'Três nomes; começa com Ailton.', exp: 'Pastor Presidente Ailton José Alves.' },
    { id: 'SX103', ch: 'L1', q: 'Qual é a sigla da coordenação dos adolescentes responsável pelo Manual 2027?', accepted: ['couadepe'], hint: '8 letras; começa com COU.', exp: 'COUADEPE (Coordenação das Uniões de Adolescentes das Assembleias de Deus em Pernambuco).' },
    { id: 'SX104', ch: 'L1', q: 'Em qual livro do NT é contada a cura do leproso enviada por Jesus ao sacerdote (L01, 1.2)?', accepted: ['mateus', 'mt'], hint: 'Evangelho de Mt 8.1-4.', exp: 'Mateus (Mt 8.1-4, remetendo a Lv 14.3,10).' },
    { id: 'SX105', ch: 'L1', q: 'Complete a reflexão da L01: serviço voluntário, ______ e amoroso ao Reino.', accepted: ['santo'], hint: 'Uma das palavras mais repetidas em Levítico.', exp: '“serviço voluntário, santo e amoroso ao Reino”.' },
    { id: 'SX106', ch: 'L1', q: 'Segundo a L01 (1.1), qual tradução antiga passou o AT para o grego?', accepted: ['septuaginta', 'lxx'], hint: 'Conhecida pela sigla LXX.', exp: 'Septuaginta (tradução do AT para o grego).' },
    { id: 'SX107', ch: 'L1', q: 'Segundo a L01 (1.1), qual tradução deu origem direta ao título “Levítico” (vindo do grego)?', accepted: ['vulgata latina', 'vulgata'], hint: 'Em latim; citada junto à Septuaginta.', exp: 'Vulgata Latina (alerta fora da apostila: o AT da Vulgata foi traduzido sobretudo do hebraico).' },
    { id: 'SX108', ch: 'L1', q: 'Qual é o sobrenome do comentarista citado em 2001 (p. 477 e 479) na L01?', accepted: ['champlin', 'r n champlin'], hint: 'O AT Interpretado (Hagnos).', exp: 'R. N. Champlin.' },
    { id: 'SX109', ch: 'L1', q: 'Qual é o sobrenome do autor citado em 2006 (p. 254) ausente nas Referências da L01?', accepted: ['beacon', 'comentario beacon'], hint: 'Começa com B.', exp: 'Comentário Beacon (2006, p. 254).' },
    { id: 'SX110', ch: 'L1', q: 'Qual autor (1995, p. 77) une santidade e graça em Levítico?', accepted: ['paul hoff', 'hoff'], hint: 'O Pentateuco (Editora Vida).', exp: 'Paul Hoff (1995, p. 77).' },
    { id: 'SX111', ch: 'L1', q: 'Qual é o primeiro livro estudado pelas crianças judias segundo a L01 (1.5)?', accepted: ['levitico'], hint: 'O mesmo livro tema das Lições 01 e 02.', exp: 'Levítico (e costuma ser um dos últimos estudados pelos cristãos).' },
    { id: 'SX112', ch: 'L1', q: 'Qual capítulo de Levítico contém o mandamento “amarás o teu próximo como a ti mesmo”?', accepted: ['19', 'lv 19', 'cap 19', 'capitulo 19'], hint: 'Também chamado de Sermão do Monte do AT.', exp: 'Lv 19.18.' },
    { id: 'SX113', ch: 'L1', q: 'Fora da apostila, quem cita Lv 19.18 em Lucas 10.27?', accepted: ['um doutor da lei', 'doutor da lei'], hint: 'Não é Jesus quem fala nesse versículo.', exp: 'Um doutor da lei (intérprete da Lei).' },
    { id: 'SX114', ch: 'L1', q: 'Aproximadamente quantas vezes Levítico é citado no Novo Testamento (L01, 1.5)?', accepted: ['40', '40 vezes', 'cerca de 40'], hint: 'Número redondo entre 35 e 45.', exp: 'Cerca de 40 vezes.' },
    { id: 'SX115', ch: 'L1', q: 'Na tabela da L01 (2.1), qual oferta em Lv 2 expressava honra e respeito?', accepted: ['manjares', 'oferta de manjares'], hint: 'Oferta vegetal.', exp: 'Oferta de manjares (Lv 2).' },
    { id: 'SX116', ch: 'L1', q: 'Na tabela da L01 (2.1), qual oferta assegurava compensação às partes prejudicadas?', accepted: ['culpa', 'oferta pela culpa'], hint: 'Capítulo 5 de Levítico.', exp: 'Oferta pela culpa (Lv 5).' },
    { id: 'SX117', ch: 'L1', q: 'Qual versículo da L01 (2.2) afirma que o sangue aspergido expia a culpa?', accepted: ['lv 17 11', 'lv 17.11', '17 11', '17.11', 'levitico 17 11'], hint: 'Capítulo 17, versículo 11.', exp: 'Lv 17.11.' },
    { id: 'SX118', ch: 'L1', q: 'Qual é a referência bíblica citada na L01 (2.3) para os três filhos de Levi?', accepted: ['nm 26 57', 'nm 26.57', 'numeros 26 57', '26 57'], hint: 'Livro de Números, cap. 26.', exp: 'Nm 26.57 (Gérson, Coate e Merari).' },
    { id: 'SX119', ch: 'L1', q: 'Qual é o nome do filho de Levi que NÃO é Gérson nem Merari?', accepted: ['coate'], hint: 'Começa com C.', exp: 'Coate (Gérson, Coate e Merari).' },
    { id: 'SX120', ch: 'L1', q: 'Qual referência em 1 Crônicas é citada na L01 (2.3) para as tarefas auxiliares dos levitas?', accepted: ['1cr 15 2', '1cr 15.2', '1 cronicas 15 2', '15 2', '15.2'], hint: '1Cr, capítulo 15.', exp: '1Cr 15.2.' },
    // ==================== L2 (20 respostas curtas) ====================
    { id: 'SX201', ch: 'L2', q: 'Que profeta citado por engano na L02 não possui o versículo 4.15?', accepted: ['amos', 'am'], hint: 'Vai apenas até o capítulo 4, versículo 13.', exp: 'Amós (Am 4.15 não existe).' },
    { id: 'SX202', ch: 'L2', q: 'Complete a reflexão da L02: “Deus não se agrada de um culto que se impõe pelo ______.”', accepted: ['ritualismo'], hint: 'Religiosidade mecânica; termina em -ismo.', exp: 'Ritualismo.' },
    { id: 'SX203', ch: 'L2', q: 'No princípio 1.1 da L02, quem ofereceu adoração verdadeira pela fé?', accepted: ['abel'], hint: 'Irmão de Caim.', exp: 'Abel (Caim ofereceu apenas atos religiosos).' },
    { id: 'SX204', ch: 'L2', q: 'Qual referência em Êxodo proíbe ter outros deuses diante do Senhor (L02, 1.2)?', accepted: ['ex 20 3', 'ex 20.3', 'exodo 20 3', '20 3', '20.3'], hint: 'Primeiro mandamento no capítulo 20.', exp: 'Êx 20.3.' },
    { id: 'SX205', ch: 'L2', q: 'Em que capítulo de Levítico é descrito o Dia da Expiação (L02, 1.3)?', accepted: ['16', 'lv 16', 'cap 16', 'capitulo 16'], hint: 'Entre 15 e 17.', exp: 'Lv 16.' },
    { id: 'SX206', ch: 'L2', q: 'Qual altar era precedido pelo sangue do holocausto no caminho de adoração (L02, 1.3)?', accepted: ['altar do incenso', 'incenso'], hint: 'No Lugar Santo.', exp: 'Altar do incenso.' },
    { id: 'SX207', ch: 'L2', q: 'O que Moisés tirou dos pés diante da sarça ardente (Êx 3.1-5, L02 1.4)?', accepted: ['sandalias', 'as sandalias', 'sapatos'], hint: 'Calçado antigo.', exp: 'As sandálias (Êx 3.1-5).' },
    { id: 'SX208', ch: 'L2', q: 'Qual grupo era responsável pelo canto e pela música instrumental no culto (L02, 1.5)?', accepted: ['levitas', 'os levitas'], hint: '1Cr 15.16; 16.4-6; 2Cr 5.12-14.', exp: 'Os levitas.' },
    { id: 'SX209', ch: 'L2', q: 'Em qual capítulo de Levítico aparecem as “santas convocações” (L02, 1.6)?', accepted: ['23', 'lv 23', 'cap 23', 'capitulo 23'], hint: 'Capítulo das festas.', exp: 'Lv 23.' },
    { id: 'SX210', ch: 'L2', q: 'Qual apelido é dado ao livro de Levítico na introdução da tipologia da L02?', accepted: ['evangelho do antigo testamento', 'evangelho do at'], hint: 'Não confundir com Sermão do Monte do AT.', exp: '“Evangelho do Antigo Testamento”.' },
    { id: 'SX211', ch: 'L2', q: 'Na oferta de manjares (L02, 2.2), o que representa o trigo esmagado?', accepted: ['sofrimento de cristo na cruz', 'sofrimento na cruz', 'sofrimento'], hint: 'Relacionado à cruz.', exp: 'O sofrimento de Cristo na cruz.' },
    { id: 'SX212', ch: 'L2', q: 'Na oferta de manjares (L02, 2.2), o que representa o fogo?', accepted: ['provacao', 'provacao ate a morte', 'a provacao'], hint: 'Mt 27.45,46; Hb 2.18.', exp: 'A provação de Seu sofrimento até a morte.' },
    { id: 'SX213', ch: 'L2', q: 'Na oferta de manjares (L02, 2.2), o que simboliza o incenso?', accepted: ['fragrancia', 'fragrancia da vida de cristo', 'a fragrancia'], hint: 'Aroma diante de Deus.', exp: 'A fragrância da vida de Cristo diante de Deus.' },
    { id: 'SX214', ch: 'L2', q: 'Na oferta de manjares, a ausência de fermento aponta para o compromisso de Cristo com a ______.', accepted: ['verdade'], hint: 'Jo 14.6.', exp: 'Verdade (Jo 14.6).' },
    { id: 'SX215', ch: 'L2', q: 'Qual ingrediente da oferta de manjares de Levítico 2 NÃO é citado no item 2.2 da apostila?', accepted: ['mel'], hint: 'Alimento doce proibido no altar.', exp: 'Mel.' },
    { id: 'SX216', ch: 'L2', q: 'Qual termo hebraico traduzido como “pacífico” vem do verbo shalom (L02, 2.3)?', accepted: ['shelami', 'shelamim'], hint: 'Começa com Sh.', exp: 'Shelami (Lv 3.1-17).' },
    { id: 'SX217', ch: 'L2', q: 'Na oferta pelo pecado (L02, 2.4), onde a queima simbolizava a morte de Cristo fora da cidade?', accepted: ['fora do arraial', 'arraial'], hint: 'Fora do acampamento.', exp: 'Fora do arraial.' },
    { id: 'SX218', ch: 'L2', q: 'No item 2.5 da L02, que animal simboliza o servo paciente e sofredor?', accepted: ['novilho', 'o novilho'], hint: 'Hb 12.2,3; Is 53.1-7.', exp: 'O novilho.' },
    { id: 'SX219', ch: 'L2', q: 'Fora da apostila, qual animal aparece de fato em Lv 5.14-19 (oferta pela culpa)?', accepted: ['carneiro', 'um carneiro'], hint: 'Macho ovino sem defeito.', exp: 'Carneiro (com acréscimo de 1/5 para restituição).' },
    { id: 'SX220', ch: 'L2', q: 'Qual referência em João deve corresponder à gralha “Jo 1.1-32” da L02 (2.2)?', accepted: ['jo 1 32', 'jo 1.32', 'joao 1 32', 'joao 1.32', '1 32', '1.32'], hint: 'Versículo da pomba sobre Jesus.', exp: 'Jo 1.32.' },
    // ==================== L3 (20 respostas curtas) ====================
    { id: 'SX301', ch: 'L3', q: 'Em que ano (a.C.) Neemias volta à Pérsia segundo o item 2.1 da L03?', accepted: ['432', '432 ac', '432 a c'], hint: 'Um ano antes de 433.', exp: '432 a.C. (em 1.3 a ausência é datada em 433–425 a.C.).' },
    { id: 'SX302', ch: 'L3', q: 'Qual forma completa do nome de Malaquias significa “anjo/mensageiro de Jeová” (L03, 1.1)?', accepted: ['malakhyah', 'malakyah'], hint: 'Começa com Malak.', exp: 'Malakhyah.' },
    { id: 'SX303', ch: 'L3', q: 'Segundo a tradição (Moody, sd, p. 26), em qual localidade de Zebulom Malaquias nasceu?', accepted: ['sufa', 'sufa de zebulom'], hint: 'Começa com Sufa.', exp: 'Sufa de Zebulom.' },
    { id: 'SX304', ch: 'L3', q: 'A qual assembleia tradicional judaica Malaquias teria pertencido (Moody, sd, p. 26)?', accepted: ['grande sinagoga', 'a grande sinagoga'], hint: 'Duas palavras; começa com Grande.', exp: 'Grande Sinagoga.' },
    { id: 'SX305', ch: 'L3', q: 'Em quantas partes se estrutura o livro de Malaquias com afirmação e pergunta (L03, 1.2)?', accepted: ['6', 'seis', '6 partes'], hint: 'Duas em cada capítulo de 1 a 3.', exp: '6 partes (Ml 1.2,6; 2.14,17; 3.7,13).' },
    { id: 'SX306', ch: 'L3', q: 'Qual título messiânico aparece em Malaquias 4.2 (L03, 1.2)?', accepted: ['sol da justica'], hint: 'Começa com Sol.', exp: '“Sol da Justiça” (Ml 4.2).' },
    { id: 'SX307', ch: 'L3', q: 'Quem é identificado pelo NT como o cumprimento da vinda de Elias em Ml 4.5,6?', accepted: ['joao batista', 'joao'], hint: 'Mc 1.2; Mt 11.10,14; 17.11.', exp: 'João Batista.' },
    { id: 'SX308', ch: 'L3', q: 'Em qual versículo de Romanos reaparece “amei a Jacó e aborreci Esaú” (L03, 1.2)?', accepted: ['rm 9 13', 'rm 9.13', 'romanos 9 13', '9 13'], hint: 'Não confundir com Rm 12.1.', exp: 'Rm 9.13 (Soares, 2003, p. 221).' },
    { id: 'SX309', ch: 'L3', q: 'Qual autora (1997, p. 295) situa Malaquias pelo menos um século após o retorno?', accepted: ['mears', 'henrietta mears', 'henrietta c mears'], hint: 'Estudo Panorâmico da Bíblia.', exp: 'Henrietta C. Mears.' },
    { id: 'SX310', ch: 'L3', q: 'Qual era o epíteto/apelido de Artaxerxes I citado na L03 (1.3)?', accepted: ['longimano'], hint: 'Rei da Pérsia (465–425 a.C.).', exp: 'Longímano.' },
    { id: 'SX311', ch: 'L3', q: 'Em que ano (a.C.) Esdras chegou para restaurar o culto (L03, 2.2)?', accepted: ['457', '457 ac', '457 a c'], hint: 'Entre 516 e 444 a.C.', exp: '457 a.C.' },
    { id: 'SX312', ch: 'L3', q: 'Em que ano (a.C.) os muros foram reerguidos e Neemias assumiu o governo (L03, 2.1–2.2)?', accepted: ['444', '444 ac', '444 a c'], hint: 'Três dígitos iguais.', exp: '444 a.C.' },
    { id: 'SX313', ch: 'L3', q: 'Qual é a faixa aproximada de anos (a.C.) do reinado de Artaxerxes I na L03 (1.3)?', accepted: ['465 425', '465-425', '465 a 425'], hint: '40 anos no total.', exp: '465 a 425 a.C.' },
    { id: 'SX314', ch: 'L3', q: 'Quantos versículos do cap. 4 de Malaquias foram deslocados para o fim do cap. 3 na Bíblia Hebraica?', accepted: ['6', 'seis', '6 versiculos'], hint: 'Equivale a todo o capítulo 4 em português.', exp: '6 versículos (Ml 3.19-24 = Ml 4.1-6).' },
    { id: 'SX315', ch: 'L3', q: 'Complete Mt 19.6 (L03, 3.3): “o que Deus ______ não o ______ o homem.”', accepted: ['ajuntou separe', 'ajuntou; separe'], hint: 'Dois verbos em sequência.', exp: 'ajuntou; separe.' },
    { id: 'SX316', ch: 'L3', q: 'O que Deus promete aos dizimistas em Ml 3.10 (L03, 3.4)?', accepted: ['multiplicacao'], hint: 'Primeira das 3 promessas.', exp: 'Multiplicação (3.10 = multiplicação; 3.11 = proteção; 3.12 = prosperidade material).' },
    { id: 'SX317', ch: 'L3', q: 'O que Deus promete aos dizimistas em Ml 3.11 (L03, 3.4)?', accepted: ['protecao'], hint: 'Segunda das 3 promessas.', exp: 'Proteção contra o devorador.' },
    { id: 'SX318', ch: 'L3', q: 'O que Deus promete aos dizimistas em Ml 3.12 (L03, 3.4)?', accepted: ['prosperidade material', 'prosperidade'], hint: 'Terceira das 3 promessas.', exp: 'Prosperidade material.' },
    { id: 'SX319', ch: 'L3', q: 'Qual é o autor (2003, p. 220–221) citado na L03 para o nome próprio e Rm 9.13?', accepted: ['esequias soares', 'soares'], hint: 'Visão Panorâmica do AT (CPAD).', exp: 'Esequias Soares.' },
    { id: 'SX320', ch: 'L3', q: 'Que capítulo e versículo em Malaquias ensinam que perdão e restauração são a preferência de Deus?', accepted: ['ml 2 16', 'ml 2.16', 'malaquias 2 16', '2 16'], hint: 'Final do texto-base da L03.', exp: 'Ml 2.16.' },
    // ==================== L4 (20 respostas curtas) ====================
    { id: 'SX401', ch: 'L4', q: 'Qual é o número da PÁGINA de F. F. Bruce (2010) citado na Lição 04?', accepted: ['2026'], hint: 'Parece um ano recente!', exp: 'Página 2026 (2010 é o ano da obra).' },
    { id: 'SX402', ch: 'L4', q: 'Em qual faixa de versículos de Malaquias 1 se concentra o corpo da Lição 04?', accepted: ['ml 1 6 14', 'ml 1.6-14', '1 6 14', '1.6-14'], hint: 'Não confundir com o texto-base Ml 3.10-11.', exp: 'Ml 1.6-14.' },
    { id: 'SX403', ch: 'L4', q: 'Qual dos 3 erros de Ml 1.6-7 consistia em ser “tão mesquinho quanto possível”?', accepted: ['conveniencia'], hint: 'Primeiro dos 3 erros (L04, 1.1).', exp: 'Conveniência.' },
    { id: 'SX404', ch: 'L4', q: 'Qual dos 3 erros de Ml 1.6-7 consistia em não atentar para o modo de oferecer?', accepted: ['negligencia'], hint: 'Segundo dos 3 erros (L04, 1.1).', exp: 'Negligência.' },
    { id: 'SX405', ch: 'L4', q: 'Qual dos 3 erros de Ml 1.6-7 consistia em sacrificar à própria maneira?', accepted: ['completa desobediencia', 'desobediencia'], hint: 'Terceiro dos 3 erros (L04, 1.1).', exp: 'Completa desobediência.' },
    { id: 'SX406', ch: 'L4', q: 'Qual exclamação de enfado os sacerdotes repetiam em Ml 1.12-13 (L04, 1.2)?', accepted: ['que canseira', 'que tedio'], hint: 'Duas palavras.', exp: '“Que canseira!” (ou “Que tédio!”).' },
    { id: 'SX407', ch: 'L4', q: 'Quais dois profetas motivaram o povo a reconstruir o Templo (L04, 1.3)?', accepted: ['ageu e zacarias', 'zacarias e ageu'], hint: 'Não são Esdras e Neemias.', exp: 'Ageu e Zacarias.' },
    { id: 'SX408', ch: 'L4', q: 'Qual autor é citado com o ano “2026” no item 1.3 da L04 (ausente nas Referências)?', accepted: ['hernandes dias lopes', 'lopes'], hint: 'Sobrenome Lopes.', exp: 'Hernandes Dias Lopes (2026).' },
    { id: 'SX409', ch: 'L4', q: 'Que alimento impuro os sacerdotes ofereciam na Casa de Deus (L04, 1.3)?', accepted: ['pao imundo'], hint: 'Duas palavras.', exp: 'Pão imundo.' },
    { id: 'SX410', ch: 'L4', q: 'Qual é a 1ª verdade de Lopes (2026) sobre a oferta na L04 (1.3)?', accepted: ['a vida do adorador precisa vir antes da oferta', 'vida antes da oferta', 'a vida vem antes da oferta'], hint: 'Prioridade da vida sobre o sacrifício.', exp: 'A vida do adorador precisa vir antes da oferta.' },
    { id: 'SX411', ch: 'L4', q: 'Complete Ml 1.10 (L04, 1.3): “Eu não tenho ______ em vós... nem aceitarei da vossa mão a vossa ______.”', accepted: ['prazer oferta', 'prazer; oferta'], hint: 'Duas palavras em sequência.', exp: 'prazer; oferta.' },
    { id: 'SX412', ch: 'L4', q: 'Qual pecado no culto acompanha “irreverência” e “superficialidade” na L04 (1.3)?', accepted: ['leviandade'], hint: 'Começa com L.', exp: 'Leviandade.' },
    { id: 'SX413', ch: 'L4', q: 'Qual é a 1ª característica da verdadeira adoração na seção 2 da L04 (2.1)?', accepted: ['sincera'], hint: 'Sl 103.1-2; Jo 4.23.', exp: 'Sincera.' },
    { id: 'SX414', ch: 'L4', q: 'Qual é a 2ª característica da verdadeira adoração na seção 2 da L04 (2.2)?', accepted: ['teocentrica'], hint: 'Deus no centro.', exp: 'Teocêntrica.' },
    { id: 'SX415', ch: 'L4', q: 'Qual é a 3ª característica da verdadeira adoração na seção 2 da L04 (2.3)?', accepted: ['cristocentrica'], hint: 'Cristo no centro.', exp: 'Cristocêntrica.' },
    { id: 'SX416', ch: 'L4', q: 'Qual postura física é o “traço marcante da adoração” no AT e no NT (L04, 2.2)?', accepted: ['prostracao reverente', 'prostracao'], hint: 'Inclinar-se até o chão.', exp: 'Prostração reverente.' },
    { id: 'SX417', ch: 'L4', q: 'Fora da apostila, qual versículo de Atos relata Cornélio se prostrando (em vez de At 10.45)?', accepted: ['at 10 25', 'at 10.25', 'atos 10 25', 'atos 10.25', '10 25', '10.25'], hint: 'Atos 10, versículo 25.', exp: 'At 10.25.' },
    { id: 'SX418', ch: 'L4', q: 'Qual é a referência do AT citada na Conclusão da L04 mostrando que Deus examina a motivação do coração?', accepted: ['1sm 16 7', '1sm 16.7', '1 samuel 16 7'], hint: 'Escolha de Davi.', exp: '1Sm 16.7.' },
    { id: 'SX419', ch: 'L4', q: 'Qual Salmo encerra a Conclusão da L04 com “Senhor, tu me sondaste e me conheces”?', accepted: ['sl 139 1 2', 'sl 139.1,2', 'sl 139', 'salmos 139', '139'], hint: 'Salmo acima do 130.', exp: 'Sl 139.1,2.' },
    { id: 'SX420', ch: 'L4', q: 'Qual Bíblia de Estudo (2007, p. 1201–1202) é citada em L04 mas falta nas Referências finais da L04?', accepted: ['aplicacao pessoal', 'biblia de estudo aplicacao pessoal'], hint: 'Também aparece nas refs. da L01.', exp: 'Aplicação Pessoal (2007, p. 1201–1202).' }
  ];

  const FLASHCARDS = [
    // ==================== L1 (30 flashcards) ====================
    { id: 'FX101', ch: 'L1', front: 'Lv 19.18 × Lc 10.27 (alerta)', back: 'A apostila diz que Jesus citou Lv 19.18; fora da apostila, em Lc 10.27 quem fala é um doutor da lei.' },
    { id: 'FX102', ch: 'L1', front: 'Expediente do Manual 2027', back: '25º Congresso de Adolescentes IEADPE · COUADEPE · Pastor Presidente Ailton José Alves.' },
    { id: 'FX103', ch: 'L1', front: 'Sumário oficial × páginas reais', back: 'L01: pág. 03 • L02: pág. 08 • L03 e L04 aparecem com “pág. xx” (e os números 13 e 18 sobrepostos no PDF).' },
    { id: 'FX104', ch: 'L1', front: 'Capa vs. Miolo (“Levíticos”)', back: 'A capa e a introdução geral trazem “Levíticos” (plural), mas a lição e os títulos usam “Levítico” (singular).' },
    { id: 'FX105', ch: 'L1', front: 'Objetivos da L01 × Lacuna', back: 'Promete canonicidade, gênero literário, autoria e data; razão do livro; manual do sacerdote — porém NÃO desenvolve canonicidade nem gênero literário.' },
    { id: 'FX106', ch: 'L1', front: 'Costume judeu de nomear livros (L01, 1.1)', back: 'Pelas palavras iniciais: Gn 1.1, Êx 1.1 e Lv 1.1 (Wayyiqra = “E chamou [...]”).' },
    { id: 'FX107', ch: 'L1', front: 'Vulgata Latina na L01 × Conferência', back: 'Na apostila: Vulgata traduziu do grego (Septuaginta). Fora da apostila: o AT da Vulgata foi traduzido principalmente do hebraico.' },
    { id: 'FX108', ch: 'L1', front: 'Trio literal de 56× (L01, 1.2)', back: '“Disse o Senhor a Moisés” (56×). Entre parênteses a apostila coloca (Lv 16.2; 21.1; Dt 1.1) — note Dt 1.1!' },
    { id: 'FX109', ch: 'L1', front: '6 livros do AT que atestam Moisés', back: 'Josué (1.7,8; 23.6), 1 Reis (2.3), 2 Reis (14.6), Esdras (3.2; 6.18), Neemias (8.1) e Daniel (9.11-13).' },
    { id: 'FX110', ch: 'L1', front: 'Provas do NT da autoria mosaica', back: 'Leproso curado enviado ao sacerdote (Mt 8.1-4; Lv 14.3,10) + expressão “a lei de Moisés” (At 13.39; 15.5; Hb 10.28).' },
    { id: 'FX111', ch: 'L1', front: 'Data e tema central (L01, 1.3)', back: '3º livro do AT, c. 1440 a.C. (Elissen, 1984, p. 25). Tema: aproximar-se de Deus em santidade; “sacerdócio levítico” (Hb 7.11).' },
    { id: 'FX112', ch: 'L1', front: 'Relação Gênesis → Êxodo → Levítico', back: 'Gênesis: chamado de Abraão e aliança. Êxodo: libertação, Sinai, leis e Tabernáculo. Levítico: manual dos sacerdotes e do povo (Beacon, 2006, p. 254).' },
    { id: 'FX113', ch: 'L1', front: 'Crianças judias × Cristãos (L01, 1.5)', back: '1º livro estudado pelas crianças judias; costuma ser um dos últimos estudados pelos cristãos.' },
    { id: 'FX114', ch: 'L1', front: 'Citação literal de Lv 19.18 (L01, 1.6)', back: '“Não te vingarás nem guardarás ira contra os filhos do teu povo; mas amarás o teu próximo como a ti mesmo. Eu sou o SENHOR.”' },
    { id: 'FX115', ch: 'L1', front: 'Lv 19.18 e santidade no NT', back: 'Amor (Lv 19.18): Mc 12.31; Lc 10.27*; Rm 13.9; Gl 5.14. Santidade (Lv 11.44; 20.26): 1Pe 1.16.' },
    { id: 'FX116', ch: 'L1', front: 'Holocausto (Lv 1) na tabela L01', back: 'Propósito: expiação pelos pecados em geral. Significado: expressava devoção a Deus.' },
    { id: 'FX117', ch: 'L1', front: 'Oferta de Manjares (Lv 2) na tabela L01', back: 'Propósito: manifestar honra e respeito por Deus. Significado: reconhecimento de que todos pertencemos a Deus.' },
    { id: 'FX118', ch: 'L1', front: 'Sacrifício Pacífico (Lv 3) na tabela L01', back: 'Propósito: demonstrar agradecimento a Deus. Significado: representava a paz e a comunhão com Deus.' },
    { id: 'FX119', ch: 'L1', front: 'Oferta pelo Pecado (Lv 4) na L01', back: 'Propósito: pecado sem intenção (ignorância, negligência, imprudência). Significado: restaurava comunhão e mostrava a gravidade do pecado.' },
    { id: 'FX120', ch: 'L1', front: 'Oferta pela Culpa (Lv 5) na L01', back: 'Propósito: pecados contra Deus e contra pessoas. Significado: assegurava compensação às partes prejudicadas.' },
    { id: 'FX121', ch: 'L1', front: '5 esferas da santidade (L01, 2.2)', back: '1. Tabernáculo e móveis (Lv 8.10,11) • 2. Sacerdotes (8.12,13) • 3. Vestes (16.4,32) • 4. Ofertas (22.12) • 5. Festas (23.2,4) → Israel santo (20.26).' },
    { id: 'FX122', ch: 'L1', front: 'Leis cerimoniais em Levítico (L01, 2.2)', back: 'Ofertas, alimentos, purificação, castidade, festividades e outras cerimônias (Lv 1-5; 11-14,18).' },
    { id: 'FX123', ch: 'L1', front: 'Santidade e graça (Hoff, 1995, p. 77)', back: 'O sangue expia a culpa (Lv 17.11), revelando ao mesmo tempo a santidade e a graça de Deus (perdão via sacrifícios).' },
    { id: 'FX124', ch: 'L1', front: 'Levi: tribo comum até ser separada', back: 'Nm 8.14-17; 18.2-4,6. Não sacerdotes: limpeza, organização e arrumação (1Cr 15.2). Arão e filhos: sacerdócio (Êx 28.1-3; Lv 8-10; Dt 18.5,7).' },
    { id: 'FX125', ch: 'L1', front: 'Gralhas tipográficas “o” por “0” (L01)', back: 'No PDF oficial aparecem “p. o1” (Moody) e “Lv 8-1o” usando letra “o” no lugar do zero.' },
    { id: 'FX126', ch: 'L1', front: 'Autores e anos citados na L01', back: 'Champlin (2001, p. 477/479) • Elissen (1984, p. 25; 1993, p. 41) • Moody (sd) • Hoff (1995, p. 77) • Beacon (2006, p. 254 — ausente nas Refs!).' },
    { id: 'FX127', ch: 'L1', front: 'Editoras das Referências da L01', back: 'CPAD (Andrade, Aplicação Pessoal) • Hagnos (Champlin) • Vida (Elissen, Hoff) • PDF (Moody).' },
    { id: 'FX128', ch: 'L1', front: 'Estudo à parte: Lv 27.28-34 (ARC)', back: 'Coisa consagrada (herem, v. 28-29) e dízimo da terra (+1/5 se resgatado, v. 30-31) e do gado (“debaixo da vara”, v. 32-33); fecho no Sinai (v. 34).' },
    { id: 'FX129', ch: 'L1', front: 'Estudo à parte: Canonicidade de Levítico', back: 'Fora da apostila: reconhecido na Torá/Pentateuco, citado por Jesus (Mt 8.4; Mc 12.31), Paulo e Pedro; manuscritos antigos confirmam seu lugar canônico.' },
    { id: 'FX130', ch: 'L1', front: 'Estudo à parte: Gênero de Levítico', back: 'Fora da apostila: majoritariamente legislativo/ritual e sacerdotal, com trechos narrativos (ex.: Lv 8–10; 24.10-23).' },
    // ==================== L2 (30 flashcards) ====================
    { id: 'FX201', ch: 'L2', front: 'Erros de ref. na L02', back: 'Am 4.15 não existe (vai ao v. 13) • Jo 1.1-32 provavelmente queria indicar Jo 1.32 • Lv 22.18-20-25 • 14.7;18.' },
    { id: 'FX202', ch: 'L2', front: 'Objetivos da L02', back: '1. Mostrar como era o culto no AT • 2. Elencar os elementos do culto levítico • 3. Explicar suas finalidades.' },
    { id: 'FX203', ch: 'L2', front: 'Introdução da L02: além de animais', back: 'Havia ofertas de alimentos e incenso; nem todas expiavam pecados — havia gratidão, reconciliação e purificação.' },
    { id: 'FX204', ch: 'L2', front: '1.1 Verdadeira: Abel × Caim', back: 'Abel adorou por sua fé; Caim apenas com atos religiosos. Profetas condenaram o formalismo (1Sm 15.22; Is 1.10-17; 58; Ml 1.7,8; Am 5.24-27).' },
    { id: 'FX205', ch: 'L2', front: '1.2 Definição de idolatria (L02)', back: 'Colocar qualquer coisa no lugar de Deus ou ao lado dEle (Êx 20.3-6; Os 8.1; Mq 5.13).' },
    { id: 'FX206', ch: 'L2', front: '1.3 Caminho entre os dois altares', back: 'Entre o altar do holocausto e o altar do incenso havia um caminho marcado pelo sangue (sem o holocausto, ninguém chegaria ao incenso; Hb 10.22).' },
    { id: 'FX207', ch: 'L2', front: '1.4 Reverência no culto do AT', back: 'Moisés tirou as sandálias na sarça (Êx 3.1-5); povo afastado no Sinai (Êx 19.16-25); prostração e temor (Sl 95.6; Is 6.1-5; Ec 5.1-20).' },
    { id: 'FX208', ch: 'L2', front: '1.5 Alegria e música dos levitas', back: 'Reverência não é frieza. Levitas dirigiam canto e instrumentos (2Sm 6; Sl 100; 150; 1Cr 15.16; 16.4-6; 2Cr 5.12-14).' },
    { id: 'FX209', ch: 'L2', front: '1.6 Título “respeitada” × conteúdo', back: 'O título diz “respeitada”, mas o texto ensina adoração coletiva nas “santas convocações” (Lv 23), insubstituível pela individual.' },
    { id: 'FX210', ch: 'L2', front: 'Lista das 5 ofertas na L02 (intro)', back: 'Holocausto (Lv 1.1-17) • Manjares/oblação (2.1-16) • Pacífica/da paz (3.1-17) • Pelo pecado/“restituição”* (4.1-35) • Pela culpa/“substituição”* (5.14-19).' },
    { id: 'FX211', ch: 'L2', front: 'Alerta: inversão restituição × substituição', back: 'A lista da L02 troca os rótulos de Lv 4 e Lv 5, contradizendo a L01 (compensação em Lv 5) e o próprio item 2.4 (substituição em Lv 4)!' },
    { id: 'FX212', ch: 'L2', front: '2.1 Holocausto (Lv 1.3-5,8-9)', back: 'Olah (“fazer subir”): queimado por inteiro, voluntário, animais fisicamente perfeitos (Lv 22.18-20-25), aroma agradável = perfeições e dedicação de Cristo.' },
    { id: 'FX213', ch: 'L2', front: '2.2 Trigo esmagado e fogo', back: 'Trigo esmagado → sofrimento de Cristo na cruz. Fogo → provação até a morte (Mt 27.45,46; Hb 2.18).' },
    { id: 'FX214', ch: 'L2', front: '2.2 Incenso e ausência de fermento', back: 'Incenso → fragrância da vida de Cristo diante de Deus. Ausência de fermento → compromisso com a verdade (Jo 14.6).' },
    { id: 'FX215', ch: 'L2', front: '2.2 Azeite e sal', back: 'Azeite → unção do Espírito Santo (Jo 1.1-32*; 6.27). Sal → santidade de Deus (impede fermento) + aliança eterna e incorruptível.' },
    { id: 'FX216', ch: 'L2', front: 'Mel na oferta de manjares (alerta)', back: 'Em Levítico 2.11 o mel é proibido no altar, porém o item 2.2 da apostila NÃO menciona o mel.' },
    { id: 'FX217', ch: 'L2', front: '2.3 Tríplice ação da paz de Cristo', back: 'Cristo trouxe a paz (Cl 1.20), anunciou a paz (Ef 2.17) e é a própria paz do cristão (Ef 2.14).' },
    { id: 'FX218', ch: 'L2', front: '2.4 Oferta pelo pecado — 3 qualidades', back: 'Caráter expiatório, substitutivo e eficaz (Lv 4.12,29,35). “Feito pecado pelo pecador” (Is 53; Sl 22; Mt 26.28; 1Pe 2.24).' },
    { id: 'FX219', ch: 'L2', front: '2.4 Queima fora do arraial', back: 'Simboliza a morte de Cristo fora da cidade (Jerusalém / fora do acampamento).' },
    { id: 'FX220', ch: 'L2', front: '2.5 Divergência “oferta de animais” × Lv 5.14-19', back: 'Fora da apostila: Lv 5.14-19 exige um carneiro (e restituição de 1/5). A apostila descreve novilho e aves (aves aparecem em Lv 5.7).' },
    { id: 'FX221', ch: 'L2', front: '2.5 Simbolismo do novilho', back: 'Servo paciente e sofredor, obediente até a morte (Hb 12.2,3; Is 53.1-7; At 8.32-35).' },
    { id: 'FX222', ch: 'L2', front: '2.5 Simbolismo das aves (inocência e pobreza)', back: 'Inocência (Is 38.14; 59.11; Mt 23.37; Hb 7.26) e pobreza (Lv 5.7; 12.8; Lc 9.58; 2Co 8.9; Fp 2.6-8; Jo 17.5).' },
    { id: 'FX223', ch: 'L2', front: 'Conclusão da L02 — 3 atitudes', back: '1. Reconhecimento do pecado • 2. Confiança em Sua graça • 3. Apreciação por Sua bondade.' },
    { id: 'FX224', ch: 'L2', front: 'Referências finais da L02', back: 'Andrade (CPAD) • Houaiss (Objetiva) • Stamps (CPAD) • Kessler (O culto e suas formas, CPAD).' },
    { id: 'FX225', ch: 'L2', front: 'Datas históricas na L02?', back: 'NENHUMA! A Lição 02 não apresenta nenhum ano em a.C. (1440 a.C. é L01; 537–432 a.C. é L03).' },
    { id: 'FX226', ch: 'L2', front: 'Texto base Lv 9.15.24 (alerta gráfico)', back: 'Grafado com ponto em vez de hífen na apostila oficial (refere-se a Lv 9.15-24).' },
    { id: 'FX227', ch: 'L2', front: 'Estudo à parte: Lv 9.15-24 (ARC)', back: 'Arão sacrifica pelo povo, levanta as mãos e abençoa; Moisés e Arão entram na tenda e saem; a glória aparece; fogo consome a oferta; povo jubila e se prostra.' },
    { id: 'FX228', ch: 'L2', front: 'Hebreus 10.22 nas Lições 02 e 03', back: 'L02 (1.3): Deus aceita quem foi lavado. L03 (3.2): coração verdadeiro, certeza de fé, consciência purificada e corpo lavado com água limpa.' },
    { id: 'FX229', ch: 'L2', front: 'Diferença: 3 apelidos clássicos', back: 'Lv 19 = “Sermão do Monte” do AT (L01) • Hebreus = “comentário de Levítico” (L01) • Levítico = “Evangelho do AT” (L02).' },
    { id: 'FX230', ch: 'L2', front: 'Oferta voluntária × sangue expiador', back: 'Holocausto = voluntário e queimado inteiro (Lv 1.3-5). Somente o sangue aspergido expia a culpa (Lv 17.11).' },
    // ==================== L3 (30 flashcards) ====================
    { id: 'FX301', ch: 'L3', front: 'Tradição sobre Malaquias (Moody)', back: 'Integrava a Grande Sinagoga e era levita de Sufa de Zebulom (não está no texto bíblico; Moody, sd, p. 26).' },
    { id: 'FX302', ch: 'L3', front: 'Introdução L03: pós-exílio', back: 'A idolatria de Judá foi definitivamente erradicada no exílio babilônico; o problema agora era relacionamento com Deus e família.' },
    { id: 'FX303', ch: 'L3', front: 'Nome próprio (Soares, 2003, p. 220)', back: 'Entende-se Malaquias como nome próprio porque todos os livros proféticos trazem o nome do autor no início.' },
    { id: 'FX304', ch: 'L3', front: '6 perguntas retóricas em Malaquias', back: 'Afirmação + pergunta (“vós dizeis” / “perguntais”) em Ml 1.2,6; 2.14,17; 3.7,13.' },
    { id: 'FX305', ch: 'L3', front: 'Denúncias sacerdotais, sociais e espirituais', back: 'Sacerdotes: Ml 1.12,13 até 2.9 • Social: casamentos mistos e divórcios • Espiritual: dízimos e ofertas (Ml 3.7-11).' },
    { id: 'FX306', ch: 'L3', front: 'Sol da Justiça & Elias/João Batista', back: 'Ml 4.2 = “Sol da Justiça”. Elias (Ml 4.5,6) = João Batista (Ml 3.1; 4.6; Mc 1.2; Mt 11.10,14; 17.11).' },
    { id: 'FX307', ch: 'L3', front: 'Rm 9.13 × Rm 12.1 (não troque!)', back: 'Rm 9.13 = “amei a Jacó e aborreci Esaú” (Ml 1.2,3). Rm 12.1 = “culto racional” (L03 e L04).' },
    { id: 'FX308', ch: 'L3', front: '4 ausências que datam Malaquias', back: 'Não menciona: 1. muros • 2. construção da Casa de Deus • 3. Esdras • 4. Neemias → Templo já pronto (ao menos 1 século após retorno; Mears, 1997, p. 295).' },
    { id: 'FX309', ch: 'L3', front: 'Artaxerxes I, Longímano', back: 'Rei da Pérsia de 465 a 425 a.C.; “ano trinta e dois” em Ne 13.6,7 (ausência de Neemias: 433–425 a.C. em 1.3; volta: 432 a.C. em 2.1).' },
    { id: 'FX310', ch: 'L3', front: 'Zorobabel (L03, item 2.1)', back: 'Nomeado governador da Judeia em 537 a.C.; não se sabe quando morreu; nenhum filho o sucedeu.' },
    { id: 'FX311', ch: 'L3', front: 'Sequência 537 → 516 → 457 → 444 → 432', back: 'Zorobabel (537) • Templo (516) • Esdras restaura culto (457) • Muros/Neemias (444) • Volta à Pérsia (432; 1.3 diz 433–425).' },
    { id: 'FX312', ch: 'L3', front: 'Cadeia da crise dos dízimos (Elissen, 2004)', back: 'Retenção dos dízimos → fracasso das colheitas → sacerdotes sem sustento → descuido no Templo → moral deteriorada.' },
    { id: 'FX313', ch: 'L3', front: 'Massa em outros profetas (L03, 3.1)', back: '“Peso, sentença pesada, oráculo, pronunciamento, profecia” — Ml 1.1; Hc 1.1; Zc 9.1; 12.1.' },
    { id: 'FX314', ch: 'L3', front: '3 capítulos na Bíblia Hebraica', back: 'Os 6 versículos do capítulo 4 foram deslocados para o final do capítulo 3 (Ml 3.19-24 = Ml 4.1-6).' },
    { id: 'FX315', ch: 'L3', front: 'Unidade literária e formalismo (L03, 3.1)', back: 'Sermão contínuo com perguntas retóricas; denuncia a formalidade religiosa (como fariseus e escribas em Mt 23.2-7).' },
    { id: 'FX316', ch: 'L3', front: 'Somos sacerdotes e oferta (L03, 3.2)', back: '1Pe 2.9; Ap 1.6; 5.10 (sacerdotes) + Rm 12.1 (“sacrifício vivo, santo e agradável… culto racional”).' },
    { id: 'FX317', ch: 'L3', front: 'Matrimônio: instituição divina', back: 'Anterior a culturas, tradições, povos e nações (Gn 1.27-31; Mc 10.6-9). Exclusivos até a morte (Gn 2.24).' },
    { id: 'FX318', ch: 'L3', front: 'Pegadinha literal Mt 19.6', back: '“Portanto, o que Deus ajuntou não o separe o homem.” (Não troque por “uniu” ou “aparte”!)' },
    { id: 'FX319', ch: 'L3', front: 'Exceção porneia & preferência divina', back: 'Porneia (grego) = adultério e imoralidades sexuais (Mt 5.32; 19.9). Preferência de Deus: perdão e restauração (Ml 2.16).' },
    { id: 'FX320', ch: 'L3', front: 'Dízimos no NT (L03, 3.4)', back: 'Jesus recomendou (Mt 23.23); Paulo defendeu sustento do obreiro (1Co 9.9-14; Lv 6.16,26; Dt 18.1).' },
    { id: 'FX321', ch: 'L3', front: '3 promessas: 3.10 / 3.11 / 3.12', back: 'Ml 3.10 = multiplicação • Ml 3.11 = proteção • Ml 3.12 = prosperidade material.' },
    { id: 'FX322', ch: 'L3', front: '3 princípios finais de Malaquias', back: '1. Culto verdadeiro • 2. União indissolúvel do casamento • 3. Observância dos dízimos e ofertas.' },
    { id: 'FX323', ch: 'L3', front: 'Alertas bibliográficos da L03', back: 'Moody (sd, p. 26) citado no texto, AUSENTE nas Refs. • Garner e Adeyemo estão nas Refs., mas SEM citação no corpo!' },
    { id: 'FX324', ch: 'L3', front: 'Elissen: três anos diferentes', back: '1984 (p. 25, L01) • 1993 (p. 41, L01) • 2004 (p. 344, L03).' },
    { id: 'FX325', ch: 'L3', front: 'Estudo à parte: Ml 1.2 e 1.6 (Disputas 1–2)', back: '1) “Em que nos tens amado?” (Jacó × Esaú) • 2) “Em que desprezamos teu nome?” (pão imundo, animal cego/coxo).' },
    { id: 'FX326', ch: 'L3', front: 'Estudo à parte: Ml 2.14 e 2.17 (Disputas 3–4)', back: '3) “Por quê?” (mulher da mocidade / aliança) • 4) “Em que o enfadamos?” (chamar o mal de bom / “Onde está o Deus do juízo?”).' },
    { id: 'FX327', ch: 'L3', front: 'Estudo à parte: Ml 3.7 e 3.13 (Disputas 5–6)', back: '5) “Em que havemos de tornar?” (roubar dízimos, v. 8) • 6) “Que temos falado contra ti?” (“Inútil é servir a Deus”, v. 14).' },
    { id: 'FX328', ch: 'L3', front: 'Estudo à parte: Ml 2.10-16 (ARC)', back: 'Um mesmo Pai; filha de deus estranho; altar coberto de lágrimas; mulher da mocidade; “eu aborreço o repúdio” (v. 16).' },
    { id: 'FX329', ch: 'L3', front: '400 anos de silêncio profético?', back: 'Fora da apostila: não aparece literalmente no PDF oficial (apenas o fato de encerrar o AT e os profetas menores).' },
    { id: 'FX330', ch: 'L3', front: 'Autores das Referências da L03', back: 'Stamps (CPAD) • Elissen (Vida) • Mears (Vida) • Soares (CPAD) • Garner (Vida) • Adeyemo (MC).' },
    // ==================== L4 (30 flashcards) ====================
    { id: 'FX401', ch: 'L4', front: '3 erros de Ml 1.6-7', back: 'Conveniência (mesquinhez) • Negligência (modo) • Completa desobediência (própria maneira).' },
    { id: 'FX402', ch: 'L4', front: 'Pegadinha do texto-base da L04', back: 'Texto-base oficial: Ml 3.10-11 (dízimos) — mas o corpo inteiro da lição trata de Ml 1.6-14!' },
    { id: 'FX403', ch: 'L4', front: 'Cansaço espiritual (Ml 1.12-13)', back: '“Que canseira!” (ou “Que tédio!”). Adoração tida como “muito enfadonha”; Deus de conveniência (Aplicação Pessoal, 2007, p. 1202).' },
    { id: 'FX404', ch: 'L4', front: 'Pobreza/sofrimento × vida eterna (L04, 1.2)', back: 'Seguir o Senhor exige trabalho árduo, mas aquilo de que desistimos não se compara à vida eterna com o Senhor.' },
    { id: 'FX405', ch: 'L4', front: 'Frase de Lopes (2026) sobre a Casa', back: '“É mais fácil reconstruir a Casa de Deus do que viver nela para a glória de Deus.” (Ageu e Zacarias motivaram a obra.)' },
    { id: 'FX406', ch: 'L4', front: 'Pão imundo & 3 pecados no culto', back: 'Sacerdotes ofereciam pão imundo. Pecamos pela irreverência, superficialidade e leviandade (L04, 1.3).' },
    { id: 'FX407', ch: 'L4', front: 'Ml 1.10 literal (L04, 1.3)', back: '“Eu não tenho prazer em vós, diz o Senhor dos Exércitos, nem aceitarei da vossa mão a vossa oferta.”' },
    { id: 'FX408', ch: 'L4', front: '2ª verdade de Lopes (2026)', back: '“O culto é bíblico ou é anátema.” Não aceita fogo estranho, sacrifícios impuros nem nada menos que o melhor.' },
    { id: 'FX409', ch: 'L4', front: '5 atitudes do culto de todo coração (L04)', back: 'Sinceridade, zelo, amor, alegria e deleite (item 1.3).' },
    { id: 'FX410', ch: 'L4', front: '2.1 Sincera (Sl 103.1-2; Jo 4.23)', back: 'Há quem cante sem adorar (Am 5.23; Is 29.13). Não mecânica (Is 1.11-14). Sem sinceridade = ritual sem valor (Mc 7.6,7).' },
    { id: 'FX411', ch: 'L4', front: '2.2 Teocêntrica — “sem lugar para o espelho”', back: 'Deus no centro, não o homem (antropocêntrico). Sl 115.1; 2Cr 20.18,19,21; Mt 4.10; Jó 1.20-22; Mt 15.25.' },
    { id: 'FX412', ch: 'L4', front: 'Prostração reverente (AT e NT)', back: 'AT: Gn 24.26; Êx 12.27; 34.8,9; 2Cr 20.18; 29.29; Ne 8.6; Jó 1.20; Sl 95.6. NT: Mt 2.11; At 10.45*; 1Co 14.25; Ap 1.17; 19.1-4.' },
    { id: 'FX413', ch: 'L4', front: 'Adoração dirigida somente a Deus', back: 'Sl 29.2; 150.6; Is 42.8; 55.6; Mt 4.10; Ap 19.10; 22.9 (anjos recusam adoração).' },
    { id: 'FX414', ch: 'L4', front: '2.3 Cristocêntrica (Apocalipse)', back: 'Centro = Jesus (Rm 11.33-36), não ritualismo nem simbolismo. Trio em Ap: Ap 4.8-11; 5.9-14; 7.9-12.' },
    { id: 'FX415', ch: 'L4', front: 'Alerta: Fp 3.17 × Cl 3.17', back: 'Apostila cita “Filipenses 3.17” para fazer tudo em nome de Cristo. Fora da apostila: o texto real é Colossenses 3.17.' },
    { id: 'FX416', ch: 'L4', front: 'Alerta: At 10.45 × At 10.25', back: 'Apostila usa At 10.45 como prostração reverente. Fora da apostila: é At 10.25 (Cornélio diante de Pedro).' },
    { id: 'FX417', ch: 'L4', front: 'Bruce (2010, p. 2026) — NÃO é gralha!', back: '2010 é o ano da obra (Comentário Bíblico NVI, SP: Vida); 2026 é o número da página!' },
    { id: 'FX418', ch: 'L4', front: '2.4 Ultracircunstancial', back: 'Não depende de circunstâncias favoráveis: na abundância ou escassez (Sl 57.7; 2Cr 20; At 16.25; Fp 4.12,13; Hc 3.17,18; Sl 18.3).' },
    { id: 'FX419', ch: 'L4', front: 'Estado de consciência (L04, 2.4)', back: 'Nasce da grandeza de Deus e da fragilidade humana (Jo 4.23).' },
    { id: 'FX420', ch: 'L4', front: 'Conclusão da L04 (1Sm 16.7; Sl 139.1,2)', back: 'Deus examina a motivação do coração. Oração de Davi: “Senhor, tu me sondaste e me conheces...”' },
    { id: 'FX421', ch: 'L4', front: 'Autores ausentes nas Refs. da L04', back: 'Aplicação Pessoal (2007, p. 1201-1202) e Hernandes Dias Lopes (2026) aparecem no corpo, mas faltam nas Referências finais!' },
    { id: 'FX422', ch: 'L4', front: '7 Referências finais da L04', back: 'Bruce (2010) • Champlin (2002) • Jeremiah (2006) • Jones (2018) • Stamps (1997) • Vine et al. (2007) • Wiersbe (2010).' },
    { id: 'FX423', ch: 'L4', front: 'Cuidado: Champlin na L01 × L04', back: 'L01: O AT Interpretado (2001, Hagnos). L04: Dicionário de Bíblia, Teologia e Filosofia (2002, Hagnos).' },
    { id: 'FX424', ch: 'L4', front: 'Cuidado: 6 princípios L02 × 4 marcas L04', back: 'L02 (AT): Verdadeira, Exclusiva, Sacrificial, Reverente, Alegre, Respeitada (coletiva). L04 (Ml): Sincera, Teocêntrica, Cristocêntrica, Ultracircunstancial.' },
    { id: 'FX425', ch: 'L4', front: 'Estudo à parte: Ml 3.10-11 (ARC)', back: '“Trazei todos os dízimos à casa do tesouro... fazei prova de mim... janelas do céu... repreenderei o devorador” (e v. 12: terra deleitosa).' },
    { id: 'FX426', ch: 'L4', front: 'Formato da Prova 2025 (33 prints, ARC)', back: '4 alternativas; lacunas em sequência; “INCORRETO / NÃO corresponde”; V/F; medidas/números; troca de 1 palavra; texto-base e títulos.' },
    { id: 'FX427', ch: 'L4', front: 'Exemplo de pegadinha 2025 (Q24 e Q51)', back: 'Troca sutil (“meu povo” × “teu povo”, Q51) e até falha editorial da banca (Q24: VI–X no enunciado, II–IV nas opções!).' },
    { id: 'FX428', ch: 'L4', front: 'Plano de leitura ARC (PDF 2)', back: 'Ler Lv 1–5, 8–9, 16, 19, 23, 27 e Malaquias 1–4 inteiro na versão ARC (Almeida Revista e Corrigida).' },
    { id: 'FX429', ch: 'L4', front: 'Stamps em L02, L03 e L04', back: 'Bíblia de Estudo Pentecostal (CPAD) — citada sem ano em L02 e L03, e com “1997” na L04.' },
    { id: 'FX430', ch: 'L4', front: 'Wiersbe / Jeremiah / Jones / Vine (L04)', back: 'Wiersbe (vol. 5, Geográfica, 2010) • Jeremiah (CPAD, 2006) • Jones (Hagnos, 2018) • Vine, Unger & White Jr. (CPAD, 2007).' }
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
        ['Bruce, 2010, p. 2026', '2026 é a página (não o ano!)']
      ]
    },
    {
      title: 'As 6 Disputas de Malaquias (Estudo à Parte)',
      pairs: [
        ['Ml 1.2 — “Em que nos tens amado?”', 'Esaú × Jacó (Rm 9.13)'],
        ['Ml 1.6 — “Em que desprezamos teu nome?”', 'Pão imundo e ofertas defeituosas'],
        ['Ml 2.14 — “Por quê?”', 'Deslealdade à mulher da mocidade'],
        ['Ml 2.17 — “Em que o enfadamos?”', '“Onde está o Deus do juízo?”'],
        ['Ml 3.7 — “Em que havemos de tornar?”', 'Roubar dízimos e ofertas (v. 8)'],
        ['Ml 3.13 — “Que temos falado contra ti?”', '“Inútil é servir a Deus” (v. 14)']
      ]
    },
    {
      title: 'Citações & Cumprimentos AT → NT',
      pairs: [
        ['Lv 14.3,10 (leproso)', 'Mt 8.1-4'],
        ['Lv 19.18 (amor ao próximo)', 'Mc 12.31; Rm 13.9; Gl 5.14'],
        ['Lv 11.44; 20.26 (santidade)', '1Pe 1.16'],
        ['Ml 1.2,3 (Jacó e Esaú)', 'Rm 9.13'],
        ['Ml 4.5,6 (vinda de Elias)', 'João Batista (Mt 11.10,14)'],
        ['Lv 5.7 (aves / pobreza)', '2Co 8.9; Fp 2.6-8']
      ]
    },
    {
      title: 'Autores, Anos & Obras da Apostila',
      pairs: [
        ['Beacon (2006, p. 254)', 'Manual (ausente nas Refs. L01)'],
        ['Hoff (1995, p. 77)', 'Santidade e graça (Ed. Vida)'],
        ['Mears (1997, p. 295)', 'Ao menos 1 século após retorno'],
        ['Soares (2003, p. 220–221)', 'Nome próprio e Rm 9.13'],
        ['Elissen (1984/1993/2004)', '3 anos citados entre L01 e L03'],
        ['Lopes (2026)', '“O culto é bíblico ou é anátema”']
      ]
    },
    {
      title: '5 Esferas da Santidade + 3 Erros',
      pairs: [
        ['Tabernáculo e móveis', 'Lv 8.10,11'],
        ['Sacerdotes', 'Lv 8.12,13'],
        ['Vestimentas', 'Lv 16.4,32'],
        ['Ofertas', 'Lv 22.12'],
        ['Festas', 'Lv 23.2,4'],
        ['Conveniência (L04, 1.1)', 'Ser tão mesquinho quanto possível']
      ]
    },
    {
      title: 'L01 × L02 × ARC: Ofertas & Discrepâncias',
      pairs: [
        ['Holocausto (Lv 1)', 'Olah — queimado inteiro'],
        ['Manjares (Lv 2)', 'Oblação — sem mel na L02'],
        ['Pacífica (Lv 3)', 'Shelami / shalom — paz'],
        ['Pelo pecado (Lv 4)', 'Substituição (2.4) × “restituição”* (intro)'],
        ['Pela culpa (Lv 5)', 'Compensação (L01) × “substituição”* (intro)'],
        ['Lv 5.14-19 (ARC)', 'Carneiro + 1/5 (não novilho/aves)']
      ]
    }
  ];

  window.ALTAR_QUESTOES_EXTRAS = {
    QUESTIONS, SHORT_ANSWERS, FLASHCARDS, PAIR_ROUNDS
  };
})();
