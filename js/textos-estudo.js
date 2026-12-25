/* Arena do Altar v2.6 — Sínteses de Textos Bíblicos + Estudos à Parte (Offline & TTS) */
(function () {
  'use strict';

  const STUDY_TEXTS = {
  "Lv 27.28-34": {
    "titulo": "Levítico 27.28-34 — Texto Base da Lição 01",
    "contexto": "Encerramento do livro de Levítico (não detalhado v. a v. na apostila).",
    "resumo": "Texto base da Lição 01 (não detalhado na apostila). Fora da apostila (ARC): coisa inteiramente consagrada/herem (v. 28-29), dízimo da terra resgatável com +1/5 (v. 30-31), dízimo do gado passando sob a vara (v. 32-33) e fecho no Sinai (v. 34).",
    "pontos": [
      "Decore a associação: Lição 01 → Lv 27.28-34.",
      "Fora da apostila: herem (v. 28–29) + dízimo da terra (+1/5) e do gado (debaixo da vara)."
    ]
  },
  "Lv 9.15.24": {
    "titulo": "Levítico 9.15.24 — Texto Base da Lição 02",
    "contexto": "Grafia literal da apostila (parece faltar hífen para Lv 9.15-24).",
    "resumo": "Texto base da Lição 02 (grafia da apostila, parecendo faltar hífen para Lv 9.15-24). Fora da apostila (ARC): sacrifícios inaugurais de Arão, bênção, glória do Senhor e fogo do céu consumindo o holocausto.",
    "pontos": [
      "Decore a associação: Lição 02 → Lv 9.15.24.",
      "Fora da apostila: inauguração do sacerdócio de Arão e fogo do céu consumindo a oferta."
    ]
  },
  "Lv 1.1": {
    "titulo": "Lv 1.1 — Referência de Estudo",
    "contexto": "Banco expandido v2.6 (alinhado à apostila oficial IEADPE 2027 e conferências ARC).",
    "resumo": "“E chamou […]” (Wayyiqra) — abre o livro de Levítico pelo costume judeu de nomear pelas primeiras palavras (cf. Gn 1.1; Êx 1.1).",
    "pontos": [
      "Confira o texto literal na Bíblia Almeida Revista e Corrigida (ARC), versão usada na prova de 2025.",
      "Atenção ao enunciado: se disser “segundo a apostila”, priorize a formulação da lição."
    ]
  },
  "Lv 1.3-5": {
    "titulo": "Lv 1.3-5 — Referência de Estudo",
    "contexto": "Banco expandido v2.6 (alinhado à apostila oficial IEADPE 2027 e conferências ARC).",
    "resumo": "Holocausto (Olah = “fazer subir”): sacrifício queimado inteiro e voluntário; aroma agradável (v. 8-9) aponta para as perfeições de Cristo.",
    "pontos": [
      "Confira o texto literal na Bíblia Almeida Revista e Corrigida (ARC), versão usada na prova de 2025.",
      "Atenção ao enunciado: se disser “segundo a apostila”, priorize a formulação da lição."
    ]
  },
  "Lv 2": {
    "titulo": "Lv 2 — Referência de Estudo",
    "contexto": "Banco expandido v2.6 (alinhado à apostila oficial IEADPE 2027 e conferências ARC).",
    "resumo": "Oferta de manjares (oblação, sem sangue): trigo esmagado, fogo, incenso, sem fermento, azeite e sal (L02, 2.2). A apostila não cita o mel (Lv 2.11).",
    "pontos": [
      "Confira o texto literal na Bíblia Almeida Revista e Corrigida (ARC), versão usada na prova de 2025.",
      "Atenção ao enunciado: se disser “segundo a apostila”, priorize a formulação da lição."
    ]
  },
  "Lv 3.1-17": {
    "titulo": "Lv 3.1-17 — Referência de Estudo",
    "contexto": "Banco expandido v2.6 (alinhado à apostila oficial IEADPE 2027 e conferências ARC).",
    "resumo": "Oferta pacífica / da paz (shelami / shalom): harmonia com Deus e próximo; paz de Cristo (Cl 1.20; Ef 2.14,17).",
    "pontos": [
      "Confira o texto literal na Bíblia Almeida Revista e Corrigida (ARC), versão usada na prova de 2025.",
      "Atenção ao enunciado: se disser “segundo a apostila”, priorize a formulação da lição."
    ]
  },
  "Lv 4.12,29,35": {
    "titulo": "Lv 4.12,29,35 — Referência de Estudo",
    "contexto": "Banco expandido v2.6 (alinhado à apostila oficial IEADPE 2027 e conferências ARC).",
    "resumo": "Oferta pelo pecado: caráter expiatório, substitutivo e eficaz; queima fora do arraial simboliza a morte de Cristo fora da cidade (L02, 2.4).",
    "pontos": [
      "Confira o texto literal na Bíblia Almeida Revista e Corrigida (ARC), versão usada na prova de 2025.",
      "Atenção ao enunciado: se disser “segundo a apostila”, priorize a formulação da lição."
    ]
  },
  "Lv 5.7": {
    "titulo": "Lv 5.7 — Referência de Estudo",
    "contexto": "Banco expandido v2.6 (alinhado à apostila oficial IEADPE 2027 e conferências ARC).",
    "resumo": "Permite aves (rola ou pombinhos) ao ofertante pobre — base bíblica real da pobreza de Cristo destacada na L02 (2.5).",
    "pontos": [
      "Confira o texto literal na Bíblia Almeida Revista e Corrigida (ARC), versão usada na prova de 2025.",
      "Atenção ao enunciado: se disser “segundo a apostila”, priorize a formulação da lição."
    ]
  },
  "Lv 5.14-19": {
    "titulo": "Lv 5.14-19 — Referência de Estudo",
    "contexto": "Banco expandido v2.6 (alinhado à apostila oficial IEADPE 2027 e conferências ARC).",
    "resumo": "Oferta pela culpa. Alerta fora da apostila: no texto bíblico exige um carneiro e restituição + 1/5; a L02 (2.5) associa a novilho e aves.",
    "pontos": [
      "Confira o texto literal na Bíblia Almeida Revista e Corrigida (ARC), versão usada na prova de 2025.",
      "Atenção ao enunciado: se disser “segundo a apostila”, priorize a formulação da lição."
    ]
  },
  "Lv 8.10-13": {
    "titulo": "Lv 8.10-13 — Referência de Estudo",
    "contexto": "Banco expandido v2.6 (alinhado à apostila oficial IEADPE 2027 e conferências ARC).",
    "resumo": "Duas das 5 esferas da santidade na L01 (2.2): Tabernáculo e móveis (Lv 8.10,11) e sacerdotes (Lv 8.12,13).",
    "pontos": [
      "Confira o texto literal na Bíblia Almeida Revista e Corrigida (ARC), versão usada na prova de 2025.",
      "Atenção ao enunciado: se disser “segundo a apostila”, priorize a formulação da lição."
    ]
  },
  "Lv 14.3,10": {
    "titulo": "Lv 14.3,10 — Referência de Estudo",
    "contexto": "Banco expandido v2.6 (alinhado à apostila oficial IEADPE 2027 e conferências ARC).",
    "resumo": "Oferta do leproso curado ordenada por Moisés — remetida por Jesus em Mt 8.1-4 (prova da autoria mosaica, L01 1.2).",
    "pontos": [
      "Confira o texto literal na Bíblia Almeida Revista e Corrigida (ARC), versão usada na prova de 2025.",
      "Atenção ao enunciado: se disser “segundo a apostila”, priorize a formulação da lição."
    ]
  },
  "Lv 16": {
    "titulo": "Lv 16 — Referência de Estudo",
    "contexto": "Banco expandido v2.6 (alinhado à apostila oficial IEADPE 2027 e conferências ARC).",
    "resumo": "Dia da Expiação: momento mais importante da adoração nacional (sumo sacerdote no Santo dos Santos, propiciatório; vestes santas em Lv 16.4,32).",
    "pontos": [
      "Confira o texto literal na Bíblia Almeida Revista e Corrigida (ARC), versão usada na prova de 2025.",
      "Atenção ao enunciado: se disser “segundo a apostila”, priorize a formulação da lição."
    ]
  },
  "Lv 17.11": {
    "titulo": "Lv 17.11 — Referência de Estudo",
    "contexto": "Banco expandido v2.6 (alinhado à apostila oficial IEADPE 2027 e conferências ARC).",
    "resumo": "Apenas o sangue aspergido sobre o altar pode expiar a culpa (santidade e graça — L01, 2.2).",
    "pontos": [
      "Confira o texto literal na Bíblia Almeida Revista e Corrigida (ARC), versão usada na prova de 2025.",
      "Atenção ao enunciado: se disser “segundo a apostila”, priorize a formulação da lição."
    ]
  },
  "Lv 19.18": {
    "titulo": "Levítico 19.18 — Amor ao Próximo",
    "contexto": "No cap. 19 (“Sermão do Monte” do AT — Elissen, 1993, p. 41).",
    "resumo": "“Não te vingarás nem guardarás ira… mas amarás o teu próximo como a ti mesmo.” (Mc 12.31; Lc 10.27*; Rm 13.9; Gl 5.14). Cap. 19 = “Sermão do Monte” do AT.",
    "pontos": [
      "Citação literal L01: “Não te vingarás nem guardarás ira…”.",
      "Fora da apostila: em Lc 10.27 quem cita é um doutor da lei."
    ]
  },
  "Lv 20.26": {
    "titulo": "Lv 20.26 — Referência de Estudo",
    "contexto": "Banco expandido v2.6 (alinhado à apostila oficial IEADPE 2027 e conferências ARC).",
    "resumo": "Objetivo da santidade em Levítico: “para que Israel também o fosse” (remetido por Pedro em 1Pe 1.16).",
    "pontos": [
      "Confira o texto literal na Bíblia Almeida Revista e Corrigida (ARC), versão usada na prova de 2025.",
      "Atenção ao enunciado: se disser “segundo a apostila”, priorize a formulação da lição."
    ]
  },
  "Lv 22.12": {
    "titulo": "Lv 22.12 — Referência de Estudo",
    "contexto": "Banco expandido v2.6 (alinhado à apostila oficial IEADPE 2027 e conferências ARC).",
    "resumo": "Ofertas santas — 4ª esfera da santidade na L01 (2.2).",
    "pontos": [
      "Confira o texto literal na Bíblia Almeida Revista e Corrigida (ARC), versão usada na prova de 2025.",
      "Atenção ao enunciado: se disser “segundo a apostila”, priorize a formulação da lição."
    ]
  },
  "Lv 22.18-20-25": {
    "titulo": "Lv 22.18-20-25 — Referência de Estudo",
    "contexto": "Banco expandido v2.6 (alinhado à apostila oficial IEADPE 2027 e conferências ARC).",
    "resumo": "Grafia da apostila (L02, 2.1) para exigir animais “fisicamente perfeitos” no holocausto.",
    "pontos": [
      "Confira o texto literal na Bíblia Almeida Revista e Corrigida (ARC), versão usada na prova de 2025.",
      "Atenção ao enunciado: se disser “segundo a apostila”, priorize a formulação da lição."
    ]
  },
  "Lv 23": {
    "titulo": "Lv 23 — Referência de Estudo",
    "contexto": "Banco expandido v2.6 (alinhado à apostila oficial IEADPE 2027 e conferências ARC).",
    "resumo": "Santas convocações — base da adoração coletiva (L02, 1.6) e 5ª esfera da santidade (Lv 23.2,4).",
    "pontos": [
      "Confira o texto literal na Bíblia Almeida Revista e Corrigida (ARC), versão usada na prova de 2025.",
      "Atenção ao enunciado: se disser “segundo a apostila”, priorize a formulação da lição."
    ]
  },
  "Dt 1.1": {
    "titulo": "Dt 1.1 — Referência de Estudo",
    "contexto": "Banco expandido v2.6 (alinhado à apostila oficial IEADPE 2027 e conferências ARC).",
    "resumo": "Curiosidade/pegadinha da L01 (1.2): citado entre parênteses junto a Lv 16.2 e 21.1 ao ilustrar as 56× “Disse o Senhor a Moisés” em Levítico.",
    "pontos": [
      "Confira o texto literal na Bíblia Almeida Revista e Corrigida (ARC), versão usada na prova de 2025.",
      "Atenção ao enunciado: se disser “segundo a apostila”, priorize a formulação da lição."
    ]
  },
  "Nm 26.57": {
    "titulo": "Nm 26.57 — Referência de Estudo",
    "contexto": "Banco expandido v2.6 (alinhado à apostila oficial IEADPE 2027 e conferências ARC).",
    "resumo": "Os três filhos de Levi mencionados na L01 (2.3): Gérson, Coate e Merari.",
    "pontos": [
      "Confira o texto literal na Bíblia Almeida Revista e Corrigida (ARC), versão usada na prova de 2025.",
      "Atenção ao enunciado: se disser “segundo a apostila”, priorize a formulação da lição."
    ]
  },
  "1Cr 15.2": {
    "titulo": "1Cr 15.2 — Referência de Estudo",
    "contexto": "Banco expandido v2.6 (alinhado à apostila oficial IEADPE 2027 e conferências ARC).",
    "resumo": "Tarefas auxiliares dos levitas não sacerdotes: limpeza, organização e arrumação do templo (L01, 2.3).",
    "pontos": [
      "Confira o texto literal na Bíblia Almeida Revista e Corrigida (ARC), versão usada na prova de 2025.",
      "Atenção ao enunciado: se disser “segundo a apostila”, priorize a formulação da lição."
    ]
  },
  "1Cr 15.16": {
    "titulo": "1Cr 15.16 — Referência de Estudo",
    "contexto": "Banco expandido v2.6 (alinhado à apostila oficial IEADPE 2027 e conferências ARC).",
    "resumo": "Levitas encarregados do canto e dos instrumentos musicais no culto alegre (L02, 1.5).",
    "pontos": [
      "Confira o texto literal na Bíblia Almeida Revista e Corrigida (ARC), versão usada na prova de 2025.",
      "Atenção ao enunciado: se disser “segundo a apostila”, priorize a formulação da lição."
    ]
  },
  "Êx 3.1-5": {
    "titulo": "Êx 3.1-5 — Referência de Estudo",
    "contexto": "Banco expandido v2.6 (alinhado à apostila oficial IEADPE 2027 e conferências ARC).",
    "resumo": "Sarça ardente: Moisés tirou as sandálias — princípio 1.4 da reverência no culto (L02).",
    "pontos": [
      "Confira o texto literal na Bíblia Almeida Revista e Corrigida (ARC), versão usada na prova de 2025.",
      "Atenção ao enunciado: se disser “segundo a apostila”, priorize a formulação da lição."
    ]
  },
  "Êx 20.3-6": {
    "titulo": "Êx 20.3-6 — Referência de Estudo",
    "contexto": "Banco expandido v2.6 (alinhado à apostila oficial IEADPE 2027 e conferências ARC).",
    "resumo": "Exclusividade da adoração e definição de idolatria: nada no lugar de Deus ou ao lado dEle (L02, 1.2).",
    "pontos": [
      "Confira o texto literal na Bíblia Almeida Revista e Corrigida (ARC), versão usada na prova de 2025.",
      "Atenção ao enunciado: se disser “segundo a apostila”, priorize a formulação da lição."
    ]
  },
  "Am 4.15": {
    "titulo": "Am 4.15 — Referência de Estudo",
    "contexto": "Banco expandido v2.6 (alinhado à apostila oficial IEADPE 2027 e conferências ARC).",
    "resumo": "Alerta fora da apostila (L02, 1.2): Amós 4 termina no versículo 13 — Am 4.15 não existe!",
    "pontos": [
      "Confira o texto literal na Bíblia Almeida Revista e Corrigida (ARC), versão usada na prova de 2025.",
      "Atenção ao enunciado: se disser “segundo a apostila”, priorize a formulação da lição."
    ]
  },
  "Jo 1.1-32": {
    "titulo": "Jo 1.1-32 — Referência de Estudo",
    "contexto": "Banco expandido v2.6 (alinhado à apostila oficial IEADPE 2027 e conferências ARC).",
    "resumo": "Alerta fora da apostila (L02, 2.2): provavelmente queria indicar Jo 1.32 (Espírito descendo como pomba).",
    "pontos": [
      "Confira o texto literal na Bíblia Almeida Revista e Corrigida (ARC), versão usada na prova de 2025.",
      "Atenção ao enunciado: se disser “segundo a apostila”, priorize a formulação da lição."
    ]
  },
  "Jo 4.23,24": {
    "titulo": "Jo 4.23,24 — Referência de Estudo",
    "contexto": "Banco expandido v2.6 (alinhado à apostila oficial IEADPE 2027 e conferências ARC).",
    "resumo": "Adorar a Deus em espírito e em verdade (Introdução e Reflexão da Lição 04).",
    "pontos": [
      "Confira o texto literal na Bíblia Almeida Revista e Corrigida (ARC), versão usada na prova de 2025.",
      "Atenção ao enunciado: se disser “segundo a apostila”, priorize a formulação da lição."
    ]
  },
  "Jo 14.6": {
    "titulo": "Jo 14.6 — Referência de Estudo",
    "contexto": "Banco expandido v2.6 (alinhado à apostila oficial IEADPE 2027 e conferências ARC).",
    "resumo": "Ausência de fermento na oferta de manjares → compromisso de Cristo com a verdade (L02, 2.2).",
    "pontos": [
      "Confira o texto literal na Bíblia Almeida Revista e Corrigida (ARC), versão usada na prova de 2025.",
      "Atenção ao enunciado: se disser “segundo a apostila”, priorize a formulação da lição."
    ]
  },
  "Mt 8.1-4": {
    "titulo": "Mt 8.1-4 — Referência de Estudo",
    "contexto": "Banco expandido v2.6 (alinhado à apostila oficial IEADPE 2027 e conferências ARC).",
    "resumo": "Jesus orientou o leproso curado a ir ao sacerdote e apresentar a oferta de Moisés (Lv 14.3,10) — L01, 1.2.",
    "pontos": [
      "Confira o texto literal na Bíblia Almeida Revista e Corrigida (ARC), versão usada na prova de 2025.",
      "Atenção ao enunciado: se disser “segundo a apostila”, priorize a formulação da lição."
    ]
  },
  "Mt 19.6": {
    "titulo": "Mt 19.6 — Referência de Estudo",
    "contexto": "Banco expandido v2.6 (alinhado à apostila oficial IEADPE 2027 e conferências ARC).",
    "resumo": "“Portanto, o que Deus ajuntou não o separe o homem.” Pegadinha de troca literal na L03 (3.3).",
    "pontos": [
      "Confira o texto literal na Bíblia Almeida Revista e Corrigida (ARC), versão usada na prova de 2025.",
      "Atenção ao enunciado: se disser “segundo a apostila”, priorize a formulação da lição."
    ]
  },
  "Mt 5.32; 19.9": {
    "titulo": "Mt 5.32; 19.9 — Referência de Estudo",
    "contexto": "Banco expandido v2.6 (alinhado à apostila oficial IEADPE 2027 e conferências ARC).",
    "resumo": "Exceção de “prostituição” (grego porneia) para o divórcio (L03, 3.3).",
    "pontos": [
      "Confira o texto literal na Bíblia Almeida Revista e Corrigida (ARC), versão usada na prova de 2025.",
      "Atenção ao enunciado: se disser “segundo a apostila”, priorize a formulação da lição."
    ]
  },
  "Mt 23.2-7": {
    "titulo": "Mt 23.2-7 — Referência de Estudo",
    "contexto": "Banco expandido v2.6 (alinhado à apostila oficial IEADPE 2027 e conferências ARC).",
    "resumo": "Formalidade religiosa dos fariseus e escribas comparada ao contexto de Malaquias (L03, 3.1).",
    "pontos": [
      "Confira o texto literal na Bíblia Almeida Revista e Corrigida (ARC), versão usada na prova de 2025.",
      "Atenção ao enunciado: se disser “segundo a apostila”, priorize a formulação da lição."
    ]
  },
  "Mt 23.23": {
    "titulo": "Mt 23.23 — Referência de Estudo",
    "contexto": "Banco expandido v2.6 (alinhado à apostila oficial IEADPE 2027 e conferências ARC).",
    "resumo": "Jesus recomendou o dízimo (L03, 3.4).",
    "pontos": [
      "Confira o texto literal na Bíblia Almeida Revista e Corrigida (ARC), versão usada na prova de 2025.",
      "Atenção ao enunciado: se disser “segundo a apostila”, priorize a formulação da lição."
    ]
  },
  "Lc 10.27": {
    "titulo": "Lc 10.27 — Referência de Estudo",
    "contexto": "Banco expandido v2.6 (alinhado à apostila oficial IEADPE 2027 e conferências ARC).",
    "resumo": "Alerta fora da apostila (L01, 1.6): quem cita Lv 19.18 neste versículo é um doutor da lei, não Jesus.",
    "pontos": [
      "Confira o texto literal na Bíblia Almeida Revista e Corrigida (ARC), versão usada na prova de 2025.",
      "Atenção ao enunciado: se disser “segundo a apostila”, priorize a formulação da lição."
    ]
  },
  "At 10.45": {
    "titulo": "Atos 10.45 × Atos 10.25 — Alerta de Prostração",
    "contexto": "Alerta de Banca da Lição 04 (item 2.2).",
    "resumo": "Alerta fora da apostila (L04, 2.2): não trata de prostração (dom do Espírito). Provável intenção: At 10.25 (Cornélio diante de Pedro).",
    "pontos": [
      "At 10.45 trata do dom do Espírito; a prostração de Cornélio é em At 10.25."
    ]
  },
  "At 16.25": {
    "titulo": "At 16.25 — Referência de Estudo",
    "contexto": "Banco expandido v2.6 (alinhado à apostila oficial IEADPE 2027 e conferências ARC).",
    "resumo": "Paulo e Silas louvando na prisão — prova de adoração ultracircunstancial (L04, 2.4).",
    "pontos": [
      "Confira o texto literal na Bíblia Almeida Revista e Corrigida (ARC), versão usada na prova de 2025.",
      "Atenção ao enunciado: se disser “segundo a apostila”, priorize a formulação da lição."
    ]
  },
  "Rm 9.13": {
    "titulo": "Rm 9.13 — Referência de Estudo",
    "contexto": "Banco expandido v2.6 (alinhado à apostila oficial IEADPE 2027 e conferências ARC).",
    "resumo": "Retoma “Amei a Jacó e aborreci Esaú” (Ml 1.2,3) — citado na Lição 03 (Soares, 2003, p. 221).",
    "pontos": [
      "Confira o texto literal na Bíblia Almeida Revista e Corrigida (ARC), versão usada na prova de 2025.",
      "Atenção ao enunciado: se disser “segundo a apostila”, priorize a formulação da lição."
    ]
  },
  "Rm 12.1": {
    "titulo": "Rm 12.1 — Referência de Estudo",
    "contexto": "Banco expandido v2.6 (alinhado à apostila oficial IEADPE 2027 e conferências ARC).",
    "resumo": "Corpos em sacrifício vivo, santo e agradável a Deus — “culto racional” (L03, 3.2; Reflexão da L04).",
    "pontos": [
      "Confira o texto literal na Bíblia Almeida Revista e Corrigida (ARC), versão usada na prova de 2025.",
      "Atenção ao enunciado: se disser “segundo a apostila”, priorize a formulação da lição."
    ]
  },
  "1Co 9.9-14": {
    "titulo": "1Co 9.9-14 — Referência de Estudo",
    "contexto": "Banco expandido v2.6 (alinhado à apostila oficial IEADPE 2027 e conferências ARC).",
    "resumo": "Paulo defende que o obreiro merece sustento (Lv 6.16,26; Dt 18.1 — L03, 3.4).",
    "pontos": [
      "Confira o texto literal na Bíblia Almeida Revista e Corrigida (ARC), versão usada na prova de 2025.",
      "Atenção ao enunciado: se disser “segundo a apostila”, priorize a formulação da lição."
    ]
  },
  "Cl 1.20; Ef 2.14,17": {
    "titulo": "Cl 1.20; Ef 2.14,17 — Referência de Estudo",
    "contexto": "Banco expandido v2.6 (alinhado à apostila oficial IEADPE 2027 e conferências ARC).",
    "resumo": "Tríplice ação da paz de Cristo na oferta pacífica (L02, 2.3): trouxe, anunciou e é a própria paz.",
    "pontos": [
      "Confira o texto literal na Bíblia Almeida Revista e Corrigida (ARC), versão usada na prova de 2025.",
      "Atenção ao enunciado: se disser “segundo a apostila”, priorize a formulação da lição."
    ]
  },
  "Cl 3.17": {
    "titulo": "Colossenses 3.17 — Tudo em Nome de Cristo",
    "contexto": "Alerta de Banca da Lição 04 (item 2.3).",
    "resumo": "Tudo em nome do Senhor Jesus — fora da apostila, corresponde ao conteúdo que a L04 atribuiu a Filipenses 3.17.",
    "pontos": [
      "Apostila grafa “Filipenses 3.17”; fora da apostila corresponde a Cl 3.17."
    ]
  },
  "Hb 7.11": {
    "titulo": "Hb 7.11 — Referência de Estudo",
    "contexto": "Banco expandido v2.6 (alinhado à apostila oficial IEADPE 2027 e conferências ARC).",
    "resumo": "Expressão “sacerdócio levítico” — confirma o foco de Levítico no ofício sacerdotal (L01, 1.3).",
    "pontos": [
      "Confira o texto literal na Bíblia Almeida Revista e Corrigida (ARC), versão usada na prova de 2025.",
      "Atenção ao enunciado: se disser “segundo a apostila”, priorize a formulação da lição."
    ]
  },
  "Hb 10.22": {
    "titulo": "Hb 10.22 — Referência de Estudo",
    "contexto": "Banco expandido v2.6 (alinhado à apostila oficial IEADPE 2027 e conferências ARC).",
    "resumo": "Aproximar-se de Deus com verdadeiro coração, purificado e lavado — citado na L02 (1.3) e na L03 (3.2).",
    "pontos": [
      "Confira o texto literal na Bíblia Almeida Revista e Corrigida (ARC), versão usada na prova de 2025.",
      "Atenção ao enunciado: se disser “segundo a apostila”, priorize a formulação da lição."
    ]
  },
  "1Pe 1.16": {
    "titulo": "1Pe 1.16 — Referência de Estudo",
    "contexto": "Banco expandido v2.6 (alinhado à apostila oficial IEADPE 2027 e conferências ARC).",
    "resumo": "Pedro remete a Levítico (Lv 11.44; 20.26) ao ensinar santidade aos cristãos (L01, 1.6).",
    "pontos": [
      "Confira o texto literal na Bíblia Almeida Revista e Corrigida (ARC), versão usada na prova de 2025.",
      "Atenção ao enunciado: se disser “segundo a apostila”, priorize a formulação da lição."
    ]
  },
  "Hc 3.17,18": {
    "titulo": "Hc 3.17,18 — Referência de Estudo",
    "contexto": "Banco expandido v2.6 (alinhado à apostila oficial IEADPE 2027 e conferências ARC).",
    "resumo": "Ainda que a figueira não floresça… — exemplo de adoração ultracircunstancial (L04, 2.4).",
    "pontos": [
      "Confira o texto literal na Bíblia Almeida Revista e Corrigida (ARC), versão usada na prova de 2025.",
      "Atenção ao enunciado: se disser “segundo a apostila”, priorize a formulação da lição."
    ]
  },
  "Ml 1.1": {
    "titulo": "Malaquias 1.1 — Massa (“Peso / Sentença”)",
    "contexto": "Texto base da Lição 03 (junto a Ml 2.10-16).",
    "resumo": "Texto base da L03 — abre a profecia com a palavra hebraica massa (“peso, sentença pesada, oráculo”).",
    "pontos": [
      "Também ocorre em Hc 1.1 e Zc 9.1; 12.1.",
      "O livro não informa pais, cidade natal nem época."
    ]
  },
  "Ml 1.2,3": {
    "titulo": "Ml 1.2,3 — Referência de Estudo",
    "contexto": "Banco expandido v2.6 (alinhado à apostila oficial IEADPE 2027 e conferências ARC).",
    "resumo": "“Amei a Jacó e aborreci Esaú” — retomado em Rm 9.13; 1ª disputa de Malaquias.",
    "pontos": [
      "Confira o texto literal na Bíblia Almeida Revista e Corrigida (ARC), versão usada na prova de 2025.",
      "Atenção ao enunciado: se disser “segundo a apostila”, priorize a formulação da lição."
    ]
  },
  "Ml 1.6-14": {
    "titulo": "Ml 1.6-14 — Referência de Estudo",
    "contexto": "Banco expandido v2.6 (alinhado à apostila oficial IEADPE 2027 e conferências ARC).",
    "resumo": "Denúncia das ofertas defeituosas e da adoração vazia (foco principal do texto da Lição 04).",
    "pontos": [
      "Confira o texto literal na Bíblia Almeida Revista e Corrigida (ARC), versão usada na prova de 2025.",
      "Atenção ao enunciado: se disser “segundo a apostila”, priorize a formulação da lição."
    ]
  },
  "Ml 1.10": {
    "titulo": "Ml 1.10 — Referência de Estudo",
    "contexto": "Banco expandido v2.6 (alinhado à apostila oficial IEADPE 2027 e conferências ARC).",
    "resumo": "“Eu não tenho prazer em vós, diz o Senhor dos Exércitos, nem aceitarei da vossa mão a vossa oferta.”",
    "pontos": [
      "Confira o texto literal na Bíblia Almeida Revista e Corrigida (ARC), versão usada na prova de 2025.",
      "Atenção ao enunciado: se disser “segundo a apostila”, priorize a formulação da lição."
    ]
  },
  "Ml 1.12-13": {
    "titulo": "Ml 1.12-13 — Referência de Estudo",
    "contexto": "Banco expandido v2.6 (alinhado à apostila oficial IEADPE 2027 e conferências ARC).",
    "resumo": "Sacerdotes diziam “Que canseira!” (ou “Que tédio!”) — cansaço espiritual (L04, 1.2).",
    "pontos": [
      "Confira o texto literal na Bíblia Almeida Revista e Corrigida (ARC), versão usada na prova de 2025.",
      "Atenção ao enunciado: se disser “segundo a apostila”, priorize a formulação da lição."
    ]
  },
  "Ml 2.10-16": {
    "titulo": "Malaquias 2.10-16 — Sacralidade da Família",
    "contexto": "Texto base da Lição 03 (não explicado v. a v. na apostila).",
    "resumo": "Texto base da L03 (não explicado v. a v. na apostila). Fora da apostila: pai comum, filha de deus estranho, mulher da mocidade, “aborreço o repúdio” (v. 16).",
    "pontos": [
      "Estude na ARC: pai comum, filha de deus estranho, mulher da mocidade, “aborreço o repúdio” (v. 16).",
      "Exceção citada por Jesus: porneia (Mt 5.32; 19.9)."
    ]
  },
  "Ml 2.16": {
    "titulo": "Ml 2.16 — Referência de Estudo",
    "contexto": "Banco expandido v2.6 (alinhado à apostila oficial IEADPE 2027 e conferências ARC).",
    "resumo": "Perdão e restauração conjugal são possíveis e são a preferência de Deus (L03, 3.3).",
    "pontos": [
      "Confira o texto literal na Bíblia Almeida Revista e Corrigida (ARC), versão usada na prova de 2025.",
      "Atenção ao enunciado: se disser “segundo a apostila”, priorize a formulação da lição."
    ]
  },
  "Ml 3.10-12": {
    "titulo": "Malaquias 3.10-12 — As 3 Promessas aos Dizimistas",
    "contexto": "Lição 03 (item 3.4) e base da Lição 04 (Ml 3.10-11).",
    "resumo": "As 3 promessas aos dizimistas na L03 (3.4) e texto-base da L04 (Ml 3.10-11): multiplicação (3.10), proteção (3.11), prosperidade material (3.12).",
    "pontos": [
      "3.10 = multiplicação • 3.11 = proteção • 3.12 = prosperidade material.",
      "Pegadinha clássica: não coloque proteção em 3.10!"
    ]
  },
  "Ml 4.2": {
    "titulo": "Ml 4.2 — Referência de Estudo",
    "contexto": "Banco expandido v2.6 (alinhado à apostila oficial IEADPE 2027 e conferências ARC).",
    "resumo": "Promessa messiânica do “Sol da Justiça” (L03, 1.2 — no cap. 3 da Bíblia Hebraica).",
    "pontos": [
      "Confira o texto literal na Bíblia Almeida Revista e Corrigida (ARC), versão usada na prova de 2025.",
      "Atenção ao enunciado: se disser “segundo a apostila”, priorize a formulação da lição."
    ]
  },
  "Ml 4.5,6": {
    "titulo": "Ml 4.5,6 — Referência de Estudo",
    "contexto": "Banco expandido v2.6 (alinhado à apostila oficial IEADPE 2027 e conferências ARC).",
    "resumo": "Promessa da vinda de Elias, identificada pelo NT com João Batista (Mc 1.2; Mt 11.10,14; 17.11).",
    "pontos": [
      "Confira o texto literal na Bíblia Almeida Revista e Corrigida (ARC), versão usada na prova de 2025.",
      "Atenção ao enunciado: se disser “segundo a apostila”, priorize a formulação da lição."
    ]
  },
  "Ne 13.6,7": {
    "titulo": "Ne 13.6,7 — Referência de Estudo",
    "contexto": "Banco expandido v2.6 (alinhado à apostila oficial IEADPE 2027 e conferências ARC).",
    "resumo": "Volta de Neemias à corte no “ano trinta e dois de Artaxerxes” — base p/ datar Malaquias (433–425 a.C. em 1.3; 432 em 2.1).",
    "pontos": [
      "Confira o texto literal na Bíblia Almeida Revista e Corrigida (ARC), versão usada na prova de 2025.",
      "Atenção ao enunciado: se disser “segundo a apostila”, priorize a formulação da lição."
    ]
  },
  "1Sm 16.7": {
    "titulo": "1Sm 16.7 — Referência de Estudo",
    "contexto": "Banco expandido v2.6 (alinhado à apostila oficial IEADPE 2027 e conferências ARC).",
    "resumo": "Deus não se agrada apenas do gesto exterior: examina a motivação do coração (Conclusão da L04).",
    "pontos": [
      "Confira o texto literal na Bíblia Almeida Revista e Corrigida (ARC), versão usada na prova de 2025.",
      "Atenção ao enunciado: se disser “segundo a apostila”, priorize a formulação da lição."
    ]
  },
  "Sl 139.1,2": {
    "titulo": "Sl 139.1,2 — Referência de Estudo",
    "contexto": "Banco expandido v2.6 (alinhado à apostila oficial IEADPE 2027 e conferências ARC).",
    "resumo": "Oração de Davi que encerra a Lição 04: “Senhor, tu me sondaste e me conheces…”",
    "pontos": [
      "Confira o texto literal na Bíblia Almeida Revista e Corrigida (ARC), versão usada na prova de 2025.",
      "Atenção ao enunciado: se disser “segundo a apostila”, priorize a formulação da lição."
    ]
  },
  "Estudo à Parte — EA1": {
    "titulo": "Textos-Base Não Desenvolvidos na Apostila (ARC)",
    "contexto": "Fora da apostila — conferência bíblica",
    "resumo": "Lv 27.28-34 (Base L01): v. 28–29 tratam da coisa inteiramente consagrada (herem), que não se vende nem se resgata; v. 30–31 regulam o dízimo da terra (resgatável com acréscimo de 1/5 = 20%); v. 32–33 determinam o dízimo de vacas e ovelhas (“debaixo da vara”, sem trocar nem investigar bom/mau); v. 34 encerra o livro no monte Sinai. Lv 9.15-24 (Base L02, grafado Lv 9.15.24): Arão oferece sacrifícios pelo povo (v. 15–21), levanta as mãos e abençoa (v. 22); Moisés e Arão entram e saem da tenda abençoando, e a glória do Senhor aparece a todo o povo (v. 23); fogo sai de diante do Senhor, consome a oferta, e o povo jubila e se prostra (v. 24).",
    "pontos": [
      "Lv 27.28-34 (Base L01): v. 28–29 tratam da coisa inteiramente consagrada (herem), que não se vende nem se resgata; v. 30–31 regulam o dízimo da terra (resgatável com acréscimo de 1/5 = 20%); v. 32–33 determinam o dízimo de vacas e ovelhas (“debaixo da vara”, sem trocar nem investigar bom/mau); v. 34 encerra o livro no monte Sinai.",
      "Lv 9.15-24 (Base L02, grafado Lv 9.15.24): Arão oferece sacrifícios pelo povo (v. 15–21), levanta as mãos e abençoa (v. 22); Moisés e Arão entram e saem da tenda abençoando, e a glória do Senhor aparece a todo o povo (v. 23); fogo sai de diante do Senhor, consome a oferta, e o povo jubila e se prostra (v. 24).",
      "Ml 2.10-16 (Base L03): um mesmo Pai e Criador (v. 10); Judá casou-se com filha de deus estranho (v. 11–12); altar coberto de lágrimas sem aceitação da oferta (v. 13); deslealdade com a mulher da mocidade e do concerto (v. 14); unidade do casal buscando semente de Deus (v. 15); “o Senhor... aborrece o repúdio” (v. 16).",
      "Ml 3.10-11 (Base L04): trazer todos os dízimos à casa do tesouro e provar o Senhor para que abra as janelas do céu (v. 10); repreender o devorador para que não consuma o fruto da terra e a vide não seja estéril (v. 11). O v. 12 completa: “terra deleitosa”."
    ]
  },
  "Estudo à Parte — EA2": {
    "titulo": "As 6 Disputas (Perguntas Retóricas) de Malaquias",
    "contexto": "Mapeamento completo — Ml 1–3 (ARC)",
    "resumo": "1ª (Ml 1.2): Deus declara amor → “Em que nos tens amado?” → Resposta: Jacó × Esaú (retomado em Rm 9.13). 2ª (Ml 1.6): Falta de honra dos sacerdotes → “Em que desprezamos nós o teu nome?” → Pão imundo e animais defeituosos (v. 7–8).",
    "pontos": [
      "1ª (Ml 1.2): Deus declara amor → “Em que nos tens amado?” → Resposta: Jacó × Esaú (retomado em Rm 9.13).",
      "2ª (Ml 1.6): Falta de honra dos sacerdotes → “Em que desprezamos nós o teu nome?” → Pão imundo e animais defeituosos (v. 7–8).",
      "3ª (Ml 2.14): Deus não atenta mais para a oferta → “Por quê?” → Deslealdade contra a mulher da mocidade (aliança conjugal).",
      "4ª (Ml 2.17): “Enfadais ao Senhor com vossas palavras” → “Em que o enfadamos?” → Dizer que quem faz o mal é bom e perguntar “Onde está o Deus do juízo?”.",
      "5ª (Ml 3.7): “Tornai-vos para mim…” → “Em que havemos de tornar?” → Roubar a Deus nos dízimos e nas ofertas alçadas (v. 8).",
      "6ª (Ml 3.13): “As vossas palavras foram agressivas…” → “Que temos falado contra ti?” → Dizer que é inútil servir a Deus (v. 14)."
    ]
  },
  "Estudo à Parte — EA3": {
    "titulo": "Canonicidade e Gênero Literário de Levítico",
    "contexto": "Lacuna dos Objetivos da L01 (fora da apostila)",
    "resumo": "Por que está aqui: os objetivos do Plano de Aula da L01 (pág. 03) prometem apontar “canonicidade” e “gênero literário”, porém o texto não desenvolve nenhum dos dois. Canonicidade: 3º livro da Torá (Pentateuco), preservado na Bíblia Hebraica e Septuaginta; atestado no AT (Js, Rs, Ed, Ne, Dn) e citado ~40× no NT por Jesus (Mt 8.4; Mc 12.31), Paulo (Rm 13.9; Gl 5.14), Pedro (1Pe 1.16) e Hebreus.",
    "pontos": [
      "Por que está aqui: os objetivos do Plano de Aula da L01 (pág. 03) prometem apontar “canonicidade” e “gênero literário”, porém o texto não desenvolve nenhum dos dois.",
      "Canonicidade: 3º livro da Torá (Pentateuco), preservado na Bíblia Hebraica e Septuaginta; atestado no AT (Js, Rs, Ed, Ne, Dn) e citado ~40× no NT por Jesus (Mt 8.4; Mc 12.31), Paulo (Rm 13.9; Gl 5.14), Pedro (1Pe 1.16) e Hebreus.",
      "Gênero literário: predominantemente legislativo/ritual e sacerdotal (leis de sacrifícios, pureza, santidade, festas e votos), contendo seções narrativas pontuais (consagração em Lv 8–9; juízo de Nadabe e Abiú em Lv 10; blasfêmia em Lv 24.10-23)."
    ]
  },
  "Estudo à Parte — EA4": {
    "titulo": "Raio-X Editorial & Padrão da Banca 2025 (ARC)",
    "contexto": "PDF 2 — Análise de 33 de 97 prints",
    "resumo": "Padrões de questão de 2025 (Êxodo, ARC): 4 alternativas; completar várias lacunas em sequência; “É incorreto / NÃO corresponde”; julgar afirmativas / V ou F / colunas; medidas e números; troca de 1 palavra (“meu povo” × “teu povo”); perguntas sobre texto-base e títulos. Alerta de fidelidade: se o enunciado disser “segundo a lição / apostila”, siga a apostila (ex.: Vulgata via Septuaginta). Se pedir conferência bíblica literal, use a ARC (ex.: Cl 3.17, At 10.25, Lc 10.27 = doutor da lei, Am 4.15 não existe, Lv 5.14-19 = carneiro).",
    "pontos": [
      "Padrões de questão de 2025 (Êxodo, ARC): 4 alternativas; completar várias lacunas em sequência; “É incorreto / NÃO corresponde”; julgar afirmativas / V ou F / colunas; medidas e números; troca de 1 palavra (“meu povo” × “teu povo”); perguntas sobre texto-base e títulos.",
      "Alerta de fidelidade: se o enunciado disser “segundo a lição / apostila”, siga a apostila (ex.: Vulgata via Septuaginta). Se pedir conferência bíblica literal, use a ARC (ex.: Cl 3.17, At 10.25, Lc 10.27 = doutor da lei, Am 4.15 não existe, Lv 5.14-19 = carneiro).",
      "Plano de leitura ARC obrigatório: Lv 1–5, 8–9, 16, 19, 23, 27 e Malaquias 1–4 inteiro."
    ]
  }
};

  window.ALTAR_TEXTOS = STUDY_TEXTS;
})();
