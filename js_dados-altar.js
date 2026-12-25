/* Arena do Altar v1.3 — Dados editoriais 100% alinhados à apostila oficial (Lições 01–04)
 * Fonte: Manual do Vestibular Bíblico — 25º Congresso de Adolescentes IEADPE · COUADEPE
 * Inclui marcação explícita de alertas da apostila e conferências "Fora da apostila".
 */
(function () {
  'use strict';

  const LESSONS = [
    {
      id: 'L1',
      numero: '01',
      livro: 'Levítico',
      referencia: 'Lv 27.28-34',
      titulo: 'Levítico, adoração e serviço ao Senhor',
      resumo: 'Reflexão: “A verdadeira adoração a Deus é evidenciada mediante o serviço voluntário, santo e amoroso ao Reino.” Estuda nome (Wayyiqra / Levítico), autoria mosaica, data, relação com o Pentateuco e NT, cinco sacrifícios, santidade e vocação sacerdotal.',
      destaque: '“A verdadeira adoração a Deus é evidenciada mediante o serviço voluntário, santo e amoroso ao Reino.” (Reflexão da Lição 01)',
      hebraico: {
        termo: 'Wayyiqra',
        glifo: 'וַיִּקְרָא',
        significado: '“E chamou […]” (Lv 1.1). Na apostila: o título “Levítico” (“relativo aos levitas”) veio da Vulgata Latina, que o tomou da Septuaginta.'
      },
      alerta: 'Capa vs. miolo: a introdução geral grafa “Levíticos” (plural), mas a lição usa “Levítico” (singular). Os objetivos citam canonicidade e gênero literário, mas o texto não desenvolve nenhum dos dois. Fora da apostila: o AT da Vulgata foi traduzido principalmente do hebraico, e em Lc 10.27 quem cita Lv 19.18 é um doutor da lei.',
      blocos: [
        'Cabeçalho e objetivos (Lv 27.28-34): Os três objetivos da lição são apontar canonicidade, gênero literário, autoria e data de Levítico; explicar a razão do livro; e compreender que Levítico era o manual do sacerdote. (Atenção: o texto da apostila não desenvolve canonicidade nem gênero literário.)',
        '1.1 Nome: Terceiro livro do Pentateuco. Em hebraico chama-se Wayyiqra, sua palavra inicial: “E chamou […]” (Lv 1.1), seguindo o costume judeu (Gn 1.1; Êx 1.1). Segundo a apostila, “Levítico” (“relativo aos levitas”) veio da Vulgata Latina (tradução do grego para o latim), que o tomou da Septuaginta (AT para o grego), pelo sistema de adoração e conduta levítica (Champlin, 2001, p. 477).',
        '1.2 Autoria (Moisés): O próprio livro confirma a autoria mosaica ao repetir 56 vezes a expressão “Disse o Senhor a Moisés” (Lv 16.2; 21.1; Dt 1.1). O AT atribui os 5 primeiros livros a Moisés (Js 1.7,8; 23.6; 1Rs 2.3; 2Rs 14.6; Ed 3.2; 6.18; Ne 8.1; Dn 9.11-13). Jesus mandou o leproso curado ao sacerdote (Mt 8.1-4; Lv 14.3,10) e o NT os chama de “a lei de Moisés” (At 13.39; 15.5; Hb 10.28).',
        '1.3 Data e assunto: 3º livro do AT, escrito por volta de 1440 a.C. (Elissen, 1984, p. 25). Apresenta o plano de Deus para ensinar o povo a aproximar-se dEle em santidade, destacando o ofício sacerdotal — o “sacerdócio levítico” citado em Hb 7.11 (Moody, sd).',
        '1.4 Relação com o Pentateuco (Beacon, 2006, p. 254): Gênesis relata o chamado de Abraão e a escolha de sua família para a aliança; Êxodo descreve a libertação do Egito, a aliança no Sinai, as leis, o Tabernáculo e o culto; Levítico funciona como manual para os sacerdotes e o povo, orientando uma adoração eficaz e aceitável.',
        '1.5 Cumprimento no NT: Citado cerca de 40 vezes no NT. Era o primeiro livro estudado pelas crianças judias e costuma ser um dos últimos que os cristãos estudam. É indispensável para entender Hebreus — considerado por alguns um “comentário de Levítico no NT” (Champlin, 2001, p. 479).',
        '1.6 Importância: Jesus citou Lv 19.18 (amar o próximo) como o 2º mandamento que resume a Lei (Mc 12.31; Lc 10.27 — obs. fora da apostila: em Lc 10.27 quem fala é um doutor da lei). Paulo também o citou (Rm 13.9; Gl 5.14) e Pedro remeteu a Levítico ao ensinar santidade (Lv 11.44; 20.26; 1Pe 1.16). O capítulo 19 é chamado de “Sermão do Monte” do AT (Elissen, 1993, p. 41).',
        '2.1 O livro dos sacrifícios (5 principais): Holocausto (Lv 1) — expiação pelos pecados em geral / devoção a Deus; Oferta de manjares (Lv 2) — honra e respeito / reconhecimento de que pertencemos a Deus; Sacrifício pacífico (Lv 3) — agradecimento / paz e comunhão com Deus; Oferta pelo pecado (Lv 4) — expiar pecado sem intenção (ignorância, negligência ou imprudência) / restaurava comunhão e evidenciava a gravidade do pecado; Oferta pela culpa (Lv 5) — expiar pecados contra Deus e contra pessoas / assegurava compensação às partes prejudicadas.',
        '2.2–2.3 Santidade e vocação sacerdotal: A palavra “santo” ocorre 73 vezes (tabernáculo e móveis, sacerdotes, vestes, ofertas e festas; Lv 8.10-13; 16.4,32; 22.12; 23.2,4; 20.26). Só o sangue aspergido sobre o altar expia a culpa (Lv 17.11), revelando santidade e graça (Hoff, 1995, p. 77). Os três filhos de Levi foram Gérson, Coate e Merari (Nm 26.57): levitas não sacerdotes cuidavam de limpeza, organização e arrumação (1Cr 15.2); Arão e seus filhos foram separados para o sacerdócio (Êx 28.1-3; Lv 8-10; Dt 18.5,7).'
      ],
      pontosChave: [
        'Texto base: Lv 27.28-34.',
        '56× “Disse o Senhor a Moisés” • 73× “santo” • ≈40 citações no NT • 1440 a.C.',
        'Hebreus = “comentário de Levítico no NT”; Lv 19 = “Sermão do Monte” do AT.',
        'Três filhos de Levi: Gérson, Coate e Merari (Arão e filhos = sacerdócio).'
      ],
      refs: ['Lv 27.28-34', 'Lv 1.1', 'Lv 19.18', 'Lv 17.11', 'Hb 7.11', '1Pe 1.16']
    },
    {
      id: 'L2',
      numero: '02',
      livro: 'Levítico',
      referencia: 'Lv 9.15.24',
      titulo: 'A beleza e a glória do culto levítico',
      resumo: 'Reflexão: “Deus não se agrada de um culto que se impõe pelo ritualismo.” Apresenta os 6 princípios da adoração no Antigo Testamento e a tipologia das cinco ofertas levíticas com a pessoa e a obra de Jesus Cristo.',
      destaque: '“Deus não se agrada de um culto que se impõe pelo ritualismo.” (Reflexão da Lição 02)',
      hebraico: {
        termo: 'Olah / Shelami',
        glifo: 'עֹלָה · שְׁלָמִים',
        significado: 'Olah = “fazer subir” (holocausto); shelami = traduzido por “pacífico”, ligado ao verbo shalom (“ser completo, estar em paz, fazer paz”).'
      },
      alerta: 'Atenção à apostila: texto base grafado “Lv 9.15.24” (parece faltar hífen); na lista inicial troca “restituição” (Lv 4) e “substituição” (Lv 5) em relação ao item 2.4 e à L01; o item 1.6 diz “respeitada” mas fala de adoração coletiva; o item 2.5 (“oferta de animais”) usa Lv 5.14-19 mas descreve novilho e aves (aves aparecem em Lv 5.7). Fora da apostila: Am 4.15 não existe (Amós 4 vai ao v. 13) e “Jo 1.1-32” deve ser Jo 1.32.',
      blocos: [
        'Cabeçalho e objetivos (Lv 9.15.24): Mostrar como era o culto no AT; elencar os elementos do culto levítico; e explicar suas finalidades. A adoração não envolvia apenas animais, mas também alimentos e incenso.',
        'Princípio 1 (1.1) — Verdadeira: Com sinceridade, do fundo do coração, como Abel por sua fé — não apenas atos religiosos como Caim. Profetas condenaram o formalismo (1Sm 15.22; Is 1.10-17; 58; Ml 1.7,8; Am 5.24-27).',
        'Princípio 2 (1.2) — Exclusiva a Deus: “Não terás outros deuses diante de mim” (Êx 20.3). Idolatria é pôr qualquer coisa no lugar de Deus ou ao lado dele (Êx 20.4-6; 1Rs 13.1; 14.7;18; Am 4.15; Os 8.1; Mq 5.13).',
        'Princípio 3 (1.3) — Sacrificial: O sacerdote mediava a aproximação (Lv 1-6). O ápice era o Dia da Expiação (Lv 16): o sumo sacerdote entrava no Santo dos Santos, sacrificava primeiro por si mesmo e depois, junto ao propiciatório (tampa da Arca), pela nação. Sem o sangue do holocausto ninguém chegaria ao altar do incenso (Hb 10.22).',
        'Princípios 4, 5 e 6 (1.4–1.6) — Reverente, alegre e respeitada (coletiva): Reverência (Moisés tirou as sandálias, Êx 3.1-5; Sinai, Êx 19.16-25; Ec 5.1-20); Alegria (canto e instrumentos dos levitas, 2Sm 6; Sl 100; 150; 1Cr 15.16); Respeitada/coletiva (“santas convocações”, Lv 23 — adoração individual não substituía a coletiva).',
        'Tipologia — “Evangelho do AT”: As 5 ofertas são holocausto (Lv 1.1-17), manjares ou oblação (Lv 2.1-16), pacífica ou da paz (Lv 3.1-17), pelo pecado ou “de restituição” (Lv 4.1-35) e pela culpa ou “de substituição” (Lv 5.14-19).',
        'Holocausto (2.1 — Lv 1.3-5) e Manjares (2.2 — Lv 2.1-16; 6.14,23): Olah (“fazer subir”) era queimado por inteiro, voluntário, com animais “fisicamente perfeitos” (Lv 22.18-20-25). Em Manjares (sofrimento perfeito): trigo esmagado = sofrimento na cruz; fogo = provação até a morte (Mt 27.45,46; Hb 2.18); incenso = fragrância da vida dele diante de Deus; ausência de fermento = compromisso com a verdade (Jo 14.6); azeite = unção do Espírito Santo (Jo 1.1-32; 6.27); sal = santidade de Deus que impede o fermento e aliança eterna e incorruptível.',
        'Pacífica (2.3), Pelo Pecado (2.4) e “Oferta de Animais” (2.5): Pacífica (shelami / shalom, Lv 3.1-17) = paz de Cristo (Cl 1.20; Ef 2.14,17). Pelo pecado (Lv 4.1-35) = substituição de Cristo, “feito pecado pelo pecador”, queima fora do arraial (morte fora da cidade). “Oferta de animais” (Lv 5.14-19 na apostila) = obediência perfeita: novilho = servo paciente e sofredor (Hb 12.2,3; Is 53.1-7); aves = inocência e pobreza (Lv 5.7; 12.8; Lc 9.58; 2Co 8.9).'
      ],
      pontosChave: [
        'Texto base: Lv 9.15.24 (grafia da apostila).',
        '6 princípios do AT: verdadeira, exclusiva, sacrificial, reverente, alegre e respeitada (coletiva).',
        'Levítico = “Evangelho do AT” (não confundir com Hebreus = “comentário de Levítico”).',
        'Manjares: trigo, fogo, incenso, sem fermento, azeite e sal (a apostila não menciona o mel).'
      ],
      refs: ['Lv 9.15.24', 'Lv 16', 'Lv 23', 'Lv 2', 'Hb 10.22', 'Ef 2.14']
    },
    {
      id: 'L3',
      numero: '03',
      livro: 'Malaquias',
      referencia: 'Ml 1.1; 2.10-16',
      titulo: 'Malaquias: a sacralidade da família',
      resumo: 'Reflexão: “É da vontade expressa de Deus que levemos a sério o nosso relacionamento com Ele, com a família e com a sociedade.” Contexto pós-exílico, nome e estrutura do livro, culto, matrimônio e dízimos/ofertas.',
      destaque: '“É da vontade expressa de Deus que levemos a sério o nosso relacionamento com Ele, com a família e com a sociedade.” (Reflexão da Lição 03)',
      hebraico: {
        termo: 'Malakhyah / Massa',
        glifo: 'מַלְאָכִי · מַשָּׂא',
        significado: 'Malakhyah = “anjo” ou “mensageiro de Jeová”; Maleachy (forma abreviada) = “meu mensageiro”. Massa = “peso, sentença pesada, oráculo, pronunciamento, profecia”.'
      },
      alerta: 'Datas de Neemias: o item 2.1 diz que ele voltou à Pérsia em 432 a.C. (Ne 5.14), mas o item 1.3 data sua ausência de 433 a 425 a.C. Também note: o texto base inclui Ml 2.10-16, mas a lição não o explica versículo por versículo (leia na Bíblia ARC).',
      blocos: [
        'Cabeçalho e introdução (Ml 1.1; 2.10-16): No exílio na Babilônia, a idolatria de Judá foi definitivamente erradicada. A questão agora era o relacionamento com Deus e com a família, exigindo piedade e temor.',
        '1.1 Nome e tradição: Malakhyah (“anjo” ou “mensageiro de Jeová”); forma abreviada Maleachy (“meu mensageiro”). Entendido como nome próprio (Soares, 2003, p. 220). O livro não informa pais, cidade natal nem época (Ml 1.1). Segundo a tradição, integrava a “Grande Sinagoga” e era um levita nascido em Sufa de Zebulom (Moody, sd, p. 26).',
        '1.2 Livro e estrutura: Encerra o AT e os profetas menores. Organiza-se em 6 partes — cada uma com afirmação e pergunta (“vós dizeis” ou “perguntais”: Ml 1.2,6; 2.14,17; 3.7,13). Denúncias contra sacerdotes (Ml 1.12,13) vão até Ml 2.9; social: casamentos mistos e divórcios; espiritual: dízimos e ofertas (Ml 3.7-11). Cap. 4: “Sol da Justiça” (Ml 4.2) e Elias/João Batista (Ml 3.1; 4.5,6; Mc 1.2; Mt 11.10,14; 17.11). “Amei a Jacó e aborreci Esaú” (Ml 1.2,3) reaparece em Rm 9.13.',
        '1.3–2.2 Época e contexto político/social: Pelo menos um século após o retorno (Mears, 1997, p. 295). Não menciona muros, construção do Templo, Esdras ou Neemias. Cronologia da apostila (Elissen, 2004, p. 344): 537 a.C. (Zorobabel nomeado governador da Judeia); 516 a.C. (Templo reconstruído); 457 a.C. (Esdras restaura o culto); 444 a.C. (muros reerguidos; Neemias governa); Artaxerxes I Longímano reinou de 465 a 425 a.C. — ausência de Neemias no “ano trinta e dois” (Ne 13.6,7): c. 433–425 a.C. (em 2.1: volta à Pérsia em 432 a.C.). Sem dízimos, as colheitas fracassaram.',
        '3.1 Estrutura e mensagem: Abre com massa (Ml 1.1; Hc 1.1; Zc 9.1; 12.1). Na Bíblia Hebraica tem 3 capítulos (os 6 versículos do cap. 4 foram deslocados para o fim do cap. 3). Denuncia a formalidade religiosa (como fariseus e escribas em Mt 23.2-7).',
        '3.2 O culto: Pelo sacrifício de Cristo fomos constituídos sacerdotes (1Pe 2.9; Ap 1.6; 5.10). Somos sacerdotes e oferta: corpos em “sacrifício vivo, santo e agradável a Deus, que é o vosso culto racional” (Rm 12.1). Aproximar-se com coração verdadeiro (Hb 10.22).',
        '3.3 O matrimônio: Instituição divina anterior a culturas e nações (Gn 1.27-31; Mc 10.6-9). União indissolúvel: “o que Deus ajuntou não o separe o homem” (Mt 19.6; Gn 2.24). Exceção citada por Jesus: “prostituição”, grego porneia (adultério e outras imoralidades sexuais — Mt 5.32; 19.9). Mesmo assim, perdão e restauração são possíveis e são a preferência de Deus (Ml 2.16).',
        '3.4 Dízimos e ofertas: Jesus recomendou o dízimo (Mt 23.23) e Paulo ensinou o sustento do obreiro (1Co 9.9-14; Lv 6.16,26; Dt 18.1). As 3 promessas aos dizimistas: (a) multiplicação (Ml 3.10); (b) proteção (Ml 3.11); e (c) prosperidade material (Ml 3.12).'
      ],
      pontosChave: [
        'Texto base: Ml 1.1; 2.10-16.',
        'Malakhyah (mensageiro de Jeová) × Maleachy (meu mensageiro).',
        'Cronologia: 537 (Zorobabel) → 516 (Templo) → 457 (Esdras) → 444 (Neemias/muros) → 432 / 433–425 a.C.',
        '3 promessas aos dizimistas: multiplicação (3.10), proteção (3.11), prosperidade material (3.12).'
      ],
      refs: ['Ml 1.1', 'Ml 2.10-16', 'Ml 3.10-12', 'Ml 4.2', 'Rm 12.1', 'Rm 9.13']
    },
    {
      id: 'L4',
      numero: '04',
      livro: 'Malaquias',
      referencia: 'Ml 3.10-11',
      titulo: 'A verdadeira adoração e o cuidado com o sagrado no livro do profeta Malaquias',
      resumo: 'Reflexão: “Devemos adorar a Deus ‘em espírito e em verdade’, a partir de um ‘culto racional’.” Confronta a adoração vazia (3 erros, cansaço espiritual e 2 verdades) e define as 4 características da verdadeira adoração.',
      destaque: '“Devemos adorar a Deus ‘em espírito e em verdade’, a partir de um ‘culto racional’.” (Reflexão da Lição 04)',
      hebraico: {
        termo: 'Anátema / Ultracircunstancial',
        glifo: 'θεοκεντρική · χριστοκεντρική',
        significado: 'O culto “é bíblico ou é anátema” (Lopes, 2026). As 4 características da verdadeira adoração são: Sincera, Teocêntrica, Cristocêntrica e Ultracircunstancial.'
      },
      alerta: 'Pegadinhas de texto e referência: o texto base é Ml 3.10-11 (dízimos), embora o corpo se concentre em Ml 1.6-14! Na apostila, “Filipenses 3.17” traz o conteúdo de Colossenses 3.17 (Cl 3.17), e At 10.45 não trata de prostração (provável At 10.25). Atenção também: em “Bruce, 2010, p. 2026”, 2010 é o ano e 2026 é o número da página!',
      blocos: [
        'Cabeçalho e introdução (Ml 3.10-11): O exílio acabara e o Templo estava reconstruído, mas povo e sacerdotes perderam a reverência. Deus confronta adoração por obrigação e ofertas de segunda categoria (Ml 1.6-14). A verdadeira adoração é em espírito e em verdade (Jo 4.23,24).',
        '1.1 Falta de honra e temor (Ml 1.6-7) — 3 erros ao sacrificar: (1) Conveniência — tão mesquinhos quanto possível; (2) Negligência — não atentavam para o modo de ofertar; (3) Completa desobediência — sacrificavam à própria maneira, não como o Senhor ordenara (Aplicação Pessoal, 2007, p. 1201).',
        '1.2 Cansaço espiritual (Ml 1.12-13): Os sacerdotes diziam “Que canseira!” (ou “Que tédio!”), achando a adoração “muito enfadonha”. Seguir o Senhor exige compromisso e trabalho árduo, mas a vida eterna supera qualquer perda (p. 1202).',
        '1.3 Adoração negligente — 2 verdades (Lopes, 2026): 1ª verdade: a vida do adorador vem antes da oferta (Ageu e Zacarias motivaram a reconstrução do templo; sacerdotes ofereciam pão imundo; pecamos por irreverência, superficialidade e leviandade; “Eu não tenho prazer em vós…”, Ml 1.10). 2ª verdade: o culto em espírito e em verdade (“é bíblico ou é anátema”; sem fogo estranho, sem sacrifícios impuros, nada menos que o melhor!).',
        '2.1 Sincera: Nasce do desejo de glorificar a Deus (Sl 103.1-2; Jo 4.23). Há quem cante sem adorar (Am 5.23; Is 29.13). Não é mecânica (Is 1.11-14; Mc 7.6,7).',
        '2.2 Teocêntrica: Não há lugar para o espelho — Deus no centro, não o homem (antropocêntrico) (Sl 115.1; 2Cr 20.18,19,21; Mt 4.10; Jó 1.20-22). Traço marcante no AT: prostração reverente (Gn 24.26; Êx 12.27; 34.8,9; Sl 95.6). No NT: Mt 2.11; At 10.45 (obs. fora da apostila: provável At 10.25); 1Co 14.25; Ap 1.17; 19.1-4,10; 22.9.',
        '2.3 Cristocêntrica: O centro é Jesus, não ritualismo nem simbolismo (Rm 11.33-36; Ap 4.8-11; 5.9-14; 7.9-12). A apostila cita “Filipenses 3.17” para fazer tudo em nome de Cristo (obs. fora da apostila: corresponde a Colossenses 3.17 — Cl 3.17). Igreja primitiva destacava a soberania de Cristo (Bruce, 2010, p. 2026 — página 2026, ano 2010!).',
        '2.4 Ultracircunstancial e conclusão: Brota de um coração disposto e agradecido (Sl 57.7), adorando na abundância e na escassez (2Cr 20.2-4,12,15; At 16.25; Fp 4.12,13; Hc 3.17,18; Sl 18.3). Deus examina a motivação do coração (1Sm 16.7). Oração de Davi: Sl 139.1,2.'
      ],
      pontosChave: [
        'Texto base: Ml 3.10-11 (conteúdo foca em Ml 1.6-14).',
        '3 erros: conveniência (mesquinhez), negligência (modo), desobediência (própria maneira).',
        '4 características: Sincera, Teocêntrica, Cristocêntrica e Ultracircunstancial.',
        'Profetas da reconstrução: Ageu e Zacarias • Bruce (2010, p. 2026 — pág., não ano!).'
      ],
      refs: ['Ml 3.10-11', 'Ml 1.6-14', 'Ml 1.10', 'Jo 4.23,24', 'Cl 3.17', '1Sm 16.7']
    }
  ];

  const KEY_NUMBERS = [
    { val: '56×', lbl: '“Disse o Senhor a Moisés” (L01)' },
    { val: '73×', lbl: 'Palavra “santo” em Levítico (L01)' },
    { val: '≈40×', lbl: 'Citações de Levítico no NT (L01)' },
    { val: '1440 a.C.', lbl: 'Data aproximada de Levítico (L01)' },
    { val: '3 filhos', lbl: 'Levi: Gérson, Coate e Merari (L01)' },
    { val: 'Cap. 19', lbl: '“Sermão do Monte” do AT (L01)' },
    { val: '6 princ.', lbl: 'Princípios da adoração no AT (L02)' },
    { val: '5 ofertas', lbl: 'Com tipologia em Cristo (L01–L02)' },
    { val: '6 partes', lbl: 'Estrutura de Malaquias (L03)' },
    { val: '3 cap. (heb.)', lbl: 'Bíblia Hebraica (= 4 em PT) (L03)' },
    { val: '537 / 516', lbl: 'Zorobabel gov. / Templo (a.C.)' },
    { val: '457 / 444', lbl: 'Esdras / Muros e Neemias (a.C.)' },
    { val: '465–425', lbl: 'Reinado de Artaxerxes I (a.C.)' },
    { val: '433–425 / 432', lbl: 'Ausência / volta de Neemias (a.C.)' },
    { val: '3 erros', lbl: 'Conveniência, negligência, desobed. (L04)' },
    { val: '4 caract.', lbl: 'Sincera, teo., cristo., ultracirc. (L04)' }
  ];

  const ALTAR_PLACES = [
    {
      id: 'santo-dos-santos',
      nome: 'Santo dos Santos & Arca',
      badge: 'Lv 16 • Dia da Expiação',
      desc: 'Momento mais importante da adoração nacional (L02, item 1.3). O sumo sacerdote entrava no Santo dos Santos, sacrificava primeiro por si mesmo e depois, junto ao propiciatório (tampa da Arca da Aliança), pelo pecado da nação.',
      cristo: 'Deus aceita a adoração de quem já foi lavado pelo sangue perfeito de Cristo (Hb 10.22).'
    },
    {
      id: 'altar-incenso',
      nome: 'Altar do Incenso (Lugar Santo)',
      badge: 'L02 • Caminho de Sangue',
      desc: 'Associado à adoração. Na apostila (L02, 1.3), o caminho entre o altar do holocausto e o altar do incenso era marcado pelo sangue do sacrifício: sem o sangue do holocausto ninguém chegaria ao altar do incenso.',
      cristo: 'Na oferta de manjares (Lv 2), o incenso simboliza a fragrância da vida de Cristo diante de Deus.'
    },
    {
      id: 'altar-holocausto',
      nome: 'Altar de Bronze dos Sacrifícios',
      badge: 'Lv 1–5 • Cinco Ofertas',
      desc: 'Onde se ofereciam os cinco sacrifícios principais descritos em Levítico: Holocausto (Lv 1), Manjares (Lv 2), Pacífica (Lv 3), Pelo Pecado (Lv 4) e Pela Culpa (Lv 5).',
      cristo: 'Por apontar tão diretamente para a cruz, alguns chamam Levítico de “Evangelho do Antigo Testamento”.'
    },
    {
      id: 'fora-do-arraial',
      nome: 'Fora do Arraial (Expiação)',
      badge: 'Lv 4.12,29,35 • Fora da Cidade',
      desc: 'Na oferta pelo pecado (L02, item 2.4), a queima da oferta era feita fora do arraial (acampamento), evidenciando caráter expiatório, substitutivo e eficaz.',
      cristo: 'Simboliza a morte de Cristo fora da cidade — “feito pecado pelo pecador” (Is 53; Sl 22; 1Pe 2.24).'
    }
  ];

  const OFFERINGS_TABLE = [
    { oferta: 'Holocausto (Lv 1.1-17)', hebraico: 'Olah (“fazer subir”)', significado: 'L01: expiação geral / devoção. L02: queimado inteiro, voluntário.', cristo: 'Sacrifício e perfeição de Cristo; dedicação à vontade do Pai (Lv 1.3-5,8-9).' },
    { oferta: 'Manjares / Oblação (Lv 2.1-16)', hebraico: 'Oblação (sem sangue)', significado: 'L01: honra e respeito / pertencemos a Deus.', cristo: 'Sofrimento perfeito de Cristo: trigo, fogo, incenso, sem fermento, azeite e sal.' },
    { oferta: 'Pacífica / da Paz (Lv 3.1-17)', hebraico: 'Shelami / shalom', significado: 'L01: agradecimento / paz e comunhão.', cristo: 'Cristo trouxe a paz (Cl 1.20), anunciou (Ef 2.17) e é a paz (Ef 2.14).' },
    { oferta: 'Pelo Pecado (Lv 4.1-35)*', hebraico: 'Expiatória / substitutiva', significado: 'L01: pecado sem intenção (ignorância, negligência, imprudência).', cristo: 'Substituição de Cristo (“feito pecado”); queima fora do arraial (Is 53; 1Pe 2.24).' },
    { oferta: 'Pela Culpa (Lv 5.14-19)*', hebraico: 'Compensação / reparação', significado: 'L01: pecados contra Deus e pessoas; compensação ao prejudicado.', cristo: 'L02 (2.5) associa Lv 5.14-19 a “oferta de animais” — obediência perfeita (novilho e aves).' }
  ];

  const TYPOLOGY_CARDS = [
    { titulo: 'Holocausto → Sacrifício de Cristo', ref: 'Lv 1.3-5, 8-9', texto: 'Olah (“fazer subir”): oferta queimada e voluntária. Animais “fisicamente perfeitos” (Lv 22.18-20-25) e aroma agradável apontam para a perfeição de Cristo e dedicação ao Pai.' },
    { titulo: 'Manjares → Sofrimento Perfeito', ref: 'Lv 2.1-16; 6.14,23', texto: 'Oblação vegetal que revela o sofrimento na cruz (trigo esmagado), provação (fogo), fragrância (incenso), verdade (sem fermento), unção (azeite) e aliança incorruptível (sal).' },
    { titulo: 'Pacífica → Paz de Cristo', ref: 'Lv 3.1-17; 7.11-33', texto: 'Termo shelami ligado ao verbo shalom (“ser completo, estar em paz, fazer paz”). Cristo trouxe a paz (Cl 1.20), anunciou a paz (Ef 2.17) e é a própria paz do cristão (Ef 2.14).' },
    { titulo: 'Pelo Pecado → Substituição', ref: 'Lv 4.1-35; Is 53', texto: 'Cristo assume o lugar do pecador (“feito pecado pelo pecador”; Sl 22; Mt 26.28; 1Pe 2.24). A queima fora do arraial simboliza a morte de Cristo fora da cidade.' },
    { titulo: 'Novilho (L02, item 2.5)', ref: 'Lv 5.14-19; Hb 12.2,3', texto: 'Na apostila, simboliza Cristo como servo paciente e sofredor, obediente até a morte (Is 53.1-7; At 8.32-35).' },
    { titulo: 'Aves — Inocência e Pobreza', ref: 'Lv 5.7; 12.8; 2Co 8.9', texto: 'Representam inocência (Is 38.14; Mt 23.37; Hb 7.26) e pobreza (Lc 9.58): Jesus se esvaziou de sua glória (Fp 2.6-8; Jo 17.5) e se fez pobre por nós.' }
  ];

  const MANJARES_ELEMENTS = [
    { elem: 'Trigo esmagado', tipo: 'Presente (L02)', desc: 'Sofrimento de Cristo na cruz (farinha de qualidade).' },
    { elem: 'Fogo', tipo: 'Presente (L02)', desc: 'Provação de seu sofrimento até a morte (Mt 27.45,46; Hb 2.18).' },
    { elem: 'Incenso', tipo: 'Presente (L02)', desc: 'Fragrância da vida de Cristo diante de Deus.' },
    { elem: 'Azeite', tipo: 'Presente (L02)', desc: 'Unção do Espírito Santo (apostila: Jo 1.1-32*; 6.27).' },
    { elem: 'Sal', tipo: 'Presente (L02)', desc: 'Santidade de Deus (impede o fermento); aliança eterna e incorruptível.' },
    { elem: 'Ausência de fermento', tipo: 'PROIBIDO (L02)', desc: 'Aponta para o compromisso de Cristo com a verdade (Jo 14.6). (Obs.: a apostila não cita o mel.)' }
  ];

  const WORSHIP_COMPARE = {
    principiosAT: [
      '1.1 Verdadeira — com sinceridade, como Abel (não só atos como Caim; 1Sm 15.22; Am 5.24-27).',
      '1.2 Exclusiva a Deus — “Não terás outros deuses diante de mim” (Êx 20.3); contra toda idolatria.',
      '1.3 Sacrificial — mediação sacerdotal e Dia da Expiação (Lv 16; sangue entre os 2 altares; Hb 10.22).',
      '1.4 Reverente — sandálias na sarça (Êx 3.1-5), Sinai (Êx 19.16-25), temor e prostração (Ec 5.1-20).',
      '1.5 Alegre — canto, instrumentos e celebração pelos levitas (2Sm 6; Sl 100; 150; 1Cr 15.16).',
      '1.6 Respeitada (coletiva) — atender às “santas convocações” (Lv 23); culto individual não substitui o coletivo.'
    ],
    marcasMalaquias: [
      '2.1 Sincera — deseja glorificar a Deus; não é mecânica (Sl 103.1-2; Jo 4.23; Is 29.13; Mc 7.6,7).',
      '2.2 Teocêntrica — sem lugar para o espelho; Deus no centro, não o homem/antropocêntrico (Sl 115.1; Mt 4.10).',
      '2.3 Cristocêntrica — Cristo é o centro, não ritualismo nem simbolismo (Rm 11.33-36; Ap 4–5; Cl 3.17*).',
      '2.4 Ultracircunstancial — não depende de circunstâncias favoráveis (Sl 57.7; Hc 3.17,18; At 16.25; Fp 4.12,13).'
    ],
    duasVerdades: [
      '1ª (Lopes, 2026): A vida do adorador precisa vir antes da oferta (Ml 1.10; pão imundo; Ageu e Zacarias).',
      '2ª (Lopes, 2026): O culto precisa ser em espírito e em verdade (“é bíblico ou é anátema”).'
    ]
  };

  const TIMELINE = [
    { livro: 'lv', ano: 'c. 1440 a.C.', titulo: 'Escrita de Levítico (L01)', desc: 'Terceiro livro do Pentateuco e do AT, atribuído a Moisés (56× “Disse o Senhor a Moisés”).', nota: 'Elissen, 1984, p. 25 — citado na Lição 01.' },
    { livro: 'ml', ano: '537 a.C.', titulo: 'Zorobabel nomeado governador da Judeia', desc: 'Nenhum filho dele o sucedeu no governo pós-exílico.', nota: 'Elissen, 2004, p. 344 (L03, item 2.1).' },
    { livro: 'ml', ano: '516 a.C.', titulo: 'Templo reconstruído', desc: 'Obra já concluída quando Malaquias profetizou (motivada por Ageu e Zacarias, cf. L04).', nota: 'Elissen, 2004, p. 344 (L03, item 2.2).' },
    { livro: 'ml', ano: '465–425 a.C.', titulo: 'Reinado de Artaxerxes I (Longímano)', desc: 'Rei da Pérsia em cuja corte Neemias servia (ano 32: Ne 13.6,7).', nota: 'Soares, 2003, p. 220 (L03, item 1.3).' },
    { livro: 'ml', ano: '457 a.C.', titulo: 'Esdras restaura o culto', desc: 'Restauração digna do culto no retorno da Babilônia.', nota: 'Elissen, 2004, p. 344 (L03, item 2.2).' },
    { livro: 'ml', ano: '444 a.C.', titulo: 'Muros reerguidos e governo de Neemias', desc: 'Neemias assume o governo da Judeia (Ne 5.14).', nota: 'Elissen, 2004, p. 344 (L03, itens 2.1–2.2).' },
    { livro: 'ml', ano: '433–425 a.C.*', titulo: 'Ausência de Neemias / Ministério de Malaquias', desc: 'Irregularidades religiosas denunciadas por Malaquias coincidem com a ausência de Neemias.', nota: '*Alerta: item 2.1 cita volta de Neemias à Pérsia em 432 a.C. (1.3 cita 433–425 a.C.).' },
    { livro: 'ml', ano: '3 cap. (heb.)', titulo: 'Encerramento do AT e profetas menores', desc: 'Na Bíblia Hebraica, os 6 versículos do cap. 4 foram deslocados para o fim do cap. 3. Aponta para o “Sol da Justiça” (Ml 4.2) e Elias/João Batista (Ml 4.5,6).', nota: 'Obs. fora da apostila: ~400 anos de silêncio profético não aparecem literalmente no PDF oficial.' }
  ];

  const GLOSSARY = [
    { termo: 'Wayyiqra', glifo: 'וַיִּקְרָא', idioma: 'Hebraico', def: '“E chamou […]” — palavra inicial e nome hebraico de Levítico (Lv 1.1).' },
    { termo: 'Leuitikón (Levítico)', glifo: 'Λευιτικόν', idioma: 'Grego', def: '“Relativo aos levitas” — na apostila: título vindo da Vulgata Latina, que o tomou da Septuaginta.' },
    { termo: 'Olah', glifo: 'עֹלָה', idioma: 'Hebraico', def: '“Fazer subir” — oferta de holocausto (Lv 1), inteiramente queimada.' },
    { termo: 'Shelami / Shalom', glifo: 'שְׁלָמִים', idioma: 'Hebraico', def: 'Shelami = “pacífico”; ligado ao verbo shalom (“ser completo, estar em paz, fazer paz”) — Lv 3.' },
    { termo: 'Malakhyah', glifo: 'מַלְאָכִייָה', idioma: 'Hebraico', def: '“Anjo” ou “mensageiro de Jeová” — nome hebraico completo de Malaquias (L03, 1.1).' },
    { termo: 'Maleachy', glifo: 'מַלְאָכִי', idioma: 'Hebraico', def: '“Meu mensageiro” — forma abreviada do nome Malaquias (L03, 1.1).' },
    { termo: 'Massa', glifo: 'מַשָּׂא', idioma: 'Hebraico', def: '“Peso, sentença pesada, oráculo, pronunciamento, profecia” (Ml 1.1; Hc 1.1; Zc 9.1; 12.1).' },
    { termo: 'Porneia', glifo: 'πορνεία', idioma: 'Grego', def: '“Prostituição”: abrange adultério e outras imoralidades sexuais — exceção citada por Jesus (Mt 5.32; 19.9).' },
    { termo: 'Culto racional', glifo: 'λογικὴ λατρεία', idioma: 'Grego', def: 'Rm 12.1: apresentar os corpos em sacrifício vivo, santo e agradável a Deus (L03 e Reflexão L04).' },
    { termo: 'Oblação', glifo: '', idioma: 'Teologia', def: 'Outro nome para a oferta de manjares (Lv 2.1-16) apresentado na Lição 02.' },
    { termo: 'Propiciatório', glifo: '', idioma: 'Teologia', def: 'Tampa da Arca da Aliança, no Santo dos Santos (Dia da Expiação, Lv 16).' },
    { termo: 'Teocêntrica × Antropocêntrico', glifo: '', idioma: 'Teologia', def: 'Teocêntrica = Deus no centro (correto); antropocêntrico = homem no centro (o erro, L04).' },
    { termo: 'Cristocêntrica', glifo: '', idioma: 'Teologia', def: 'A adoração ao Pai tem como centro a pessoa de Jesus Cristo, não ritualismo ou simbolismo (L04).' },
    { termo: 'Ultracircunstancial', glifo: '', idioma: 'Teologia', def: 'Adoração genuína que não depende de circunstâncias favoráveis (Hc 3.17,18; At 16.25 — L04).' },
    { termo: 'Anátema', glifo: '', idioma: 'Teologia', def: 'O culto “é bíblico ou é anátema” (Lopes, 2026 — Lição 04, item 1.3).' },
    { termo: 'Sacerdócio levítico', glifo: '', idioma: 'Teologia', def: 'Expressão de Hb 7.11 que designa o ofício sacerdotal tratado em Levítico (L01).' },
    { termo: 'Santas convocações', glifo: '', idioma: 'Teologia', def: 'Reuniões do povo para adorar coletivamente em Lv 23 (L02, item 1.6).' },
    { termo: 'Sol da Justiça', glifo: 'שֶׁמֶשׁ צְדָקָה', idioma: 'Hebraico', def: 'Esperança messiânica anunciada em Ml 4.2 (L03, item 1.2).' }
  ];

  const AUTHORS = [
    { autor: 'Champlin (O AT Interpretado / Dicionário)', ano: '2001 / 2002', licao: 'L1 / L4 (ref.)', tema: 'Título (p. 477) e Hebreus como comentário de Levítico (p. 479); Dicionário em L4 (2002).' },
    { autor: 'Stanley Elissen ⚠️', ano: '1984 / 1993 / 2004', licao: 'L1, L3', tema: 'Data 1440 a.C. (1984, p. 25); “Sermão do Monte” do AT (1993, p. 41); contexto político/social (2004, p. 344).' },
    { autor: 'D. L. Moody ⚠️', ano: 's/d', licao: 'L1, L3', tema: 'Sacerdócio levítico (L1, “p. О1”); Grande Sinagoga / Sufa de Zebulom (L3, p. 26 — ausente nas refs. de L3).' },
    { autor: 'Comentário Beacon ⚠️', ano: '2006', licao: 'L1', tema: 'Levítico como manual (p. 254). Citado no corpo, mas ausente nas Referências finais da L1.' },
    { autor: 'Paul Hoff', ano: '1995', licao: 'L1', tema: 'O Pentateuco (Vida): santidade e graça em Levítico (p. 77).' },
    { autor: 'Andrade / Houaiss / Kessler', ano: 's/d', licao: 'L1–L2 (refs.)', tema: 'Dicionário Teológico (L1–L2), Dicionário Houaiss (L2) e O culto e suas formas (L2).' },
    { autor: 'Esequias Soares', ano: '2003', licao: 'L3', tema: 'Visão Panorâmica do AT (p. 220–221): nome próprio, ausência de Neemias (433–425) e Rm 9.13.' },
    { autor: 'Henrietta C. Mears', ano: '1997', licao: 'L3', tema: 'Estudo Panorâmico da Bíblia (p. 295): ao menos 1 século após o retorno do exílio.' },
    { autor: 'Stamps (Bíblia Pentecostal)', ano: '1997 / s/d', licao: 'L2–L4 (refs.)', tema: 'Referência bibliográfica final em L2, L3 e L4.' },
    { autor: 'Garner / Adeyemo ⚠️', ano: 's/d', licao: 'L3 (refs.)', tema: 'Listados nas Referências de L3, mas sem citação no corpo do texto.' },
    { autor: 'Aplicação Pessoal ⚠️', ano: '2007', licao: 'L1 (ref.), L4', tema: 'Honra, temor (p. 1201) e cansaço espiritual (p. 1202) em L4; ausente nas Referências de L4.' },
    { autor: 'Hernandes Dias Lopes ⚠️', ano: '2026', licao: 'L4', tema: 'Duas verdades da adoração negligente (1.3); ausente nas Referências finais de L4.' },
    { autor: 'F. F. Bruce', ano: '2010 (p. 2026)', licao: 'L4', tema: 'Comentário Bíblico NVI (p. 2026 é o número da página; 2010 é o ano da obra!).' },
    { autor: 'Jeremiah / Jones / Vine / Wiersbe', ano: '2006–2018', licao: 'L4 (refs.)', tema: 'Referências finais da Lição 04 (Jeremiah 2006; Jones 2018; Vine et al. 2007; Wiersbe 2010).' }
  ];

  const ALERTS = [
    { titulo: 'Capa: “Levíticos” vs. “Levítico”', gravidade: 'Editorial', texto: 'A introdução geral grafa “Levíticos” (plural), mas a Lição 01 usa “Levítico” (singular).' },
    { titulo: 'Objetivos não desenvolvidos (L01)', gravidade: 'Editorial', texto: 'A L01 promete apontar canonicidade e gênero literário nos objetivos, mas o texto não desenvolve nenhum dos dois.' },
    { titulo: 'Vulgata Latina (L01) 🔎', gravidade: 'Alta', texto: 'A apostila diz que o AT da Vulgata veio do grego (Septuaginta). Fora da apostila: foi traduzido principalmente do hebraico. Se cair “segundo a lição”, siga a apostila!' },
    { titulo: 'Lc 10.27 (L01) 🔎', gravidade: 'Pegadinha', texto: 'A apostila atribui a citação a Jesus em Mc 12.31 e Lc 10.27. Fora da apostila: em Lc 10.27 quem cita o mandamento é um doutor da lei.' },
    { titulo: 'Texto base Lv 9.15.24 (L02)', gravidade: 'Editorial', texto: 'Grafado com ponto (“Lv 9.15.24”) na apostila — parece faltar um hífen (Lv 9.15-24).' },
    { titulo: 'Troca Lv 4 × Lv 5 (L02)', gravidade: 'Alta', texto: 'Na lista inicial da L02, a oferta pelo pecado é chamada “de restituição” e a pela culpa, “de substituição” — mas o item 2.4 diz que a do pecado tipifica a substituição, e na L01 é a da culpa que compensa o prejudicado!' },
    { titulo: 'Item 2.5 e refs. da L02 🔎', gravidade: 'Alta', texto: 'O 2.5 (“oferta de animais”) usa Lv 5.14-19 (carneiro), mas trata de novilho e aves (aves em Lv 5.7). Também note: Am 4.15 não existe (vai ao v. 13) e “Jo 1.1-32” parece gralha de Jo 1.32. O título 1.6 diz “respeitada”, mas fala de adoração coletiva.' },
    { titulo: 'Datas de Neemias: 432 × 433–425 (L03)', gravidade: 'Alta', texto: 'No item 2.1, Neemias volta à Pérsia em 432 a.C.; no item 1.3, sua ausência vai de 433 a 425 a.C. (Ne 13.6,7).' },
    { titulo: 'Texto base Ml 2.10-16 e 3.10-11', gravidade: 'Pegadinha', texto: 'L03 tem base em Ml 1.1; 2.10-16 (não explicado versículo a versículo). L04 tem base em Ml 3.10-11 (dízimos), embora foque em Ml 1.6-14!' },
    { titulo: 'Fp 3.17 × Cl 3.17 (L04) 🔎', gravidade: 'Pegadinha', texto: 'A apostila cita Filipenses 3.17 para fazer tudo em nome de Cristo. Fora da apostila: o texto bíblico correspondente é Colossenses 3.17 (Cl 3.17)!' },
    { titulo: 'At 10.45 × At 10.25 (L04) 🔎', gravidade: 'Pegadinha', texto: 'A apostila inclui At 10.45 como exemplo de prostração reverente. Fora da apostila: At 10.45 não trata de prostração (talvez a intenção fosse At 10.25).' },
    { titulo: 'Bruce, 2010, p. 2026 (não é gralha!)', gravidade: 'Editorial', texto: 'Atenção: na citação “(Bruce, 2010, p. 2026)”, 2010 é o ano da obra e 2026 é o número da página do Comentário Bíblico NVI.' },
    { titulo: 'Bibliografias & letra “o” (L01–L04)', gravidade: 'Editorial', texto: 'Elissen tem 3 anos (1984/1993/2004). Beacon (L1), Moody (L3), Lopes e Aplicação Pessoal (L4) faltam nas Refs.; Garner e Adeyemo (L3) não são citados no corpo. “Lv 8-1о” e “p. О1” usam letra “o” no lugar do zero.' },
    { titulo: 'Formato da prova (modelo 2025)', gravidade: 'Pegadinha', texto: 'Na prova de 2025 (Êxodo, versão ARC): 4 alternativas, completar lacunas em sequência, “É incorreto/NÃO corresponde”, V/F e julgar afirmativas, medidas/números, troca de 1 palavra e perguntas sobre texto-base e títulos.' }
  ];

  const BIBLICAL_REFS = {
    'Lv 27.28-34': 'Texto base da Lição 01 — Levítico, adoração e serviço ao Senhor (consagração e dízimos ao Senhor).',
    'Lv 9.15.24': 'Texto base da Lição 02 (grafia da apostila, parecendo faltar hífen para Lv 9.15-24) — o culto sacerdotal e a glória do Senhor.',
    'Lv 1.1': '“E chamou […]” (Wayyiqra) — abre o livro de Levítico pelo costume judeu de nomear pelas primeiras palavras.',
    'Lv 19.18': 'Amar o próximo como a si mesmo — 2º mandamento que resume a Lei (Mc 12.31; Lc 10.27*; Rm 13.9; Gl 5.14). Cap. 19 = “Sermão do Monte” do AT.',
    'Lv 17.11': 'Apenas o sangue aspergido sobre o altar pode expiar a culpa.',
    'Lv 16': 'Dia da Expiação: momento mais importante da adoração nacional (sumo sacerdote no Santo dos Santos, propiciatório).',
    'Lv 23': 'Santas convocações — base da adoração coletiva (L02, item 1.6).',
    'Lv 2': 'Oferta de manjares (oblação): trigo esmagado, fogo, incenso, sem fermento, azeite e sal (L02, item 2.2).',
    'Hb 7.11': 'Expressão “sacerdócio levítico” — confirma o foco de Levítico no ofício sacerdotal (L01, item 1.3).',
    'Hb 10.22': 'Aproximar-se de Deus com verdadeiro coração, purificado e lavado — citado na L02 e na L03.',
    '1Pe 1.16': 'Pedro remete a Levítico (Lv 11.44; 20.26) ao ensinar santidade aos cristãos.',
    'Ef 2.14': 'Cristo é a própria paz do cristão — tipologia da oferta pacífica (Lv 3; ver Cl 1.20 e Ef 2.17).',
    'Ml 1.1': 'Texto base da L03 — abre a profecia com a palavra hebraica massa (“peso, sentença pesada, oráculo”).',
    'Ml 1.6-14': 'Denúncia das ofertas defeituosas e da adoração vazia (foco principal do texto da Lição 04).',
    'Ml 1.10': '“Eu não tenho prazer em vós, diz o Senhor dos Exércitos, nem aceitarei da vossa mão a vossa oferta.”',
    'Ml 2.10-16': 'Texto base da L03 (a sacralidade da família); o perdão e a restauração do casamento são a preferência de Deus (v. 16).',
    'Ml 3.10-11': 'Texto base da L04 (e dízimos na L03): multiplicação (3.10), proteção (3.11) e prosperidade material (3.12).',
    'Ml 3.10-12': 'As três promessas aos dizimistas na L03: (a) multiplicação (3.10), (b) proteção (3.11), (c) prosperidade material (3.12).',
    'Ml 4.2': 'Promessa messiânica do “Sol da Justiça” (L03, item 1.2).',
    'Rm 9.13': 'Retoma “Amei a Jacó e aborreci Esaú” (Ml 1.2,3) — citado na Lição 03.',
    'Rm 12.1': 'Corpos em sacrifício vivo, santo e agradável a Deus — “culto racional” (L03, item 3.2; Reflexão da L04).',
    'Jo 4.23,24': 'Adorar a Deus em espírito e em verdade (Introdução e Reflexão da Lição 04).',
    'Cl 3.17': 'Tudo em nome do Senhor Jesus — fora da apostila, corresponde ao conteúdo que a L04 atribuiu a Filipenses 3.17.',
    '1Sm 16.7': 'Deus não se agrada apenas do gesto exterior: examina a motivação do coração (Conclusão da L04).'
  };

  window.ALTAR_DADOS = {
    LESSONS, KEY_NUMBERS, ALTAR_PLACES, OFFERINGS_TABLE,
    TYPOLOGY_CARDS, MANJARES_ELEMENTS, WORSHIP_COMPARE,
    TIMELINE, GLOSSARY, AUTHORS, ALERTS, BIBLICAL_REFS
  };
})();
