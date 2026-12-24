/* Arena do Altar v1.1 — Dados editoriais fiéis à apostila oficial (Lições 01–04) */
(function () {
  'use strict';

  const LESSONS = [
    {
      id: 'L1',
      numero: '01',
      livro: 'Levítico',
      referencia: 'Lv 1–5; Hb 9–10',
      titulo: 'Conhecendo o Livro de Levítico e a Adoração',
      resumo: 'Introdução ao terceiro livro do Pentateuco (Wayyiqra), sua relação com Êxodo, propósito de santidade, estrutura temática, relação com o Novo Testamento e os cinco sacrifícios que apontam para Cristo.',
      destaque: '“Sereis santos, porque eu, o Senhor, vosso Deus, sou santo.” (Lv 19.2)',
      hebraico: { termo: 'Wayyiqra', glifo: 'וַיִּקְרָא', significado: '“E chamou” — primeiras palavras de Lv 1.1; na LXX (grego), Leuitikón (“referente aos levitas”).' },
      alerta: 'Capa vs. conteúdo: o nome no hebraico é Wayyiqra (e chamou), vindo de Lv 1.1; a forma correta do livro em português é Levítico (singular), e o nome deriva da Septuaginta grega.',
      blocos: [
        'Nome e origem: Em hebraico o livro chama-se Wayyiqra ("e chamou"), primeiras palavras do texto (Lv 1.1). A tradução grega Septuaginta (LXX) deu o título Leuitikón ("referente aos levitas"), de onde veio "Levítico".',
        'Autoria, data e continuidade: Atribuído a Moisés, escrito por volta de 1440 a.C., ainda no contexto pós-Êxodo junto ao Monte Sinai. O versículo inicial continua diretamente a conclusão de Êxodo 40, quando a glória do Senhor encheu o Tabernáculo.',
        'Propósito central: Ensinar o povo redimido a viver em santidade e aproximar-se de um Deus santo. A expressão "Disse o Senhor a Moisés" aparece cerca de 56 vezes e a palavra "santo" (e derivadas), cerca de 73 vezes (Lv 19.2).',
        'Tribo de Levi: Levi teve três filhos — Gérson, Coate e Merari. Apenas a família de Arão (coatitas) exercia o sacerdócio; os demais levitas cuidavam do transporte, guarda e serviço do Tabernáculo.',
        'Divisão do livro: Caps. 1–7 (leis das ofertas), Caps. 8–10 (consagração dos sacerdotes e Nadabe/Abiú), Caps. 11–16 (pureza ritual e Dia da Expiação), Caps. 17–27 (Código de Santidade, festas e votos).',
        'Ligação com o Novo Testamento: Levítico é citado ou aludido cerca de 40 vezes no NT, especialmente em Hebreus (sacerdócio, sangue e acesso ao santuário), fundamentando o sacrifício perfeito de Cristo.',
        'As cinco ofertas: Holocausto (Lv 1, Olah, consagração total), Manjares (Lv 2, oferta vegetal de gratidão e serviço), Pacífica (Lv 3, shelami/shalom, comunhão e paz), Pelo Pecado (Lv 4, purificação e expiação) e Pela Culpa (Lv 5, reparação e restituição).'
      ],
      pontosChave: [
        'Wayyiqra = "e chamou" (Lv 1.1).',
        '56 vezes "Disse o Senhor a Moisés" e 73 vezes "santo".',
        '1440 a.C. (datação clássica apresentada na apostila).',
        'Três filhos de Levi: Gérson, Coate e Merari.'
      ],
      refs: ['Lv 1.1', 'Lv 19.2', 'Êx 40', 'Hb 9.22']
    },
    {
      id: 'L2',
      numero: '02',
      livro: 'Levítico',
      referencia: 'Lv 1–9; 16; Hb 10',
      titulo: 'Tipologia dos Sacrifícios em Cristo',
      resumo: 'Como cada oferta levítica, seus animais e elementos da oferta de manjares prefiguram a pessoa, o caráter sem pecado, a entrega voluntária e a obra expiatória de Jesus Cristo.',
      destaque: 'Todos os sacrifícios levíticos eram sombras temporárias que apontavam para o sacrifício único e perfeito de Cristo (Hb 10.1–10).',
      hebraico: { termo: 'Olah / Shelami', glifo: 'עֹלָה · שְׁלָמִים', significado: 'Olah = “aquilo que sobe” (consagração total); Shelami/Shalom = “paz” (comunhão com Deus).' },
      alerta: 'Pegadinha clássica: diferenciar oferta pelo pecado (Lv 4, purificação/expiação) da oferta pela culpa (Lv 5, reparação/restituição). Também lembrar: animais de Lv 5.7 (aves) eram opção para os pobres.',
      blocos: [
        'O que é tipologia: Estudo das figuras, pessoas, objetos e rituais do Antigo Testamento que apontam para realidades espirituais cumpridas no Novo Testamento, sobretudo em Jesus Cristo.',
        'Holocausto (Olah — Lv 1): "Aquilo que sobe"; o animal era inteiramente queimado no altar como oferta de aroma agradável. Tipifica a entrega total e voluntária de Cristo ao Pai (Ef 5.2; Hb 9.14).',
        'Oferta de Manjares (Lv 2): Não envolvia sangue, mas flor de farinha de trigo (pureza e humanidade perfeita de Cristo), fogo (juízo e provação), incenso (oração e adoração agradável), azeite (ação do Espírito Santo) e sal (aliança incorruptível). Eram proibidos fermento (pecado/corrupção) e mel (doçura natural transitória).',
        'Oferta Pacífica (Shelami / Shalom — Lv 3): Celebrava paz e comunhão entre Deus e o adorador; parte era compartilhada em refeição. Aponta para Cristo, a nossa paz (Ef 2.14; Cl 1.20).',
        'Oferta pelo Pecado (Lv 4) e pela Culpa (Lv 5): Tratavam da expiação de pecados cometidos por ignorância/erro e da reparação por danos e faltas, apontando para Cristo que levou nossos pecados e quitou nossa dívida (2 Co 5.21; Is 53).',
        'Tipos de animais (Lv 1–5): Novilho (força e serviço — Cristo servo), ovelha/cordeiro (mansidão e submissão — Cordeiro de Deus), bode (substituição — pecado carregado) e aves (pombinhas/rolas, acessibilidade aos pobres — Cristo que se fez pobre).',
        'Princípio de Hb 9.22 e 10.1–10: O sangue dos animais apenas cobria temporariamente; Jesus ofereceu a si mesmo uma vez por todas, abrindo caminho ao Santo dos Santos.'
      ],
      pontosChave: [
        'Sem fermento (pecado) e sem mel; com sal (aliança), azeite (Espírito) e incenso (adoração).',
        'Olah = subir (consagração total); Shalom = paz (comunhão).',
        'Aves garantiam acesso também aos pobres no altar.',
        'Diferenciar oferta pelo pecado (Lv 4) e pela culpa (Lv 5, restituição).'
      ],
      refs: ['Lv 2', 'Hb 9.14', 'Hb 9.22', 'Ef 5.2', 'Ef 2.14', '2 Co 5.21']
    },
    {
      id: 'L3',
      numero: '03',
      livro: 'Malaquias',
      referencia: 'Ml 1–4; Ne 13',
      titulo: 'Contexto Histórico e Visão Geral de Malaquias',
      resumo: 'O último profeta do Antigo Testamento, a cronologia pós-exílica, o significado de seu nome, a estrutura de seis disputas, o alerta contra a apatia espiritual e a promessa dos 400 anos até o Messias.',
      destaque: 'Malaquias é conhecido como o “selo dos profetas” — encerra o AT antes de cerca de 400 anos de silêncio profético.',
      hebraico: { termo: 'Malakhyah / Massa', glifo: 'מַלְאָכִי · מַשָּׂא', significado: 'Maleachy = “meu mensageiro” (Ml 3.1); Massa = “sentença / peso profético” (Ml 1.1).' },
      alerta: 'No hebraico Malaquias tem apenas 3 capítulos (Ml 3.19–24 equivale a Ml 4.1–6 em português). Diferenciar Ml 1.6–14 (ofertas defeituosas) de Ml 3.10–11 (dízimos).',
      blocos: [
        'Nome e significado: Malaquias (Malakhyah / Maleachy) significa "meu mensageiro" (Ml 3.1). É conhecido como o "selo dos profetas" por encerrar a revelação profética do Antigo Testamento antes dos cerca de 400 anos de silêncio profético.',
        'Contexto pós-exílico: 537 a.C. (decreto de Ciro e retorno), 516 a.C. (reconstrução do Templo com Zorobabel, Ageu e Zacarias), 457 a.C. (Esdras), 444 a.C. (Neemias reconstrói os muros) e ministério de Malaquias entre cerca de 433–425 a.C. (apostila também cita 432 a.C. ao referir-se ao período de Neemias).',
        'Cenário espiritual: Os muros e o Templo estavam prontos, mas o povo caiu em cinismo, tédio religioso, ofertas defeituosas, casamentos mistos, divórcio injusto e infidelidade nos dízimos.',
        'Estilo e estrutura: Escrito em forma de "sentença" ou "peso" (hebraico massa), estruturado em seis disputas/diálogos nos quais Deus afirma uma verdade, o povo questiona ("Em que...?") e o Senhor responde com provas.',
        'As três bênçãos mencionadas na lição e os três erros corrigidos: o amor eletivo de Deus (Ml 1.2–5), a aliança com Levi (Ml 2.4–7) e a promessa de restauração e "Sol da Justiça" (Ml 4.2), confrontados com culto profanado, infidelidade conjugal/social e roubo de dízimos.',
        'Atenção textual importante: no hebraico Malaquias tem apenas 3 capítulos (Ml 3.19–24 corresponde a Ml 4.1–6 nas Bíblias em português). Além disso, alerta para diferenciar passagens como Ml 1.6–14 (ofertas defeituosas) de Ml 3.10–11 (dízimos).'
      ],
      pontosChave: [
        'Maleachy = "meu mensageiro".',
        'Cronologia: 537 → 516 → 457 → 444 → 433–425 a.C.',
        'Massa = peso / sentença profética.',
        '3 capítulos no hebraico = 4 capítulos no português.'
      ],
      refs: ['Ml 1.1', 'Ml 1.6–14', 'Ml 3.1', 'Ml 3.10–11', 'Ml 4.2']
    },
    {
      id: 'L4',
      numero: '04',
      livro: 'Malaquias',
      referencia: 'Ml 1–4; Rm 12.1',
      titulo: 'A Verdadeira Adoração em Malaquias e no NT',
      resumo: 'Comparação entre os seis princípios do culto no Antigo Testamento e as quatro marcas da verdadeira adoração em Malaquias, ligando ao culto racional, à integridade familiar e ao temor do Senhor.',
      destaque: '“Rogo-vos, pois, irmãos, pela compaixão de Deus, que apresenteis os vossos corpos em sacrifício vivo, santo e agradável a Deus, que é o vosso culto racional.” (Rm 12.1)',
      hebraico: { termo: 'Sol da Justiça / Porneia', glifo: 'שֶׁמֶשׁ צְדָקָה · πορνεία', significado: 'Sol da Justiça (Ml 4.2) = Cristo com cura sob suas asas; Porneia (gr.) = imoralidade sexual.' },
      alerta: 'Atenção a referências trocadas: o correto para “fazer tudo em nome do Senhor” é Cl 3.17 (não Fp 3.17); em comparações de culto/reverência, conferir At 10.25 vs At 10.45.',
      blocos: [
        'Duas verdades centrais sobre adoração: Deus busca adoradores que o honrem de coração (não meros rituais mecânicos) e a verdadeira adoração exige coerência entre o altar e a vida diária.',
        'Os seis princípios da adoração no Antigo Testamento: 1) Direcionada exclusivamente a Deus (teocêntrica); 2) Baseada na revelação bíblica; 3) Com reverência e santidade; 4) Por meio do sacrifício prescrito (apontando para Cristo — cristocêntrica); 5) Com o melhor de si (primícias, sem defeito); 6) Expressa em obediência prática.',
        'As quatro características em Malaquias: 1) Adoração reverente (honra ao Pai e ao Senhor — Ml 1.6); 2) Adoração íntegra/pura (sem ofertas mancas, cegas ou doentes — Ml 1.8,14); 3) Adoração fiel nas alianças (casamento e justiça social — Ml 2.10–16); 4) Adoração generosa e obediente (dízimos e ofertas no alfoli — Ml 3.8–10).',
        'O problema das ofertas defeituosas (Ml 1.6–14): Oferecer a Deus o que não se daria nem ao governador revelava desprezo ao nome do Senhor. O altar recusa "restos" e exige o melhor.',
        'Família e santidade (Ml 2.10–16): A infidelidade conjugal (porneia é lembrada no NT para imoralidade sexual) e o trato desleal com o próximo feriam a aliança e impediam que Deus aceitasse a oferta.',
        'O dia do Senhor e o Sol da Justiça (Ml 4.1–6): Enquanto os soberbos serão julgados como palha, para os que temem o nome do Senhor nascerá o "Sol da Justiça", trazendo cura sob suas asas. João Batista cumpre a figura de Elias que prepara o caminho (Ml 3.1; 4.5).',
        'Ponte com o Novo Testamento: Em Romanos 12.1, Paulo resume a essência de Levítico e Malaquias como "culto racional" — oferecer o próprio corpo como sacrifício vivo, santo e agradável a Deus (e fazer tudo em nome do Senhor, Cl 3.17).'
      ],
      pontosChave: [
        'Teocêntrica + Cristocêntrica + Culto racional (Rm 12.1).',
        '6 princípios do AT × 4 marcas em Malaquias.',
        'Conferir pegadinhas de referência: Cl 3.17 (não Fp 3.17) e At 10.25 (não At 10.45).',
        'Sol da Justiça (Ml 4.2) aponta para Jesus Cristo.'
      ],
      refs: ['Ml 1.6–14', 'Ml 2.10–16', 'Ml 3.10–11', 'Ml 4.2', 'Rm 12.1', 'Cl 3.17']
    }
  ];

  const KEY_NUMBERS = [
    { val: '56×', lbl: '“Disse o Senhor a Moisés” em Levítico' },
    { val: '73×', lbl: 'Palavra “santo” e derivadas em Levítico' },
    { val: '~40×', lbl: 'Citações / alusões a Levítico no NT' },
    { val: '1440 a.C.', lbl: 'Datação clássica de Levítico (apostila)' },
    { val: '3 filhos', lbl: 'Levi: Gérson, Coate e Merari' },
    { val: '5 ofertas', lbl: 'Holocausto, Manjares, Pacífica, Pecado, Culpa' },
    { val: '6 disputas', lbl: 'Diálogos/estruturas de Malaquias' },
    { val: '3 cap. (heb.)', lbl: 'Malaquias no hebraico (= 4 em PT)' },
    { val: '400 anos', lbl: 'Silêncio profético após Malaquias' },
    { val: '537 / 516', lbl: 'Retorno (Ciro) / Templo reconstruído (a.C.)' },
    { val: '457 / 444', lbl: 'Esdras / Muros de Neemias (a.C.)' },
    { val: '433–425', lbl: 'Ministério de Malaquias (a.C.) · ref. 432' }
  ];

  const ALTAR_PLACES = [
    {
      id: 'santo-dos-santos',
      nome: 'Santo dos Santos & Arca',
      badge: 'Lv 16 • Hb 9–10',
      desc: 'Local mais sagrado do Tabernáculo, separado pelo véu. Apenas o sumo sacerdote entrava uma vez por ano no Dia da Expiação (Yom Kippur) levando sangue pelo pecado.',
      cristo: 'Quando Jesus entregou a si mesmo uma vez por todas, o véu se rasgou e abriu o novo e vivo caminho ao Santo dos Santos (Hb 10.1–10, 19).'
    },
    {
      id: 'altar-incenso',
      nome: 'Altar do Incenso (Lugar Santo)',
      badge: 'Adoração e Oração',
      desc: 'Situado no Lugar Santo, diante do véu. Representava a adoração contínua, a intercessão e o aroma agradável que sobe a Deus.',
      cristo: 'Relaciona-se ao incenso da oferta de manjares (Lv 2): oração e adoração agradável de Cristo e do adorador íntegro.'
    },
    {
      id: 'altar-holocausto',
      nome: 'Altar de Bronze dos Sacrifícios',
      badge: 'Lv 1–5 • Pátio Exterior',
      desc: 'Centro das cinco ofertas levíticas: Holocausto (Lv 1), Manjares (Lv 2), Pacífica (Lv 3), Pelo Pecado (Lv 4) e Pela Culpa (Lv 5). Ensinava aproximação reverente a um Deus santo.',
      cristo: 'Prefigura a cruz: o sacrifício perfeito que reconcilia, purifica e estabelece paz com Deus (Ef 5.2; Hb 9.14).'
    },
    {
      id: 'fora-arraial',
      nome: 'Fora do Arraial (Expiação)',
      badge: 'Lv 4 • Hb 13.11–12',
      desc: 'Parte dos animais da oferta pelo pecado era queimada fora do acampamento, marcando separação, juízo e remoção da culpa do povo.',
      cristo: 'Cumpre-se no Gólgota: Jesus sofreu fora da porta para santificar o povo pelo seu próprio sangue (Hb 13.11–12).'
    }
  ];

  const OFFERINGS_TABLE = [
    { oferta: 'Holocausto (Lv 1)', hebraico: 'Olah (“aquilo que sobe”)', significado: 'Consagração total; animal inteiramente queimado em aroma agradável.', cristo: 'Entrega total e voluntária de Cristo ao Pai (Ef 5.2; Hb 9.14).' },
    { oferta: 'Manjares (Lv 2)', hebraico: 'Oferta vegetal', significado: 'Gratidão e serviço; sem sangue (flor de farinha, azeite, incenso e sal).', cristo: 'Pureza e humanidade perfeita de Cristo (sem fermento nem mel).' },
    { oferta: 'Pacífica (Lv 3)', hebraico: 'Shelami / Shalom (“paz”)', significado: 'Comunhão e paz entre Deus e o adorador; parte compartilhada em refeição.', cristo: 'Cristo, a nossa paz (Ef 2.14; Cl 1.20).' },
    { oferta: 'Pelo Pecado (Lv 4)', hebraico: 'Purificação / Expiação', significado: 'Pecados cometidos por ignorância ou erro; exige purificação.', cristo: 'Cristo que levou sobre si nossos pecados (2 Co 5.21).' },
    { oferta: 'Pela Culpa (Lv 5)', hebraico: 'Reparação / Restituição', significado: 'Dano, falta e dívida; enfatiza restituição e reparação.', cristo: 'Cristo quitou nossa dívida integralmente (Is 53).' }
  ];

  const TYPOLOGY_CARDS = [
    { titulo: 'Holocausto (Olah — Lv 1)', ref: 'Ef 5.2 • Hb 9.14', texto: '“Aquilo que sobe”: inteiramente queimado como oferta de aroma agradável. Tipifica a entrega total e voluntária de Cristo ao Pai.' },
    { titulo: 'Oferta Pacífica (Shelami / Shalom — Lv 3)', ref: 'Ef 2.14 • Cl 1.20', texto: 'Celebrava paz e comunhão entre Deus e o adorador em refeição compartilhada. Aponta para Cristo, a nossa paz.' },
    { titulo: 'Pecado (Lv 4) & Culpa (Lv 5)', ref: '2 Co 5.21 • Is 53', texto: 'Expiação de erros por ignorância (Lv 4) e reparação/restituição por danos (Lv 5). Apontam para Cristo pagando a dívida do pecado.' },
    { titulo: 'Novilho (Força e Serviço)', ref: 'Lv 1–5', texto: 'Animal de maior porte ligado à força e ao trabalho incansável. Tipifica Cristo como o Servo perfeito.' },
    { titulo: 'Ovelha / Cordeiro (Mansidão)', ref: 'Lv 1–5', texto: 'Símbolo de mansidão, inocência e submissão sem murmurar. Prefigura Jesus, o Cordeiro de Deus.' },
    { titulo: 'Bode (Substituição) & Aves (Acesso)', ref: 'Lv 1–5; Lv 5.7', texto: 'O bode tipifica substituição (pecado carregado). As aves (pombinhas/rolas) garantiam acesso aos pobres — Cristo que se fez pobre por nós.' }
  ];

  const MANJARES_ELEMENTS = [
    { elem: 'Flor de farinha (trigo)', tipo: 'Presente', desc: 'Pureza e humanidade perfeita de Cristo.' },
    { elem: 'Fogo', tipo: 'Presente', desc: 'Juízo e provação sobre o altar.' },
    { elem: 'Incenso', tipo: 'Presente', desc: 'Oração e adoração agradável a Deus.' },
    { elem: 'Azeite', tipo: 'Presente', desc: 'Ação e unção do Espírito Santo.' },
    { elem: 'Sal', tipo: 'Presente', desc: 'Aliança incorruptível e permanente.' },
    { elem: 'Fermento & Mel', tipo: 'PROIBIDOS', desc: 'Fermento = pecado/corrupção; mel = doçura natural transitória.' }
  ];

  const WORSHIP_COMPARE = {
    principiosAT: [
      '1. Direcionada exclusivamente a Deus (teocêntrica).',
      '2. Baseada na revelação bíblica (não inventada pelo homem).',
      '3. Com reverência e santidade.',
      '4. Por meio do sacrifício prescrito (cristocêntrica).',
      '5. Com o melhor de si (primícias, sem defeito).',
      '6. Expressa em obediência prática e coerência diária.'
    ],
    marcasMalaquias: [
      '1. Reverente — honra ao Pai e ao Senhor (Ml 1.6).',
      '2. Íntegra / pura — sem ofertas mancas, cegas ou doentes (Ml 1.8, 14).',
      '3. Fiel nas alianças — casamento íntegro e justiça social (Ml 2.10–16).',
      '4. Generosa e obediente — dízimos e ofertas no alfoli (Ml 3.8–10).'
    ],
    duasVerdades: [
      'Deus busca adoradores que o honrem de coração, e não meros rituais mecânicos.',
      'A verdadeira adoração exige coerência entre o altar e a vida diária (“culto racional”, Rm 12.1).'
    ]
  };

  const TIMELINE = [
    { livro: 'lv', ano: 'c. 1440 a.C.', titulo: 'Escrita de Levítico (Monte Sinai)', desc: 'Contexto pós-Êxodo; continua imediatamente Êxodo 40 após a glória do Senhor encher o Tabernáculo.', nota: 'Datação clássica adotada pela apostila oficial.' },
    { livro: 'lv', ano: 'Lv 1–27', titulo: 'Consagração, Ofertas & Código de Santidade', desc: 'Caps. 1–7 (ofertas), 8–10 (sacerdotes e Nadabe/Abiú), 11–16 (pureza e Dia da Expiação), 17–27 (santidade e festas).', nota: '56× “Disse o Senhor a Moisés” e 73× “santo”.' },
    { livro: 'ml', ano: '537 a.C.', titulo: 'Decreto de Ciro e retorno do exílio', desc: 'Judeus iniciam o retorno da Babilônia para reconstruir Jerusalém e o culto.', nota: 'Marco inicial do período pós-exílico.' },
    { livro: 'ml', ano: '516 a.C.', titulo: 'Reconstrução do Templo', desc: 'Obra concluída sob liderança de Zorobabel com incentivo dos profetas Ageu e Zacarias.', nota: 'Templo pronto, mas fé posteriormente esfriada.' },
    { livro: 'ml', ano: '457 a.C.', titulo: 'Reforma e ensino com Esdras', desc: 'Chegada de Esdras fortalecendo a instrução da Lei no pós-exílio.', nota: 'Etapa prévia à reconstrução dos muros.' },
    { livro: 'ml', ano: '444 a.C.', titulo: 'Neemias reconstrói os muros', desc: 'Muros de Jerusalém restaurados, consolidando a vida civil e religiosa.', nota: 'Relação direta com Ne 13.' },
    { livro: 'ml', ano: '433–425 a.C.', titulo: 'Ministério profético de Malaquias', desc: 'Último profeta do AT (“selo dos profetas”) confronta cinismo, ofertas defeituosas, infidelidade conjugal e dízimos.', nota: 'A apostila também menciona 432 a.C. ao referir-se ao período de Neemias.' },
    { livro: 'ml', ano: '~400 anos', titulo: 'Período interbíblico de silêncio profético', desc: 'Espera messiânica até o precursor João Batista (figura de Elias — Ml 3.1; 4.5) e a vinda de Cristo, o Sol da Justiça.', nota: 'No hebraico Malaquias fecha com 3 capítulos (3.19–24 = 4.1–6).' }
  ];

  const GLOSSARY = [
    { termo: 'Wayyiqra', glifo: 'וַיִּקְרָא', idioma: 'Hebraico', def: '“E chamou” — nome hebraico de Levítico (primeiras palavras de Lv 1.1).' },
    { termo: 'Leuitikón (Levítico)', glifo: 'Λευιτικόν', idioma: 'Grego', def: '“Referente aos levitas” — título dado pela Septuaginta grega (LXX).' },
    { termo: 'Olah', glifo: 'עֹלָה', idioma: 'Hebraico', def: '“Aquilo que sobe” — holocausto (Lv 1), consagração total ao Senhor.' },
    { termo: 'Shelami / Shalom', glifo: 'שְׁלָמִים', idioma: 'Hebraico', def: '“Paz / comunhão” — oferta pacífica (Lv 3), celebrada com refeição.' },
    { termo: 'Malakhyah / Maleachy', glifo: 'מַלְאָכִי', idioma: 'Hebraico', def: '“Meu mensageiro” — nome do profeta Malaquias (Ml 3.1).' },
    { termo: 'Massa', glifo: 'מַשָּׂא', idioma: 'Hebraico', def: '“Sentença” ou “peso” profético (abertura de Malaquias, Ml 1.1).' },
    { termo: 'Porneia', glifo: 'πορνεία', idioma: 'Grego', def: 'Imoralidade sexual; lembrada no contexto de santidade familiar e conjugal (Ml 2.10–16).' },
    { termo: 'Sol da Justiça', glifo: 'שֶׁמֶשׁ צְדָקָה', idioma: 'Hebraico', def: 'Título messiânico em Ml 4.2 trazendo cura sob suas asas aos que temem o Senhor.' },
    { termo: 'Culto racional', glifo: 'λογικὴ λατρεία', idioma: 'Grego', def: 'Expressão de Rm 12.1: oferecer o próprio corpo como sacrifício vivo, santo e agradável.' },
    { termo: 'Teocêntrica', glifo: '', idioma: 'Teologia', def: 'Adoração direcionada exclusivamente a Deus como centro supremo.' },
    { termo: 'Cristocêntrica', glifo: '', idioma: 'Teologia', def: 'Que aponta para Cristo e se cumpre na pessoa e obra de Jesus.' },
    { termo: 'Tipologia', glifo: '', idioma: 'Teologia', def: 'Estudo das figuras, rituais e objetos do AT que apontam para realidades cumpridas no NT.' },
    { termo: 'Ultracircunstancial', glifo: '', idioma: 'Teologia', def: 'Fidelidade e adoração que não dependem de circunstâncias favoráveis ou humor.' },
    { termo: 'Anátema', glifo: '', idioma: 'Teologia', def: 'Maldição / juízo solene associado à desobediência persistente e profanação do sagrado.' }
  ];

  const AUTHORS = [
    { autor: 'Champlin', ano: '2001', licao: 'L1–L4', tema: 'Enciclopédia / comentário bíblico de apoio.' },
    { autor: 'Elissen', ano: '1984 / 1993', licao: 'L1–L3', tema: 'Conhecendo melhor o Antigo Testamento / panorama.' },
    { autor: 'Comentário Beacon', ano: '2006', licao: 'L1–L4', tema: 'Exposição bíblica dos livros.' },
    { autor: 'Paul Hoff', ano: '1995', licao: 'L1–L3', tema: 'O Pentateuco e os Profetas Menores.' },
    { autor: 'Comentário Moody', ano: 's/d', licao: 'L1–L4', tema: 'Notas introdutórias e contexto histórico.' },
    { autor: 'Henrietta Mears', ano: '1997', licao: 'L1–L2', tema: 'Estudo panorâmico da Bíblia.' },
    { autor: 'Bíblia de Estudo Aplicação Pessoal', ano: '2007', licao: 'L1–L4', tema: 'Aplicações práticas e notas temáticas.' },
    { autor: 'Hernandes Dias Lopes', ano: '2026', licao: 'L3–L4', tema: 'Comentário e exposição de Malaquias.' },
    { autor: 'F. F. Bruce ⚠️', ano: '2010 (p. 2026!)', licao: 'L1–L4', tema: 'Atenção à gralha editorial na referência de página “p. 2026” citada na apostila!' }
  ];

  const ALERTS = [
    { titulo: 'Capa: “Levíticos” vs “Levítico”', gravidade: 'Editorial', texto: 'A forma correta do nome do livro em português é no singular: Levítico (do grego Leuitikón). Não confundir com eventual plural na capa.' },
    { titulo: 'Origem do título (hebraico × grego)', gravidade: 'Conceito', texto: 'No hebraico é Wayyiqra (“e chamou”). A palavra “Levítico” vem da Septuaginta grega (LXX), e depois passou pela Vulgata.' },
    { titulo: 'Oferta pelo Pecado (Lv 4) × Pela Culpa (Lv 5)', gravidade: 'Alta', texto: 'Pelo pecado (Lv 4) trata de purificação/expiação de pecados por ignorância. Pela culpa (Lv 5) enfatiza reparação, dívida e restituição.' },
    { titulo: 'Aves em Lv 5.7 (acesso aos pobres)', gravidade: 'Alta', texto: 'Não confundir o carneiro exigido em Lv 5.14–19 com a permissão misericordiosa de aves (pombinhas/rolas) em Lv 5.7 para quem não tinha recursos.' },
    { titulo: 'Capítulos de Malaquias (3 × 4)', gravidade: 'Alta', texto: 'No texto hebraico Malaquias possui 3 capítulos: Ml 3.19–24 corresponde a Ml 4.1–6 nas Bíblias em português.' },
    { titulo: 'Datas de Neemias e Malaquias', gravidade: 'Média', texto: 'A cronologia apresenta 433–425 a.C. para Malaquias, mas a apostila também menciona 432 a.C. ao referir-se ao período de Neemias (Ne 13).' },
    { titulo: 'Ml 1.6–14 × Ml 3.10–11', gravidade: 'Alta', texto: 'Não misturar: Ml 1.6–14 denuncia ofertas defeituosas (mancas/cegas/doentes); Ml 3.8–11 trata dos dízimos e ofertas no alfoli.' },
    { titulo: 'Referências trocadas: Cl 3.17 × Fp 3.17', gravidade: 'Pegadinha', texto: '“Fazei tudo em nome do Senhor Jesus” está em Colossenses 3.17 (Cl 3.17), e não em Filipenses 3.17.' },
    { titulo: 'Referências trocadas: At 10.25 × At 10.45', gravidade: 'Pegadinha', texto: 'Cornélio prostrando-se diante de Pedro é em Atos 10.25 (não confundir com At 10.45).' },
    { titulo: 'Gralha editorial: Bruce, 2010, p. 2026', gravidade: 'Editorial', texto: 'O número “2026” aparece como página por erro de digitação/ano na referência bibliográfica.' }
  ];

  const BIBLICAL_REFS = {
    'Lv 1.1': 'Continua diretamente Êxodo 40: “E chamou o Senhor a Moisés, e falou com ele da tenda da congregação…” — origem de Wayyiqra.',
    'Lv 2': 'Oferta de manjares: vegetal, sem sangue. Flor de farinha de trigo, azeite, incenso, fogo e sal; proibidos fermento e mel.',
    'Lv 19.2': 'Chamado central à santidade: “Sereis santos, porque eu, o Senhor, vosso Deus, sou santo.”',
    'Êx 40': 'Conclusão de Êxodo: a glória do Senhor enche o Tabernáculo; Levítico 1.1 dá sequência direta.',
    'Hb 9.14': 'Cristo se ofereceu a si mesmo imaculado a Deus pelo Espírito eterno — cumprimento perfeito do Holocausto (Olah).',
    'Hb 9.22': 'Princípio da expiação: sem derramamento de sangue não há remissão (apontando para a cruz).',
    'Ef 5.2': 'Cristo nos amou e se entregou a si mesmo como oferta e sacrifício a Deus, em cheiro suave.',
    'Ef 2.14': 'Cristo é a nossa paz — cumprimento da Oferta Pacífica (shelami / shalom).',
    '2 Co 5.21': 'Aquele que não conheceu pecado Deus o fez pecado por nós — cumprimento da oferta pelo pecado.',
    'Ml 1.1': 'Abertura profética em forma de sentença/peso (massa) dirigida a Israel por intermédio de Malaquias.',
    'Ml 1.6–14': 'Denúncia das ofertas defeituosas (cegas, coxas, doentes) que desonravam o nome do Senhor.',
    'Ml 2.10–16': 'Confronto à infidelidade conjugal e deslealdade nas alianças que impediam a aceitação das ofertas.',
    'Ml 3.1': '“Eis que eu envio o meu mensageiro…” — significado de Malaquias e preparo para o Messias.',
    'Ml 3.10–11': 'Exortação à fidelidade nos dízimos e ofertas na casa do tesouro (alfoli).',
    'Ml 4.2': 'Para os que temem o nome do Senhor nascerá o “Sol da Justiça”, trazendo salvação/cura sob suas asas.',
    'Rm 12.1': 'Culto racional: apresentar os corpos em sacrifício vivo, santo e agradável a Deus.',
    'Cl 3.17': 'Fazer tudo em nome do Senhor Jesus, dando graças a Deus Pai por ele (não confundir com Fp 3.17).'
  };

  window.ALTAR_DADOS = {
    LESSONS, KEY_NUMBERS, ALTAR_PLACES, OFFERINGS_TABLE,
    TYPOLOGY_CARDS, MANJARES_ELEMENTS, WORSHIP_COMPARE,
    TIMELINE, GLOSSARY, AUTHORS, ALERTS, BIBLICAL_REFS
  };
})();
