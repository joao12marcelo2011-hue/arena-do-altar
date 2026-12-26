/* Arena do Altar v1.4 — Agregador de Dados (mescla banco principal + extra + expansão de jogos) */
(function () {
  'use strict';

  const dados = window.ALTAR_DADOS || {};
  const q = window.ALTAR_QUESTOES || {};
  const x = window.ALTAR_QUESTOES_EXTRAS || {};

  const EXTRA_PAIR_ROUNDS = [
    {
      pairs: [
        ['Holocausto (Lv 1)', 'Olah — “fazer subir”'],
        ['Manjares (Lv 2)', 'Oblação sem sangue'],
        ['Pacífica (Lv 3)', 'Shelami / shalom'],
        ['Pelo Pecado (Lv 4)', 'Pecado sem intenção (L01)'],
        ['Pela Culpa (Lv 5)', 'Compensação / reparação (L01)']
      ]
    },
    {
      pairs: [
        ['Trigo esmagado', 'Sofrimento de Cristo na cruz'],
        ['Fogo (Manjares)', 'Provação até a morte'],
        ['Incenso (Manjares)', 'Fragrância da vida de Cristo'],
        ['Azeite (Manjares)', 'Unção do Espírito Santo'],
        ['Sal (Manjares)', 'Santidade e aliança incorruptível']
      ]
    },
    {
      pairs: [
        ['Cl 1.20 (Pacífica)', 'Cristo trouxe a paz'],
        ['Ef 2.17 (Pacífica)', 'Cristo anunciou a paz'],
        ['Ef 2.14 (Pacífica)', 'Cristo é a própria paz'],
        ['Ausência de fermento', 'Compromisso com a verdade (Jo 14.6)'],
        ['Fora do arraial (Lv 4)', 'Morte de Cristo fora da cidade']
      ]
    },
    {
      pairs: [
        ['1ª esfera (Lv 8.10,11)', 'Tabernáculo e móveis'],
        ['2ª esfera (Lv 8.12,13)', 'Sacerdotes'],
        ['3ª esfera (Lv 16.4,32)', 'Vestimentas'],
        ['4ª esfera (Lv 22.12)', 'Ofertas'],
        ['5ª esfera (Lv 23.2,4)', 'Festas']
      ]
    },
    {
      pairs: [
        ['Wayyiqra (Lv 1.1)', '“E chamou […]”'],
        ['Leuitikón (Grego)', '“Relativo aos levitas”'],
        ['Malakhyah', '“Mensageiro de Jeová”'],
        ['Maleachy', '“Meu mensageiro”'],
        ['Massa (Ml 1.1)', '“Peso, sentença pesada, oráculo”']
      ]
    },
    {
      pairs: [
        ['56× em Levítico', '“Disse o Senhor a Moisés”'],
        ['73× em Levítico', 'Palavra “santo”'],
        ['≈40× no NT', 'Citações de Levítico'],
        ['1440 a.C.', 'Data de Levítico (Elissen, 1984)'],
        ['6 livros / 8 refs.', 'AT que atesta autoria mosaica']
      ]
    },
    {
      pairs: [
        ['537 a.C.', 'Zorobabel governador da Judeia'],
        ['516 a.C.', 'Templo reconstruído'],
        ['457 a.C.', 'Esdras restaura o culto'],
        ['444 a.C.', 'Muros reerguidos e Neemias'],
        ['432 a.C. (L03, 2.1)', 'Volta de Neemias à Pérsia']
      ]
    },
    {
      pairs: [
        ['Ml 1.2 (1ª disputa)', '“Em que nos tens amado?”'],
        ['Ml 1.6 (2ª disputa)', '“Em que desprezamos teu nome?”'],
        ['Ml 2.14 (3ª disputa)', 'Deslealdade à mulher da mocidade'],
        ['Ml 2.17 (4ª disputa)', '“Onde está o Deus do juízo?”'],
        ['Ml 3.7 (5ª disputa)', 'Dízimos e ofertas alçadas']
      ]
    },
    {
      pairs: [
        ['Ml 3.10 (promessa 1)', 'Multiplicação (janelas do céu)'],
        ['Ml 3.11 (promessa 2)', 'Proteção (repreender o devorador)'],
        ['Ml 3.12 (promessa 3)', 'Prosperidade material (“terra deleitosa”)'],
        ['Ml 4.2', '“Sol da Justiça”'],
        ['Ml 4.5,6', 'Vinda de Elias (João Batista)']
      ]
    },
    {
      pairs: [
        ['Conveniência (L04)', 'Tão mesquinho quanto possível'],
        ['Negligência (L04)', 'Não atentar para o modo de oferecer'],
        ['Completa desobediência', 'Sacrificar à própria maneira'],
        ['Cansaço espiritual', '“Que canseira!” (Ml 1.12-13)'],
        ['Pão imundo', 'Oferta impura na Casa de Deus']
      ]
    },
    {
      pairs: [
        ['Sincera (L04)', 'Glorificar a Deus; não mecânica'],
        ['Teocêntrica (L04)', '“Não há lugar para o espelho”'],
        ['Cristocêntrica (L04)', 'Centro em Cristo, não ritualismo'],
        ['Ultracircunstancial (L04)', 'Adorar na abundância e na escassez'],
        ['Culto racional (Rm 12.1)', 'Corpos em sacrifício vivo e santo']
      ]
    },
    {
      pairs: [
        ['Champlin (2001)', 'Hebreus = “comentário de Levítico”'],
        ['Elissen (1993, p. 41)', 'Lv 19 = “Sermão do Monte” do AT'],
        ['Hoff (1995, p. 77)', 'O Pentateuco (Ed. Vida)'],
        ['Mears (1997, p. 295)', '≥1 século após o retorno do exílio'],
        ['Soares (2003, p. 220)', 'Ausência de Neemias (433–425 a.C.)']
      ]
    },
    {
      pairs: [
        ['Bruce (2010, p. 2026)', '2026 é a página, não o ano!'],
        ['Am 4.15 (L02)', 'Não existe (Amós 4 vai ao v. 13)'],
        ['Fp 3.17 (L04)', 'Conteúdo corresponde a Cl 3.17'],
        ['At 10.45 (L04)', 'Prostração real é em At 10.25'],
        ['Lc 10.27 (L01)', 'Quem cita Lv 19.18 é um doutor da lei']
      ]
    },
    {
      pairs: [
        ['Lv 27.28-34', 'Texto-base da Lição 01'],
        ['Lv 9.15.24', 'Texto-base da Lição 02'],
        ['Ml 1.1; 2.10-16', 'Texto-base da Lição 03'],
        ['Ml 3.10-11', 'Texto-base da Lição 04'],
        ['Lv 5.14-19 (ARC)', 'Carneiro + restituição de 1/5']
      ]
    },
    {
      pairs: [
        ['Porneia (grego)', 'Adultério e imoralidade sexual'],
        ['Anátema (Lopes, 2026)', 'O culto “é bíblico ou é anátema”'],
        ['Herem (Lv 27.28-29)', 'Coisa inteiramente consagrada'],
        ['Grande Sinagoga', 'Tradição sobre Malaquias (Moody)'],
        ['Longímano', 'Epíteto do rei Artaxerxes I']
      ]
    }
  ];

  const EXTRA_CHRONO_ROUNDS = [
    {
      title: 'Relação no Pentateuco (L01, 1.4 — Beacon, 2006)',
      items: [
        'Gênesis: chamado de Abraão e escolha da família da aliança',
        'Êxodo: libertação do Egito e aliança no Sinai',
        'Êxodo: leis, construção do Tabernáculo e culto',
        'Levítico: manual dos sacerdotes e do povo para adoração santa'
      ]
    },
    {
      title: 'As 5 ofertas principais na ordem de Levítico (cap. 1 a 5)',
      items: [
        'Holocausto (Lv 1) — devoção total / Olah',
        'Oferta de manjares (Lv 2) — oblação sem sangue',
        'Sacrifício pacífico (Lv 3) — paz e comunhão / shelami',
        'Oferta pelo pecado (Lv 4) — expiar pecado sem intenção',
        'Oferta pela culpa (Lv 5) — compensação / reparação'
      ]
    },
    {
      title: 'As 5 esferas da santidade em Levítico (L01, 2.2)',
      items: [
        'Tabernáculo e móveis (Lv 8.10,11)',
        'Sacerdotes (Lv 8.12,13)',
        'Vestimentas (Lv 16.4,32)',
        'Ofertas (Lv 22.12)',
        'Festas (Lv 23.2,4)'
      ]
    },
    {
      title: 'Os 6 princípios da adoração no AT (L02, 1.1–1.6)',
      items: [
        '1.1 Verdadeira (como Abel por fé)',
        '1.2 Exclusiva a Deus (Êx 20.3)',
        '1.3 Sacrificial (Dia da Expiação — Lv 16)',
        '1.4 Reverente (sarça e Sinai)',
        '1.5 Alegre (canto e instrumentos dos levitas)',
        '1.6 Respeitada / coletiva (“santas convocações”)'
      ]
    },
    {
      title: 'As 6 disputas de Malaquias na ordem do livro (Ml 1–3)',
      items: [
        '1ª (Ml 1.2): “Em que nos tens amado?” (Jacó × Esaú)',
        '2ª (Ml 1.6): “Em que desprezamos o teu nome?” (pão imundo)',
        '3ª (Ml 2.14): “Por quê?” (deslealdade à mulher da mocidade)',
        '4ª (Ml 2.17): “Em que o enfadamos?” (Deus do juízo)',
        '5ª (Ml 3.7): “Em que havemos de tornar?” (dízimos e ofertas)',
        '6ª (Ml 3.13): “Que temos falado contra ti?” (servir a Deus)'
      ]
    },
    {
      title: 'Cadeia de causas da crise em Malaquias (L03, 2.2)',
      items: [
        'Povo reteve os dízimos',
        'As colheitas fracassaram',
        'Sacerdotes ficaram sem sustento',
        'Templo tratado com descuido e indiferença',
        'Moral deteriorada e contatos com pagãos vizinhos'
      ]
    },
    {
      title: 'As 3 promessas aos dizimistas em ordem (L03, 3.4)',
      items: [
        'Multiplicação (Ml 3.10 — janelas do céu)',
        'Proteção (Ml 3.11 — repreender o devorador)',
        'Prosperidade material (Ml 3.12 — terra deleitosa)'
      ]
    },
    {
      title: 'Os 4 passos da verdadeira adoração em Malaquias (L04, 2.1–2.4)',
      items: [
        '2.1 Sincera (desejo real de glorificar a Deus)',
        '2.2 Teocêntrica (Deus no centro, sem espelho)',
        '2.3 Cristocêntrica (Jesus Cristo como centro)',
        '2.4 Ultracircunstancial (não depende das circunstâncias)'
      ]
    },
    {
      title: 'Sequência do texto-base de Lv 9.15-24 (L02, ARC)',
      items: [
        'Arão oferece os sacrifícios pelo povo (v. 15–21)',
        'Arão levanta as mãos e abençoa o povo (v. 22)',
        'Glória do Senhor aparece a todo o povo (v. 23)',
        'Fogo consome o holocausto e o povo se prostra (v. 24)'
      ]
    }
  ];

  window.ALTAR_DATA = {
    ...dados,
    QUESTIONS: [...(q.QUESTIONS || []), ...(x.QUESTIONS || [])],
    SHORT_ANSWERS: [...(q.SHORT_ANSWERS || []), ...(x.SHORT_ANSWERS || [])],
    FLASHCARDS: [...(q.FLASHCARDS || []), ...(x.FLASHCARDS || [])],
    PAIR_ROUNDS: [...(q.PAIR_ROUNDS || []), ...(x.PAIR_ROUNDS || []), ...EXTRA_PAIR_ROUNDS],
    CHRONO_ROUNDS: [...(q.CHRONO_ROUNDS || []), ...EXTRA_CHRONO_ROUNDS],
    SCHEDULE_ITEMS: q.SCHEDULE_ITEMS || [],
    MEDALS: q.MEDALS || []
  };
})();
