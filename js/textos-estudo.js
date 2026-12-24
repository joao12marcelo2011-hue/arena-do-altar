/* Arena do Altar v1.3 — Sínteses Originais dos Textos Bíblicos (Alinhadas à Apostila Oficial) */
(function () {
  'use strict';

  const STUDY_TEXTS = {
    'Lv 27.28-34': {
      titulo: 'Levítico 27.28-34 — Texto Base da Lição 01',
      contexto: 'Encerramento do livro de Levítico: consagração e dízimos pertencentes ao Senhor.',
      resumo: 'Texto base oficial da Lição 01 (“Levítico, adoração e serviço ao Senhor”), conectando adoração ao serviço voluntário, santo e amoroso ao Reino.',
      pontos: [
        'Decore a associação: Lição 01 → Lv 27.28-34 (formato cobrado na prova de 2025!).'
      ]
    },
    'Lv 9.15.24': {
      titulo: 'Levítico 9.15.24 — Texto Base da Lição 02',
      contexto: 'Grafia literal da apostila oficial (parece faltar um hífen para Lv 9.15-24).',
      resumo: 'Apresenta a ministração do culto sacerdotal inaugurado por Arão, culminando na glória do Senhor e no fogo que consumiu a oferta.',
      pontos: [
        'Decore a associação: Lição 02 → Lv 9.15.24 (“A beleza e a glória do culto levítico”).'
      ]
    },
    'Lv 1.1': {
      titulo: 'Levítico 1.1 — Wayyiqra (“E chamou […]”)',
      contexto: 'Abertura do 3º livro do Pentateuco, escrito por Moisés por volta de 1440 a.C. (Elissen, 1984, p. 25).',
      resumo: 'Origem do nome hebraico de Levítico, seguindo o costume judeu de nomear livros do AT pelas primeiras palavras (Gn 1.1; Êx 1.1).',
      pontos: [
        '56× “Disse o Senhor a Moisés” e 73× “santo” em todo o livro.',
        'Segundo a apostila, “Levítico” veio da Vulgata Latina, que o tomou da Septuaginta.'
      ]
    },
    'Lv 19.18': {
      titulo: 'Levítico 19.18 — Amor ao Próximo',
      contexto: 'No capítulo 19, chamado de “Sermão do Monte” do AT (Elissen, 1993, p. 41).',
      resumo: '“Amarás o teu próximo como a ti mesmo” — 2º mandamento que resume a Lei (Mc 12.31; Lc 10.27; Rm 13.9; Gl 5.14).',
      pontos: [
        'Fora da apostila: em Lc 10.27 quem cita o mandamento é um doutor da lei, não Jesus.'
      ]
    },
    'Lv 17.11': {
      titulo: 'Levítico 17.11 — Sangue Expiador',
      contexto: 'Lição 01, item 2.2 (O livro da santidade).',
      resumo: 'O pecado afasta o ser humano de Deus, Ele requer santidade, e somente o sangue aspergido sobre o altar pode expiar a culpa.',
      pontos: [
        'Levítico une santidade e graça (Hoff, 1995, p. 77).'
      ]
    },
    'Lv 16': {
      titulo: 'Levítico 16 — Dia da Expiação',
      contexto: 'Lição 02, item 1.3 (A adoração deve ser sacrificial).',
      resumo: 'Momento mais importante da adoração nacional: o sumo sacerdote entrava no Santo dos Santos, sacrificava primeiro por si mesmo e depois, junto ao propiciatório, pela nação.',
      pontos: [
        'Sem o sangue do holocausto ninguém chegaria ao altar do incenso (Hb 10.22).'
      ]
    },
    'Lv 23': {
      titulo: 'Levítico 23 — Santas Convocações',
      contexto: 'Lição 02, item 1.6 (“A adoração deve ser respeitada”).',
      resumo: 'O povo devia atender às santas convocações para adorar coletivamente no Tabernáculo ou Templo.',
      pontos: [
        'A adoração individual era importante, mas não substituía a coletiva.'
      ]
    },
    'Lv 2': {
      titulo: 'Levítico 2 — Oferta de Manjares (Oblação)',
      contexto: 'Lição 01 (2.1) e Lição 02 (2.2): oferta vegetal sem sangue.',
      resumo: 'Tipifica o sofrimento perfeito de Cristo: trigo esmagado (cruz), fogo (provação), incenso (fragrância), ausência de fermento (verdade), azeite (Espírito Santo) e sal (santidade e aliança eterna).',
      pontos: [
        'A apostila não cita o mel nessa seção.',
        'Fora da apostila: “Jo 1.1-32” na apostila provavelmente queria indicar Jo 1.32.'
      ]
    },
    'Hb 7.11': {
      titulo: 'Hebreus 7.11 — “Sacerdócio Levítico”',
      contexto: 'Lição 01, item 1.3 (Moody, sd).',
      resumo: 'Confirma que o assunto de Levítico gira em torno do ofício sacerdotal ou “levítico”.',
      pontos: [
        'Hebreus é considerado por alguns um comentário de Levítico no NT (Champlin, 2001, p. 479).'
      ]
    },
    'Hb 10.22': {
      titulo: 'Hebreus 10.22 — Coração Verdadeiro e Lavado',
      contexto: 'Citada na Lição 02 (1.3) e na Lição 03 (3.2).',
      resumo: 'Deus aceita a adoração de quem já foi lavado: coração verdadeiro, certeza de fé, consciência purificada e corpo lavado com água limpa.',
      pontos: [
        'Ponte direta entre o culto levítico e a adoração cristã.'
      ]
    },
    '1Pe 1.16': {
      titulo: '1 Pedro 1.16 — Chamado à Santidade',
      contexto: 'Lição 01, item 1.6.',
      resumo: 'Pedro remete a Levítico (Lv 11.44; 20.26) ao ensinar santidade aos cristãos — não confundir com dízimos!',
      pontos: [
        'Paulo cita Lv 19.18 (amor ao próximo); Pedro cita santidade.'
      ]
    },
    'Ef 2.14': {
      titulo: 'Efésios 2.14 — Cristo É a Nossa Paz',
      contexto: 'Tipologia da Oferta Pacífica (shelami / shalom — L02, item 2.3).',
      resumo: 'Cristo trouxe a paz (Cl 1.20), anunciou a paz (Ef 2.17) e é a própria paz do cristão (Ef 2.14).',
      pontos: [
        'Shelami relaciona-se ao verbo shalom (“ser completo, estar em paz, fazer paz”).'
      ]
    },
    'Ml 1.1': {
      titulo: 'Malaquias 1.1 — Massa (“Peso / Sentença”)',
      contexto: 'Texto base da Lição 03 (junto a Ml 2.10-16).',
      resumo: 'Abre a profecia com a palavra hebraica massa (“peso, sentença pesada, oráculo, pronunciamento, profecia”), também usada em Hc 1.1 e Zc 9.1; 12.1.',
      pontos: [
        'O livro não identifica pais, cidade natal nem época do ministério.'
      ]
    },
    'Ml 1.6-14': {
      titulo: 'Malaquias 1.6-14 — A Adoração Vazia',
      contexto: 'Foco principal do texto da Lição 04.',
      resumo: 'Confronta conveniência, negligência e desobediência (v. 6-7), a falta de prazer de Deus na oferta (v. 10) e o cansaço espiritual “Que canseira!” (v. 12-13).',
      pontos: [
        'Não confundir com Ml 3.10-11 (texto base da L04, sobre dízimos).'
      ]
    },
    'Ml 1.10': {
      titulo: 'Malaquias 1.10 — “Não Tenho Prazer em Vós”',
      contexto: 'Lição 04, item 1.3 (Lopes, 2026).',
      resumo: '“Eu não tenho prazer em vós, diz o Senhor dos Exércitos, nem aceitarei da vossa mão a vossa oferta.”',
      pontos: [
        '1ª verdade: a vida do adorador precisa vir antes da oferta.'
      ]
    },
    'Ml 2.10-16': {
      titulo: 'Malaquias 2.10-16 — Sacralidade da Família',
      contexto: 'Texto base da Lição 03 (não explicado versículo a versículo na apostila — leia na ARC!).',
      resumo: 'Condena casamentos mistos, deslealdade e divórcios injustos. Perdão e restauração são possíveis e são a preferência de Deus (Ml 2.16).',
      pontos: [
        'Exceção citada por Jesus: porneia (Mt 5.32; 19.9).'
      ]
    },
    'Ml 3.10-11': {
      titulo: 'Malaquias 3.10-11 — Texto Base da Lição 04',
      contexto: 'Na L03, compõe as 3 promessas aos dizimistas junto a Ml 3.12.',
      resumo: 'Multiplicação (Ml 3.10), proteção (Ml 3.11) e prosperidade material (Ml 3.12).',
      pontos: [
        'Pegadinha clássica: texto base da L04 é Ml 3.10-11, mesmo com o texto focando em Ml 1!'
      ]
    },
    'Ml 3.10-12': {
      titulo: 'Malaquias 3.10-12 — As 3 Promessas aos Dizimistas',
      contexto: 'Lição 03, item 3.4.',
      resumo: 'Deus promete aos que dizimam: (a) multiplicação (3.10); (b) proteção (3.11); e (c) prosperidade material (3.12).',
      pontos: [
        'Troca comum de banca: não coloque proteção em 3.10!'
      ]
    },
    'Ml 4.2': {
      titulo: 'Malaquias 4.2 — “Sol da Justiça”',
      contexto: 'Lição 03, item 1.2 (capítulo 3 na Bíblia Hebraica).',
      resumo: 'Renova a esperança messiânica ao anunciar o “Sol da Justiça”, precedido pela vinda de Elias (Ml 4.5,6), identificada pelo NT com João Batista.',
      pontos: [
        'Na Bíblia Hebraica os 6 versículos do cap. 4 foram deslocados para o fim do cap. 3.'
      ]
    },
    'Rm 9.13': {
      titulo: 'Romanos 9.13 — Jacó e Esaú',
      contexto: 'Lição 03, item 1.2 (Soares, 2003, p. 221).',
      resumo: 'Retoma a declaração “amei a Jacó e aborreci Esaú” de Malaquias 1.2,3.',
      pontos: [
        'Fácil de confundir com Rm 12.1 (“culto racional”) — atenção!'
      ]
    },
    'Rm 12.1': {
      titulo: 'Romanos 12.1 — “Culto Racional”',
      contexto: 'Lição 03 (item 3.2) e Reflexão da Lição 04.',
      resumo: 'Apresentar os corpos em sacrifício vivo, santo e agradável a Deus — somos tanto sacerdotes quanto oferta.',
      pontos: [
        'Memorize: Rm 12.1 (culto racional) × Rm 9.13 (Jacó e Esaú).'
      ]
    },
    'Jo 4.23,24': {
      titulo: 'João 4.23,24 — Espírito e Verdade',
      contexto: 'Introdução e Reflexão da Lição 04.',
      resumo: 'Deus busca adoradores que o adorem em espírito e em verdade — sem sinceridade, o culto é ritual sem valor.',
      pontos: [
        'Conecta diretamente à 1ª característica (sincera) e à 2ª verdade de Lopes (2026).'
      ]
    },
    'Cl 3.17': {
      titulo: 'Colossenses 3.17 — Tudo em Nome de Cristo',
      contexto: 'Alerta de Banca da Lição 04 (item 2.3).',
      resumo: 'A apostila atribuiu a “Filipenses 3.17” o ensino de fazer tudo em ação ou palavras em nome de Cristo. Fora da apostila, o texto correspondente é Colossenses 3.17.',
      pontos: [
        'Saiba os dois lados: a citação da apostila (Fp 3.17) e o versículo bíblico correto (Cl 3.17).'
      ]
    },
    '1Sm 16.7': {
      titulo: '1 Samuel 16.7 — Motivação do Coração',
      contexto: 'Conclusão da Lição 04.',
      resumo: 'Deus não se agrada apenas do gesto exterior de louvor: examina também a motivação do coração. Conclui com a oração de Davi (Sl 139.1,2).',
      pontos: [
        'Reforça a coerência entre interior e exterior.'
      ]
    }
  };

  window.ALTAR_TEXTOS = STUDY_TEXTS;
})();
