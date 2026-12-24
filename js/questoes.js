/* Arena do Altar v1.1 — Banco de Questões, Desafios, Flashcards & Jogos */
(function () {
  'use strict';

  const QUESTIONS = [
    // ==================== LIÇÃO 01 (17 questões) ====================
    { id: 'Q101', ch: 'L1', type: 'ME', q: 'Qual é o significado do título hebraico "Wayyiqra", atribuído ao livro de Levítico?', opts: ['"E chamou"', '"Referente aos levitas"', '"A lei dos sacerdotes"', '"A nuvem da glória"'], ans: [0], exp: 'Em hebraico o livro começa com Wayyiqra ("e chamou", Lv 1.1). O título "Levítico" veio do grego Leuitikón (LXX).' },
    { id: 'Q102', ch: 'L1', type: 'ME', q: 'De qual tradução antiga se originou o nome "Levítico" ("referente aos levitas")?', opts: ['Septuaginta grega (LXX)', 'Targum aramaico', 'Peshitta siríaca', 'Código de Aleppo'], ans: [0], exp: 'A tradução grega Septuaginta (LXX) deu o título Leuitikón ("referente aos levitas").' },
    { id: 'Q103', ch: 'L1', type: 'ME', q: 'Segundo a datação clássica adotada na apostila, em que período Levítico foi escrito?', opts: ['Por volta de 1440 a.C.', 'Por volta de 537 a.C.', 'Por volta de 433 a.C.', 'Por volta de 970 a.C.'], ans: [0], exp: 'Atribuído a Moisés, escrito por volta de 1440 a.C. junto ao Monte Sinai, logo após Êxodo 40.' },
    { id: 'Q104', ch: 'L1', type: 'ME', q: 'O versículo inicial de Levítico (Lv 1.1) dá continuidade direta à conclusão de qual capítulo bíblico?', opts: ['Êxodo 40', 'Gênesis 50', 'Números 1', 'Deuteronômio 34'], ans: [0], exp: 'Lv 1.1 continua Êxodo 40, logo após a glória do Senhor encher o Tabernáculo.' },
    { id: 'Q105', ch: 'L1', type: 'ME', q: 'Aproximadamente quantas vezes a expressão "Disse o Senhor a Moisés" aparece em Levítico?', opts: ['56 vezes', '12 vezes', '40 vezes', '73 vezes'], ans: [0], exp: 'São cerca de 56 ocorrências de "Disse o Senhor a Moisés"; já "santo" (e derivadas) aparece cerca de 73 vezes.' },
    { id: 'Q106', ch: 'L1', type: 'ME', q: 'Aproximadamente quantas vezes a palavra "santo" e suas derivadas aparecem em Levítico?', opts: ['73 vezes', '56 vezes', '40 vezes', '27 vezes'], ans: [0], exp: 'A palavra "santo" (e derivadas) ocorre cerca de 73 vezes, destacando o propósito de santidade (Lv 19.2).' },
    { id: 'Q107', ch: 'L1', type: 'ME', q: 'Quais foram os três filhos de Levi mencionados na Lição 01?', opts: ['Gérson, Coate e Merari', 'Nadabe, Abiú e Eleazar', 'Ruben, Simeão e Judá', 'Gérson, Arão e Miriã'], ans: [0], exp: 'Os três filhos de Levi foram Gérson, Coate e Merari. Apenas a família de Arão (coatitas) exercia o sacerdócio.' },
    { id: 'Q108', ch: 'L1', type: 'ME', q: 'Aproximadamente quantas vezes Levítico é citado ou aludido no Novo Testamento?', opts: ['Cerca de 40 vezes', 'Cerca de 5 vezes', 'Cerca de 120 vezes', 'Cerca de 73 vezes'], ans: [0], exp: 'Levítico é citado ou aludido cerca de 40 vezes no NT, especialmente na Epístola aos Hebreus.' },
    { id: 'Q109', ch: 'L1', type: 'ME', q: 'Em qual divisão temática de Levítico se encontram as leis das cinco ofertas?', opts: ['Capítulos 1–7', 'Capítulos 8–10', 'Capítulos 11–16', 'Capítulos 17–27'], ans: [0], exp: 'Caps. 1–7 = leis das ofertas; 8–10 = sacerdotes; 11–16 = pureza e Dia da Expiação; 17–27 = Código de Santidade.' },
    { id: 'Q110', ch: 'L1', type: 'ME', q: 'Qual é o conteúdo principal dos capítulos 11–16 de Levítico?', opts: ['Pureza ritual e Dia da Expiação', 'Leis das cinco ofertas', 'Consagração de Arão e filhos', 'Festas solenes e votos finais'], ans: [0], exp: 'Os caps. 11–16 tratam de pureza ritual e do Dia da Expiação.' },
    { id: 'Q111', ch: 'L1', type: 'ME', q: 'Qual família exercia exclusivamente o sacerdócio em Israel?', opts: ['Família de Arão (coatitas)', 'Todos os filhos de Gérson', 'Todos os filhos de Merari', 'Qualquer israelita primogênito'], ans: [0], exp: 'Apenas a família de Arão (linhagem de Coate) exercia o sacerdócio; os demais levitas serviam no transporte e guarda.' },
    { id: 'Q112', ch: 'L1', type: 'VF', q: 'Verdadeiro ou Falso: A forma correta do nome do livro em português é "Levíticos" (no plural).', opts: ['Verdadeiro', 'Falso'], ans: [1], exp: 'Falso! A forma correta é no singular: Levítico.' },
    { id: 'Q113', ch: 'L1', type: 'VF', q: 'Verdadeiro ou Falso: O capítulo 8–10 de Levítico abrange a consagração dos sacerdotes e o episódio de Nadabe e Abiú.', opts: ['Verdadeiro', 'Falso'], ans: [0], exp: 'Verdadeiro! Caps. 8–10 tratam da consagração sacerdotal e da advertência com Nadabe e Abiú.' },
    { id: 'Q114', ch: 'L1', type: 'VF', q: 'Verdadeiro ou Falso: A oferta de manjares (Lv 2) é uma oferta vegetal de gratidão e serviço.', opts: ['Verdadeiro', 'Falso'], ans: [0], exp: 'Verdadeiro! É a única das cinco ofertas que não envolvia sangue.' },
    { id: 'Q115', ch: 'L1', type: 'VF', q: 'Verdadeiro ou Falso: Todos os levitas das famílias de Gérson, Coate e Merari podiam entrar no Santo dos Santos como sacerdotes.', opts: ['Verdadeiro', 'Falso'], ans: [1], exp: 'Falso! Apenas a família de Arão exercia o sacerdócio; os demais levitas cuidavam do transporte, guarda e serviço.' },
    { id: 'Q116', ch: 'L1', type: 'MS', q: 'Marque TODAS as afirmações corretas sobre as cinco ofertas de Levítico 1–5:', opts: ['Holocausto (Lv 1) — Olah, consagração total', 'Pacífica (Lv 3) — shelami/shalom, comunhão e paz', 'Pela Culpa (Lv 5) — reparação e restituição', 'Manjares (Lv 2) — oferta com derramamento obrigatório de sangue'], ans: [0, 1, 2], exp: 'Corretas: Holocausto, Pacífica e Pela Culpa. A oferta de manjares (Lv 2) era vegetal e sem sangue.' },
    { id: 'Q117', ch: 'L1', type: 'MS', q: 'Marque TODOS os filhos de Levi mencionados na Lição 01:', opts: ['Gérson', 'Coate', 'Merari', 'Nadabe'], ans: [0, 1, 2], exp: 'Gérson, Coate e Merari eram os três filhos de Levi. Nadabe era filho de Arão.' },

    // ==================== LIÇÃO 02 (17 questões) ====================
    { id: 'Q201', ch: 'L2', type: 'ME', q: 'O que significa o termo hebraico "Olah", ligado ao Holocausto em Levítico 1?', opts: ['"Aquilo que sobe"', '"Aquilo que limpa"', '"Pão da mesa"', '"Voto de paz"'], ans: [0], exp: 'Olah significa "aquilo que sobe", pois o animal era inteiramente queimado no altar como aroma agradável.' },
    { id: 'Q202', ch: 'L2', type: 'ME', q: 'Na tipologia da Oferta de Manjares (Lv 2), o que representa a "flor de farinha de trigo"?', opts: ['Pureza e humanidade perfeita de Cristo', 'Juízo e provação', 'Ação do Espírito Santo', 'Pecado e corrupção'], ans: [0], exp: 'Flor de farinha = pureza e humanidade perfeita de Cristo.' },
    { id: 'Q203', ch: 'L2', type: 'ME', q: 'Na Oferta de Manjares (Lv 2), qual elemento representa a "aliança incorruptível"?', opts: ['Sal', 'Azeite', 'Mel', 'Fermento'], ans: [0], exp: 'O sal aponta para a aliança incorruptível; o azeite aponta para o Espírito Santo.' },
    { id: 'Q204', ch: 'L2', type: 'ME', q: 'Na Oferta de Manjares (Lv 2), quais dois itens eram expressamente proibidos?', opts: ['Fermento e mel', 'Sal e azeite', 'Incenso e trigo', 'Fogo e água'], ans: [0], exp: 'Fermento (pecado/corrupção) e mel (doçura natural transitória) eram proibidos.' },
    { id: 'Q205', ch: 'L2', type: 'ME', q: 'O que simbolizava o "azeite" na Oferta de Manjares (Lv 2)?', opts: ['Ação do Espírito Santo', 'Oração e adoração', 'Juízo e provação', 'Riqueza do ofertante'], ans: [0], exp: 'Azeite = ação do Espírito Santo; incenso = oração e adoração agradável; fogo = juízo e provação.' },
    { id: 'Q206', ch: 'L2', type: 'ME', q: 'O que tipificava o "incenso" na Oferta de Manjares (Lv 2)?', opts: ['Oração e adoração agradável', 'Pecado oculto', 'Restituição material', 'Pureza da farinha'], ans: [0], exp: 'Incenso simbolizava oração e adoração agradável diante de Deus.' },
    { id: 'Q207', ch: 'L2', type: 'ME', q: 'Qual oferta levítica celebrava paz e comunhão entre Deus e o adorador em refeição compartilhada?', opts: ['Pacífica (shelami / shalom — Lv 3)', 'Holocausto (Olah — Lv 1)', 'Pelo Pecado (Lv 4)', 'Pela Culpa (Lv 5)'], ans: [0], exp: 'A oferta pacífica (Lv 3) aponta para Cristo, a nossa paz (Ef 2.14; Cl 1.20).' },
    { id: 'Q208', ch: 'L2', type: 'ME', q: 'Qual animal dos sacrifícios (Lv 1–5) representa "força e serviço — Cristo servo"?', opts: ['Novilho', 'Cordeiro', 'Bode', 'Rola / pombinha'], ans: [0], exp: 'Novilho = força e serviço; cordeiro = mansidão; bode = substituição; aves = acesso aos pobres.' },
    { id: 'Q209', ch: 'L2', type: 'ME', q: 'Qual animal simbolizava acessibilidade aos pobres (Cristo que se fez pobre)?', opts: ['Aves (pombinhas / rolas)', 'Novilho', 'Bode', 'Carneiro de dois anos'], ans: [0], exp: 'Aves permitiam que até os mais pobres se aproximassem do altar (Lv 1–5; Lv 5.7).' },
    { id: 'Q210', ch: 'L2', type: 'ME', q: 'Na tipologia animal, o que o "bode" tipificava principalmente?', opts: ['Substituição (pecado carregado)', 'Humanidade sem sangue', 'Doçura transitória', 'Força de trabalho'], ans: [0], exp: 'O bode apontava para a substituição — o pecado carregado.' },
    { id: 'Q211', ch: 'L2', type: 'ME', q: 'Qual a principal diferença entre a oferta pelo pecado (Lv 4) e a oferta pela culpa (Lv 5)?', opts: ['Lv 4 foca purificação/expiação; Lv 5 enfatiza reparação e restituição', 'Lv 4 não usa sangue; Lv 5 é vegetal', 'Lv 4 era só para estrangeiros; Lv 5 só para reis', 'Não há diferença entre elas'], ans: [0], exp: 'Oferta pelo pecado (Lv 4) = expiação/purificação de erros; oferta pela culpa (Lv 5) = reparação por danos e restituição.' },
    { id: 'Q212', ch: 'L2', type: 'VF', q: 'Verdadeiro ou Falso: A Oferta de Manjares (Lv 2) não envolvia derramamento de sangue.', opts: ['Verdadeiro', 'Falso'], ans: [0], exp: 'Verdadeiro! Era composta por flor de farinha, azeite, incenso, fogo e sal.' },
    { id: 'Q213', ch: 'L2', type: 'VF', q: 'Verdadeiro ou Falso: O mel era incentivado na Oferta de Manjares como símbolo de aliança incorruptível.', opts: ['Verdadeiro', 'Falso'], ans: [1], exp: 'Falso! O sal simbolizava aliança incorruptível; o mel era proibido (doçura natural transitória).' },
    { id: 'Q214', ch: 'L2', type: 'VF', q: 'Verdadeiro ou Falso: Segundo Hb 9.22 e 10.1–10, o sangue dos animais removia o pecado definitivamente.', opts: ['Verdadeiro', 'Falso'], ans: [1], exp: 'Falso! Apenas cobria temporariamente até que Jesus se oferecesse uma vez por todas.' },
    { id: 'Q215', ch: 'L2', type: 'VF', q: 'Verdadeiro ou Falso: O cordeiro/ovelha tipifica mansidão e submissão — o Cordeiro de Deus.', opts: ['Verdadeiro', 'Falso'], ans: [0], exp: 'Verdadeiro! Prefigura Cristo, o Cordeiro manso e submisso.' },
    { id: 'Q216', ch: 'L2', type: 'MS', q: 'Marque TODOS os elementos PERMITIDOS na Oferta de Manjares (Lv 2):', opts: ['Flor de farinha de trigo', 'Incenso e azeite', 'Sal', 'Fermento'], ans: [0, 1, 2], exp: 'Eram usados trigo, fogo, incenso, azeite e sal; fermento e mel eram proibidos.' },
    { id: 'Q217', ch: 'L2', type: 'MS', q: 'Marque TODAS as associações tipológicas corretas:', opts: ['Holocausto (Olah) → entrega total de Cristo (Ef 5.2)', 'Pacífica (Shalom) → Cristo, nossa paz (Ef 2.14)', 'Fogo na oferta de manjares → juízo e provação', 'Fermento → ação pura do Espírito Santo'], ans: [0, 1, 2], exp: 'Azeite aponta para o Espírito Santo; fermento representa pecado/corrupção.' },

    // ==================== LIÇÃO 03 (17 questões) ====================
    { id: 'Q301', ch: 'L3', type: 'ME', q: 'Qual é o significado do nome Malaquias (Malakhyah / Maleachy)?', opts: ['"Meu mensageiro"', '"Deus é forte"', '"Consolador"', '"Voz no deserto"'], ans: [0], exp: 'Malaquias significa "meu mensageiro" (Ml 3.1).' },
    { id: 'Q302', ch: 'L3', type: 'ME', q: 'Por que Malaquias é conhecido como o "selo dos profetas"?', opts: ['Encerra a revelação profética do AT antes dos ~400 anos de silêncio', 'Escreveu o maior livro profético da Bíblia', 'Foi contemporâneo direto de Moisés', 'Escreveu todas as cartas do NT'], ans: [0], exp: 'Ele fecha o Antigo Testamento antes dos cerca de 400 anos de silêncio profético.' },
    { id: 'Q303', ch: 'L3', type: 'ME', q: 'Em que ano ocorreu o decreto de Ciro e o retorno do exílio babilônico?', opts: ['537 a.C.', '516 a.C.', '457 a.C.', '444 a.C.'], ans: [0], exp: '537 a.C. = decreto de Ciro e retorno; 516 a.C. = Templo; 457 a.C. = Esdras; 444 a.C. = muros de Neemias.' },
    { id: 'Q304', ch: 'L3', type: 'ME', q: 'Em que ano o Templo foi reconstruído com Zorobabel, Ageu e Zacarias?', opts: ['516 a.C.', '537 a.C.', '444 a.C.', '433 a.C.'], ans: [0], exp: 'O Templo foi concluído em 516 a.C. sob Zorobabel, com incentivo de Ageu e Zacarias.' },
    { id: 'Q305', ch: 'L3', type: 'ME', q: 'Qual marco histórico pós-exílico aconteceu em 444 a.C.?', opts: ['Neemias reconstrói os muros de Jerusalém', 'Decreto de Ciro', 'Retorno de Esdras', 'Escrita de Levítico'], ans: [0], exp: 'Em 444 a.C. Neemias liderou a reconstrução dos muros.' },
    { id: 'Q306', ch: 'L3', type: 'ME', q: 'Em qual faixa de datas se situa o ministério de Malaquias na cronologia pós-exílica?', opts: ['433–425 a.C. (apostila também cita 432 a.C.)', '586–537 a.C.', '722–700 a.C.', '1440–1400 a.C.'], ans: [0], exp: 'Malaquias profetizou entre 433–425 a.C., e a apostila também cita 432 a.C. em ligação ao período de Neemias.' },
    { id: 'Q307', ch: 'L3', type: 'ME', q: 'Qual é o sentido da palavra hebraica "massa", usada no estilo/abertura de Malaquias (Ml 1.1)?', opts: ['"Sentença" ou "peso" profético', '"Cântico de alegria"', '"Aliança perpétua"', '"Dízimo voluntário"'], ans: [0], exp: 'Massa significa "sentença" ou "peso" profético.' },
    { id: 'Q308', ch: 'L3', type: 'ME', q: 'Em quantas disputas/diálogos o livro de Malaquias está estruturado?', opts: ['6 disputas', '3 disputas', '10 disputas', '12 disputas'], ans: [0], exp: 'São seis disputas em que Deus afirma, o povo questiona ("Em que…?") e o Senhor responde com provas.' },
    { id: 'Q309', ch: 'L3', type: 'ME', q: 'Quantos capítulos o livro de Malaquias possui no texto hebraico original?', opts: ['3 capítulos (Ml 3.19–24 = Ml 4.1–6)', '4 capítulos idênticos ao português', '6 capítulos', '2 capítulos'], ans: [0], exp: 'No hebraico tem apenas 3 capítulos; Ml 3.19–24 corresponde a Ml 4.1–6 em português.' },
    { id: 'Q310', ch: 'L3', type: 'ME', q: 'Qual passagem de Malaquias denuncia especificamente as ofertas defeituosas?', opts: ['Ml 1.6–14', 'Ml 3.10–11', 'Ml 4.5–6', 'Ml 1.2–3'], ans: [0], exp: 'Ml 1.6–14 confronta ofertas defeituosas; já Ml 3.8–11 trata dos dízimos e ofertas no alfoli.' },
    { id: 'Q311', ch: 'L3', type: 'ME', q: 'Qual passagem de Malaquias trata diretamente dos dízimos?', opts: ['Ml 3.10–11 (com Ml 3.8–9)', 'Ml 1.6–14', 'Ml 2.1–3', 'Ml 4.1'], ans: [0], exp: 'Alerta da banca: diferenciar Ml 1.6–14 (ofertas defeituosas) de Ml 3.10–11 (dízimos).' },
    { id: 'Q312', ch: 'L3', type: 'VF', q: 'Verdadeiro ou Falso: A obra de Esdras no período pós-exílico é situada em 457 a.C.', opts: ['Verdadeiro', 'Falso'], ans: [0], exp: 'Verdadeiro! 537 (Ciro), 516 (Templo), 457 (Esdras), 444 (Neemias), 433–425 (Malaquias).' },
    { id: 'Q313', ch: 'L3', type: 'VF', q: 'Verdadeiro ou Falso: Malaquias atuou quando os muros e o Templo ainda estavam totalmente destruídos.', opts: ['Verdadeiro', 'Falso'], ans: [1], exp: 'Falso! Os muros e o Templo já estavam prontos, mas o povo caiu em cinismo e apatia espiritual.' },
    { id: 'Q314', ch: 'L3', type: 'VF', q: 'Verdadeiro ou Falso: Em hebraico, Ml 3.19–24 corresponde a Ml 4.1–6 nas Bíblias em português.', opts: ['Verdadeiro', 'Falso'], ans: [0], exp: 'Verdadeiro! No hebraico Malaquias tem 3 capítulos.' },
    { id: 'Q315', ch: 'L3', type: 'VF', q: 'Verdadeiro ou Falso: Os 400 anos de silêncio profético ocorreram antes do exílio babilônico.', opts: ['Verdadeiro', 'Falso'], ans: [1], exp: 'Falso! Ocorreram após Malaquias, entre o Antigo e o Novo Testamento.' },
    { id: 'Q316', ch: 'L3', type: 'MS', q: 'Marque TODAS as três bênçãos mencionadas na Lição 03 de Malaquias:', opts: ['Amor eletivo de Deus (Ml 1.2–5)', 'Aliança com Levi (Ml 2.4–7)', 'Promessa de restauração e "Sol da Justiça" (Ml 4.2)', 'Promessa da destruição eterna do Templo sem restauração'], ans: [0, 1, 2], exp: 'As três bênçãos destacadas são o amor eletivo, a aliança com Levi e a promessa do Sol da Justiça.' },
    { id: 'Q317', ch: 'L3', type: 'MS', q: 'Marque TODOS os erros espirituais presentes no povo em Malaquias:', opts: ['Ofertas defeituosas', 'Casamentos mistos e divórcio injusto', 'Infidelidade nos dízimos', 'Idolatria exclusiva ao bezerro de ouro no Sinai'], ans: [0, 1, 2], exp: 'Ofertas defeituosas, casamentos mistos/divórcio injusto e roubo nos dízimos marcaram o período de Malaquias.' },

    // ==================== LIÇÃO 04 (17 questões) ====================
    { id: 'Q401', ch: 'L4', type: 'ME', q: 'Em qual passagem Paulo resume Levítico e Malaquias com a expressão "culto racional"?', opts: ['Romanos 12.1', 'Filipenses 3.17', 'Gálatas 5.22', 'Atos 10.45'], ans: [0], exp: 'Rm 12.1: apresentar os corpos em sacrifício vivo, santo e agradável a Deus, que é o vosso culto racional.' },
    { id: 'Q402', ch: 'L4', type: 'ME', q: 'Quantos são os princípios da adoração no AT e quantas são as características em Malaquias comparados na Lição 04?', opts: ['6 princípios no AT × 4 características em Malaquias', '4 princípios no AT × 6 características em Malaquias', '3 princípios no AT × 3 características em Malaquias', '7 princípios no AT × 5 características em Malaquias'], ans: [0], exp: 'São 6 princípios gerais no AT comparados às 4 características específicas em Malaquias.' },
    { id: 'Q403', ch: 'L4', type: 'ME', q: 'Qual é a referência correta para "fazei tudo em nome do Senhor Jesus" (alerta de pegadinha)?', opts: ['Colossenses 3.17 (Cl 3.17)', 'Filipenses 3.17 (Fp 3.17)', 'Atos 10.45', 'Malaquias 3.17'], ans: [0], exp: 'Atenção: o texto correto é Cl 3.17, e não Fp 3.17.' },
    { id: 'Q404', ch: 'L4', type: 'ME', q: 'Em Malaquias 1.6–14, por que as ofertas defeituosas revelavam desprezo ao Senhor?', opts: ['O povo oferecia o que não daria nem ao governador', 'Porque eram ofertas vegetais', 'Porque não usavam mel', 'Porque vinham fora de Jerusalém'], ans: [0], exp: 'O altar recusa "restos"; oferecer animais mancos, cegos ou doentes desonrava o nome do Senhor.' },
    { id: 'Q405', ch: 'L4', type: 'ME', q: 'O que significa a palavra grega "porneia", lembrada no contexto de santidade em Malaquias 2.10–16?', opts: ['Imoralidade sexual', 'Dízimo voluntário', 'Sentença profética', 'Oferta de paz'], ans: [0], exp: 'Porneia refere-se à imoralidade sexual, ligada ao zelo pela aliança conjugal e familiar.' },
    { id: 'Q406', ch: 'L4', type: 'ME', q: 'Qual título messiânico em Ml 4.2 traz "cura sob suas asas" aos que temem o nome do Senhor?', opts: ['Sol da Justiça', 'Leão de Judá', 'Raiz de Jessé', 'Selo dos Profetas'], ans: [0], exp: 'Ml 4.2 promete que nascerá o "Sol da Justiça", trazendo cura sob suas asas.' },
    { id: 'Q407', ch: 'L4', type: 'ME', q: 'Quem cumpre no Novo Testamento a figura de "Elias" que prepara o caminho (Ml 3.1; 4.5)?', opts: ['João Batista', 'Pedro', 'Barnabé', 'Neemias'], ans: [0], exp: 'João Batista cumpre o papel do Elias anunciado para preparar o caminho do Senhor.' },
    { id: 'Q408', ch: 'L4', type: 'ME', q: 'O que significa dizer que a adoração verdadeira é "teocêntrica"?', opts: ['Direcionada exclusivamente a Deus', 'Centrada nas preferências do povo', 'Limitada ao prédio físico', 'Apenas ritual externo'], ans: [0], exp: 'Teocêntrica = Deus como centro exclusivo da adoração.' },
    { id: 'Q409', ch: 'L4', type: 'ME', q: 'Qual característica em Malaquias corresponde aos "dízimos e ofertas no alfoli" (Ml 3.8–10)?', opts: ['Adoração generosa e obediente', 'Adoração apenas silenciosa', 'Adoração sem sacrifício', 'Adoração eventual'], ans: [0], exp: 'A quarta marca em Malaquias é a adoração generosa e obediente nos dízimos e ofertas.' },
    { id: 'Q410', ch: 'L4', type: 'ME', q: 'Qual alerta de referência compara Cornélio prostrando-se diante de Pedro?', opts: ['At 10.25 (não confundir com At 10.45)', 'Cl 3.17 (não confundir com At 10.25)', 'Rm 12.1 (não confundir com Rm 1.12)', 'Hb 9.22 (não confundir com Hb 10.22)'], ans: [0], exp: 'A apostila traz alerta para diferenciar At 10.25 de At 10.45 nas citações comparativas.' },
    { id: 'Q411', ch: 'L4', type: 'ME', q: 'No Dia do Senhor descrito em Ml 4.1–6, como serão julgados os soberbos?', opts: ['Como palha', 'Como sal sem sabor', 'Como fermento velho', 'Como rochas imóveis'], ans: [0], exp: 'Os soberbos serão queimados/julgados como palha, enquanto aos tementes nascerá o Sol da Justiça.' },
    { id: 'Q412', ch: 'L4', type: 'VF', q: 'Verdadeiro ou Falso: Segundo a Lição 04, Deus se agrada de rituais mecânicos mesmo sem coerência na vida diária.', opts: ['Verdadeiro', 'Falso'], ans: [1], exp: 'Falso! As duas verdades centrais mostram que Deus busca adoração de coração e coerência entre o altar e a vida.' },
    { id: 'Q413', ch: 'L4', type: 'VF', q: 'Verdadeiro ou Falso: Em Ml 2.10–16, a infidelidade conjugal e a deslealdade social impediam que Deus aceitasse a oferta.', opts: ['Verdadeiro', 'Falso'], ans: [0], exp: 'Verdadeiro! O culto está ligado à fidelidade nas alianças.' },
    { id: 'Q414', ch: 'L4', type: 'VF', q: 'Verdadeiro ou Falso: Um dos seis princípios do AT é oferecer a Deus o melhor de si (primícias, sem defeito).', opts: ['Verdadeiro', 'Falso'], ans: [0], exp: 'Verdadeiro! Deus recusa sobras e exige o melhor.' },
    { id: 'Q415', ch: 'L4', type: 'VF', q: 'Verdadeiro ou Falso: Na apostila, o comentário de F. F. Bruce apresenta uma gralha editorial de página ("p. 2026").', opts: ['Verdadeiro', 'Falso'], ans: [0], exp: 'Verdadeiro! É um dos alertas editoriais catalogados na aba Alertas de Banca.' },
    { id: 'Q416', ch: 'L4', type: 'MS', q: 'Marque TODAS as quatro características da verdadeira adoração em Malaquias:', opts: ['Reverente (Ml 1.6)', 'Íntegra / pura — sem defeitos (Ml 1.8, 14)', 'Fiel nas alianças — casamento e justiça (Ml 2.10–16)', 'Generosa e obediente nos dízimos (Ml 3.8–10)'], ans: [0, 1, 2, 3], exp: 'Todas as quatro compõem o quadro da verdadeira adoração em Malaquias!' },
    { id: 'Q417', ch: 'L4', type: 'MS', q: 'Marque TODOS os princípios da adoração no AT apresentados na Lição 04:', opts: ['Teocêntrica (exclusivamente a Deus)', 'Baseada na revelação bíblica', 'Por meio do sacrifício prescrito (cristocêntrica)', 'Baseada apenas em tradições humanas mutáveis'], ans: [0, 1, 2], exp: 'A adoração bíblica não se baseia em tradições humanas inventadas, mas na revelação de Deus.' }
  ];

  const SHORT_ANSWERS = [
    // L1
    { id: 'S101', ch: 'L1', q: 'Qual o nome hebraico de Levítico (Lv 1.1)?', accepted: ['wayyiqra', 'vayiqra'], hint: 'Começa com W e significa "e chamou".', exp: 'Wayyiqra ("e chamou").' },
    { id: 'S102', ch: 'L1', q: 'Quantas vezes ocorre a expressão "Disse o Senhor a Moisés" em Levítico?', accepted: ['56', '56 vezes'], hint: 'Número entre 50 e 60.', exp: 'Cerca de 56 vezes.' },
    { id: 'S103', ch: 'L1', q: 'Quantas vezes a palavra "santo" (e derivadas) aparece em Levítico?', accepted: ['73', '73 vezes'], hint: 'Número entre 70 e 75.', exp: 'Cerca de 73 vezes.' },
    { id: 'S104', ch: 'L1', q: 'Qual tradução grega criou o título Leuitikón ("Levítico")?', accepted: ['septuaginta', 'lxx'], hint: 'Três letras: LXX.', exp: 'Septuaginta (LXX).' },
    { id: 'S105', ch: 'L1', q: 'Qual a datação clássica (a.C.) de Levítico segundo a apostila?', accepted: ['1440', '1440 ac', '1440 a c'], hint: 'Século XV a.C.', exp: 'Por volta de 1440 a.C.' },
    { id: 'S106', ch: 'L1', q: 'Qual capítulo de Êxodo é continuado diretamente por Lv 1.1?', accepted: ['40', 'exodo 40', 'ex 40'], hint: 'Último capítulo de Êxodo.', exp: 'Êxodo 40.' },
    // L2
    { id: 'S201', ch: 'L2', q: 'Termo hebraico para Holocausto ("aquilo que sobe"): ', accepted: ['olah', 'ola'], hint: '4 letras, começa com O.', exp: 'Olah (Lv 1).' },
    { id: 'S202', ch: 'L2', q: 'Palavra hebraica para paz associada à Oferta Pacífica (Lv 3):', accepted: ['shalom', 'shelami', 'shelamim'], hint: 'Significa paz/comunhão.', exp: 'Shelami / Shalom.' },
    { id: 'S203', ch: 'L2', q: 'Elemento da Oferta de Manjares que representa a aliança incorruptível:', accepted: ['sal'], hint: 'Tempero conservante.', exp: 'Sal (Lv 2).' },
    { id: 'S204', ch: 'L2', q: 'Elemento proibido na Oferta de Manjares que simboliza pecado/corrupção:', accepted: ['fermento'], hint: 'Faz a massa crescer.', exp: 'Fermento.' },
    { id: 'S205', ch: 'L2', q: 'Elemento da Oferta de Manjares que tipifica o Espírito Santo:', accepted: ['azeite', 'oleo'], hint: 'Usado em unções.', exp: 'Azeite.' },
    { id: 'S206', ch: 'L2', q: 'Quais ofertas mais acessíveis garantiam entrada dos pobres no altar (Lv 1–5; 5.7)?', accepted: ['aves', 'pombinhas', 'rolas', 'pombas'], hint: 'Criaturas voadoras.', exp: 'Aves (pombinhas/rolas).' },
    // L3
    { id: 'S301', ch: 'L3', q: 'O que significa o nome Malaquias (Maleachy)?', accepted: ['meu mensageiro', 'mensageiro'], hint: 'Duas palavras (Ml 3.1).', exp: '"Meu mensageiro".' },
    { id: 'S302', ch: 'L3', q: 'Palavra hebraica para "sentença" ou "peso" profético em Ml 1.1:', accepted: ['massa'], hint: '5 letras.', exp: 'Massa.' },
    { id: 'S303', ch: 'L3', q: 'Quantos capítulos tem Malaquias no texto hebraico original?', accepted: ['3', 'tres', '3 capitulos'], hint: 'Um a menos que em português.', exp: '3 capítulos (Ml 3.19–24 = 4.1–6).' },
    { id: 'S304', ch: 'L3', q: 'Ano (a.C.) do decreto de Ciro e retorno do exílio:', accepted: ['537', '537 ac', '537 a c'], hint: 'Primeiro ano da lista pós-exílica.', exp: '537 a.C.' },
    { id: 'S305', ch: 'L3', q: 'Ano (a.C.) da reconstrução do Templo com Zorobabel:', accepted: ['516', '516 ac', '516 a c'], hint: '21 anos após 537 a.C.', exp: '516 a.C.' },
    { id: 'S306', ch: 'L3', q: 'Ano (a.C.) da reconstrução dos muros por Neemias:', accepted: ['444', '444 ac', '444 a c'], hint: 'Três dígitos iguais.', exp: '444 a.C.' },
    // L4
    { id: 'S401', ch: 'L4', q: 'Expressão de Romanos 12.1 que resume Levítico e Malaquias:', accepted: ['culto racional'], hint: 'Duas palavras (Rm 12.1).', exp: 'Culto racional.' },
    { id: 'S402', ch: 'L4', q: 'Título messiânico de Ml 4.2 que traz cura sob suas asas:', accepted: ['sol da justica'], hint: 'Começa com "Sol".', exp: 'Sol da Justiça.' },
    { id: 'S403', ch: 'L4', q: 'Palavra grega lembrada na apostila para imoralidade sexual (Ml 2.10–16):', accepted: ['porneia'], hint: '7 letras, começa com P.', exp: 'Porneia.' },
    { id: 'S404', ch: 'L4', q: 'Quem cumpre a figura de Elias que prepara o caminho no NT?', accepted: ['joao batista', 'joao o batista'], hint: 'Profeta que batizava no Jordão.', exp: 'João Batista.' },
    { id: 'S405', ch: 'L4', q: 'Qual a referência correta (em vez de Fp 3.17) para "tudo em nome do Senhor"?', accepted: ['cl 3 17', 'colossenses 3 17', 'cl3 17'], hint: 'Carta aos Colossenses.', exp: 'Cl 3.17.' },
    { id: 'S406', ch: 'L4', q: 'Qual a referência correta para Cornélio prostrado diante de Pedro (não At 10.45)?', accepted: ['at 10 25', 'atos 10 25'], hint: 'Vinte versículos antes de 10.45.', exp: 'At 10.25.' }
  ];

  const FLASHCARDS = [
    { id: 'F101', ch: 'L1', front: 'Wayyiqra (Lv 1.1)', back: '"E chamou" — nome hebraico de Levítico.' },
    { id: 'F102', ch: 'L1', front: 'Leuitikón (LXX)', back: '"Referente aos levitas" — origem grega de "Levítico".' },
    { id: 'F103', ch: 'L1', front: '56× e 73× em Levítico', back: '56× "Disse o Senhor a Moisés" • 73× "santo" e derivadas.' },
    { id: 'F104', ch: 'L1', front: 'Três filhos de Levi', back: 'Gérson, Coate e Merari (só a família de Arão era sacerdotal).' },
    { id: 'F105', ch: 'L1', front: 'Datação clássica & vínculo com Êxodo', back: 'c. 1440 a.C., continuação direta de Êxodo 40.' },
    { id: 'F106', ch: 'L1', front: '4 divisões de Levítico', back: '1–7 Ofertas • 8–10 Sacerdotes • 11–16 Pureza/Expiação • 17–27 Santidade.' },
    { id: 'F107', ch: 'L1', front: 'Levítico no Novo Testamento', back: 'Citado ou aludido ~40 vezes, sobretudo em Hebreus.' },

    { id: 'F201', ch: 'L2', front: 'Olah (Lv 1 — Holocausto)', back: '"Aquilo que sobe": consagração e entrega total de Cristo (Ef 5.2).' },
    { id: 'F202', ch: 'L2', front: 'Shelami / Shalom (Lv 3 — Pacífica)', back: '"Paz": comunhão entre Deus e o adorador; Cristo nossa paz (Ef 2.14).' },
    { id: 'F203', ch: 'L2', front: 'Flor de farinha & Fogo (Lv 2)', back: 'Farinha = pureza/humanidade de Cristo • Fogo = juízo e provação.' },
    { id: 'F204', ch: 'L2', front: 'Incenso, Azeite e Sal (Lv 2)', back: 'Incenso = oração/adoração • Azeite = Espírito Santo • Sal = aliança incorruptível.' },
    { id: 'F205', ch: 'L2', front: 'Proibidos em Lv 2', back: 'Fermento (pecado/corrupção) e mel (doçura natural transitória).' },
    { id: 'F206', ch: 'L2', front: 'Animais de Lv 1–5', back: 'Novilho (servo) • Cordeiro (mansidão) • Bode (substituição) • Aves (pobres).' },
    { id: 'F207', ch: 'L2', front: 'Pecado (Lv 4) × Culpa (Lv 5)', back: 'Lv 4 = expiação/purificação • Lv 5 = reparação/restituição da dívida.' },

    { id: 'F301', ch: 'L3', front: 'Maleachy / Malakhyah', back: '"Meu mensageiro" (Ml 3.1) — selo dos profetas.' },
    { id: 'F302', ch: 'L3', front: 'Massa (Ml 1.1)', back: '"Sentença" ou "peso" profético.' },
    { id: 'F303', ch: 'L3', front: '537 a.C. → 516 a.C.', back: '537: decreto de Ciro/retorno • 516: Templo reconstruído.' },
    { id: 'F304', ch: 'L3', front: '457 a.C. → 444 a.C.', back: '457: Esdras • 444: muros reconstruídos por Neemias.' },
    { id: 'F305', ch: 'L3', front: '433–425 a.C. (ref. 432)', back: 'Ministério de Malaquias; seguido de ~400 anos de silêncio profético.' },
    { id: 'F306', ch: 'L3', front: 'Capítulos no hebraico × PT', back: '3 capítulos no hebraico (Ml 3.19–24 = Ml 4.1–6 em português).' },
    { id: 'F307', ch: 'L3', front: 'Ml 1.6–14 × Ml 3.10–11', back: '1.6–14: ofertas defeituosas • 3.10–11: dízimos no alfoli.' },

    { id: 'F401', ch: 'L4', front: 'Culto racional (Rm 12.1)', back: 'Oferecer o próprio corpo como sacrifício vivo, santo e agradável a Deus.' },
    { id: 'F402', ch: 'L4', front: '6 princípios no AT', back: 'Teocêntrica, bíblica, reverente, sacrifício prescrito, o melhor e obediência.' },
    { id: 'F403', ch: 'L4', front: '4 marcas em Malaquias', back: 'Reverente, íntegra/pura, fiel nas alianças, generosa nos dízimos.' },
    { id: 'F404', ch: 'L4', front: 'Porneia', back: 'Imoralidade sexual (alerta sobre pureza conjugal em Ml 2.10–16).' },
    { id: 'F405', ch: 'L4', front: 'Sol da Justiça (Ml 4.2)', back: 'Promessa messiânica de cura sob suas asas aos tementes.' },
    { id: 'F406', ch: 'L4', front: 'Elias em Ml 3.1; 4.5', back: 'Cumprido em João Batista preparando o caminho do Senhor.' },
    { id: 'F407', ch: 'L4', front: 'Pegadinhas Cl 3.17 e At 10.25', back: 'Usar Cl 3.17 (não Fp 3.17) e At 10.25 (não At 10.45).' }
  ];

  const PAIR_ROUNDS = [
    {
      title: 'Hebraico, Grego & Significados',
      pairs: [
        ['Wayyiqra', '“E chamou” (Lv 1.1)'],
        ['Leuitikón', '“Referente aos levitas”'],
        ['Olah', '“Aquilo que sobe” (Lv 1)'],
        ['Shelami / Shalom', 'Paz e comunhão (Lv 3)'],
        ['Maleachy', '“Meu mensageiro” (Ml 3.1)'],
        ['Massa', 'Peso / sentença profética']
      ]
    },
    {
      title: 'Oferta de Manjares (Lv 2) & Animais',
      pairs: [
        ['Flor de farinha', 'Humanidade perfeita de Cristo'],
        ['Azeite', 'Ação do Espírito Santo'],
        ['Sal', 'Aliança incorruptível'],
        ['Fermento', 'Proibido (pecado/corrupção)'],
        ['Novilho', 'Força e Cristo servo'],
        ['Aves (pombinhas)', 'Acesso aos pobres']
      ]
    },
    {
      title: 'Cronologia & Números de Ouro',
      pairs: [
        ['1440 a.C.', 'Levítico no Monte Sinai'],
        ['537 a.C.', 'Decreto de Ciro / retorno'],
        ['516 a.C.', 'Reconstrução do Templo'],
        ['457 a.C.', 'Chegada de Esdras'],
        ['444 a.C.', 'Muros de Neemias'],
        ['433–425 a.C.', 'Ministério de Malaquias']
      ]
    },
    {
      title: 'Referências & Alertas de Banca',
      pairs: [
        ['56× em Levítico', '“Disse o Senhor a Moisés”'],
        ['73× em Levítico', 'Palavra “santo” e derivadas'],
        ['Ml 1.6–14', 'Ofertas defeituosas'],
        ['Ml 3.10–11', 'Dízimos no alfoli'],
        ['Rm 12.1', 'Culto racional'],
        ['Cl 3.17', 'Tudo em nome do Senhor']
      ]
    }
  ];

  const CHRONO_ROUNDS = [
    {
      title: 'Coloque em ordem a cronologia pós-exílica até Cristo:',
      items: [
        '537 a.C. — Decreto de Ciro e retorno do exílio',
        '516 a.C. — Reconstrução do Templo (Zorobabel, Ageu e Zacarias)',
        '457 a.C. — Esdras e ensino da Lei',
        '444 a.C. — Neemias reconstrói os muros',
        '433–425 a.C. — Ministério profético de Malaquias',
        '~400 anos — Período de silêncio profético até o Messias'
      ]
    },
    {
      title: 'Ordene os blocos temáticos de Levítico (Caps. 1 a 27):',
      items: [
        'Caps. 1–7 — Leis das cinco ofertas',
        'Caps. 8–10 — Consagração dos sacerdotes (e Nadabe/Abiú)',
        'Caps. 11–16 — Pureza ritual e Dia da Expiação',
        'Caps. 17–27 — Código de Santidade, festas e votos'
      ]
    },
    {
      title: 'Ordene as cinco ofertas exatamente de Levítico 1 a Levítico 5:',
      items: [
        'Lv 1 — Holocausto (Olah)',
        'Lv 2 — Oferta de Manjares (vegetal)',
        'Lv 3 — Oferta Pacífica (shelami / shalom)',
        'Lv 4 — Oferta pelo Pecado (expiação)',
        'Lv 5 — Oferta pela Culpa (reparação/restituição)'
      ]
    }
  ];

  const SCHEDULE_ITEMS = [
    { id: 'SC1', label: 'Ler e marcar a Lição 01 (Levítico Intro, 56× / 73×, Wayyiqra).' },
    { id: 'SC2', label: 'Ler Levítico 1–5 e 19.2 na Bíblia ARC.' },
    { id: 'SC3', label: 'Dominar a Lição 02 (tipologia, Manjares sem fermento/mel, Lv 4 × Lv 5).' },
    { id: 'SC4', label: 'Estudar o Diagrama do Altar e revisar Hebreus 9–10.' },
    { id: 'SC5', label: 'Memorizar a cronologia de Malaquias (537 → 516 → 457 → 444 → 433–425 a.C.).' },
    { id: 'SC6', label: 'Ler Malaquias 1–4 comparando os 3 capítulos do hebraico.' },
    { id: 'SC7', label: 'Revisar todos os Alertas de Banca (Cl 3.17, At 10.25, Ml 1.6 × Ml 3.10).' },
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
