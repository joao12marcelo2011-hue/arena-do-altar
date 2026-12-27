/* =====================================================================
 * Arena do Altar — Tutorial Interativo v2 (Spotlight Guiado • João 2D)
 * 100% Offline • Sem dependências externas • Sem blur na tela
 *
 * Novidades da v2:
 *   - João redesenhado: moreno com cabelo liso + 6 expressões
 *   - Spotlight real (recorte luminoso SEM borrar a página no fundo)
 *   - Card compacto e inteligente (posiciona no topo ou embaixo sem tampar)
 *   - Botão "Espiar tela" para rolar/explorar livremente durante o tour
 *   - 9 passos claros e interativos destacando elementos reais de cada aba
 *   - Suporte a tema claro (Pergaminho) e temas escuros
 *   - Navegação por toque, bolinhas de progresso ou teclado (← → Esc)
 *
 * Como instalar:
 *   Substitua o arquivo js/tutorial.js por este conteúdo.
 *   (No index.html já deve estar <script defer src="./js/tutorial.js"></script>)
 * ===================================================================== */
(function () {
  'use strict';

  const STORAGE_KEY = 'arena_do_altar_tutorial_v2';

  // João 2D — Moreno com cabelo liso (SVG inline 100% offline)
  function joaoSvg(mood) {
    // Expressões: 'wave' | 'smile' | 'focus' | 'trophy' | 'point' | 'celebrate'
    const mouth =
      mood === 'trophy' || mood === 'celebrate'
        ? '<path d="M51 67 Q60 77 69 67 Z" fill="#6b2b1a"/><path d="M53.5 68.5 Q60 72 66.5 68.5" stroke="#fff" stroke-width="2" fill="none" stroke-linecap="round"/>'
        : mood === 'focus'
        ? '<path d="M53 69 Q60 72 67 68.5" stroke="#6b2b1a" stroke-width="2.4" fill="none" stroke-linecap="round"/>'
        : mood === 'point'
        ? '<path d="M52 67.5 Q60 74 68 67" stroke="#6b2b1a" stroke-width="2.5" fill="none" stroke-linecap="round"/>'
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
        ? `<g stroke="#0f172a" stroke-width="2" fill="rgba(255,255,255,0.12)">
             <rect x="43" y="50" width="13.5" height="9" rx="3"/>
             <rect x="63.5" y="50" width="13.5" height="9" rx="3"/>
             <line x1="56.5" y1="54.5" x2="63.5" y2="54.5"/>
           </g>`
        : '';

    return `
      <svg class="joao-svg" viewBox="0 0 120 120" width="68" height="68" role="img" aria-label="João, seu guia na Arena do Altar">
        <defs>
          <radialGradient id="joaoBgV2" cx="50%" cy="35%" r="65%">
            <stop offset="0%" stop-color="#14b8a6" stop-opacity="0.30"/>
            <stop offset="100%" stop-color="#eab308" stop-opacity="0.14"/>
          </radialGradient>
        </defs>
        <circle cx="60" cy="60" r="55" fill="url(#joaoBgV2)" stroke="var(--gold, #eab308)" stroke-width="2.6"/>

        <!-- Corpo / Camisa -->
        <path d="M27 109 Q32 82 60 82 Q88 82 93 109 Z" fill="#1e3a5f"/>
        <path d="M51 82 L60 95 L69 82 Z" fill="#f8fafc"/>
        <!-- Detalhe gola dourada sutil -->
        <path d="M51 82 L60 95 L69 82" fill="none" stroke="#eab308" stroke-width="1.2" stroke-opacity="0.7"/>

        <!-- Bíblia / Caderno na mão esquerda -->
        <rect x="19" y="85" width="23" height="17" rx="3" fill="#92400e" stroke="#451a03" stroke-width="1.4" transform="rotate(-10 30 93)"/>
        <rect x="22" y="88" width="17" height="11" rx="1.5" fill="#fef3c7" transform="rotate(-10 30 93)"/>
        <line x1="30.5" y1="87" x2="30.5" y2="100" stroke="#92400e" stroke-width="1.2" transform="rotate(-10 30 93)"/>

        <!-- Braço direito -->
        ${arm}

        <!-- Pescoço (moreno com sombra) -->
        <rect x="53" y="74" width="14" height="12" rx="4" fill="#a86d42"/>
        <ellipse cx="60" cy="76" rx="10" ry="4" fill="#8f5932" opacity="0.55"/>

        <!-- Orelhas (morenas) -->
        <circle cx="37" cy="57.5" r="5.5" fill="#b87b4e"/>
        <circle cx="37.5" cy="57.5" r="2.6" fill="#965e39" opacity="0.45"/>
        <circle cx="83" cy="57.5" r="5.5" fill="#b87b4e"/>
        <circle cx="82.5" cy="57.5" r="2.6" fill="#965e39" opacity="0.45"/>

        <!-- Rosto (moreno) -->
        <ellipse cx="60" cy="55.5" rx="22" ry="24.5" fill="#c48758"/>

        <!-- Cabelo LISO escuro (penteado reto e alinhado, com brilho sutil) -->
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
        <!-- Franja lisa lateral e fios retos -->
        <path d="M40 38 Q56 33 77 38.5 L76 42.5 Q56 37.5 42 44 Z" fill="#1f1815"/>
        <path d="M45 31.5 Q60 27.5 74 32.5" stroke="#473832" stroke-width="1.8" fill="none" stroke-linecap="round"/>
        <path d="M48 36 Q61 32.5 73 36.5" stroke="#362b26" stroke-width="1.2" fill="none" stroke-linecap="round"/>
        <!-- Costeletas lisas curtas -->
        <path d="M37.8 47 L39.8 55 L37.6 55 Z" fill="#171210"/>
        <path d="M82.2 47 L80.2 55 L82.4 55 Z" fill="#171210"/>

        <!-- Sobrancelhas definidas -->
        <path d="M45.5 47.5 Q51 44.5 56 47.2" stroke="#171210" stroke-width="2.5" fill="none" stroke-linecap="round"/>
        <path d="M64 47.2 Q69 44.5 74.5 47.5" stroke="#171210" stroke-width="2.5" fill="none" stroke-linecap="round"/>

        <!-- Olhos -->
        <circle cx="51" cy="54.5" r="3" fill="#120d0a"/>
        <circle cx="69" cy="54.5" r="3" fill="#120d0a"/>
        <circle cx="52" cy="53.3" r="1.05" fill="#fff"/>
        <circle cx="70" cy="53.3" r="1.05" fill="#fff"/>
        ${glasses}

        <!-- Bochechas quentes -->
        <ellipse cx="45" cy="62" rx="4.2" ry="2.2" fill="#e11d48" fill-opacity="0.16"/>
        <ellipse cx="75" cy="62" rx="4.2" ry="2.2" fill="#e11d48" fill-opacity="0.16"/>

        <!-- Nariz -->
        <path d="M60 55.5 Q62.2 61.2 58.6 62.6" stroke="#8c5630" stroke-width="1.9" fill="none" stroke-linecap="round"/>

        <!-- Boca -->
        ${mouth}
      </svg>
    `;
  }

  // Passos do tour guiado com alvos reais (spotlight sem blur)
  const STEPS = [
    {
      mood: 'wave',
      kicker: 'Boas-vindas',
      title: 'Oi! Eu sou o João 👋',
      text: 'Vou te guiar direto pela tela — sem tampar nem borrar nada! A Arena do Altar é 100% offline e salva seu XP, nível, sequência e meta diária neste aparelho.',
      tip: 'Dica: toque em "Espiar tela" quando quiser rolar e mexer na página livremente.',
      tab: null,
      selector: '.hero',
      dock: 'bottom'
    },
    {
      mood: 'point',
      kicker: 'Estudo · Pesquisa',
      title: 'Ache qualquer assunto na hora',
      text: 'Digite termos da apostila como Wayyiqra, Olah, 56, Malakhyah ou referências bíblicas (ex.: Ml 3.10) para ir direto ao ponto.',
      tip: 'Ótimo para conferir uma dúvida rápida antes de fazer um simulado.',
      tab: 'estudo',
      selector: '#globalSearchWrap',
      dock: 'auto'
    },
    {
      mood: 'smile',
      kicker: 'Estudo · Módulos',
      title: 'Tudo organizado por abas',
      text: 'Deslize essa barra para explorar: Lições (01–04), Diagrama do Altar & Ofertas, Tipologia em Cristo, Linha do Tempo, Glossário Heb/Gr, Alertas de Banca e Áudio TTS.',
      tip: 'Os "Alertas de Banca" mostram onde as provas costumam colocar pegadinhas!',
      tab: 'estudo',
      selector: '#tab-estudo .subrail',
      dock: 'auto'
    },
    {
      mood: 'point',
      kicker: 'Quiz · Filtros',
      title: 'Treine do seu jeito no Quiz',
      text: 'Aqui você alterna entre Quiz (ME, V/F, MS), Resposta curta e Flashcards. Use "Só Pegadinhas" e "★ Favoritas" para focar no que mais importa.',
      tip: 'Durante as questões, toque no olho ao lado de uma alternativa para riscar as que você já descartou.',
      tab: 'quiz',
      selector: '#tab-quiz .quiz-filters',
      dock: 'auto'
    },
    {
      mood: 'focus',
      kicker: 'Quiz · Questões',
      title: 'Explicação imediata em cada questão',
      text: 'Responda com calma, veja o comentário da apostila na hora e use "Anterior" / "Próxima" para navegar. Se errar, ela vai direto para o Caderno de Erros.',
      tip: 'Prefere mais desafio? Marque "Embaralhar A–D" para não decorar a posição das letras.',
      tab: 'quiz',
      selector: '#quizMode-mc',
      dock: 'auto'
    },
    {
      mood: 'trophy',
      kicker: 'Jogos',
      title: 'Aprenda jogando e batendo recorde',
      text: 'Alterne entre Associação (Pares) e Ordem Cronológica para fixar termos, números e eventos bíblicos de um jeito leve e rápido.',
      tip: 'Seu melhor tempo e menos erros ficam salvos automaticamente.',
      tab: 'jogo',
      selector: '#tab-jogo .card',
      dock: 'auto'
    },
    {
      mood: 'focus',
      kicker: 'Simulado',
      title: 'Simule o dia da prova de verdade',
      text: 'Escolha 10, 20 ou 30 questões cronometradas. Ative o "Modo Prova Real" para esconder distrações e só liberar o gabarito comentado ao entregar.',
      tip: 'Você também pode gerar um código de desafio offline para fazer a mesma prova com amigos!',
      tab: 'prova',
      selector: '#examSetup',
      dock: 'auto'
    },
    {
      mood: 'point',
      kicker: 'Desempenho & Erros',
      title: 'Acompanhe onde precisa melhorar',
      text: 'Veja seu percentual por lição, possíveis chutes ou travas na análise Tempo × Acerto e revise suas anotações no Caderno de Erros.',
      tip: 'Use "Treinar erros" para revisar somente o que ainda está pendente.',
      tab: 'erros',
      selector: '#tab-erros',
      dock: 'auto'
    },
    {
      mood: 'celebrate',
      kicker: 'Plano & Backup',
      title: 'Tudo pronto! Bons estudos! 🎉',
      text: 'Na aba Plano ficam seu cronograma, conquistas, tema visual, Cola de Revisão em PDF e o backup .JSON para nunca perder seu progresso.',
      tip: 'Quando quiser rever este tour, é só tocar no botão "Rever tutorial (João)" aqui no Plano.',
      tab: 'plano',
      selector: '#btnExport',
      dock: 'auto'
    }
  ];

  let currentStep = 0;
  let isOpen = false;
  let isPeeking = false;
  let currentTargetEl = null;
  let repositionTimer = null;

  function isDone() {
    try { return localStorage.getItem(STORAGE_KEY) === '1'; } catch (_) { return false; }
  }

  function markDone() {
    try { localStorage.setItem(STORAGE_KEY, '1'); } catch (_) { /* noop */ }
  }

  function injectStyles() {
    if (document.getElementById('joaoTourV2Styles')) return;
    const style = document.createElement('style');
    style.id = 'joaoTourV2Styles';
    style.textContent = `
      /* Camada raiz sem blur para manter a página 100% nítida */
      .jt2-layer {
        position: fixed;
        inset: 0;
        z-index: 9998;
        pointer-events: none;
      }
      .jt2-layer.hidden { display: none; }

      /* Recorte luminoso (spotlight) usando box-shadow — deixa o fundo limpo e sem desfoque */
      .jt2-spotlight {
        position: fixed;
        z-index: 9998;
        border-radius: 14px;
        border: 2.5px solid var(--gold, #eab308);
        box-shadow:
          0 0 0 9999px rgba(7, 12, 24, 0.54),
          0 0 0 4px rgba(234, 179, 8, 0.25),
          0 0 24px rgba(20, 184, 166, 0.35);
        pointer-events: none;
        transition:
          top 0.32s cubic-bezier(0.22, 1, 0.36, 1),
          left 0.32s cubic-bezier(0.22, 1, 0.36, 1),
          width 0.32s cubic-bezier(0.22, 1, 0.36, 1),
          height 0.32s cubic-bezier(0.22, 1, 0.36, 1),
          opacity 0.2s ease;
      }
      .jt2-spotlight.dim-only {
        top: 50% !important;
        left: 50% !important;
        width: 0 !important;
        height: 0 !important;
        border-width: 0;
      }
      .jt2-spotlight.peeking {
        opacity: 0;
      }

      /* Card compacto flutuante do João (ancora embaixo ou em cima sem tampar o alvo) */
      .jt2-card {
        position: fixed;
        left: 50%;
        z-index: 10000;
        width: min(440px, calc(100vw - 20px));
        background: var(--surface, #0f172a);
        color: var(--text, #f8fafc);
        border: 1.5px solid var(--gold, #eab308);
        border-radius: 18px;
        padding: 13px 14px 12px;
        box-shadow: 0 16px 42px rgba(0, 0, 0, 0.42);
        pointer-events: auto;
        transform: translateX(-50%);
        transition:
          top 0.28s cubic-bezier(0.22, 1, 0.36, 1),
          bottom 0.28s cubic-bezier(0.22, 1, 0.36, 1),
          opacity 0.2s ease;
      }
      .jt2-card.dock-bottom {
        bottom: max(12px, env(safe-area-inset-bottom, 12px));
        top: auto;
      }
      .jt2-card.dock-top {
        top: max(12px, env(safe-area-inset-top, 12px));
        bottom: auto;
      }
      /* Espaço extra no celular para não cobrir a barra inferior quando não é o alvo */
      @media (max-width: 680px) {
        .jt2-card.dock-bottom {
          bottom: calc(68px + env(safe-area-inset-bottom, 8px));
        }
      }
      .jt2-card.hidden { display: none; }

      /* Tema claro (Pergaminho) */
      [data-theme="light"] .jt2-card {
        background: #fffdf8;
        color: #14233f;
        border-color: #a67c1d;
        box-shadow: 0 14px 36px rgba(20, 35, 63, 0.24);
      }
      [data-theme="light"] .jt2-tip {
        background: rgba(13, 148, 136, 0.10);
        border-color: rgba(13, 148, 136, 0.30);
        color: #134e4a;
      }
      [data-theme="light"] .jt2-text { color: #2b3a55; }
      [data-theme="light"] .jt2-kicker { color: #8c6209; }
      [data-theme="light"] .jt2-skip { color: #52627a; }
      [data-theme="light"] .jt2-mini-btn {
        background: #f4ecda;
        color: #14233f;
        border-color: rgba(122, 90, 10, 0.35);
      }

      /* Barra de progresso do tour */
      .jt2-prog-track {
        height: 4px;
        width: 100%;
        border-radius: 999px;
        background: rgba(148, 163, 184, 0.25);
        overflow: hidden;
        margin-bottom: 10px;
      }
      .jt2-prog-fill {
        height: 100%;
        border-radius: 999px;
        background: linear-gradient(90deg, #14b8a6, #eab308);
        transition: width 0.3s ease;
      }

      .jt2-header {
        display: flex;
        align-items: center;
        gap: 11px;
        margin-bottom: 8px;
      }
      .jt2-avatar {
        flex-shrink: 0;
        line-height: 0;
      }
      .jt2-title-wrap {
        flex: 1;
        min-width: 0;
      }
      .jt2-kicker {
        display: block;
        font-size: 0.69rem;
        font-weight: 800;
        letter-spacing: 0.06em;
        text-transform: uppercase;
        color: var(--gold, #eab308);
        margin-bottom: 1px;
      }
      .jt2-title {
        margin: 0;
        font-size: 1.03rem;
        line-height: 1.22;
      }
      .jt2-header-actions {
        display: flex;
        align-items: center;
        gap: 4px;
        flex-shrink: 0;
      }
      .jt2-mini-btn {
        border: 1px solid rgba(148, 163, 184, 0.35);
        background: rgba(255, 255, 255, 0.06);
        color: inherit;
        border-radius: 9px;
        padding: 4px 8px;
        font-size: 0.76rem;
        font-weight: 600;
        cursor: pointer;
        line-height: 1.2;
      }
      .jt2-mini-btn:hover { filter: brightness(1.08); }

      .jt2-text {
        margin: 0 0 8px;
        font-size: 0.87rem;
        line-height: 1.44;
        color: var(--text-soft, var(--text, #e2e8f0));
      }
      .jt2-tip {
        margin: 0 0 10px;
        padding: 7px 10px;
        border-radius: 10px;
        background: rgba(20, 184, 166, 0.12);
        border: 1px solid rgba(20, 184, 166, 0.32);
        font-size: 0.78rem;
        line-height: 1.38;
      }

      .jt2-dots {
        display: flex;
        gap: 5px;
        justify-content: center;
        margin-bottom: 9px;
      }
      .jt2-dot {
        width: 7px;
        height: 7px;
        border-radius: 999px;
        background: rgba(148, 163, 184, 0.42);
        border: none;
        padding: 0;
        cursor: pointer;
        transition: all 0.2s ease;
      }
      .jt2-dot.active {
        width: 22px;
        background: var(--gold, #eab308);
      }
      .jt2-dot.done {
        background: rgba(20, 184, 166, 0.75);
      }

      .jt2-footer {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 8px;
      }
      .jt2-nav {
        display: flex;
        gap: 6px;
      }
      .jt2-skip {
        background: transparent;
        border: none;
        color: var(--text-muted, #94a3b8);
        font-size: 0.8rem;
        cursor: pointer;
        padding: 4px 2px;
      }
      .jt2-skip:hover { text-decoration: underline; }

      /* Pílula quando o usuário clica em "Espiar tela" */
      .jt2-peek-pill {
        position: fixed;
        left: 50%;
        bottom: calc(76px + env(safe-area-inset-bottom, 8px));
        transform: translateX(-50%);
        z-index: 10001;
        display: inline-flex;
        align-items: center;
        gap: 8px;
        padding: 8px 14px;
        border-radius: 999px;
        background: #0f172a;
        color: #f8fafc;
        border: 1.5px solid #eab308;
        box-shadow: 0 10px 28px rgba(0, 0, 0, 0.35);
        font-size: 0.82rem;
        font-weight: 700;
        cursor: pointer;
        pointer-events: auto;
      }
      .jt2-peek-pill.hidden { display: none; }

      /* Animações do João */
      .joao-wave {
        transform-origin: 89px 88px;
        animation: jt2Wave 1.4s ease-in-out infinite;
      }
      .joao-point {
        transform-origin: 89px 88px;
        animation: jt2Point 1.1s ease-in-out infinite;
      }
      @keyframes jt2Wave {
        0%, 100% { transform: rotate(0deg); }
        25% { transform: rotate(10deg); }
        50% { transform: rotate(-6deg); }
        75% { transform: rotate(8deg); }
      }
      @keyframes jt2Point {
        0%, 100% { transform: translateX(0); }
        50% { transform: translateX(2.5px); }
      }
    `;
    document.head.appendChild(style);
  }

  function ensureUI() {
    let layer = document.getElementById('jt2Layer');
    if (layer) return layer;

    layer = document.createElement('div');
    layer.id = 'jt2Layer';
    layer.className = 'jt2-layer hidden';
    layer.innerHTML = `
      <div class="jt2-spotlight" id="jt2Spotlight" aria-hidden="true"></div>

      <div class="jt2-card dock-bottom" id="jt2Card" role="dialog" aria-modal="false" aria-labelledby="jt2Title">
        <div class="jt2-prog-track"><div class="jt2-prog-fill" id="jt2ProgFill"></div></div>
        <div class="jt2-header">
          <div class="jt2-avatar" id="jt2Avatar"></div>
          <div class="jt2-title-wrap">
            <span class="jt2-kicker" id="jt2Kicker"></span>
            <h3 class="jt2-title" id="jt2Title"></h3>
          </div>
          <div class="jt2-header-actions">
            <button type="button" class="jt2-mini-btn" id="jt2BtnPeek" title="Esconder card temporariamente para ver e rolar a tela">👁 Espiar</button>
            <button type="button" class="jt2-mini-btn" id="jt2BtnClose" aria-label="Fechar tutorial">✕</button>
          </div>
        </div>
        <p class="jt2-text" id="jt2Text"></p>
        <div class="jt2-tip" id="jt2Tip"></div>
        <div class="jt2-dots" id="jt2Dots" aria-label="Passos do tutorial"></div>
        <div class="jt2-footer">
          <button type="button" class="jt2-skip" id="jt2BtnSkip">Pular</button>
          <div class="jt2-nav">
            <button type="button" class="btn btn-sm" id="jt2BtnPrev">← Voltar</button>
            <button type="button" class="btn btn-primary btn-sm" id="jt2BtnNext">Próximo →</button>
          </div>
        </div>
      </div>

      <button type="button" class="jt2-peek-pill hidden" id="jt2PeekPill">
        <span>👋 Voltar ao tour do João</span>
      </button>
    `;

    document.body.appendChild(layer);

    layer.querySelector('#jt2BtnClose').addEventListener('click', closeAndFinish);
    layer.querySelector('#jt2BtnSkip').addEventListener('click', closeAndFinish);
    layer.querySelector('#jt2BtnPeek').addEventListener('click', () => setPeeking(true));
    layer.querySelector('#jt2PeekPill').addEventListener('click', () => setPeeking(false));

    layer.querySelector('#jt2BtnPrev').addEventListener('click', () => {
      if (currentStep > 0) {
        currentStep -= 1;
        renderStep();
      }
    });
    layer.querySelector('#jt2BtnNext').addEventListener('click', () => {
      if (currentStep < STEPS.length - 1) {
        currentStep += 1;
        renderStep();
      } else {
        closeAndFinish();
      }
    });

    return layer;
  }

  function setPeeking(val) {
    isPeeking = val;
    const card = document.getElementById('jt2Card');
    const spot = document.getElementById('jt2Spotlight');
    const pill = document.getElementById('jt2PeekPill');
    if (!card || !spot || !pill) return;

    if (val) {
      card.classList.add('hidden');
      spot.classList.add('peeking');
      pill.classList.remove('hidden');
    } else {
      card.classList.remove('hidden');
      spot.classList.remove('peeking');
      pill.classList.add('hidden');
      updateSpotlightPosition();
    }
  }

  function switchTab(tabName) {
    if (!tabName) return;
    // Tenta clicar na aba principal (desktop ou mobile nav)
    const tabBtn =
      document.querySelector(`.nav-btn[data-tab="${tabName}"]`) ||
      document.querySelector(`[data-hn-tab="${tabName}"]`);
    if (tabBtn) tabBtn.click();
  }

  function findVisibleTarget(selector) {
    if (!selector) return null;
    const el = document.querySelector(selector);
    if (!el) return null;
    const rect = el.getBoundingClientRect();
    if (rect.width === 0 && rect.height === 0) return null;
    return el;
  }

  function updateSpotlightPosition() {
    if (!isOpen || isPeeking) return;
    const spot = document.getElementById('jt2Spotlight');
    const card = document.getElementById('jt2Card');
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
    // Se o elemento for muito alto (ex.: uma aba inteira), destaca só a faixa visível do topo
    const width = Math.min(r.width + pad * 2, maxW);
    const height = Math.min(Math.min(r.height + pad * 2, vh * 0.48), maxH);

    spot.classList.remove('dim-only');
    spot.style.top = `${top}px`;
    spot.style.left = `${left}px`;
    spot.style.width = `${Math.max(40, width)}px`;
    spot.style.height = `${Math.max(36, height)}px`;

    // Decide inteligentemente se o card fica em cima ou embaixo para NUNCA tampar o destaque
    const targetCenterY = top + height / 2;
    let dock = s.dock || 'auto';
    if (dock === 'auto') {
      dock = targetCenterY > vh * 0.52 ? 'top' : 'bottom';
    }
    card.classList.toggle('dock-top', dock === 'top');
    card.classList.toggle('dock-bottom', dock !== 'top');
  }

  function renderStep() {
    const layer = ensureUI();
    const s = STEPS[currentStep];
    if (!s) return;

    if (s.tab) switchTab(s.tab);

    // Atualiza conteúdo do card imediatamente
    layer.querySelector('#jt2Avatar').innerHTML = joaoSvg(s.mood);
    layer.querySelector('#jt2Kicker').textContent = `${s.kicker} • ${currentStep + 1}/${STEPS.length}`;
    layer.querySelector('#jt2Title').textContent = s.title;
    layer.querySelector('#jt2Text').textContent = s.text;
    layer.querySelector('#jt2Tip').textContent = s.tip;

    const pct = Math.round(((currentStep + 1) / STEPS.length) * 100);
    layer.querySelector('#jt2ProgFill').style.width = `${pct}%`;

    const dots = layer.querySelector('#jt2Dots');
    dots.innerHTML = STEPS.map((_, i) => {
      const cls = i === currentStep ? ' active' : i < currentStep ? ' done' : '';
      return `<button type="button" class="jt2-dot${cls}" data-step="${i}" aria-label="Ir para o passo ${i + 1}"></button>`;
    }).join('');
    dots.querySelectorAll('.jt2-dot').forEach((d) => {
      d.addEventListener('click', () => {
        currentStep = Number(d.dataset.step);
        renderStep();
      });
    });

    const prevBtn = layer.querySelector('#jt2BtnPrev');
    const nextBtn = layer.querySelector('#jt2BtnNext');
    prevBtn.style.visibility = currentStep === 0 ? 'hidden' : 'visible';
    nextBtn.textContent = currentStep === STEPS.length - 1 ? 'Começar! ✓' : 'Próximo →';

    // Garante que o card está visível ao trocar de passo
    setPeeking(false);

    // Espera a aba renderizar, rola até o elemento e ajusta o spotlight
    clearTimeout(repositionTimer);
    repositionTimer = setTimeout(() => {
      currentTargetEl = findVisibleTarget(s.selector);
      if (currentTargetEl) {
        currentTargetEl.scrollIntoView({ behavior: 'smooth', block: 'center', inline: 'nearest' });
        setTimeout(updateSpotlightPosition, 260);
      } else {
        updateSpotlightPosition();
      }
    }, 90);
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
    const layer = document.getElementById('jt2Layer');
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
