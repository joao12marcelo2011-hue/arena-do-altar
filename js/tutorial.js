/* =====================================================================
 * Arena do Altar — Tutorial Interativo v4 (Swipe + Sons Web Audio)
 * Personagem: João 2D (moreno, cabelo liso) • 100% Offline
 *
 * Novidades da v3:
 *   - 12 passos completos cobrindo TODO o aplicativo (incluindo topo,
 *     pesquisa, 9 módulos de estudo, Diagrama do Tabernáculo, Quiz,
 *     Jogos, Simulado + Modo Prova Real, Desempenho/Erros, Plano e Backup)
 *   - Escudo anti-clique acidental fora do modo "Espiar" (não abre o
 *     teclado nem baixa .JSON sem querer durante o tour)
 *   - Rolagem inteligente: topo no passo 1 e "start" com respiro em
 *     seções altas (como Estudo, Desempenho & Erros e Plano)
 *   - Card mais bonito: borda dourada refinada, tags/chips de destaque,
 *     dica visual estilizada, barra de progresso em gradiente e suporte
 *     aos 4 temas (Safira, Pergaminho, Esmeralda e Ônix OLED)
 *   - Botão "👁 Espiar" para explorar/rolar livremente quando quiser
 *
 * Como instalar:
 *   Substitua o arquivo js/tutorial.js por este conteúdo.
 *   No sw.js, atualize SW_VERSION para forçar o cache offline (ex.: v3.2.3).
 * ===================================================================== */
