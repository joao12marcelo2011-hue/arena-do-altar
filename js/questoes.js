/* Arena do Altar v2.5 — Banco Principal 100% alinhado à apostila oficial (Lições 01–04)
   Alternativas ME/MS distribuídas para evitar viés quando "Embaralhar A–D" estiver desativado. */
(function () {
  'use strict';

  const QUESTIONS = [
    // ==================== LIÇÃO 01 (17 questões) ====================
    { id: 'Q101', ch: 'L1', type: 'ME', q: 'Qual é o texto base da Lição 01 (“Levítico, adoração e serviço ao Senhor”)?', opts: ['Lv 9.15.24', 'Lv 16.1-34', 'Lv 27.28-34', 'Lv 19.18'], ans: [2], exp: 'O texto base da Lição 01 é Lv 27.28-34. (Lv 9.15.24 é o texto base da Lição 02.)' },
    { id: 'Q102', ch: 'L1', type: 'ME', q: 'Qual é o significado do título hebraico “Wayyiqra”, atribuído ao livro de Levítico?', opts: ['“Relativo aos levitas”', '“E chamou […]” (Lv 1.1)', '“A nuvem da glória”', '“Lei dos sacerdotes”'], ans: [1], exp: 'Wayyiqra significa “E chamou […]” (Lv 1.1), seguindo o costume judeu de nomear livros pelas palavras iniciais.' },
    { id: 'Q103', ch: 'L1', type: 'ME', q: 'Segundo a Lição 01, o título “Levítico” veio da ______, que o tomou da ______:', opts: ['Vulgata Latina; Septuaginta', 'Vulgata Latina; Bíblia Hebraica', 'Bíblia Hebraica; Septuaginta', 'Septuaginta; Vulgata Latina'], ans: [0], exp: 'Na apostila (Champlin, 2001, p. 477), veio da Vulgata Latina, que o tomou da Septuaginta. (Fora da apostila: o AT da Vulgata veio sobretudo do hebraico.)' },
    { id: 'Q104', ch: 'L1', type: 'ME', q: 'Quantas vezes a expressão “Disse o Senhor a Moisés” se repete em Levítico?', opts: ['56 vezes', '27 vezes', '73 vezes', '40 vezes'], ans: [0], exp: 'São 56 ocorrências confirmando a autoria mosaica; já “santo” ocorre 73 vezes.' },
    { id: 'Q105', ch: 'L1', type: 'ME', q: 'Quantas vezes a palavra “santo” ocorre em Levítico?', opts: ['56 vezes', '19 vezes', '73 vezes', '40 vezes'], ans: [2], exp: 'A palavra “santo” aparece 73 vezes (L01, item 2.2).' },
    { id: 'Q106', ch: 'L1', type: 'ME', q: 'Em que ano aproximado Levítico foi escrito, segundo Elissen (1984, p. 25) citado na L01?', opts: ['433 a.C.', '1000 a.C.', '537 a.C.', '1440 a.C.'], ans: [3], exp: 'A apostila data Levítico por volta de 1440 a.C.' },
    { id: 'Q107', ch: 'L1', type: 'ME', q: 'Aproximadamente quantas vezes Levítico é citado no Novo Testamento?', opts: ['Cerca de 56 vezes', 'Cerca de 12 vezes', 'Cerca de 40 vezes', 'Cerca de 73 vezes'], ans: [2], exp: 'Levítico é citado cerca de 40 vezes no NT; Hebreus é considerado por alguns um comentário de Levítico no NT.' },
    { id: 'Q108', ch: 'L1', type: 'ME', q: 'Qual livro do Novo Testamento alguns consideram um “comentário de Levítico”?', opts: ['Gálatas', 'Hebreus', 'Romanos', '1 Pedro'], ans: [1], exp: 'Champlin (2001, p. 479) destaca que alguns consideram Hebreus um comentário de Levítico no NT.' },
    { id: 'Q109', ch: 'L1', type: 'ME', q: 'Qual capítulo de Levítico é chamado de “Sermão do Monte” do Antigo Testamento?', opts: ['Capítulo 19', 'Capítulo 27', 'Capítulo 23', 'Capítulo 16'], ans: [0], exp: 'Segundo Elissen (1993, p. 41), o capítulo 19 é chamado de “Sermão do Monte” do AT.' },
    { id: 'Q110', ch: 'L1', type: 'ME', q: 'Quais foram os três filhos de Levi mencionados na Lição 01 (Nm 26.57)?', opts: ['Arão, Coate e Merari', 'Nadabe, Abiú e Eleazar', 'Gérson, Arão e Miriã', 'Gérson, Coate e Merari'], ans: [3], exp: 'Os três filhos de Levi foram Gérson, Coate e Merari; Arão e seus filhos foram separados para o sacerdócio.' },
    { id: 'Q111', ch: 'L1', type: 'ME', q: 'Na tabela da Lição 01 (item 2.1), qual oferta assegurava compensação às partes prejudicadas?', opts: ['Oferta de manjares (Lv 2)', 'Oferta pela culpa (Lv 5)', 'Sacrifício pacífico (Lv 3)', 'Holocausto (Lv 1)'], ans: [1], exp: 'Na L01, a oferta pela culpa (Lv 5) expiava pecados contra Deus e contra pessoas e assegurava compensação às partes prejudicadas.' },
    { id: 'Q112', ch: 'L1', type: 'VF', q: 'Verdadeiro ou Falso: A forma correta do livro na Lição 01 é “Levítico” (singular), embora a introdução geral da apostila traga “Levíticos”.', opts: ['Verdadeiro', 'Falso'], ans: [0], exp: 'Verdadeiro! É um dos alertas editoriais da apostila.' },
    { id: 'Q113', ch: 'L1', type: 'VF', q: 'Verdadeiro ou Falso: Os levitas não sacerdotes realizavam tarefas auxiliares, como limpeza, organização e arrumação (1Cr 15.2).', opts: ['Verdadeiro', 'Falso'], ans: [0], exp: 'Verdadeiro! Arão e seus filhos exerceram o sacerdócio; os demais levitas fizeram tarefas auxiliares.' },
    { id: 'Q114', ch: 'L1', type: 'VF', q: 'Verdadeiro ou Falso: Segundo a Lição 01, Pedro citou Levítico ao orientar os cristãos sobre o dízimo.', opts: ['Verdadeiro', 'Falso'], ans: [1], exp: 'Falso! Pedro remeteu a Levítico ao ensinar santidade (Lv 11.44; 20.26; 1Pe 1.16).' },
    { id: 'Q115', ch: 'L1', type: 'VF', q: 'Verdadeiro ou Falso: Em Levítico 17.11, somente o sangue aspergido sobre o altar pode expiar a culpa.', opts: ['Verdadeiro', 'Falso'], ans: [0], exp: 'Verdadeiro! A Lição 01 (item 2.2) destaca que o sangue expia a culpa, revelando santidade e graça.' },
    { id: 'Q116', ch: 'L1', type: 'MS', q: 'Marque TODAS as afirmações corretas conforme a tabela de sacrifícios da Lição 01 (item 2.1):', opts: ['O holocausto (Lv 1) expressava devoção a Deus.', 'A oferta de manjares (Lv 2) assegurava compensação ao prejudicado.', 'O sacrifício pacífico (Lv 3) demonstrava agradecimento.', 'A oferta pelo pecado (Lv 4) expiava pecado sem intenção.'], ans: [0, 2, 3], exp: 'Corretas: holocausto, sacrifício pacífico e oferta pelo pecado. Compensação às partes prejudicadas era a oferta pela culpa (Lv 5).' },
    { id: 'Q117', ch: 'L1', type: 'MS', q: 'Marque TODAS as afirmações verdadeiras sobre a relação de Levítico com o NT (L01):', opts: ['Levítico costumava ser o último livro estudado pelas crianças judias.', 'Jesus citou Lv 19.18 como o 2º mandamento que resume a Lei.', 'Paulo citou Lv 19.18 em Rm 13.9 e Gl 5.14.', 'Hb 7.11 traz a expressão “sacerdócio levítico”.'], ans: [1, 2, 3], exp: 'Era o PRIMEIRO livro estudado pelas crianças judias — e costuma ser um dos últimos que os cristãos estudam!' },

    // ==================== LIÇÃO 02 (17 questões) ====================
    { id: 'Q201', ch: 'L2', type: 'ME', q: 'Na Lição 02 (“A beleza e a glória do culto levítico”), qual é a grafia do texto base na apostila?', opts: ['Lv 9.15.24', 'Lv 27.28-34', 'Lv 1.1-17', 'Lv 16.1-34'], ans: [0], exp: 'A apostila grafa literalmente “Lv 9.15.24” (parece faltar um hífen para Lv 9.15-24).' },
    { id: 'Q202', ch: 'L2', type: 'ME', q: 'Qual é o apelido dado a Levítico na Lição 02 por apontar diretamente para a cruz?', opts: ['“Selo dos profetas”', '“Evangelho do Antigo Testamento”', '“Sermão do Monte do AT”', '“Comentário de Hebreus”'], ans: [1], exp: 'Não troque: “Evangelho do AT” = Levítico (L02); “Sermão do Monte do AT” = Lv 19 (L01); “comentário de Levítico” = Hebreus (L01).' },
    { id: 'Q203', ch: 'L2', type: 'ME', q: 'O que significa o termo hebraico “Olah” (holocausto, Lv 1.3-5)?', opts: ['“Estar em paz”', '“Sentença pesada”', '“Fazer subir”', '“E chamou”'], ans: [2], exp: 'Olah significa “fazer subir”: a oferta era inteiramente queimada e subia como aroma agradável.' },
    { id: 'Q204', ch: 'L2', type: 'ME', q: 'Na oferta de manjares (L02, item 2.2), o que representa a ausência de fermento?', opts: ['Aliança eterna e incorruptível', 'Unção do Espírito Santo', 'Sofrimento na cruz', 'Compromisso de Cristo com a verdade (Jo 14.6)'], ans: [3], exp: 'Ausência de fermento = compromisso com a verdade (Jo 14.6). Trigo esmagado = sofrimento; azeite = Espírito Santo; sal = santidade/aliança.' },
    { id: 'Q205', ch: 'L2', type: 'ME', q: 'Na oferta de manjares (L02, item 2.2), o que representa o “sal”?', opts: ['Provação até a morte', 'Unção do Espírito Santo', 'Fragrância da vida de Cristo', 'Santidade de Deus que impede o fermento; aliança eterna e incorruptível'], ans: [3], exp: 'O sal expressa a santidade de Deus (impede a ação do fermento) e simboliza a aliança eterna e incorruptível.' },
    { id: 'Q206', ch: 'L2', type: 'ME', q: 'Na oferta de manjares (L02, item 2.2), o que simboliza o “incenso”?', opts: ['Sofrimento na cruz', 'Unção do Espírito Santo', 'Fragrância da vida de Cristo diante de Deus', 'Compromisso com a verdade'], ans: [2], exp: 'Incenso = fragrância da vida dele diante de Deus; fogo = provação até a morte; trigo esmagado = sofrimento na cruz.' },
    { id: 'Q207', ch: 'L2', type: 'ME', q: 'Na oferta pacífica (Lv 3.1-17), a qual verbo hebraico se relaciona o termo “shelami”?', opts: ['Wayyiqra (“e chamou”)', 'Massa (“peso, oráculo”)', 'Olah (“fazer subir”)', 'Shalom (“ser completo, estar em paz, fazer paz”)'], ans: [3], exp: 'Shelami (“pacífico”) se relaciona a shalom. Tipifica a paz de Cristo (Cl 1.20; Ef 2.14,17).' },
    { id: 'Q208', ch: 'L2', type: 'ME', q: 'Qual era o momento mais importante da adoração nacional no Antigo Testamento (L02, item 1.3)?', opts: ['Santas convocações semanais', 'Dia da Expiação (Lv 16)', 'Oferta de manjares (Lv 2)', 'Reforma de Esdras'], ans: [1], exp: 'No Dia da Expiação (Lv 16), o sumo sacerdote entrava no Santo dos Santos: sacrificava primeiro por si mesmo e depois, junto ao propiciatório, pela nação.' },
    { id: 'Q209', ch: 'L2', type: 'ME', q: 'Na oferta pelo pecado (L02, item 2.4), o que simboliza a queima fora do arraial?', opts: ['A música dos levitas', 'A morte de Cristo fora da cidade', 'A pobreza de Cristo', 'A adoração coletiva'], ans: [1], exp: 'A queima fora do arraial simboliza a morte de Cristo fora da cidade (“feito pecado pelo pecador”).' },
    { id: 'Q210', ch: 'L2', type: 'ME', q: 'Na Lição 02 (item 2.5 — “oferta de animais”), o que representa o “novilho”?', opts: ['Servo paciente e sofredor, obediente até a morte', 'Paz e reconciliação', 'Inocência e pobreza', 'Unção do Espírito Santo'], ans: [0], exp: 'Novilho = servo paciente e sofredor (Hb 12.2,3; Is 53.1-7). Já as aves representam inocência e pobreza (Lv 5.7; 2Co 8.9).' },
    { id: 'Q211', ch: 'L2', type: 'ME', q: 'Na Lição 02, o princípio 1.6 traz o título “A adoração deve ser respeitada”, mas trata principalmente de:', opts: ['Adoração coletiva nas “santas convocações” (Lv 23)', 'Proibição de instrumentos musicais', 'Exclusividade contra ídolos (Êx 20.3)', 'Sacrifícios apenas individuais'], ans: [0], exp: 'Pegadinha da apostila! O título 1.6 diz “respeitada”, mas o conteúdo ensina que a adoração individual não substituía a coletiva (Lv 23).' },
    { id: 'Q212', ch: 'L2', type: 'VF', q: 'Verdadeiro ou Falso: No princípio 1.1 da L02, Caim adorou por fé, enquanto Abel praticou apenas atos religiosos.', opts: ['Verdadeiro', 'Falso'], ans: [1], exp: 'Falso! É o inverso: Abel adorou por sua fé, e Caim apenas com atos religiosos.' },
    { id: 'Q213', ch: 'L2', type: 'VF', q: 'Verdadeiro ou Falso: No Dia da Expiação (Lv 16), o sumo sacerdote sacrificava primeiro por si mesmo e depois pela nação.', opts: ['Verdadeiro', 'Falso'], ans: [0], exp: 'Verdadeiro! Depois entrava junto ao propiciatório (tampa da Arca da Aliança).' },
    { id: 'Q214', ch: 'L2', type: 'VF', q: 'Verdadeiro ou Falso: Sem o sangue do holocausto, ninguém chegaria ao altar do incenso (L02, item 1.3).', opts: ['Verdadeiro', 'Falso'], ans: [0], exp: 'Verdadeiro! O caminho entre os dois altares era marcado pelo sangue (Hb 10.22).' },
    { id: 'Q215', ch: 'L2', type: 'VF', q: 'Verdadeiro ou Falso: Reverência e alegria se excluem no culto do AT, que devia ser frio e sem instrumentos.', opts: ['Verdadeiro', 'Falso'], ans: [1], exp: 'Falso! Reverência e alegria caminham juntas; os levitas cuidavam do canto e da música instrumental (1Cr 15.16; Sl 100; 150).' },
    { id: 'Q216', ch: 'L2', type: 'MS', q: 'Marque TODOS os princípios da adoração no AT apresentados na Lição 02 (itens 1.1 a 1.6):', opts: ['Verdadeira (Abel por fé)', 'Exclusiva a Deus (Êx 20.3)', 'Sacrificial (Lv 16; sangue)', 'Alegre (música dos levitas)'], ans: [0, 1, 2, 3], exp: 'Os 6 princípios da L02 são: verdadeira, exclusiva, sacrificial, reverente, alegre e respeitada (coletiva).' },
    { id: 'Q217', ch: 'L2', type: 'MS', q: 'Marque TODAS as associações corretas da oferta de manjares (L02, item 2.2):', opts: ['Trigo esmagado → sofrimento na cruz', 'Fogo → provação até a morte', 'Incenso → compromisso com a verdade', 'Azeite → unção do Espírito Santo'], ans: [0, 1, 3], exp: 'Incenso = fragrância da vida de Cristo; ausência de fermento = compromisso com a verdade (Jo 14.6).' },

    // ==================== LIÇÃO 03 (17 questões) ====================
    { id: 'Q301', ch: 'L3', type: 'ME', q: 'Qual é o texto base da Lição 03 (“Malaquias: a sacralidade da família”)?', opts: ['Ml 4.1-6', 'Ml 1.1; 2.10-16', 'Ml 1.6-14', 'Ml 3.10-11'], ans: [1], exp: 'O texto base da Lição 03 é Ml 1.1; 2.10-16. (Ml 3.10-11 é o texto base da Lição 04.)' },
    { id: 'Q302', ch: 'L3', type: 'ME', q: 'Qual é a diferença entre “Malakhyah” e “Maleachy” na Lição 03?', opts: ['Malakhyah = “meu mensageiro”; Maleachy = “peso profético”', 'Malakhyah = “anjo/mensageiro de Jeová”; Maleachy = “meu mensageiro”', 'Malakhyah é grego; Maleachy é hebraico', 'Ambos significam “Sufa de Zebulom”'], ans: [1], exp: 'Cuidado com troca na prova: Malakhyah (completo) = “anjo” ou “mensageiro de Jeová”; Maleachy (abreviado) = “meu mensageiro”.' },
    { id: 'Q303', ch: 'L3', type: 'ME', q: 'Segundo a Lição 03, em quantas partes o livro de Malaquias se organiza?', opts: ['6 partes (“vós dizeis” / “perguntais”)', '12 partes', '4 partes', '3 partes'], ans: [0], exp: 'São 6 partes (Ml 1.2,6; 2.14,17; 3.7,13) — não confundir com os 3 capítulos na Bíblia Hebraica!' },
    { id: 'Q304', ch: 'L3', type: 'ME', q: 'Quantos capítulos Malaquias possui na Bíblia Hebraica?', opts: ['2 capítulos', '4 capítulos idênticos ao português', '6 capítulos', '3 capítulos (os 6 versículos do cap. 4 foram deslocados para o fim do cap. 3)'], ans: [3], exp: 'Na Bíblia Hebraica são 3 capítulos (Ml 3.19–24 = Ml 4.1–6 em português).' },
    { id: 'Q305', ch: 'L3', type: 'ME', q: 'Qual palavra hebraica abre a profecia de Malaquias (Ml 1.1)?', opts: ['Massa (“peso, sentença pesada, oráculo, pronunciamento, profecia”)', 'Olah (“fazer subir”)', 'Wayyiqra (“e chamou”)', 'Porneia (“prostituição”)'], ans: [0], exp: 'Massa também ocorre em Hc 1.1 e Zc 9.1; 12.1.' },
    { id: 'Q306', ch: 'L3', type: 'ME', q: 'Na Lição 03 (item 2.1), quem foi nomeado governador da Judeia em 537 a.C.?', opts: ['Neemias', 'Artaxerxes I', 'Zorobabel', 'Esdras'], ans: [2], exp: 'Zorobabel foi nomeado governador em 537 a.C., e nenhum filho dele o sucedeu (Elissen, 2004, p. 344).' },
    { id: 'Q307', ch: 'L3', type: 'ME', q: 'Assinale a ordem cronológica CORRETA apresentada na Lição 03 (item 2.2):', opts: ['Zorobabel (537) → Templo (516) → Esdras (457) → muros/Neemias (444)', 'Templo (516) → Esdras (457) → Zorobabel (537) → muros (444)', 'Templo (516) → Zorobabel (537) → muros (444) → Esdras (457)', 'Zorobabel (537) → Esdras (457) → Templo (516) → muros (444)'], ans: [0], exp: 'Sequência exata da apostila: 537 (Zorobabel), 516 (Templo), 457 (Esdras), 444 (muros e Neemias).' },
    { id: 'Q308', ch: 'L3', type: 'ME', q: 'Qual rei da Pérsia governou entre 465 e 425 a.C., em cuja corte Neemias trabalhava?', opts: ['Ciro, o Grande', 'Nabucodonosor', 'Dario II', 'Artaxerxes I, chamado Longímano'], ans: [3], exp: 'Neemias voltou à metrópole “no ano trinta e dois de Artaxerxes” (Ne 13.6,7). Ausência: 433–425 a.C. (2.1 cita 432 a.C.).' },
    { id: 'Q309', ch: 'L3', type: 'ME', q: 'Qual termo grego traduzido por “prostituição” é a exceção citada por Jesus para o divórcio (Mt 5.32; 19.9)?', opts: ['Massa', 'Anátema', 'Porneia', 'Leuitikón'], ans: [2], exp: 'Porneia abrange adultério e outras imoralidades sexuais. Mesmo assim, perdão e restauração são a preferência de Deus (Ml 2.16).' },
    { id: 'Q310', ch: 'L3', type: 'ME', q: 'Qual é a sequência exata das 3 promessas aos dizimistas na Lição 03 (item 3.4)?', opts: ['Restauração (Ml 3.10), perdão (Ml 3.11) e vitória (Ml 3.12)', 'Proteção (Ml 3.10), multiplicação (Ml 3.11) e paz (Ml 3.12)', 'Prosperidade (Ml 3.10), saúde (Ml 3.11) e proteção (Ml 3.12)', 'Multiplicação (Ml 3.10), proteção (Ml 3.11) e prosperidade material (Ml 3.12)'], ans: [3], exp: 'Decore os versículos: 3.10 = multiplicação; 3.11 = proteção; 3.12 = prosperidade material.' },
    { id: 'Q311', ch: 'L3', type: 'ME', q: 'Em qual passagem do NT é retomada a declaração “amei a Jacó e aborreci Esaú” (Ml 1.2,3)?', opts: ['Mateus 19.6', 'Hebreus 10.22', 'Romanos 9.13', 'Romanos 12.1'], ans: [2], exp: 'Soares (2003, p. 221) aponta a citação em Rm 9.13.' },
    { id: 'Q312', ch: 'L3', type: 'VF', q: 'Verdadeiro ou Falso: No livro de Malaquias, Neemias e os muros de Jerusalém não são mencionados.', opts: ['Verdadeiro', 'Falso'], ans: [0], exp: 'Verdadeiro! Também não são mencionados a construção da Casa de Deus nem Esdras — indicando que o Templo já estava pronto.' },
    { id: 'Q313', ch: 'L3', type: 'VF', q: 'Verdadeiro ou Falso: Durante o exílio na Babilônia, a idolatria de Judá foi definitivamente erradicada (Introdução da L03).', opts: ['Verdadeiro', 'Falso'], ans: [0], exp: 'Verdadeiro! Após o exílio, o problema passou a ser o relacionamento com Deus e com a família.' },
    { id: 'Q314', ch: 'L3', type: 'VF', q: 'Verdadeiro ou Falso: Segundo a Lição 03, a proteção contra o devorador é prometida em Ml 3.10.', opts: ['Verdadeiro', 'Falso'], ans: [1], exp: 'Falso! Ml 3.10 promete multiplicação; a proteção é em Ml 3.11 e a prosperidade material em Ml 3.12.' },
    { id: 'Q315', ch: 'L3', type: 'VF', q: 'Verdadeiro ou Falso: O Novo Testamento identifica a vinda de Elias (Ml 4.5,6) com João Batista (Mc 1.2; Mt 11.10,14; 17.11).', opts: ['Verdadeiro', 'Falso'], ans: [0], exp: 'Verdadeiro! Precursor do Messias anunciado junto ao “Sol da Justiça” (Ml 4.2).' },
    { id: 'Q316', ch: 'L3', type: 'MS', q: 'Marque TODAS as afirmações corretas sobre o contexto e a mensagem da Lição 03:', opts: ['Sem dízimos, as colheitas fracassaram.', 'Segundo a tradição, Malaquias era levita nascido em Sufa de Zebulom.', 'Em Rm 12.1 somos chamados a oferecer os corpos em “culto racional”.', 'O texto bíblico de Ml 1.1 identifica os pais e a cidade natal de Malaquias.'], ans: [0, 1, 2], exp: 'A Bíblia NÃO informa pais, cidade natal nem época; “Grande Sinagoga” e “Sufa de Zebulom” são tradições (Moody, sd, p. 26).' },
    { id: 'Q317', ch: 'L3', type: 'MS', q: 'Marque TODOS os três princípios finais de Malaquias para Judá e para a Igreja (Considerações finais da L03):', opts: ['Culto verdadeiro', 'Retorno da idolatria babilônica', 'União indissolúvel do casamento', 'Observância dos dízimos e ofertas'], ans: [0, 2, 3], exp: 'Os três princípios finais são: culto verdadeiro, casamento indissolúvel e dízimos e ofertas.' },

    // ==================== LIÇÃO 04 (17 questões) ====================
    { id: 'Q401', ch: 'L4', type: 'ME', q: 'Qual é o texto base da Lição 04 (“A verdadeira adoração e o cuidado com o sagrado…”)?', opts: ['Ml 2.10-16', 'Ml 4.5,6', 'Ml 1.6-14', 'Ml 3.10-11'], ans: [3], exp: 'Alerta de pegadinha! O texto base é Ml 3.10-11 (dízimos), embora o corpo da lição se concentre em Ml 1.6-14.' },
    { id: 'Q402', ch: 'L4', type: 'ME', q: 'Em Ml 1.6-7 (item 1.1 da L04), em que consistia a “negligência” ao sacrificar?', opts: ['Recusar-se totalmente a entrar no Templo', 'Sacrificar à própria maneira', 'Não atentar para o modo como ofereciam os sacrifícios', 'Ser o mais mesquinho possível'], ans: [2], exp: 'Conveniência = mesquinhez; negligência = não atentar para o modo; completa desobediência = sacrificar à própria maneira.' },
    { id: 'Q403', ch: 'L4', type: 'ME', q: 'Em Ml 1.12-13 (item 1.2 da L04), o que diziam os sacerdotes entediados diante do altar?', opts: ['“Que canseira!” (ou “Que tédio!”)', '“O Templo ainda está destruído!”', '“Não temos ofertas!”', '“Não há profeta entre nós!”'], ans: [0], exp: 'Eles suspiravam de enfado, considerando a adoração “muito enfadonha” (Aplicação Pessoal, 2007, p. 1202).' },
    { id: 'Q404', ch: 'L4', type: 'ME', q: 'Quais profetas motivaram o povo a reconstruir o Templo (L04, item 1.3 — Lopes, 2026)?', opts: ['Esdras e Neemias', 'Ageu e Zacarias', 'Isaías e Jeremias', 'Elias e Eliseu'], ans: [1], exp: 'Não troque! Quem motivou a reconstrução do templo foram Ageu e Zacarias, não Esdras e Neemias.' },
    { id: 'Q405', ch: 'L4', type: 'ME', q: 'Complete Ml 1.10 citado na Lição 04: “Eu não tenho ______ em vós, diz o Senhor dos Exércitos, nem aceitarei da vossa mão a vossa ______.”', opts: ['agrado; oferta', 'prazer; adoração', 'prazer; oferta', 'alegria; oblação'], ans: [2], exp: 'Citação literal na L04 (item 1.3): “Eu não tenho prazer em vós… nem aceitarei da vossa mão a vossa oferta.”' },
    { id: 'Q406', ch: 'L4', type: 'ME', q: 'Segundo a 2ª verdade de Lopes (2026) na L04, o culto é “bíblico ou é ______”:', opts: ['conveniente', 'antropocêntrico', 'ritualista', 'anátema'], ans: [3], exp: '“O culto é bíblico ou é anátema.” Deus não aceita fogo estranho nem nada menos que o melhor!' },
    { id: 'Q407', ch: 'L4', type: 'ME', q: 'Qual é o oposto de “teocêntrica” citado na Lição 04 (item 2.2)?', opts: ['Cristocêntrica', 'Antropocêntrico (homem no centro)', 'Ultracircunstancial', 'Sincera'], ans: [1], exp: 'Na verdadeira adoração não há lugar para o espelho: Deus no centro (teocêntrica), não o homem (antropocêntrico).' },
    { id: 'Q408', ch: 'L4', type: 'ME', q: 'O que significa dizer que a adoração genuína é “ultracircunstancial” (L04, item 2.4)?', opts: ['Depende apenas da emoção do momento', 'Acontece apenas em dias de festa', 'Exige prosperidade material primeiro', 'Não depende de circunstâncias favoráveis'], ans: [3], exp: 'Adora na abundância e na escassez, na alegria e na tristeza (2Cr 20; At 16.25; Fp 4.12,13; Hc 3.17,18).' },
    { id: 'Q409', ch: 'L4', type: 'ME', q: 'Qual referência bíblica real corresponde ao trecho sobre fazer tudo em nome de Cristo que a apostila atribui a “Filipenses 3.17”?', opts: ['Malaquias 3.17', 'Colossenses 3.17 (Cl 3.17)', 'Romanos 12.1', 'Atos 10.25'], ans: [1], exp: 'Alerta de banca! Na apostila está grafado Filipenses 3.17, mas o conteúdo bíblico corresponde a Colossenses 3.17.' },
    { id: 'Q410', ch: 'L4', type: 'ME', q: 'Sobre a referência “At 10.45” usada pela Lição 04 no item 2.2 (prostração reverente), é correto saber que:', opts: ['At 10.45 não trata de prostração (talvez a intenção fosse At 10.25)', 'At 10.45 é sobre o Dia da Expiação', 'At 10.45 cita o Sol da Justiça', 'At 10.45 resume Rm 12.1'], ans: [0], exp: 'Fora da apostila: em At 10.25 Cornélio se prostra aos pés de Pedro; At 10.45 trata do dom do Espírito Santo sobre os gentios.' },
    { id: 'Q411', ch: 'L4', type: 'ME', q: 'Em que passagem bíblica a Conclusão da Lição 04 lembra que Deus examina a motivação do coração (e qual a oração de Davi)?', opts: ['Ml 4.2 e Rm 9.13', 'Sl 95.6 e Êx 3.5', '1Sm 16.7 e Sl 139.1,2', 'Lv 19.18 e 1Pe 1.16'], ans: [2], exp: 'Deus examina a motivação do coração (1Sm 16.7); oração de Davi: “Senhor, tu me sondaste e me conheces” (Sl 139.1,2).' },
    { id: 'Q412', ch: 'L4', type: 'VF', q: 'Verdadeiro ou Falso: A primeira verdade destacada em Lopes (2026) na L04 é que a vida do adorador precisa vir antes da oferta.', opts: ['Verdadeiro', 'Falso'], ans: [0], exp: 'Verdadeiro! Se Deus não aceitar nossa vida, também não aceitará nossa oferta.' },
    { id: 'Q413', ch: 'L4', type: 'VF', q: 'Verdadeiro ou Falso: A verdadeira adoração depende de circunstâncias favoráveis para acontecer.', opts: ['Verdadeiro', 'Falso'], ans: [1], exp: 'Falso! Ela é ultracircunstancial (Hc 3.17,18; At 16.25; Fp 4.12,13).' },
    { id: 'Q414', ch: 'L4', type: 'VF', q: 'Verdadeiro ou Falso: Na citação “(Bruce, 2010, p. 2026)” da Lição 04, o número 2026 é o ano de publicação.', opts: ['Verdadeiro', 'Falso'], ans: [1], exp: 'Falso! 2010 é o ano da obra (Comentário Bíblico NVI); “p. 2026” é o número da página!' },
    { id: 'Q415', ch: 'L4', type: 'VF', q: 'Verdadeiro ou Falso: Os sacerdotes em Malaquias ofereciam pão imundo na Casa de Deus, profanando o santuário.', opts: ['Verdadeiro', 'Falso'], ans: [0], exp: 'Verdadeiro! A oferta deles era reflexo da vida errada que levavam (L04, item 1.3).' },
    { id: 'Q416', ch: 'L4', type: 'MS', q: 'Marque TODAS as quatro características da verdadeira adoração apresentadas na Lição 04 (itens 2.1–2.4):', opts: ['Sincera (2.1)', 'Teocêntrica (2.2)', 'Cristocêntrica (2.3)', 'Ultracircunstancial (2.4)'], ans: [0, 1, 2, 3], exp: 'Todas as quatro formam a seção 2 da Lição 04!' },
    { id: 'Q417', ch: 'L4', type: 'MS', q: 'Marque TODAS as atitudes pelas quais pecamos na maneira de cultuar (L04, item 1.3):', opts: ['Irreverência', 'Superficialidade', 'Sinceridade de coração', 'Leviandade'], ans: [0, 1, 3], exp: 'Na L04 (1.3): pecamos pela irreverência, superficialidade e leviandade.' }
  ];

  const SHORT_ANSWERS = [
    // L1
    { id: 'S101', ch: 'L1', q: 'Qual é o nome hebraico de Levítico (Lv 1.1)?', accepted: ['wayyiqra', 'vayiqra'], hint: 'Começa com W e significa “E chamou”.', exp: 'Wayyiqra (“E chamou […]”).' },
    { id: 'S102', ch: 'L1', q: 'Quantas vezes se repete “Disse o Senhor a Moisés” em Levítico?', accepted: ['56', '56 vezes'], hint: 'Entre 50 e 60.', exp: '56 vezes.' },
    { id: 'S103', ch: 'L1', q: 'Quantas vezes a palavra “santo” ocorre em Levítico?', accepted: ['73', '73 vezes'], hint: 'Entre 70 e 75.', exp: '73 vezes.' },
    { id: 'S104', ch: 'L1', q: 'Qual é a data aproximada de escrita de Levítico (a.C.) na apostila?', accepted: ['1440', '1440 ac', '1440 a c'], hint: 'Elissen, 1984, p. 25.', exp: 'Por volta de 1440 a.C.' },
    { id: 'S105', ch: 'L1', q: 'Que capítulo de Levítico é chamado de “Sermão do Monte” do AT?', accepted: ['19', 'cap 19', 'capitulo 19', 'lv 19'], hint: 'Entre 18 e 20.', exp: 'Capítulo 19 (Elissen, 1993, p. 41).' },
    { id: 'S106', ch: 'L1', q: 'Que livro do NT alguns consideram um comentário de Levítico?', accepted: ['hebreus'], hint: 'Epístola com Hb 7.11 e Hb 10.22.', exp: 'Hebreus (Champlin, 2001, p. 479).' },
    // L2
    { id: 'S201', ch: 'L2', q: 'Termo hebraico do holocausto que significa “fazer subir”:', accepted: ['olah', 'ola'], hint: '4 letras, começa com O.', exp: 'Olah (Lv 1.3-5).' },
    { id: 'S202', ch: 'L2', q: 'Verbo hebraico ligado a “shelami” (oferta pacífica):', accepted: ['shalom'], hint: 'Significa paz/completude.', exp: 'Shalom (Lv 3.1-17).' },
    { id: 'S203', ch: 'L2', q: 'Outro nome dado à oferta de manjares na Lição 02:', accepted: ['oblacao'], hint: 'Começa com O.', exp: 'Oblação (Lv 2.1-16).' },
    { id: 'S204', ch: 'L2', q: 'Na oferta de manjares, que elemento representa a santidade de Deus que impede o fermento?', accepted: ['sal'], hint: 'Aliança eterna e incorruptível.', exp: 'Sal.' },
    { id: 'S205', ch: 'L2', q: 'Na oferta de manjares, qual elemento simboliza a unção do Espírito Santo?', accepted: ['azeite', 'oleo'], hint: 'Derramado sobre a oferta.', exp: 'Azeite.' },
    { id: 'S206', ch: 'L2', q: 'Nome da tampa da Arca da Aliança no Santo dos Santos (Lv 16):', accepted: ['propiciatorio'], hint: 'Começa com P.', exp: 'Propiciatório.' },
    // L3
    { id: 'S301', ch: 'L3', q: 'Forma abreviada de Malaquias que significa “meu mensageiro”:', accepted: ['maleachy', 'malakhi', 'malaquias'], hint: 'Na apostila: começa com M e termina com y.', exp: 'Maleachy (“meu mensageiro”).' },
    { id: 'S302', ch: 'L3', q: 'Palavra hebraica que abre Malaquias 1.1 (“peso, sentença pesada”):', accepted: ['massa'], hint: '5 letras.', exp: 'Massa.' },
    { id: 'S303', ch: 'L3', q: 'Quantos capítulos Malaquias possui na Bíblia Hebraica?', accepted: ['3', 'tres', '3 capitulos'], hint: 'Um a menos que em português.', exp: '3 capítulos.' },
    { id: 'S304', ch: 'L3', q: 'Em que ano (a.C.) Zorobabel foi nomeado governador da Judeia?', accepted: ['537', '537 ac', '537 a c'], hint: 'Início da cronologia da L03.', exp: '537 a.C.' },
    { id: 'S305', ch: 'L3', q: 'Em que ano (a.C.) o Templo foi reconstruído (L03, item 2.2)?', accepted: ['516', '516 ac', '516 a c'], hint: '21 anos após 537 a.C.', exp: '516 a.C.' },
    { id: 'S306', ch: 'L3', q: 'Palavra grega para “prostituição” na exceção conjugal citada por Jesus (Mt 19.9):', accepted: ['porneia'], hint: '7 letras, começa com P.', exp: 'Porneia.' },
    // L4
    { id: 'S401', ch: 'L4', q: 'Qual é o texto base (referência) da Lição 04?', accepted: ['ml 3 10 11', 'ml3 10 11', 'ml 310 11', 'malaquias 3 10 11', 'ml 3.10-11', '3 10 11', '3.10-11'], hint: 'Capítulo 3 de Malaquias, dois versículos.', exp: 'Ml 3.10-11.' },
    { id: 'S402', ch: 'L4', q: 'Qual palavra usada por Lopes (2026) completa: “o culto é bíblico ou é ______”?', accepted: ['anatema'], hint: 'Começa com A.', exp: 'Anátema.' },
    { id: 'S403', ch: 'L4', q: 'Termo que designa o erro oposto à adoração teocêntrica (homem no centro):', accepted: ['antropocentrico', 'antropocentrica', 'antropocentrismo'], hint: 'Começa com “antropo”.', exp: 'Antropocêntrico.' },
    { id: 'S404', ch: 'L4', q: 'Característica da adoração que independe de circunstâncias favoráveis:', accepted: ['ultracircunstancial'], hint: 'Começa com “ultra”.', exp: 'Ultracircunstancial.' },
    { id: 'S405', ch: 'L4', q: 'Expressão de Romanos 12.1 presente na Reflexão da Lição 04:', accepted: ['culto racional'], hint: 'Duas palavras.', exp: 'Culto racional.' },
    { id: 'S406', ch: 'L4', q: 'Qual a referência bíblica real (não Fp 3.17) para fazer tudo em nome de Cristo?', accepted: ['cl 3 17', 'colossenses 3 17', 'cl3 17'], hint: 'Carta aos Colossenses.', exp: 'Colossenses 3.17 (Cl 3.17).' }
  ];

  const FLASHCARDS = [
    { id: 'F101', ch: 'L1', front: 'Lição 01 — Título & Texto Base', back: '“Levítico, adoração e serviço ao Senhor” • Lv 27.28-34.' },
    { id: 'F102', ch: 'L1', front: 'Wayyiqra × Levítico (L01)', back: 'Wayyiqra = “E chamou […]” (Lv 1.1). Levítico = “relativo aos levitas” (apostila: Vulgata ← Septuaginta).' },
    { id: 'F103', ch: 'L1', front: '56×, 73× e ≈40× em Levítico', back: '56× “Disse o Senhor a Moisés” • 73× “santo” • ≈40 citações no NT.' },
    { id: 'F104', ch: 'L1', front: 'Apelidos de Hebreus e de Lv 19', back: 'Hebreus = “comentário de Levítico no NT” • Lv 19 = “Sermão do Monte” do AT.' },
    { id: 'F105', ch: 'L1', front: 'Três filhos de Levi (Nm 26.57)', back: 'Gérson, Coate e Merari (Arão e filhos = sacerdócio; demais = tarefas auxiliares).' },
    { id: 'F106', ch: 'L1', front: '5 ofertas na tabela da L01', back: 'Holocausto (devoção) • Manjares (honra/pertencemos a Deus) • Pacífica (agradecimento/paz) • Pecado (sem intenção) • Culpa (compensação).' },
    { id: 'F107', ch: 'L1', front: 'Reflexão da Lição 01', back: '“A verdadeira adoração a Deus é evidenciada mediante o serviço voluntário, santo e amoroso ao Reino.”' },

    { id: 'F201', ch: 'L2', front: 'Lição 02 — Título & Texto Base', back: '“A beleza e a glória do culto levítico” • Lv 9.15.24 (grafia da apostila).' },
    { id: 'F202', ch: 'L2', front: '6 princípios da adoração no AT (L02)', back: '1. Verdadeira • 2. Exclusiva • 3. Sacrificial • 4. Reverente • 5. Alegre • 6. Respeitada (coletiva, Lv 23).' },
    { id: 'F203', ch: 'L2', front: 'Olah & Shelami / Shalom', back: 'Olah = “fazer subir” (holocausto) • Shelami/Shalom = paz, ser completo (pacífica).' },
    { id: 'F204', ch: 'L2', front: 'Manjares (L02, item 2.2)', back: 'Trigo (cruz) • Fogo (provação) • Incenso (fragrância) • Sem fermento (verdade) • Azeite (Espírito) • Sal (santidade/aliança).' },
    { id: 'F205', ch: 'L2', front: 'Dia da Expiação (Lv 16)', back: 'Sumo sacerdote entrava no Santo dos Santos: primeiro por si mesmo, depois pela nação no propiciatório.' },
    { id: 'F206', ch: 'L2', front: 'Novilho e aves (L02, item 2.5)', back: 'Novilho = servo paciente e sofredor • Aves = inocência e pobreza (Lv 5.7; 2Co 8.9).' },
    { id: 'F207', ch: 'L2', front: 'Apelido de Levítico na L02', back: '“Evangelho do Antigo Testamento” (por apontar diretamente para a cruz).' },

    { id: 'F301', ch: 'L3', front: 'Lição 03 — Título & Texto Base', back: '“Malaquias: a sacralidade da família” • Ml 1.1; 2.10-16.' },
    { id: 'F302', ch: 'L3', front: 'Malakhyah × Maleachy', back: 'Malakhyah = “anjo/mensageiro de Jeová” • Maleachy = “meu mensageiro”.' },
    { id: 'F303', ch: 'L3', front: 'Massa & 6 partes / 3 capítulos', back: 'Massa = peso/sentença/oráculo (Ml 1.1). 6 partes no livro; 3 capítulos na Bíblia Hebraica.' },
    { id: 'F304', ch: 'L3', front: 'Cronologia pós-exílica (L03)', back: '537 (Zorobabel) → 516 (Templo) → 457 (Esdras) → 444 (muros/Neemias) → 432 / 433–425 a.C.' },
    { id: 'F305', ch: 'L3', front: 'Artaxerxes I, Longímano', back: 'Rei da Pérsia de 465 a 425 a.C.; “ano trinta e dois” em Ne 13.6,7 (ausência de Neemias: 433–425 a.C. em 1.3; volta: 432 a.C. em 2.1).' },
    { id: 'F306', ch: 'L3', front: 'Matrimônio & Porneia (L03)', back: 'União indissolúvel (Mt 19.6); exceção: porneia (Mt 5.32; 19.9); preferência de Deus: perdão/restauração (Ml 2.16).' },
    { id: 'F307', ch: 'L3', front: '3 promessas aos dizimistas (L03)', back: 'Multiplicação (Ml 3.10) • Proteção (Ml 3.11) • Prosperidade material (Ml 3.12).' },

    { id: 'F401', ch: 'L4', front: 'Lição 04 — Texto Base & Reflexão', back: 'Ml 3.10-11 • “Devemos adorar a Deus ‘em espírito e em verdade’, a partir de um ‘culto racional’.”' },
    { id: 'F402', ch: 'L4', front: '3 erros ao sacrificar (Ml 1.6-7)', back: '1. Conveniência (mesquinhez) • 2. Negligência (modo) • 3. Completa desobediência (própria maneira).' },
    { id: 'F403', ch: 'L4', front: '2 verdades (Lopes, 2026)', back: '1ª: A vida do adorador vem antes da oferta. • 2ª: O culto é bíblico ou é anátema.' },
    { id: 'F404', ch: 'L4', front: '4 características da verdadeira adoração (L04)', back: 'Sincera • Teocêntrica • Cristocêntrica • Ultracircunstancial.' },
    { id: 'F405', ch: 'L4', front: 'Quem motivou a reconstrução do Templo?', back: 'Ageu e Zacarias (não Esdras e Neemias!).' },
    { id: 'F406', ch: 'L4', front: 'Pegadinhas Fp 3.17 / At 10.45 / Bruce', back: 'Fp 3.17 → Cl 3.17 • At 10.45 → At 10.25 • Bruce (2010, p. 2026 = página!).' },
    { id: 'F407', ch: 'L4', front: 'Conclusão da Lição 04', back: 'Deus examina a motivação do coração (1Sm 16.7); oração de Davi (Sl 139.1,2).' }
  ];

  const PAIR_ROUNDS = [
    {
      title: 'Hebraico, Grego & Significados',
      pairs: [
        ['Wayyiqra', '“E chamou […]” (Lv 1.1)'],
        ['Leuitikón', '“Relativo aos levitas”'],
        ['Olah', '“Fazer subir” (holocausto)'],
        ['Shelami / Shalom', 'Paz e completude (Lv 3)'],
        ['Malakhyah', '“Mensageiro de Jeová”'],
        ['Maleachy', '“Meu mensageiro”']
      ]
    },
    {
      title: 'Oferta de Manjares (L02, item 2.2)',
      pairs: [
        ['Trigo esmagado', 'Sofrimento na cruz'],
        ['Fogo', 'Provação até a morte'],
        ['Incenso', 'Fragrância da vida de Cristo'],
        ['Ausência de fermento', 'Compromisso com a verdade'],
        ['Azeite', 'Unção do Espírito Santo'],
        ['Sal', 'Santidade e aliança eterna']
      ]
    },
    {
      title: 'Cronologia & Datas da Apostila',
      pairs: [
        ['1440 a.C.', 'Escrita de Levítico (L01)'],
        ['537 a.C.', 'Zorobabel governador (L03)'],
        ['516 a.C.', 'Templo reconstruído (L03)'],
        ['457 a.C.', 'Esdras restaura o culto'],
        ['444 a.C.', 'Muros e Neemias'],
        ['465–425 a.C.', 'Reinado de Artaxerxes I']
      ]
    },
    {
      title: 'Textos-Base, Referências & Conceitos',
      pairs: [
        ['Lv 27.28-34', 'Texto base da Lição 01'],
        ['Lv 9.15.24', 'Texto base da Lição 02'],
        ['Ml 1.1; 2.10-16', 'Texto base da Lição 03'],
        ['Ml 3.10-11', 'Texto base da Lição 04'],
        ['Ml 3.12', 'Prosperidade material'],
        ['1Sm 16.7', 'Deus examina o coração']
      ]
    }
  ];

  const CHRONO_ROUNDS = [
    {
      title: 'Coloque em ordem a cronologia da Lição 03 (pós-exílio):',
      items: [
        '537 a.C. — Zorobabel nomeado governador da Judeia',
        '516 a.C. — Templo reconstruído',
        '457 a.C. — Esdras restaura o culto',
        '444 a.C. — Muros reerguidos; Neemias assume o governo',
        '433–425 a.C. (432*) — Ausência de Neemias / Malaquias'
      ]
    },
    {
      title: 'Ordene os 6 princípios da adoração no AT (Lição 02, 1.1 a 1.6):',
      items: [
        '1.1 — A adoração deve ser verdadeira (Abel × Caim)',
        '1.2 — A adoração deve ser exclusiva a Deus (Êx 20.3)',
        '1.3 — A adoração deve ser sacrificial (Lv 16)',
        '1.4 — A adoração deve ser reverente (Êx 3.1-5)',
        '1.5 — A adoração deve ser alegre (Sl 100; 150)',
        '1.6 — A adoração deve ser respeitada (coletiva, Lv 23)'
      ]
    },
    {
      title: 'Ordene as cinco ofertas de Levítico 1 a Levítico 5:',
      items: [
        'Lv 1 — Holocausto (Olah)',
        'Lv 2 — Oferta de manjares (oblação)',
        'Lv 3 — Oferta pacífica / da paz (shelami)',
        'Lv 4 — Oferta pelo pecado',
        'Lv 5 — Oferta pela culpa'
      ]
    }
  ];

  const SCHEDULE_ITEMS = [
    { id: 'SC1', label: 'Decorar os 4 títulos, reflexões e textos-base (Lv 27.28-34; Lv 9.15.24; Ml 1.1; 2.10-16; Ml 3.10-11).' },
    { id: 'SC2', label: 'Estudar a Lição 01 (Wayyiqra, Vulgata/LXX, 56×, 73×, ≈40×, 1440 a.C., Lv 19.18, filhos de Levi).' },
    { id: 'SC3', label: 'Ler Lv 1–5, 8–9, 16, 19, 23 e 27 na Bíblia ARC (versão usada na prova de 2025).' },
    { id: 'SC4', label: 'Dominar a Lição 02 (6 princípios, Dia da Expiação, tipologia de Manjares, novilho e aves).' },
    { id: 'SC5', label: 'Estudar a Lição 03 (Malakhyah × Maleachy, cronologia 537→432, porneia, Ml 3.10–12).' },
    { id: 'SC6', label: 'Ler Malaquias 1–4 inteiro na Bíblia ARC (inclui Ml 2.10-16, não detalhado na lição).' },
    { id: 'SC7', label: 'Dominar a Lição 04 (3 erros, 2 verdades, 4 características) + todos os Alertas de Banca.' },
    { id: 'SC8', label: 'Fazer pelo menos 2 simulados cronometrados com nota ≥ 8,0.' }
  ];

  const MEDALS = [
    { id: 'M1', icon: '📖', title: 'Primeiro Passo', desc: 'Leia sua primeira lição completa.', check: (s) => s.readLessons.length >= 1 },
    { id: 'M2', icon: '📚', title: 'Apostila Zerada', desc: 'Conclua a leitura das 4 lições oficiais.', check: (s) => s.readLessons.length >= 4 },
    { id: 'M3', icon: '🔥', title: 'Chama no Altar', desc: 'Alcance sequência de 5 acertos seguidos.', check: (s) => s.bestStreak >= 5 },
    { id: 'M4', icon: '🎯', title: 'Mira Certeira', desc: 'Acerte 20 questões no total.', check: (s) => s.totalCorrect >= 20 },
    { id: 'M5', icon: '⚡', title: 'Ritmo de Prova', desc: 'Alcance 50 questões respondidas.', check: (s) => s.totalAnswered >= 50 },
    { id: 'M6', icon: '🧠', title: 'Leitner Ativo', desc: 'Evolua pelo menos 5 flashcards.', check: (s) => Object.keys(s.srs).length >= 5 },
    { id: 'M7', icon: '🏅', title: 'Simulado Feito', desc: 'Entregue seu primeiro simulado.', check: (s) => s.examHistory.length >= 1 },
    { id: 'M8', icon: '👑', title: 'Excelência ≥ 8,0', desc: 'Tire nota 8,0 ou maior em um simulado.', check: (s) => s.examHistory.some((e) => e.grade >= 8) },
    { id: 'M9', icon: '✅', title: 'Plano Completo', desc: 'Conclua todos os 8 itens do cronograma.', check: (s) => s.scheduleDone.length >= 8 }
  ];

  window.ALTAR_QUESTOES = {
    QUESTIONS, SHORT_ANSWERS, FLASHCARDS,
    PAIR_ROUNDS, CHRONO_ROUNDS, SCHEDULE_ITEMS, MEDALS
  };
})();
