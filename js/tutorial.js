/* =====================================================================
 * Arena do Altar — Tutorial Guiado de Primeira Visita (Personagem: João)
 * 100% Offline • Sem dependências externas • SVG 2D embutido
 *
 * Como usar:
 *   1) Salve este arquivo em: js/tutorial.js
 *   2) No index.html, adicione logo após <script src="js/app.js"></script>:
 *        <script src="js/tutorial.js"></script>
 *   3) (Opcional) Adicione './js/tutorial.js' na lista de cache do sw.js
 * ===================================================================== */
(function () {
  'use strict';

  const STORAGE_KEY = 'arena_do_altar_tutorial_v1';

  // Personagem 2D (SVG inline — funciona 100% offline e muda de expressão)
  function joaoSvg(mood) {
    // Expressões: 'wave' | 'smile' | 'focus' | 'trophy'
    const mouth =
      mood === 'trophy'
        ? '<path d="M52 67 Q60 76 68 67 Z" fill="#7c2d12"/><path d="M54 68 Q60 71 66 68" stroke="#fff" stroke-width="2" fill="none"/>'
        : mood === 'focus'
        ? '<path d="M54 68 Q60 71 66 68" stroke="#7c2d12" stroke-width="2.5" fill="none" stroke-linecap="round"/>'
        : '<path d="M51 66 Q60 74 69 66" stroke="#7c2d12" stroke-width="2.6" fill="none" stroke-linecap="round"/>';

    const arm =
      mood === 'wave'
        ? `<g class="joao-wave">
             <path d="M90 86 Q106 72 104 54" stroke="#1e3a5f" stroke-width="11" fill="none" stroke-linecap="round"/>
             <circle cx="104" cy="51" r="7.5" fill="#f1c29b" stroke="#c8926a" stroke-width="1.2"/>
           </g>`
        : mood === 'trophy'
        ? `<g>
             <path d="M90 86 Q104 78 100 66" stroke="#1e3a5f" stroke-width="11" fill="none" stroke-linecap="round"/>
             <circle cx="100" cy="63" r="7" fill="#f1c29b" stroke="#c8926a" stroke-width="1.2"/>
             <path d="M95 54 h10 v6 a5 5 0 0 1 -10 0 z" fill="#eab308" stroke="#a16207" stroke-width="1"/>
             <rect x="98.5" y="61" width="3" height="5" fill="#a16207"/>
           </g>`
        : `<path d="M90 86 Q98 96 95 104" stroke="#1e3a5f" stroke-width="11" fill="none" stroke-linecap="round"/>`;

    const glasses =
      mood === 'focus'
        ? `<g stroke="#0f172a" stroke-width="2" fill="none">
             <rect x="44" y="50" width="13" height="9" rx="3"/>
             <rect x="63" y="50" width="13" height="9" rx="3"/>
             <line x1="57" y1="54.5" x2="63" y2="54.5"/>
           </g>`
        : '';

    return `
      <svg class="joao-svg" viewBox="0 0 120 120" width="108" height="108" role="img" aria-label="João, guia da Arena do Altar">
        <defs>
          <radialGradient id="joaoBg" cx="50%" cy="40%" r="60%">
            <stop offset="0%" stop-color="#14b8a6" stop-opacity="0.28"/>
            <stop offset="100%" stop-color="#eab308" stop-opacity="0.10"/>
          </radialGradient>
        </defs>
        <circle cx="60" cy="60" r="54" fill="url(#joaoBg)" stroke="var(--gold, #eab308)" stroke-width="2.5"/>
        <!-- Corpo / Camisa -->
        <path d="M28 106 Q32 82 60 82 Q88 82 92 106 Z" fill="#1e3a5f"/>
        <path d="M51 82 L60 95 L69 82 Z" fill="#f8fafc"/>
        <!-- Bíblia / Caderno na mão esquerda -->
        <rect x="20" y="84" width="24" height="18" rx="3" fill="#b45309" stroke="#78350f" stroke-width="1.5" transform="rotate(-10 32 93)"/>
        <rect x="23" y="87" width="18" height="12" rx="1.5" fill="#fef3c7" transform="rotate(-10 32 93)"/>
        <line x1="32" y1="86" x2="32" y2="100" stroke="#b45309" stroke-width="1.2" transform="rotate(-10 32 93)"/>
        <!-- Braço direito -->
        ${arm}
        <!-- Pescoço -->
        <rect x="53" y="74" width="14" height="11" rx="4" fill="#e5b086"/>
        <!-- Orelhas -->
        <circle cx="37" cy="57" r="5.5" fill="#f1c29b"/>
        <circle cx="83" cy="57" r="5.5" fill="#f1c29b"/>
        <!-- Cabeça -->
        <ellipse cx="60" cy="55" rx="22" ry="24" fill="#f1c29b"/>
        <!-- Cabelo -->
        <path d="M37 52 Q36 28 60 27 Q84 28 83 52 Q79 40 69 39 Q59 38 49 41 Q41 43 37 52 Z" fill="#1e1b18"/>
        <path d="M46 32 Q60 24 75 33" stroke="#3f3a34" stroke-width="2" fill="none" stroke-linecap="round"/>
        <!-- Sobrancelhas -->
        <path d="M46 47 Q51 44 56 47" stroke="#1e1b18" stroke-width="2.4" fill="none" stroke-linecap="round"/>
        <path d="M64 47 Q69 44 74 47" stroke="#1e1b18" stroke-width="2.4" fill="none" stroke-linecap="round"/>
        <!-- Olhos -->
        <circle cx="51" cy="54.5" r="3" fill="#0f172a"/>
        <circle cx="69" cy="54.5" r="3" fill="#0f172a"/>
        <circle cx="52" cy="53.3" r="1" fill="#fff"/>
        <circle cx="70" cy="53.3" r="1" fill="#fff"/>
        ${glasses}
        <!-- Bochechas -->
        <ellipse cx="45" cy="62" rx="4" ry="2.2" fill="#f43f5e" fill-opacity="0.22"/>
        <ellipse cx="75" cy="62" rx="4" ry="2.2" fill="#f43f5e" fill-opacity="0.22"/>
        <!-- Nariz -->
        <path d="M60 56 Q62 61 58.5 62.5" stroke="#c8926a" stroke-width="1.8" fill="none" stroke-linecap="round"/>
        <!-- Boca -->
        ${mouth}
      </svg>
    `;
  }

  const STEPS = [
    {
      mood: 'wave',
      kicker: 'Boas-vindas • 1/6',
      title: 'Oi! Eu sou o João 👋',
      text: 'Vou te mostrar rapidinho como usar a Arena do Altar. O app funciona 100% offline e guarda seu XP, ofensiva e meta diária direto no seu aparelho.',
      tip: 'Dica: você pode pular agora e rever este guia quando quiser na aba Plano.',
      tab: null
    },
    {
      mood: 'smile',
      kicker: 'Aba Estudo • 2/6',
      title: 'Estudo & Reta Final',
      text: 'Aqui ficam as Lições (01–04), Glossário, Linha do Tempo, Comparador de Termos e o Checklist de leitura bíblica (ARC).',
      tip: 'Sem tempo? Use o botão 🔥 Modo Reta Final (15 min) para revisar seus erros, favoritas e pegadinhas de uma vez.',
      tab: 'estudo'
    },
    {
      mood: 'focus',
      kicker: 'Aba Quiz • 3/6',
      title: 'Quiz & Flashcards',
      text: 'Treine com múltipla escolha, V/F, resposta curta e flashcards com revisão espaçada. Use os filtros ★ Favoritas, Só Pegadinhas e ? Chutes.',
      tip: 'Toque no ícone de olho ao lado de qualquer alternativa (até em V/F) para riscar as opções erradas!',
      tab: 'quiz'
    },
    {
      mood: 'trophy',
      kicker: 'Aba Jogos • 4/6',
      title: 'Duelo Relâmpago & Jogos',
      text: 'Fixe o conteúdo se divertindo: Duelo Relâmpago em 4 modos (60s, Hardcore, Sobrevivência e Criativo), Jogo dos Pares e Cronologia.',
      tip: 'Tente bater seu próprio recorde de combo em cada lição!',
      tab: 'jogo'
    },
    {
      mood: 'focus',
      kicker: 'Simulado & Erros • 5/6',
      title: 'Simulado & Caderno de Erros',
      text: 'Monte provas personalizadas por lição, tipo ou ritmo. No Modo Prova Real a tela fica limpa para simular o dia da prova.',
      tip: 'Tudo que você errar vai para a aba Erros, com análise Tempo × Acerto e espaço para anotações.',
      tab: 'prova'
    },
    {
      mood: 'wave',
      kicker: 'Aba Plano • 6/6',
      title: 'Plano, Cola PDF & Backup',
      text: 'Ajuste a data da sua prova, imprima a Cola de Revisão PDF em 2 colunas e acompanhe sua curva de notas no mapa de calor.',
      tip: 'Faça um backup .JSON de vez em quando para nunca perder seu progresso. Bons estudos!',
      tab: 'plano'
    }
  ];

  let currentStep = 0;

  function isDone() {
    try { return localStorage.getItem(STORAGE_KEY) === '1'; } catch (_) { return false; }
  }

  function markDone() {
    try { localStorage.setItem(STORAGE_KEY, '1'); } catch (_) { /* noop */ }
  }

  function injectStyles() {
    if (document.getElementById('joaoTutorialStyles')) return;
    const style = document.createElement('style');
    style.id = 'joaoTutorialStyles';
    style.textContent = `
      .joao-backdrop {
        position: fixed;
        inset: 0;
        z-index: 9999;
        background: rgba(8, 14, 27, 0.72);
        backdrop-filter: blur(4px);
        display: flex;
        align-items: center;
        justify-content: center;
        padding: 16px;
        animation: joaoFadeIn 0.2s ease;
      }
      .joao-backdrop.hidden { display: none; }
      .joao-card {
        width: 100%;
        max-width: 440px;
        background: var(--surface, #0f172a);
        color: var(--text, #f8fafc);
        border: 1px solid var(--gold, #eab308);
        border-radius: 20px;
        padding: 20px 20px 16px;
        box-shadow: 0 24px 60px rgba(0, 0, 0, 0.45);
        position: relative;
      }
      .joao-top {
        display: flex;
        align-items: center;
        gap: 14px;
        margin-bottom: 12px;
      }
      .joao-avatar {
        flex-shrink: 0;
        line-height: 0;
      }
      .joao-wave {
        transform-origin: 90px 86px;
        animation: joaoWave 1.4s ease-in-out infinite;
      }
      .joao-kicker {
        display: inline-block;
        font-size: 0.72rem;
        font-weight: 800;
        letter-spacing: 0.06em;
        text-transform: uppercase;
        color: var(--gold, #eab308);
        margin-bottom: 3px;
      }
      .joao-title {
        margin: 0;
        font-size: 1.18rem;
        line-height: 1.25;
      }
      .joao-text {
        margin: 0 0 10px;
        font-size: 0.92rem;
        line-height: 1.5;
        color: var(--text-soft, var(--text, #e2e8f0));
      }
      .joao-tip {
        margin: 0 0 14px;
        padding: 9px 11px;
        border-radius: 12px;
        background: rgba(20, 184, 166, 0.12);
        border: 1px solid rgba(20, 184, 166, 0.35);
        font-size: 0.82rem;
        line-height: 1.4;
      }
      .joao-dots {
        display: flex;
        gap: 6px;
        justify-content: center;
        margin-bottom: 14px;
      }
      .joao-dot {
        width: 8px;
        height: 8px;
        border-radius: 999px;
        background: var(--border, rgba(148, 163, 184, 0.4));
        border: none;
        padding: 0;
        cursor: pointer;
        transition: all 0.2s ease;
      }
      .joao-dot.active {
        width: 24px;
        background: var(--gold, #eab308);
      }
      .joao-actions {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 8px;
      }
      .joao-nav-group {
        display: flex;
        gap: 8px;
      }
      .joao-skip {
        background: transparent;
        border: none;
        color: var(--text-muted, #94a3b8);
        font-size: 0.84rem;
        cursor: pointer;
        padding: 6px 4px;
      }
      .joao-skip:hover { text-decoration: underline; }
      @keyframes joaoFadeIn {
        from { opacity: 0; transform: scale(0.97); }
        to { opacity: 1; transform: scale(1); }
      }
      @keyframes joaoWave {
        0%, 100% { transform: rotate(0deg); }
        25% { transform: rotate(10deg); }
        50% { transform: rotate(-6deg); }
        75% { transform: rotate(8deg); }
      }
    `;
    document.head.appendChild(style);
  }

  function ensureModal() {
    let el = document.getElementById('modalJoaoTutorial');
    if (el) return el;

    el = document.createElement('div');
    el.id = 'modalJoaoTutorial';
    el.className = 'joao-backdrop hidden';
    el.setAttribute('role', 'dialog');
    el.setAttribute('aria-modal', 'true');
    el.setAttribute('aria-labelledby', 'joaoTitle');

    el.innerHTML = `
      <div class="joao-card">
        <div class="joao-top">
          <div class="joao-avatar" id="joaoAvatar"></div>
          <div style="min-width:0;flex:1;">
            <span class="joao-kicker" id="joaoKicker"></span>
            <h3 class="joao-title" id="joaoTitle"></h3>
          </div>
          <button type="button" class="icon-btn" id="btnJoaoClose" aria-label="Fechar tutorial">✕</button>
        </div>
        <p class="joao-text" id="joaoText"></p>
        <div class="joao-tip" id="joaoTip"></div>
        <div class="joao-dots" id="joaoDots" aria-label="Passos do tutorial"></div>
        <div class="joao-actions">
          <button type="button" class="joao-skip" id="btnJoaoSkip">Pular tutorial</button>
          <div class="joao-nav-group">
            <button type="button" class="btn btn-sm" id="btnJoaoPrev">← Voltar</button>
            <button type="button" class="btn btn-primary btn-sm" id="btnJoaoNext">Próximo →</button>
          </div>
        </div>
      </div>
    `;

    document.body.appendChild(el);

    el.querySelector('#btnJoaoClose').addEventListener('click', closeAndFinish);
    el.querySelector('#btnJoaoSkip').addEventListener('click', closeAndFinish);
    el.querySelector('#btnJoaoPrev').addEventListener('click', () => {
      if (currentStep > 0) {
        currentStep -= 1;
        renderStep();
      }
    });
    el.querySelector('#btnJoaoNext').addEventListener('click', () => {
      if (currentStep < STEPS.length - 1) {
        currentStep += 1;
        renderStep();
      } else {
        closeAndFinish();
      }
    });

    el.addEventListener('click', (e) => {
      if (e.target === el) closeAndFinish();
    });

    return el;
  }

  function renderStep() {
    const el = ensureModal();
    const s = STEPS[currentStep];
    if (!s) return;

    // Se o passo tiver uma aba associada, alterna para ela em segundo plano
    if (s.tab) {
      const tabBtn = document.querySelector(`.nav-btn[data-tab="${s.tab}"]`);
      if (tabBtn) tabBtn.click();
    }

    el.querySelector('#joaoAvatar').innerHTML = joaoSvg(s.mood);
    el.querySelector('#joaoKicker').textContent = s.kicker;
    el.querySelector('#joaoTitle').textContent = s.title;
    el.querySelector('#joaoText').textContent = s.text;
    el.querySelector('#joaoTip').textContent = s.tip;

    const dots = el.querySelector('#joaoDots');
    dots.innerHTML = STEPS.map((_, i) =>
      `<button type="button" class="joao-dot${i === currentStep ? ' active' : ''}" data-step="${i}" aria-label="Ir para o passo ${i + 1}"></button>`
    ).join('');
    dots.querySelectorAll('.joao-dot').forEach((d) => {
      d.addEventListener('click', () => {
        currentStep = Number(d.dataset.step);
        renderStep();
      });
    });

    const prevBtn = el.querySelector('#btnJoaoPrev');
    const nextBtn = el.querySelector('#btnJoaoNext');
    prevBtn.style.visibility = currentStep === 0 ? 'hidden' : 'visible';
    nextBtn.textContent = currentStep === STEPS.length - 1 ? 'Começar! ✓' : 'Próximo →';
  }

  function open(reset = true) {
    injectStyles();
    if (reset) currentStep = 0;
    const el = ensureModal();
    el.classList.remove('hidden');
    renderStep();
  }

  function closeAndFinish() {
    markDone();
    const el = document.getElementById('modalJoaoTutorial');
    if (el) el.classList.add('hidden');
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

  // API pública caso queira abrir via console ou outro botão
  window.ALTAR_TUTORIAL = {
    open: () => open(true),
    reset: () => {
      try { localStorage.removeItem(STORAGE_KEY); } catch (_) { /* noop */ }
    }
  };

  function init() {
    injectStyles();
    injectReplayButtonInPlano();
    // Aparece automaticamente apenas na primeira visita
    if (!isDone()) {
      setTimeout(() => open(true), 450);
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