(function () {
  'use strict';

  const STORAGE_KEY = 'arena_do_altar_tutorial_v4';
  const SOUND_KEY = 'arena_do_altar_tutorial_sound';

  // João 2D — Moreno com cabelo liso (SVG inline 100% offline)
  function joaoSvg(mood) {
    // Expressões: 'wave' | 'smile' | 'focus' | 'trophy' | 'point' | 'celebrate'
    const mouth =
      mood === 'trophy' || mood === 'celebrate'
        ? '<path d="M50.5 67 Q60 77.5 69.5 67 Z" fill="#6b2b1a"/><path d="M53.5 68.6 Q60 72.2 66.5 68.6" stroke="#fff" stroke-width="2" fill="none" stroke-linecap="round"/>'
        : mood === 'focus'
        ? '<path d="M53 69 Q60 72 67 68.5" stroke="#6b2b1a" stroke-width="2.4" fill="none" stroke-linecap="round"/>'
        : mood === 'point'
        ? '<path d="M52 67.5 Q60 74.2 68 67" stroke="#6b2b1a" stroke-width="2.5" fill="none" stroke-linecap="round"/>'
        : '<path d="M50.5 66.5 Q60 75 69.5 66.5" stroke="#6b2b1a" stroke-width="2.6" fill="none" stroke-linecap="round"/>';

    const arm =
      mood === 'wave'
        ? `<g class="joao-wave">
             <path d="M89 88 Q105 74 103 55" stroke="#1e3a5f" stroke-width="11" fill="none" stroke-linecap="round"/>
             <circle cx="103" cy="52" r="7.5" fill="#c48758" stroke="#965e39" stroke-width="1.2"/>
           </g>`
        : mood === 'trophy'
        ? `<g>
             <path d="M89 88 Q104 79 100 66" stroke="#1e3a5f" stroke-width="11" fill="none" stroke-linecap="round"/>
             <circle cx="100" cy="63" r="7" fill="#c48758" stroke="#965e39" stroke-width="1.2"/>
             <path d="M94.5 52.5 h11 v6.5 a5.5 5.5 0 0 1 -11 0 z" fill="#eab308" stroke="#a16207" stroke-width="1.1"/>
             <rect x="98.2" y="60" width="3.6" height="5" fill="#a16207"/>
           </g>`
        : mood === 'point'
        ? `<g class="joao-point">
             <path d="M89 88 Q104 82 108 72" stroke="#1e3a5f" stroke-width="11" fill="none" stroke-linecap="round"/>
             <circle cx="108" cy="70" r="6.8" fill="#c48758" stroke="#965e39" stroke-width="1.2"/>
             <path d="M111 66 L116 58" stroke="#c48758" stroke-width="3.6" stroke-linecap="round"/>
           </g>`
        : mood === 'celebrate'
        ? `<g class="joao-wave">
             <path d="M89 87 Q103 68 98 48" stroke="#1e3a5f" stroke-width="10.5" fill="none" stroke-linecap="round"/>
             <circle cx="98" cy="45" r="7" fill="#c48758" stroke="#965e39" stroke-width="1.2"/>
             <path d="M107 40 l3 -5 M108 49 l5 -1 M90 36 l-3 -5" stroke="#eab308" stroke-width="2" stroke-linecap="round"/>
           </g>`
        : `<path d="M89 88 Q97 97 94 106" stroke="#1e3a5f" stroke-width="11" fill="none" stroke-linecap="round"/>`;

    const glasses =
      mood === 'focus'
        ? `<g stroke="#0f172a" stroke-width="2" fill="rgba(255,255,255,0.14)">
             <rect x="43" y="50" width="13.5" height="9" rx="3"/>
             <rect x="63.5" y="50" width="13.5" height="9" rx="3"/>
             <line x1="56.5" y1="54.5" x2="63.5" y2="54.5"/>
           </g>`
        : '';

    return `
      <svg class="joao-svg" viewBox="0 0 120 120" width="72" height="72" role="img" aria-label="João, seu guia na Arena do Altar">
        <defs>
          <radialGradient id="joaoBgV3" cx="50%" cy="32%" r="68%">
            <stop offset="0%" stop-color="#14b8a6" stop-opacity="0.34"/>
            <stop offset="65%" stop-color="#eab308" stop-opacity="0.16"/>
            <stop offset="100%" stop-color="#0f172a" stop-opacity="0.10"/>
          </radialGradient>
        </defs>
        <circle cx="60" cy="60" r="55" fill="url(#joaoBgV3)" stroke="var(--gold, #eab308)" stroke-width="2.6"/>

        <!-- Corpo / Camisa -->
        <path d="M27 109 Q32 82 60 82 Q88 82 93 109 Z" fill="#1e3a5f"/>
        <path d="M51 82 L60 95 L69 82 Z" fill="#f8fafc"/>
        <path d="M51 82 L60 95 L69 82" fill="none" stroke="#eab308" stroke-width="1.3" stroke-opacity="0.8"/>

        <!-- Bíblia / Caderno na mão esquerda -->
        <rect x="19" y="85" width="23" height="17" rx="3" fill="#92400e" stroke="#451a03" stroke-width="1.4" transform="rotate(-10 30 93)"/>
        <rect x="22" y="88" width="17" height="11" rx="1.5" fill="#fef3c7" transform="rotate(-10 30 93)"/>
        <line x1="30.5" y1="87" x2="30.5" y2="100" stroke="#92400e" stroke-width="1.2" transform="rotate(-10 30 93)"/>

        <!-- Braço direito -->
        ${arm}

        <!-- Pescoço (moreno com sombra) -->
        <rect x="53" y="74" width="14" height="12" rx="4" fill="#a86d42"/>
        <ellipse cx="60" cy="76" rx="10" ry="4" fill="#8f5932" opacity="0.55"/>

        <!-- Orelhas -->
        <circle cx="37" cy="57.5" r="5.5" fill="#b87b4e"/>
        <circle cx="37.5" cy="57.5" r="2.6" fill="#965e39" opacity="0.45"/>
        <circle cx="83" cy="57.5" r="5.5" fill="#b87b4e"/>
        <circle cx="82.5" cy="57.5" r="2.6" fill="#965e39" opacity="0.45"/>

        <!-- Rosto (moreno com brilho suave) -->
        <ellipse cx="60" cy="55.5" rx="22" ry="24.5" fill="#c48758"/>
        <ellipse cx="53" cy="50" rx="6" ry="8" fill="#d99d6e" opacity="0.22"/>

        <!-- Cabelo LISO escuro -->
        <path d="M37.5 52
                 L38 40
                 Q40 24.5 60 24
                 Q80 24.5 82 40
                 L82.5 52
                 Q80 43.5 76.5 40
                 L68 41.5
                 L56 39
                 L45 43.5
                 Q40.5 46 37.5 52 Z"
              fill="#171210"/>
        <path d="M40 38 Q56 33 77 38.5 L76 42.5 Q56 37.5 42 44 Z" fill="#1f1815"/>
        <path d="M45 31.5 Q60 27.5 74 32.5" stroke="#4f3e37" stroke-width="1.8" fill="none" stroke-linecap="round"/>
        <path d="M48 36 Q61 32.5 73 36.5" stroke="#3b2f2a" stroke-width="1.2" fill="none" stroke-linecap="round"/>
        <path d="M37.8 47 L39.8 55 L37.6 55 Z" fill="#171210"/>
        <path d="M82.2 47 L80.2 55 L82.4 55 Z" fill="#171210"/>

        <!-- Sobrancelhas -->
        <path d="M45.5 47.5 Q51 44.5 56 47.2" stroke="#171210" stroke-width="2.5" fill="none" stroke-linecap="round"/>
        <path d="M64 47.2 Q69 44.5 74.5 47.5" stroke="#171210" stroke-width="2.5" fill="none" stroke-linecap="round"/>

        <!-- Olhos -->
        <circle cx="51" cy="54.5" r="3" fill="#120d0a"/>
        <circle cx="69" cy="54.5" r="3" fill="#120d0a"/>
        <circle cx="52" cy="53.3" r="1.05" fill="#fff"/>
        <circle cx="70" cy="53.3" r="1.05" fill="#fff"/>
        ${glasses}

        <!-- Bochechas -->
        <ellipse cx="45" cy="62" rx="4.2" ry="2.2" fill="#e11d48" fill-opacity="0.16"/>
        <ellipse cx="75" cy="62" rx="4.2" ry="2.2" fill="#e11d48" fill-opacity="0.16"/>

        <!-- Nariz -->
        <path d="M60 55.5 Q62.2 61.2 58.6 62.6" stroke="#8c5630" stroke-width="1.9" fill="none" stroke-linecap="round"/>

        <!-- Boca -->
        ${mouth}
      </svg>
    `;
  }

  // 12 passos completos e bem explicados cobrindo o app inteiro
  const STEPS = [
    {
      mood: 'wave',
      kicker: 'Boas-vindas',
      title: 'Oi! Eu sou o João 👋',
      text: 'Vou te guiar direto pela tela — sem borrar nem atrapalhar nada. A Arena do Altar é 100% offline e guarda seu Nível, XP, prontidão, acertos, precisão, sequência e meta diária direto neste aparelho.',
      tags: ['100% Offline', 'XP & Nível', 'Meta diária'],
      tip: 'Durante o tour, os cliques na tela ficam protegidos para você não baixar nada nem abrir o teclado sem querer. Quer mexer na página? Toque em "👁 Espiar".',
      tab: 'estudo',
      atlas: 'licoes',
      selector: '.hero',
      scroll: 'top',
      dock: 'bottom'
    },
    {
      mood: 'point',
      kicker: 'Barra do Topo',
      title: 'Personalize sua leitura',
      text: 'Aqui em cima você ajusta o tamanho da fonte (A− / A+), alterna entre fonte Sans e Serif (Aa), muda o tema claro/escuro, vê seu perfil local e compartilha o aplicativo com seus amigos.',
      tags: ['A− / A+', 'Sans / Serif', 'Tema'],
      tip: 'No celular, o tema Pergaminho Claro é ótimo para ler de dia, e o Ônix OLED economiza bateria à noite.',
      tab: null,
      selector: '.top-controls',
      scroll: 'top',
      dock: 'bottom'
    },
    {
      mood: 'point',
      kicker: 'Estudo · Pesquisa',
      title: 'Busque qualquer tema em segundos',
      text: 'A pesquisa procura dentro de toda a apostila oficial (Lições 01–04). Digite palavras-chave em hebraico ou português, números, autores ou referências bíblicas para ir direto ao ponto.',
      tags: ['Wayyiqra', 'Olah', 'Ml 3.10'],
      tip: 'Exemplos rápidos para testar depois: "56", "shelami", "Malakhyah" ou "massa".',
      tab: 'estudo',
      atlas: 'licoes',
      selector: '#globalSearchWrap',
      scroll: 'start',
      dock: 'auto'
    },
    {
      mood: 'smile',
      kicker: 'Estudo · 9 Módulos',
      title: 'Todo o conteúdo organizado',
      text: 'Deslize essa barra para acessar: Lições (01–04), Altar & Ofertas, Tipologia em Cristo, comparativo 6×4 Adoração (L2×L4), Linha do Tempo, Glossário Heb/Gr, Autores & Refs, Alertas de Banca e Textos com Áudio TTS.',
      tags: ['Lições 01–04', 'Glossário', 'Áudio TTS'],
      tip: 'Não deixe de abrir "Alertas de Banca" — lá ficam as divergências e pegadinhas clássicas de prova!',
      tab: 'estudo',
      atlas: 'licoes',
      selector: '#tab-estudo .subrail',
      scroll: 'start',
      dock: 'auto'
    },
    {
      mood: 'smile',
      kicker: 'Estudo · Interativo',
      title: 'Planta interativa do Tabernáculo',
      text: 'Dentro de "Altar & Ofertas", você pode deslizar o diagrama do Tabernáculo e tocar nos pinos numerados (1 a 4): Altar de Bronze, Altar do Incenso, Santo dos Santos e Fora do Arraial.',
      tags: ['Pinos 1–4', 'Ofertas', 'Tipologia'],
      tip: 'Logo abaixo do mapa há uma tabela completa comparando cada oferta (Lv 1–5) com seu cumprimento em Cristo.',
      tab: 'estudo',
      atlas: 'altar',
      selector: '#atlas-altar .tabernacle-stage',
      scroll: 'start',
      dock: 'auto'
    },
    {
      mood: 'point',
      kicker: 'Quiz · Filtros',
      title: 'Filtre e treine do seu jeito',
      text: 'Escolha entre Quiz (múltipla escolha, V/F e múltipla seleção), Resposta curta e Flashcards com revisão espaçada. Use "Só Pegadinhas" e "★ Favoritas" para focar nas questões mais difíceis.',
      tags: ['ME · V/F · MS', 'Flashcards', '★ Favoritas'],
      tip: 'Deixe "Embaralhar A–D" marcado para treinar o conteúdo de verdade sem decorar a letra da resposta.',
      tab: 'quiz',
      selector: '#tab-quiz .quiz-filters',
      scroll: 'start',
      dock: 'auto'
    },
    {
      mood: 'focus',
      kicker: 'Quiz · Resolução',
      title: 'Comentário imediato e eliminação',
      text: 'Ao responder, o app mostra na hora o porquê da resposta certa baseado na apostila. Toque no ícone de olho ao lado de qualquer alternativa (até em V/F) para riscar as que você já descartou.',
      tags: ['Riscar opções', 'Comentário', '+XP'],
      tip: 'Toda questão errada entra automaticamente no Caderno de Erros até você acertá-la novamente.',
      tab: 'quiz',
      selector: '#quizMode-mc',
      scroll: 'start',
      dock: 'auto'
    },
    {
      mood: 'trophy',
      kicker: 'Jogos de Fixação',
      title: 'Aprenda se divertindo',
      text: 'No "Associação (Pares)", ligue termos, ofertas, números e referências contra o relógio. Em "Ordem Cronológica", coloque fatos e princípios na sequência correta.',
      tags: ['Pares', 'Cronologia', 'Recordes'],
      tip: 'Tente bater seu próprio tempo com o mínimo de erros em cada rodada!',
      tab: 'jogo',
      selector: '#tab-jogo .card',
      scroll: 'start',
      dock: 'auto'
    },
    {
      mood: 'focus',
      kicker: 'Simulado & Cronômetro',
      title: 'Treine como no dia da prova',
      text: 'Monte simulados de 10 (15 min), 20 (30 min) ou 30 questões (45 min) sem gabarito até o final. Ative o "Modo Prova Real" para esconder barra superior, XP e distrações.',
      tags: ['1,5 min/q', 'Prova Real', 'Desafio'],
      tip: 'Quer competir com um amigo sem internet? Use "Gerar Desafio (10q)" e compartilhe o código!',
      tab: 'prova',
      selector: '#examSetup',
      scroll: 'start',
      dock: 'auto'
    },
    {
      mood: 'point',
      kicker: 'Desempenho & Erros',
      title: 'Descubra seus pontos fracos',
      text: 'No topo da aba Erros você vê seu percentual em cada lição e a análise Tempo × Acerto, que identifica possíveis "chutes" (menos de 5s) e "travas" (mais de 90s). Logo abaixo fica seu Caderno de Erros com espaço para anotações.',
      tags: ['% por lição', 'Tempo × Acerto', 'Treinar erros'],
      tip: 'Antes da prova, toque em "Treinar erros" para revisar somente o que ainda está pendente.',
      tab: 'erros',
      selector: '#tab-erros .card',
      scroll: 'start',
      dock: 'auto'
    },
    {
      mood: 'smile',
      kicker: 'Plano & Preferências',
      title: 'Cronograma, metas e 4 temas',
      text: 'Acompanhe seu checklist de preparação, desbloqueie conquistas, consulte o histórico de simulados, defina a data da prova e escolha entre os temas Safira, Pergaminho, Esmeralda e Ônix OLED.',
      tags: ['Cronograma', 'Conquistas', '4 Temas'],
      tip: 'Colocar a data da prova ativa um contador automático lá no topo da tela inicial!',
      tab: 'plano',
      selector: '#tab-plano .card',
      scroll: 'start',
      dock: 'auto'
    },
    {
      mood: 'celebrate',
      kicker: 'Backup & PDF',
      title: 'Proteja seu progresso! 🎉',
      text: 'No card de Backup você copia/cola ou baixa seu progresso em .JSON para nunca perder suas notas e XP. Logo abaixo, no Diagnóstico PWA, dá para imprimir a Cola de Revisão em PDF.',
      tags: ['Backup .JSON', 'Cola PDF', 'Rever tour'],
      tip: 'Quando quiser fazer este passeio de novo, é só tocar em "Rever tutorial (João)" bem aqui nesse card. Bons estudos!',
      tab: 'plano',
      selector: () => document.getElementById('btnExport')?.closest('.card') || document.querySelector('#tab-plano .card'),
      scroll: 'center',
      dock: 'auto'
    }
  ];

  let currentStep = 0;
  let isOpen = false;
  let isPeeking = false;
  let currentTargetEl = null;
  let repositionTimer = null;


  /* Feedback sonoro sutil via Web Audio API (100% offline) */
  let audioCtx = null;

  function isSoundOn() {
    try {
      const saved = localStorage.getItem(SOUND_KEY);
      if (saved === '0') return false;
      if (saved === '1') return true;
      return true; // ligado por padrão, usuário pode desligar no botão 🔊
    } catch (_) {
      return true;
    }
  }

  function setSoundOn(val) {
    try { localStorage.setItem(SOUND_KEY, val ? '1' : '0'); } catch (_) { /* noop */ }
  }

  function getAudioCtx() {
    try {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (!Ctx) return null;
      if (!audioCtx) audioCtx = new Ctx();
      if (audioCtx.state === 'suspended') audioCtx.resume().catch(() => {});
      return audioCtx;
    } catch (_) {
      return null;
    }
  }

  function playTone(freq, duration, type = 'sine', gainPeak = 0.045, delay = 0) {
    if (!isSoundOn()) return;
    const ctx = getAudioCtx();
    if (!ctx) return;
    try {
      const now = ctx.currentTime + delay;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, now);
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.exponentialRampToValueAtTime(gainPeak, now + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + duration + 0.02);
    } catch (_) { /* noop */ }
  }

  function playSfx(kind) {
    if (kind === 'next') {
      playTone(520, 0.075, 'triangle', 0.04);
      playTone(680, 0.09, 'sine', 0.03, 0.045);
    } else if (kind === 'prev') {
      playTone(460, 0.07, 'triangle', 0.035);
      playTone(360, 0.08, 'sine', 0.025, 0.04);
    } else if (kind === 'peek') {
      playTone(420, 0.06, 'sine', 0.03);
    } else if (kind === 'done') {
      playTone(523.25, 0.11, 'triangle', 0.045, 0);
      playTone(659.25, 0.12, 'triangle', 0.045, 0.08);
      playTone(783.99, 0.22, 'sine', 0.05, 0.16);
    } else if (kind === 'toggleOn') {
      playTone(580, 0.07, 'sine', 0.04);
      playTone(820, 0.09, 'sine', 0.035, 0.05);
    }
  }

  function isDone() {
    try { return localStorage.getItem(STORAGE_KEY) === '1'; } catch (_) { return false; }
  }

  function markDone() {
    try { localStorage.setItem(STORAGE_KEY, '1'); } catch (_) { /* noop */ }
  }

  function injectStyles() {
    if (document.getElementById('joaoTourV3Styles')) return;
    const style = document.createElement('style');
    style.id = 'joaoTourV3Styles';
    style.textContent = `
      .jt3-layer {
        position: fixed;
        inset: 0;
        z-index: 9998;
        pointer-events: none;
      }
      .jt3-layer.hidden { display: none; }

      /* Escudo invisível para evitar cliques acidentais (ex.: abrir teclado ou baixar .JSON) */
      .jt3-shield {
        position: fixed;
        inset: 0;
        z-index: 9997;
        background: transparent;
        pointer-events: auto;
        touch-action: manipulation;
      }
      .jt3-shield.hidden { display: none; }

      /* Spotlight nítido (sem blur) */
      .jt3-spotlight {
        position: fixed;
        z-index: 9998;
        border-radius: 16px;
        border: 2.5px solid var(--gold, #eab308);
        box-shadow:
          0 0 0 9999px rgba(7, 12, 24, 0.56),
          0 0 0 5px rgba(234, 179, 8, 0.24),
          0 0 28px rgba(20, 184, 166, 0.34);
        pointer-events: none;
        transition:
          top 0.34s cubic-bezier(0.22, 1, 0.36, 1),
          left 0.34s cubic-bezier(0.22, 1, 0.36, 1),
          width 0.34s cubic-bezier(0.22, 1, 0.36, 1),
          height 0.34s cubic-bezier(0.22, 1, 0.36, 1),
          opacity 0.22s ease;
      }
      .jt3-spotlight.dim-only {
        top: 50% !important;
        left: 50% !important;
        width: 0 !important;
        height: 0 !important;
        border-width: 0;
      }
      .jt3-spotlight.peeking { opacity: 0; }

      /* Card visualmente refinado */
      .jt3-card {
        position: fixed;
        left: 50%;
        z-index: 10000;
        width: min(460px, calc(100vw - 20px));
        background: linear-gradient(165deg, var(--surface, #0f172a) 0%, rgba(15, 23, 42, 0.96) 100%);
        color: var(--text, #f8fafc);
        border: 1.5px solid var(--gold, #eab308);
        border-radius: 20px;
        padding: 14px 15px 13px;
        box-shadow:
          0 20px 52px rgba(0, 0, 0, 0.48),
          0 0 0 1px rgba(255, 255, 255, 0.06) inset;
        pointer-events: auto;
        transform: translateX(-50%);
        transition:
          top 0.3s cubic-bezier(0.22, 1, 0.36, 1),
          bottom 0.3s cubic-bezier(0.22, 1, 0.36, 1),
          box-shadow 0.2s ease,
          opacity 0.2s ease;
      }
      .jt3-card.dock-bottom {
        bottom: max(12px, env(safe-area-inset-bottom, 12px));
        top: auto;
      }
      .jt3-card.dock-top {
        top: max(12px, env(safe-area-inset-top, 12px));
        bottom: auto;
      }
      @media (max-width: 680px) {
        .jt3-card.dock-bottom {
          bottom: calc(68px + env(safe-area-inset-bottom, 8px));
        }
      }
      .jt3-card.hidden { display: none; }
      .jt3-card.pulse {
        animation: jt3PulseCard 0.36s ease;
      }
      @keyframes jt3PulseCard {
        0% { transform: translateX(-50%) scale(1); }
        45% { transform: translateX(-50%) scale(1.018); }
        100% { transform: translateX(-50%) scale(1); }
      }

      /* Tema claro (Pergaminho) */
      [data-theme="light"] .jt3-card {
        background: linear-gradient(165deg, #fffdf8 0%, #f8f1e2 100%);
        color: #14233f;
        border-color: #a67c1d;
        box-shadow:
          0 16px 40px rgba(20, 35, 63, 0.26),
          0 0 0 1px rgba(255, 255, 255, 0.7) inset;
      }
      [data-theme="light"] .jt3-text { color: #2b3a55; }
      [data-theme="light"] .jt3-tip {
        background: rgba(13, 148, 136, 0.10);
        border-color: rgba(13, 148, 136, 0.30);
        color: #134e4a;
      }
      [data-theme="light"] .jt3-tag {
        background: rgba(166, 124, 29, 0.12);
        border-color: rgba(166, 124, 29, 0.32);
        color: #7a5208;
      }
      [data-theme="light"] .jt3-kicker-badge {
        background: rgba(166, 124, 29, 0.14);
        color: #7a5208;
      }
      [data-theme="light"] .jt3-skip { color: #52627a; }
      [data-theme="light"] .jt3-mini-btn {
        background: #f1e6cf;
        color: #14233f;
        border-color: rgba(122, 90, 10, 0.34);
      }

      /* Tema OLED */
      [data-theme="oled"] .jt3-card {
        background: linear-gradient(165deg, #0b0f18 0%, #05070b 100%);
      }

      /* Barra de progresso */
      .jt3-prog-track {
        height: 5px;
        width: 100%;
        border-radius: 999px;
        background: rgba(148, 163, 184, 0.24);
        overflow: hidden;
        margin-bottom: 11px;
      }
      .jt3-prog-fill {
        height: 100%;
        border-radius: 999px;
        background: linear-gradient(90deg, #14b8a6 0%, #eab308 100%);
        transition: width 0.35s cubic-bezier(0.22, 1, 0.36, 1);
      }

      .jt3-header {
        display: flex;
        align-items: center;
        gap: 11px;
        margin-bottom: 9px;
      }
      .jt3-avatar {
        flex-shrink: 0;
        line-height: 0;
        filter: drop-shadow(0 4px 10px rgba(0, 0, 0, 0.28));
      }
      .jt3-title-wrap {
        flex: 1;
        min-width: 0;
      }
      .jt3-kicker-row {
        display: flex;
        align-items: center;
        gap: 6px;
        margin-bottom: 3px;
        flex-wrap: wrap;
      }
      .jt3-kicker-badge {
        display: inline-flex;
        align-items: center;
        padding: 2px 7px;
        border-radius: 999px;
        font-size: 0.66rem;
        font-weight: 800;
        letter-spacing: 0.05em;
        text-transform: uppercase;
        background: rgba(234, 179, 8, 0.16);
        color: var(--gold, #eab308);
      }
      .jt3-step-num {
        font-size: 0.69rem;
        font-weight: 700;
        opacity: 0.72;
      }
      .jt3-title {
        margin: 0;
        font-size: 1.06rem;
        line-height: 1.22;
        font-weight: 800;
      }
      .jt3-header-actions {
        display: flex;
        align-items: center;
        gap: 4px;
        flex-shrink: 0;
      }
      .jt3-mini-btn {
        border: 1px solid rgba(148, 163, 184, 0.35);
        background: rgba(255, 255, 255, 0.07);
        color: inherit;
        border-radius: 9px;
        padding: 5px 8px;
        font-size: 0.75rem;
        font-weight: 700;
        cursor: pointer;
        line-height: 1.2;
      }
      .jt3-mini-btn:hover { filter: brightness(1.08); }

      .jt3-text {
        margin: 0 0 8px;
        font-size: 0.87rem;
        line-height: 1.46;
        color: var(--text-soft, var(--text, #e2e8f0));
      }

      /* Tags/chips de destaque */
      .jt3-tags {
        display: flex;
        flex-wrap: wrap;
        gap: 5px;
        margin: 0 0 9px;
      }
      .jt3-tag {
        display: inline-flex;
        align-items: center;
        padding: 2.5px 8px;
        border-radius: 999px;
        font-size: 0.71rem;
        font-weight: 700;
        background: rgba(234, 179, 8, 0.12);
        border: 1px solid rgba(234, 179, 8, 0.30);
        color: var(--gold, #facc15);
      }

      .jt3-tip {
        margin: 0 0 10px;
        padding: 8px 10px;
        border-radius: 11px;
        background: rgba(20, 184, 166, 0.12);
        border: 1px solid rgba(20, 184, 166, 0.34);
        font-size: 0.78rem;
        line-height: 1.4;
      }

      .jt3-dots {
        display: flex;
        gap: 5px;
        justify-content: center;
        margin-bottom: 9px;
      }
      .jt3-dot {
        width: 7px;
        height: 7px;
        border-radius: 999px;
        background: rgba(148, 163, 184, 0.40);
        border: none;
        padding: 0;
        cursor: pointer;
        transition: all 0.22s ease;
      }
      .jt3-dot.active {
        width: 22px;
        background: var(--gold, #eab308);
      }
      .jt3-dot.done {
        background: rgba(20, 184, 166, 0.78);
      }

      .jt3-card.swiping {
        transition: none !important;
      }
      .jt3-mini-btn.sound-off {
        opacity: 0.58;
      }
      .jt3-swipe-hint {
        text-align: center;
        font-size: 0.68rem;
        opacity: 0.62;
        margin: -3px 0 6px;
        user-select: none;
      }
      .jt3-footer {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 8px;
      }
      .jt3-nav {
        display: flex;
        gap: 6px;
      }
      .jt3-skip {
        background: transparent;
        border: none;
        color: var(--text-muted, #94a3b8);
        font-size: 0.8rem;
        font-weight: 600;
        cursor: pointer;
        padding: 4px 2px;
      }
      .jt3-skip:hover { text-decoration: underline; }

      /* Pílula quando em modo Espiar */
      .jt3-peek-pill {
        position: fixed;
        left: 50%;
        bottom: calc(76px + env(safe-area-inset-bottom, 8px));
        transform: translateX(-50%);
        z-index: 10001;
        display: inline-flex;
        align-items: center;
        gap: 8px;
        padding: 9px 15px;
        border-radius: 999px;
        background: #0f172a;
        color: #f8fafc;
        border: 1.5px solid #eab308;
        box-shadow: 0 12px 30px rgba(0, 0, 0, 0.42);
        font-size: 0.83rem;
        font-weight: 700;
        cursor: pointer;
        pointer-events: auto;
      }
      .jt3-peek-pill.hidden { display: none; }

      /* Animações do João */
      .joao-wave {
        transform-origin: 89px 88px;
        animation: jt3Wave 1.4s ease-in-out infinite;
      }
      .joao-point {
        transform-origin: 89px 88px;
        animation: jt3Point 1.1s ease-in-out infinite;
      }
      @keyframes jt3Wave {
        0%, 100% { transform: rotate(0deg); }
        25% { transform: rotate(10deg); }
        50% { transform: rotate(-6deg); }
        75% { transform: rotate(8deg); }
      }
      @keyframes jt3Point {
        0%, 100% { transform: translateX(0); }
        50% { transform: translateX(2.5px); }
      }
    `;
    document.head.appendChild(style);
  }

  function ensureUI() {
    let layer = document.getElementById('jt3Layer');
    if (layer) return layer;

    layer = document.createElement('div');
    layer.id = 'jt3Layer';
    layer.className = 'jt3-layer hidden';
    layer.innerHTML = `
      <div class="jt3-shield" id="jt3Shield" aria-hidden="true"></div>
      <div class="jt3-spotlight" id="jt3Spotlight" aria-hidden="true"></div>

      <div class="jt3-card dock-bottom" id="jt3Card" role="dialog" aria-modal="false" aria-labelledby="jt3Title">
        <div class="jt3-prog-track"><div class="jt3-prog-fill" id="jt3ProgFill"></div></div>
        <div class="jt3-header">
          <div class="jt3-avatar" id="jt3Avatar"></div>
          <div class="jt3-title-wrap">
            <div class="jt3-kicker-row">
              <span class="jt3-kicker-badge" id="jt3Kicker"></span>
              <span class="jt3-step-num" id="jt3StepNum"></span>
            </div>
            <h3 class="jt3-title" id="jt3Title"></h3>
          </div>
          <div class="jt3-header-actions">
            <button type="button" class="jt3-mini-btn" id="jt3BtnSound" title="Ligar/desligar sons do tutorial" aria-label="Alternar sons do tutorial">🔊</button>
            <button type="button" class="jt3-mini-btn" id="jt3BtnPeek" title="Esconder card para rolar e explorar a tela">👁 Espiar</button>
            <button type="button" class="jt3-mini-btn" id="jt3BtnClose" aria-label="Fechar tutorial">✕</button>
          </div>
        </div>
        <p class="jt3-text" id="jt3Text"></p>
        <div class="jt3-tags" id="jt3Tags"></div>
        <div class="jt3-tip" id="jt3Tip"></div>
        <div class="jt3-swipe-hint">↔ Deslize o card para navegar</div>
        <div class="jt3-dots" id="jt3Dots" aria-label="Passos do tutorial"></div>
        <div class="jt3-footer">
          <button type="button" class="jt3-skip" id="jt3BtnSkip">Pular</button>
          <div class="jt3-nav">
            <button type="button" class="btn btn-sm" id="jt3BtnPrev">← Voltar</button>
            <button type="button" class="btn btn-primary btn-sm" id="jt3BtnNext">Próximo →</button>
          </div>
        </div>
      </div>

      <button type="button" class="jt3-peek-pill hidden" id="jt3PeekPill">
        <span>👋 Voltar ao tour do João</span>
      </button>
    `;

    document.body.appendChild(layer);

    // Clicar fora do card pulsa o card (lembrando que os cliques estão protegidos)
    layer.querySelector('#jt3Shield').addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      const card = document.getElementById('jt3Card');
      if (card) {
        card.classList.remove('pulse');
        void card.offsetWidth;
        card.classList.add('pulse');
      }
    });

    const soundBtn = layer.querySelector('#jt3BtnSound');
    const syncSoundBtn = () => {
      const on = isSoundOn();
      soundBtn.textContent = on ? '🔊' : '🔇';
      soundBtn.classList.toggle('sound-off', !on);
      soundBtn.setAttribute('aria-pressed', on ? 'true' : 'false');
    };
    syncSoundBtn();
    soundBtn.addEventListener('click', () => {
      const next = !isSoundOn();
      setSoundOn(next);
      syncSoundBtn();
      if (next) playSfx('toggleOn');
    });

    // Suporte a Swipe (deslizar o card para a esquerda/direita no celular)
    const cardEl = layer.querySelector('#jt3Card');
    let touchStartX = 0;
    let touchStartY = 0;
    let touchDeltaX = 0;
    let isSwiping = false;

    cardEl.addEventListener('touchstart', (e) => {
      if (!isOpen || isPeeking || e.touches.length !== 1) return;
      if (e.target.closest('button')) return;
      touchStartX = e.touches[0].clientX;
      touchStartY = e.touches[0].clientY;
      touchDeltaX = 0;
      isSwiping = true;
      cardEl.classList.add('swiping');
    }, { passive: true });

    cardEl.addEventListener('touchmove', (e) => {
      if (!isSwiping || e.touches.length !== 1) return;
      const dx = e.touches[0].clientX - touchStartX;
      const dy = e.touches[0].clientY - touchStartY;
      if (Math.abs(dy) > Math.abs(dx) && Math.abs(dx) < 12) {
        return;
      }
      touchDeltaX = dx;
      const clamped = Math.max(-110, Math.min(110, dx));
      cardEl.style.transform = `translateX(calc(-50% + ${clamped}px))`;
    }, { passive: true });

    const endSwipe = () => {
      if (!isSwiping) return;
      isSwiping = false;
      cardEl.classList.remove('swiping');
      cardEl.style.transform = '';
      if (touchDeltaX <= -55) {
        if (currentStep < STEPS.length - 1) {
          currentStep += 1;
          playSfx('next');
          renderStep();
        } else {
          playSfx('done');
          closeAndFinish();
        }
      } else if (touchDeltaX >= 55 && currentStep > 0) {
        currentStep -= 1;
        playSfx('prev');
        renderStep();
      }
      touchDeltaX = 0;
    };
    cardEl.addEventListener('touchend', endSwipe, { passive: true });
    cardEl.addEventListener('touchcancel', endSwipe, { passive: true });

    layer.querySelector('#jt3BtnClose').addEventListener('click', closeAndFinish);
    layer.querySelector('#jt3BtnSkip').addEventListener('click', closeAndFinish);
    layer.querySelector('#jt3BtnPeek').addEventListener('click', () => { playSfx('peek'); setPeeking(true); });
    layer.querySelector('#jt3PeekPill').addEventListener('click', () => { playSfx('next'); setPeeking(false); });

    layer.querySelector('#jt3BtnPrev').addEventListener('click', () => {
      if (currentStep > 0) {
        currentStep -= 1;
        playSfx('prev');
        renderStep();
      }
    });
    layer.querySelector('#jt3BtnNext').addEventListener('click', () => {
      if (currentStep < STEPS.length - 1) {
        currentStep += 1;
        playSfx('next');
        renderStep();
      } else {
        playSfx('done');
        closeAndFinish();
      }
    });

    return layer;
  }

  function setPeeking(val) {
    isPeeking = val;
    const card = document.getElementById('jt3Card');
    const spot = document.getElementById('jt3Spotlight');
    const shield = document.getElementById('jt3Shield');
    const pill = document.getElementById('jt3PeekPill');
    if (!card || !spot || !shield || !pill) return;

    if (val) {
      card.classList.add('hidden');
      spot.classList.add('peeking');
      shield.classList.add('hidden');
      pill.classList.remove('hidden');
    } else {
      card.classList.remove('hidden');
      spot.classList.remove('peeking');
      shield.classList.remove('hidden');
      pill.classList.add('hidden');
      updateSpotlightPosition();
    }
  }

  function switchTab(tabName) {
    if (!tabName) return;
    const tabBtn =
      document.querySelector(`.nav-btn[data-tab="${tabName}"]`) ||
      document.querySelector(`[data-hn-tab="${tabName}"]`);
    if (tabBtn) tabBtn.click();
  }

  function switchAtlas(atlasName) {
    if (!atlasName) return;
    const btn = document.querySelector(`#tab-estudo .subrail [data-atlas="${atlasName}"]`);
    if (btn) btn.click();
  }

  function findVisibleTarget(selectorOrFn) {
    if (!selectorOrFn) return null;
    const el = typeof selectorOrFn === 'function' ? selectorOrFn() : document.querySelector(selectorOrFn);
    if (!el) return null;
    const rect = el.getBoundingClientRect();
    if (rect.width === 0 && rect.height === 0) return null;
    return el;
  }

  function scrollTargetIntoView(el, mode) {
    if (mode === 'top') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    if (!el) return;
    if (mode === 'start') {
      const rect = el.getBoundingClientRect();
      const topbarOffset = 68;
      const targetY = Math.max(0, window.scrollY + rect.top - topbarOffset);
      window.scrollTo({ top: targetY, behavior: 'smooth' });
    } else {
      el.scrollIntoView({ behavior: 'smooth', block: 'center', inline: 'nearest' });
    }
  }

  function updateSpotlightPosition() {
    if (!isOpen || isPeeking) return;
    const spot = document.getElementById('jt3Spotlight');
    const card = document.getElementById('jt3Card');
    if (!spot || !card) return;

    const s = STEPS[currentStep];
    const el = currentTargetEl;

    if (!el) {
      spot.classList.add('dim-only');
      card.classList.remove('dock-top');
      card.classList.add('dock-bottom');
      return;
    }

    const r = el.getBoundingClientRect();
    const pad = 6;
    const vh = window.innerHeight;
    const vw = window.innerWidth;

    const top = Math.max(4, r.top - pad);
    const left = Math.max(4, r.left - pad);
    const maxW = vw - left - 4;
    const maxH = vh - top - 4;
    const width = Math.min(r.width + pad * 2, maxW);
    const height = Math.min(Math.min(r.height + pad * 2, vh * 0.44), maxH);

    spot.classList.remove('dim-only');
    spot.style.top = `${top}px`;
    spot.style.left = `${left}px`;
    spot.style.width = `${Math.max(44, width)}px`;
    spot.style.height = `${Math.max(36, height)}px`;

    // Posiciona o card para nunca cobrir o alvo destacado
    const targetCenterY = top + height / 2;
    let dock = s.dock || 'auto';
    if (dock === 'auto') {
      dock = targetCenterY > vh * 0.50 ? 'top' : 'bottom';
    }
    card.classList.toggle('dock-top', dock === 'top');
    card.classList.toggle('dock-bottom', dock !== 'top');
  }

  function renderStep() {
    const layer = ensureUI();
    const s = STEPS[currentStep];
    if (!s) return;

    if (s.tab) switchTab(s.tab);
    if (s.atlas) {
      setTimeout(() => switchAtlas(s.atlas), 30);
    }

    layer.querySelector('#jt3Avatar').innerHTML = joaoSvg(s.mood);
    layer.querySelector('#jt3Kicker').textContent = s.kicker;
    layer.querySelector('#jt3StepNum').textContent = `${currentStep + 1} / ${STEPS.length}`;
    layer.querySelector('#jt3Title').textContent = s.title;
    layer.querySelector('#jt3Text').textContent = s.text;
    layer.querySelector('#jt3Tip').textContent = `💡 ${s.tip}`;

    const tagsWrap = layer.querySelector('#jt3Tags');
    tagsWrap.innerHTML = (s.tags || [])
      .map((t) => `<span class="jt3-tag">${t}</span>`)
      .join('');

    const pct = Math.round(((currentStep + 1) / STEPS.length) * 100);
    layer.querySelector('#jt3ProgFill').style.width = `${pct}%`;

    const dots = layer.querySelector('#jt3Dots');
    dots.innerHTML = STEPS.map((_, i) => {
      const cls = i === currentStep ? ' active' : i < currentStep ? ' done' : '';
      return `<button type="button" class="jt3-dot${cls}" data-step="${i}" aria-label="Ir para o passo ${i + 1}"></button>`;
    }).join('');
    dots.querySelectorAll('.jt3-dot').forEach((d) => {
      d.addEventListener('click', () => {
        currentStep = Number(d.dataset.step);
        renderStep();
      });
    });

    const prevBtn = layer.querySelector('#jt3BtnPrev');
    const nextBtn = layer.querySelector('#jt3BtnNext');
    prevBtn.style.visibility = currentStep === 0 ? 'hidden' : 'visible';
    nextBtn.textContent = currentStep === STEPS.length - 1 ? 'Começar! ✓' : 'Próximo →';

    setPeeking(false);

    clearTimeout(repositionTimer);
    repositionTimer = setTimeout(() => {
      currentTargetEl = findVisibleTarget(s.selector);
      scrollTargetIntoView(currentTargetEl, s.scroll || 'start');
      setTimeout(updateSpotlightPosition, 300);
      setTimeout(updateSpotlightPosition, 600);
    }, 110);
  }

  function onKeyDown(e) {
    if (!isOpen) return;
    if (e.key === 'Escape') {
      closeAndFinish();
    } else if (e.key === 'ArrowRight') {
      if (currentStep < STEPS.length - 1) {
        currentStep += 1;
        renderStep();
      }
    } else if (e.key === 'ArrowLeft') {
      if (currentStep > 0) {
        currentStep -= 1;
        renderStep();
      }
    }
  }

  function onViewportChange() {
    if (isOpen && !isPeeking) updateSpotlightPosition();
  }

  function open(reset = true) {
    injectStyles();
    if (reset) currentStep = 0;
    isOpen = true;
    isPeeking = false;
    const layer = ensureUI();
    layer.classList.remove('hidden');
    window.addEventListener('resize', onViewportChange, { passive: true });
    window.addEventListener('scroll', onViewportChange, { passive: true });
    document.addEventListener('keydown', onKeyDown);
    renderStep();
  }

  function closeAndFinish() {
    markDone();
    isOpen = false;
    isPeeking = false;
    clearTimeout(repositionTimer);
    const layer = document.getElementById('jt3Layer');
    if (layer) layer.classList.add('hidden');
    window.removeEventListener('resize', onViewportChange);
    window.removeEventListener('scroll', onViewportChange);
    document.removeEventListener('keydown', onKeyDown);
  }

  function injectReplayButtonInPlano() {
    const planoTab = document.getElementById('tab-plano');
    if (!planoTab || document.getElementById('btnReplayTutorial')) return;
    const targetCard = document.getElementById('btnExport')?.closest('.card') || planoTab.querySelector('.card');
    if (!targetCard) return;

    const btn = document.createElement('button');
    btn.type = 'button';
    btn.id = 'btnReplayTutorial';
    btn.className = 'btn btn-sm';
    btn.textContent = 'Rever tutorial (João)';
    btn.addEventListener('click', () => open(true));

    const row = document.getElementById('btnExport')?.parentElement;
    if (row) row.appendChild(btn);
    else targetCard.appendChild(btn);
  }

  window.ALTAR_TUTORIAL = {
    open: () => open(true),
    peek: (v = true) => setPeeking(v),
    reset: () => {
      try {
        localStorage.removeItem(STORAGE_KEY);
        localStorage.removeItem('arena_do_altar_tutorial_v3');
        localStorage.removeItem('arena_do_altar_tutorial_v2');
        localStorage.removeItem('arena_do_altar_tutorial_v1');
      } catch (_) { /* noop */ }
    }
  };

  function init() {
    injectStyles();
    injectReplayButtonInPlano();
    if (!isDone()) {
      setTimeout(() => open(true), 500);
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
