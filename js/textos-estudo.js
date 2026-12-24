/* Arena do Altar v1.2 — Sínteses Originais dos Textos Bíblicos (Offline-First)
 * Nota: contém resumos, esboços e comentários de estudo originais (sem texto literal de traduções com copyright).
 */
(function () {
  'use strict';

  const STUDY_TEXTS = {
    'Lv 1.1': {
      titulo: 'Levítico 1 — O Holocausto (Olah)',
      contexto: 'Início do livro no Monte Sinai, logo após a glória de Deus encher o Tabernáculo em Êxodo 40.',
      resumo: 'O Senhor chama Moisés da tenda da congregação e estabelece as instruções do holocausto — uma oferta inteiramente queimada no altar como expressão de entrega total. O texto detalha opções conforme a condição do ofertante: novilho, rebanho (ovelha/cabra) ou aves.',
      pontos: [
        'Significado de Olah: "aquilo que sobe" ao altar como cheiro agradável.',
        'Imposição de mãos: simbolizava identificação do ofertante com o sacrifício.',
        'Tipologia: aponta para a entrega voluntária e integral de Cristo ao Pai (Ef 5.2; Hb 9.14).'
      ]
    },
    'Lv 2': {
      titulo: 'Levítico 2 — A Oferta de Manjares',
      contexto: 'Oferta vegetal de gratidão e serviço, a única das cinco sem derramamento de sangue.',
      resumo: 'Apresentava-se com flor de farinha de trigo, azeite e incenso, além do sal da aliança. Parte era queimada como memorial e o restante servia de sustento aos sacerdotes.',
      pontos: [
        'Elementos permitidos: flor de farinha (pureza), azeite (Espírito Santo), incenso (oração), fogo (juízo) e sal (aliança incorruptível).',
        'Itens proibidos: fermento (pecado/corrupção) e mel (doçura natural transitória).',
        'Dica de prova: lembrar sempre que não envolve sangue.'
      ]
    },
    'Lv 3': {
      titulo: 'Levítico 3 — A Oferta Pacífica (Shalom)',
      contexto: 'Celebração de paz e comunhão entre Deus e o adorador.',
      resumo: 'Diferente do holocausto, parte da oferta era queimada para o Senhor e parte compartilhada em refeição, simbolizando harmonia restaurada após a expiação.',
      pontos: [
        'Termo hebraico: shelami / shalom (paz e comunhão).',
        'Cumprimento no NT: Cristo é a nossa paz, que reconcilia Deus e o ser humano (Ef 2.14; Cl 1.20).'
      ]
    },
    'Lv 4': {
      titulo: 'Levítico 4 — A Oferta pelo Pecado',
      contexto: 'Voltada para pecados cometidos por ignorância ou erro não intencional.',
      resumo: 'Prescrevia sacrifícios específicos de acordo com a responsabilidade de cada grupo: sumo sacerdote, toda a congregação, líder/príncipe e pessoa comum do povo.',
      pontos: [
        'Foco principal: purificação e expiação da culpa diante de Deus.',
        'Cumprimento em Cristo: Jesus assumiu o lugar do pecador (2 Co 5.21).'
      ]
    },
    'Lv 5': {
      titulo: 'Levítico 5 — A Oferta pela Culpa',
      contexto: 'Tratava de faltas que exigiam reparação, confissão e restituição.',
      resumo: 'Além do sacrifício prescrito, o texto destaca a acessibilidade aos pobres (Lv 5.7, permitindo rolas ou pombinhas) e o dever de restituir quando houvesse dano às coisas sagradas ou ao próximo.',
      pontos: [
        'Diferença para Lv 4: aqui o foco recai sobre reparação e restituição da dívida.',
        'Pegadinha clássica: Lv 5.7 (aves para os pobres) × Lv 5.14–19 (carneiro de restituição).'
      ]
    },
    'Lv 19.2': {
      titulo: 'Levítico 19.2 — O Chamado à Santidade',
      contexto: 'Núcleo do Código de Santidade (Lv 17–27).',
      resumo: 'Deus ordena que a comunidade de Israel seja santa porque o próprio Senhor é santo. A palavra "santo" e suas derivadas aparecem cerca de 73 vezes em todo o livro.',
      pontos: [
        'Santidade não era apenas ritual, mas ética e cotidiana (justiça, respeito aos pais, amor ao próximo).'
      ]
    },
    'Êx 40': {
      titulo: 'Êxodo 40 — A Ponte com Levítico',
      contexto: 'Conclusão da construção do Tabernáculo no deserto.',
      resumo: 'Moisés levanta o Tabernáculo e a nuvem da glória do Senhor o enche. Levítico 1.1 continua diretamente essa cena, agora ensinando como o povo pode se aproximar desse Deus santo.',
      pontos: [
        'Relação direta: Êxodo termina com a presença de Deus na tenda; Levítico começa com Deus falando de dentro dela.'
      ]
    },
    'Ml 1.1': {
      titulo: 'Malaquias 1.1 — A Sentença Profética (Massa)',
      contexto: 'Pós-exílio (c. 433–425 a.C.), com Templo (516) e muros (444) já reconstruídos.',
      resumo: 'O livro abre apresentando a mensagem como um "peso" ou "sentença" (massa) transmitida por intermédio de Malaquias ("meu mensageiro").',
      pontos: [
        'Estrutura do livro: 6 disputas em que Deus afirma, o povo questiona e o Senhor responde.',
        'No texto hebraico original, Malaquias possui 3 capítulos (3.19–24 = 4.1–6 em português).'
      ]
    },
    'Ml 1.6–14': {
      titulo: 'Malaquias 1.6–14 — Denúncia das Ofertas Defeituosas',
      contexto: 'Confronto direto aos sacerdotes e ao povo pela apatia no culto.',
      resumo: 'Deus questiona a falta de honra quando o povo traz animais cegos, coxos ou doentes para o altar — presentes que não seriam oferecidos nem a um governador humano.',
      pontos: [
        'Não confundir com Ml 3.10–11: aqui o assunto é a qualidade das ofertas (desprezo ao culto), não os dízimos.'
      ]
    },
    'Ml 2.10–16': {
      titulo: 'Malaquias 2.10–16 — Fidelidade nas Alianças',
      contexto: 'Culto conectado à vida familiar e social.',
      resumo: 'O profeta denuncia a deslealdade com o próximo, os casamentos mistos proibidos e o divórcio injusto, mostrando que a quebra da aliança conjugal impedia Deus de aceitar a oferta.',
      pontos: [
        'Vocabulário de apoio: porneia (grego) refere-se à imoralidade sexual lembrada no NT.'
      ]
    },
    'Ml 3.1': {
      titulo: 'Malaquias 3.1 — O Mensageiro que Prepara o Caminho',
      contexto: 'Promessa messiânica no encerramento do Antigo Testamento.',
      resumo: 'Anuncia o envio de um mensageiro para preparar o caminho diante do Senhor. No Novo Testamento, essa função prepara a chegada de Jesus por meio de João Batista.',
      pontos: [
        'Relaciona-se diretamente com o significado da forma abreviada Maleachy ("meu mensageiro").'
      ]
    },
    'Ml 3.10–11': {
      titulo: 'Malaquias 3.10–11 — Dízimos e Fidelidade',
      contexto: 'Fidelidade financeira ligada à adoração e ao sustento da casa de Deus.',
      resumo: 'Exorta o povo a trazer integralmente os dízimos à casa do tesouro (alfoli), prometendo provisão e proteção contra o devorador aos que agem com obediência e generosidade.',
      pontos: [
        'Atenção de prova: Ml 3.8–11 trata dos dízimos; Ml 1.6–14 trata das ofertas defeituosas.',
        'Promessas em Ml 3.10–12: multiplicação (v. 10), proteção (v. 11) e prosperidade (v. 12).'
      ]
    },
    'Ml 4.2': {
      titulo: 'Malaquias 4.2 — O Sol da Justiça',
      contexto: 'Parte final do livro (Ml 3.20 no texto hebraico).',
      resumo: 'Contrasta o juízo sobre os soberbos (comparados à palha) com a promessa de restauração para os que temem o Senhor, para quem nascerá o "Sol da Justiça" trazendo cura sob suas asas.',
      pontos: [
        'Título messiânico apontando para Jesus Cristo, seguido pelos ~400 anos de silêncio profético.'
      ]
    },
    'Rm 12.1': {
      titulo: 'Romanos 12.1 — O Culto Racional',
      contexto: 'Síntese neotestamentária de Levítico e Malaquias.',
      resumo: 'Paulo incentiva os cristãos a oferecerem suas próprias vidas como sacrifício vivo, santo e agradável a Deus — uma adoração consciente, coerente e diária.',
      pontos: [
        'Liga o altar do Antigo Testamento à prática cristã cotidiana.'
      ]
    },
    'Cl 3.17': {
      titulo: 'Colossenses 3.17 — Tudo em Nome do Senhor',
      contexto: 'Referência frequentemente cobrada como pegadinha.',
      resumo: 'Orienta que toda palavra e ação seja realizada em nome do Senhor Jesus, com gratidão ao Pai.',
      pontos: [
        'Alerta de banca: a referência correta é Cl 3.17, e não Fp 3.17.'
      ]
    },
    'Cl 1.20': {
      titulo: 'Colossenses 1.20 — Paz pelo Sangue da Cruz',
      contexto: 'Cumprimento neotestamentário da Oferta Pacífica (Lv 3).',
      resumo: 'Destaca que Deus reconciliou todas as coisas por meio de Cristo, estabelecendo a paz pelo sangue da cruz.',
      pontos: [
        'Conecta-se a Ef 2.14 e ao termo hebraico shelami / shalom.'
      ]
    },
    'At 10.25': {
      titulo: 'Atos 10.25 — Cornélio diante de Pedro',
      contexto: 'Referência correta de prostração/reverência no encontro de Cornélio com Pedro.',
      resumo: 'Quando Pedro chega à casa de Cornélio, este se prostra aos seus pés, sendo advertido por Pedro a não adorar um ser humano.',
      pontos: [
        'Alerta de banca: não confundir com At 10.45 (que trata do derramamento do Espírito Santo sobre os gentios).'
      ]
    },
    'Hb 9.14': {
      titulo: 'Hebreus 9.14 — Sacrifício Perfeito de Cristo',
      contexto: 'Cumprimento do sistema levítico.',
      resumo: 'Contrasta os rituais exteriores do AT com a entrega pura de Cristo, que purifica a consciência para servir ao Deus vivo.',
      pontos: [
        'Relaciona-se ao Holocausto (Lv 1) como entrega total.'
      ]
    },
    'Hb 9.22': {
      titulo: 'Hebreus 9.22 — Princípio da Expiação',
      contexto: 'Explicação do papel do sangue no santuário.',
      resumo: 'Resume que, sob a lei, quase tudo era purificado com sangue e sem derramamento de sangue não havia perdão, apontando para a obra definitiva da cruz.',
      pontos: [
        'Mostra por que os sacrifícios de animais eram sombras temporárias (Hb 10.1–10).'
      ]
    },
    'Hb 10.1–10': {
      titulo: 'Hebreus 10.1–10 — A Sombra e o Corpo em Cristo',
      contexto: 'Encerramento da comparação entre o culto levítico e a nova aliança.',
      resumo: 'Explica que a Lei trazia apenas a sombra dos bens futuros e que o sacrifício de Jesus, realizado uma vez por todas, cumpre plenamente a vontade do Pai.',
      pontos: [
        'Base para entender por que Hebreus é chamado por comentaristas de "comentário de Levítico".'
      ]
    },
    'Ef 5.2': {
      titulo: 'Efésios 5.2 — Aroma Agradável',
      contexto: 'Aplicação tipológica do Holocausto (Olah).',
      resumo: 'Apresenta a entrega amorosa de Cristo como oferta e sacrifício de aroma suave a Deus, chamando os cristãos a andarem em amor.',
      pontos: [
        'Elo direto com Levítico 1.'
      ]
    },
    'Ef 2.14': {
      titulo: 'Efésios 2.14 — Cristo, Nossa Paz',
      contexto: 'Aplicação tipológica da Oferta Pacífica (Lv 3).',
      resumo: 'Destaca que Jesus é a nossa paz, derrubando a separação e promovendo reconciliação.',
      pontos: [
        'Elo direto com shelami / shalom em Levítico 3.'
      ]
    },
    '2 Co 5.21': {
      titulo: '2 Coríntios 5.21 — Substituição',
      contexto: 'Aplicação tipológica da Oferta pelo Pecado (Lv 4).',
      resumo: 'Afirma que Cristo, mesmo sem pecado, assumiu a condição de sacrifício em nosso lugar para que fôssemos feitos justiça de Deus.',
      pontos: [
        'Elo direto com Levítico 4 e Isaías 53.'
      ]
    }
  };

  window.ALTAR_TEXTOS = STUDY_TEXTS;
})();
