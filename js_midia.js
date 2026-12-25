/* Arena do Altar v2.2 — Textos de Estudo & Leitura Guiada TTS (pt-BR / pt) */
(function () {
  'use strict';

  const U = window.ALTAR_UTILS;
  const D = window.ALTAR_DATA;

  const LIVROS_TTS = {
    'Gn': 'Gênesis', 'Êx': 'Êxodo', 'Ex': 'Êxodo', 'Lv': 'Levítico',
    'Nm': 'Números', 'Dt': 'Deuteronômio', '1Sm': 'Primeiro Samuel',
    'Sl': 'Salmos', 'Is': 'Isaías', 'Hc': 'Habacuque', 'Ml': 'Malaquias',
    'Mt': 'Mateus', 'Lc': 'Lucas', 'Jo': 'João', 'At': 'Atos',
    'Rm': 'Romanos', '1Co': 'Primeira Coríntios', '2Co': 'Segunda Coríntios',
    'Gl': 'Gálatas', 'Ef': 'Efésios', 'Fp': 'Filipenses', 'Cl': 'Colossenses',
    'Hb': 'Hebreus', '1Pe': 'Primeira Pedro'
  };
  const SIG_PATTERN = Object.keys(LIVROS_TTS).join('|');
  const RE_CAP_VERS_RANGE = new RegExp(`\\b(${SIG_PATTERN})\\s+(\\d+)\\.(\\d+)[–-](\\d+)\\b`, 'g');
  const RE_CAP_VERS = new RegExp(`\\b(${SIG_PATTERN})\\s+(\\d+)\\.(\\d+)\\b`, 'g');
  const RE_CAP_RANGE = new RegExp(`\\b(${SIG_PATTERN})\\s+(\\d+)[–-](\\d+)\\b`, 'g');

  let library = [];
  let loaded = false;
  let activeBlocks = [];
  let activeIdx = 0;
  let isSpeaking = false;
  let isPaused = false;
  let currentRate = 1;
  let currentVoiceName = '';
  let voices = [];
  let restartTimer = null;

  function normalizeLang(lang) {
    return String(lang || '').replace(/_/g, '-').toLowerCase();
  }

  function normalizarParaTTS(texto) {
    let t = String(texto || '');
    t = t.replace(RE_CAP_VERS_RANGE, (_, sig, cap, v1, v2) =>
      `${LIVROS_TTS[sig] || sig}, capítulo ${cap}, versículos ${v1} a ${v2}`);
    t = t.replace(RE_CAP_VERS, (_, sig, cap, v) =>
      `${LIVROS_TTS[sig] || sig}, capítulo ${cap}, versículo ${v}`);
    t = t.replace(RE_CAP_RANGE, (_, sig, c1, c2) =>
      `${LIVROS_TTS[sig] || sig}, capítulos ${c1} a ${c2}`);
    return t
      .replace(/\ba\.C\./gi, 'antes de Cristo')
      .replace(/\bd\.C\./gi, 'depois de Cristo')
      .replace(/\bNT\b/g, 'Novo Testamento')
      .replace(/\bAT\b/g, 'Antigo Testamento')
      .replace(/\bARC\b/g, 'Almeida Revista e Corrigida')
      .replace(/\bACF\b/g, 'Almeida Corrigida Fiel')
      .replace(/\bpp?\.\s*(\d+)(?:[–-](\d+))?/gi, (_, p1, p2) =>
        p2 ? `páginas ${p1} a ${p2}` : `página ${p1}`)
      .replace(/\bvv?\.\s*(\d+)/gi, 'versículo $1')
      .replace(/\bcf\.\s*/gi, 'confira ');
  }

  function formatTextForTts(text) {
    return normalizarParaTTS(text)
      .replace(/\bWayyiqra\b/gi, 'Vai-icrá')
      .replace(/\bLeuitikón\b/gi, 'Leuiticôn')
      .replace(/\bOlah\b/gi, 'Olhá')
      .replace(/\bShelami\b/gi, 'Shelamí')
      .replace(/\bShalom\b/gi, 'Shalôm')
      .replace(/\bMalakhyah\b/gi, 'Malaquiá')
      .replace(/\bMaleachy\b/gi, 'Maleaquí')
      .replace(/\bMassa\b/gi, 'Massá')
      .replace(/\bPorneia\b/gi, 'Pornéia')
      .replace(/\bArtaxerxes\b/gi, 'Artachércis')
      .replace(/\bLongímano\b/gi, 'Lonjímano')
      .replace(/\bCOUADEPE\b/g, 'Couadépe');
  }

  function formatVoiceLabel(v) {
    const normLang = normalizeLang(v.lang);
    const langLabel = normLang === 'pt-br' ? 'pt-BR' : String(v.lang || '').replace(/_/g, '-');
    let name = String(v.name || 'Voz')
      .trim()
      .replace(/^Google\s+/i, '')
      .replace(/\s*\(Brasil\)\s*/i, ' ')
      .replace(/\s*-\s*Brasil$/i, '')
      .trim();
    if (name.length > 26) name = name.slice(0, 25).trimEnd() + '…';
    return `${name} (${langLabel})`;
  }

  function loadVoices() {
    if (!('speechSynthesis' in window)) return [];
    const all = window.speechSynthesis.getVoices() || [];
    const ptBR = all.filter((v) => /^pt-br\b/.test(normalizeLang(v.lang)));
    const ptOther = all.filter((v) => /^pt\b/.test(normalizeLang(v.lang)) && !/^pt-br\b/.test(normalizeLang(v.lang)));
    voices = [...ptBR, ...ptOther];
    if (!voices.length) voices = all;

    const currentValid = voices.some((v) => v.name === currentVoiceName);
    if (!currentValid && voices[0]) {
      currentVoiceName = voices[0].name;
    }

    const sel = U.$('#ttsVoiceSelect');
    if (sel && voices.length) {
      sel.innerHTML = voices
        .map((v) => `<option value="${U.escapeHtml(v.name)}"${v.name === currentVoiceName ? ' selected' : ''}>${U.escapeHtml(formatVoiceLabel(v))}</option>`)
        .join('');
    }
    return voices;
  }

  function clearRestartTimer() {
    if (restartTimer) {
      clearTimeout(restartTimer);
      restartTimer = null;
    }
  }

  function clearHighlight() {
    U.$$('.verse-row.verse-active', U.$('#studyModalBody') || document).forEach((el) => {
      el.classList.remove('verse-active');
    });
  }

  function highlightBlock(idx) {
    U.$$('.verse-row', U.$('#studyModalBody') || document).forEach((el, i) => {
      const isCur = i === idx;
      el.classList.toggle('verse-active', isCur);
      if (isCur) el.scrollIntoView({ block: 'center', behavior: 'smooth' });
    });
  }

  function updateTtsControls() {
    const supported = 'speechSynthesis' in window;
    const playBtn = U.$('#ttsPlayBtn');
    const prevBtn = U.$('#ttsPrevBtn');
    const nextBtn = U.$('#ttsNextBtn');
    const stopBtn = U.$('#ttsStopBtn');
    if (playBtn) {
      playBtn.disabled = !supported || !activeBlocks.length;
      if (isSpeaking) {
        playBtn.textContent = '⏸ Pausar';
        playBtn.classList.remove('btn-primary');
        playBtn.classList.add('btn-teal');
      } else if (isPaused) {
        playBtn.textContent = '▶ Retomar';
        playBtn.classList.add('btn-primary');
        playBtn.classList.remove('btn-teal');
      } else {
        playBtn.textContent = '▶ Ouvir';
        playBtn.classList.add('btn-primary');
        playBtn.classList.remove('btn-teal');
      }
    }
    if (prevBtn) prevBtn.disabled = !supported || activeIdx <= 0;
    if (nextBtn) nextBtn.disabled = !supported || activeIdx >= activeBlocks.length - 1;
    if (stopBtn) stopBtn.disabled = !supported || (!isSpeaking && !isPaused);
  }

  function stopTts(statusMsg = 'Parado.', resetPos = false) {
    clearRestartTimer();
    isSpeaking = false;
    isPaused = false;
    if ('speechSynthesis' in window) {
      try { window.speechSynthesis.cancel(); } catch (_) { /* noop */ }
    }
    if (resetPos) {
      activeIdx = 0;
      clearHighlight();
    }
    const st = U.$('#ttsStatus');
    if (st) st.textContent = statusMsg;
    updateTtsControls();
  }

  function pauseTts() {
    if (!isSpeaking) return;
    clearRestartTimer();
    isSpeaking = false;
    isPaused = true;
    if ('speechSynthesis' in window) {
      try { window.speechSynthesis.cancel(); } catch (_) { /* noop */ }
    }
    const st = U.$('#ttsStatus');
    if (st) st.textContent = `Pausado no parágrafo ${activeIdx + 1} de ${activeBlocks.length}.`;
    updateTtsControls();
  }

  function speakFrom(idx, reason = '') {
    if (!('speechSynthesis' in window)) {
      U.toast('Sem suporte a TTS neste navegador.');
      return;
    }
    if (!activeBlocks.length) return;
    clearRestartTimer();
    try { window.speechSynthesis.cancel(); } catch (_) { /* noop */ }
    loadVoices();
    activeIdx = Math.max(0, Math.min(activeBlocks.length - 1, idx));
    isSpeaking = true;
    isPaused = false;
    updateTtsControls();

    const playStep = () => {
      if (!isSpeaking) return;
      if (activeIdx >= activeBlocks.length) {
        stopTts('Leitura concluída.', true);
        return;
      }
      highlightBlock(activeIdx);
      updateTtsControls();
      const st = U.$('#ttsStatus');
      if (st) {
        st.textContent = reason
          ? `${reason} — parágrafo ${activeIdx + 1} de ${activeBlocks.length}…`
          : `Lendo parágrafo ${activeIdx + 1} de ${activeBlocks.length}…`;
        reason = '';
      }

      const utter = new SpeechSynthesisUtterance(formatTextForTts(activeBlocks[activeIdx]));
      const v = voices.find((item) => item.name === currentVoiceName);
      if (v) {
        utter.voice = v;
        utter.lang = normalizeLang(v.lang) === 'pt-br' ? 'pt-BR' : v.lang.replace(/_/g, '-');
      } else {
        utter.lang = 'pt-BR';
      }
      utter.rate = currentRate;

      utter.onend = () => {
        if (!isSpeaking) return;
        activeIdx += 1;
        playStep();
      };
      utter.onerror = (ev) => {
        if (ev && (ev.error === 'interrupted' || ev.error === 'canceled')) return;
        isSpeaking = false;
        isPaused = false;
        if (st) st.textContent = 'Não foi possível reproduzir este trecho.';
        updateTtsControls();
      };
      window.speechSynthesis.speak(utter);
    };
    playStep();
  }

  function scheduleRestart(reason) {
    if (!isSpeaking) return;
    clearRestartTimer();
    const keepIdx = activeIdx;
    try { window.speechSynthesis.cancel(); } catch (_) { /* noop */ }
    const st = U.$('#ttsStatus');
    if (st) st.textContent = `${reason} — aplicando ao parágrafo ${keepIdx + 1}…`;
    restartTimer = setTimeout(() => {
      restartTimer = null;
      speakFrom(keepIdx, reason);
    }, 180);
  }

  function openStudyReader(item) {
    activeBlocks = Array.isArray(item.blocos) ? item.blocos : [];
    activeIdx = 0;
    stopTts('', true);

    const refEl = U.$('#studyModalRef');
    const titleEl = U.$('#studyModalTitle');
    const bodyEl = U.$('#studyModalBody');
    if (refEl) refEl.textContent = `Lição ${item.numero} • ${item.referencia}`;
    if (titleEl) titleEl.textContent = item.titulo;
    if (!bodyEl) return;

    const ttsSupported = 'speechSynthesis' in window;
    const pontos = Array.isArray(item.pontosChave) && item.pontosChave.length
      ? `<div class="study-block"><h4>Pontos-Chave</h4><ul class="study-keylist">${item.pontosChave.map((p) => `<li>${U.escapeHtml(p)}</li>`).join('')}</ul></div>`
      : '';

    bodyEl.innerHTML = `
      <div class="tts-panel" style="margin-bottom:12px;">
        <div class="tts-controls">
          <button type="button" class="btn btn-primary btn-sm" id="ttsPlayBtn"${ttsSupported ? '' : ' disabled'}>▶ Ouvir</button>
          <button type="button" class="btn btn-sm" id="ttsPrevBtn"${ttsSupported ? '' : ' disabled'}>◀ Ant.</button>
          <button type="button" class="btn btn-sm" id="ttsNextBtn"${ttsSupported ? '' : ' disabled'}>Próx. ▶</button>
          <button type="button" class="btn btn-danger btn-sm" id="ttsStopBtn"${ttsSupported ? '' : ' disabled'}>■ Parar</button>
          <select id="ttsRateSelect" class="tts-select" aria-label="Velocidade da voz">
            <option value="0.85"${currentRate === 0.85 ? ' selected' : ''}>0.85×</option>
            <option value="1"${currentRate === 1 ? ' selected' : ''}>1.0×</option>
            <option value="1.2"${currentRate === 1.2 ? ' selected' : ''}>1.2×</option>
            <option value="1.4"${currentRate === 1.4 ? ' selected' : ''}>1.4×</option>
          </select>
          <select id="ttsVoiceSelect" class="tts-select tts-voice-select" aria-label="Voz em português (pt-BR / pt)"></select>
        </div>
        <p class="tts-status" id="ttsStatus">${ttsSupported ? 'Toque em qualquer parágrafo ou em “Ouvir”.' : 'Seu navegador não suporta leitura por voz (TTS).'}</p>
      </div>
      <div class="study-block">
        <h4>Resumo</h4>
        <p class="study-paragraph">${U.escapeHtml(item.resumo)}</p>
      </div>
      <div class="study-block">
        <h4>Texto de Estudo (toque p/ ouvir o trecho)</h4>
        ${activeBlocks.map((b, idx) => `<p class="verse-row" tabindex="0" data-bidx="${idx}"><span class="verse-num">${idx + 1}.</span>${U.escapeHtml(b)}</p>`).join('')}
      </div>
      ${pontos}
    `;

    loadVoices();
    updateTtsControls();

    U.$('#ttsPlayBtn')?.addEventListener('click', () => {
      if (isSpeaking) pauseTts();
      else speakFrom(activeIdx, isPaused ? 'Retomando' : '');
    });
    U.$('#ttsPrevBtn')?.addEventListener('click', () => speakFrom(Math.max(0, activeIdx - 1)));
    U.$('#ttsNextBtn')?.addEventListener('click', () => speakFrom(Math.min(activeBlocks.length - 1, activeIdx + 1)));
    U.$('#ttsStopBtn')?.addEventListener('click', () => stopTts('Parado.', true));
    U.$('#ttsRateSelect')?.addEventListener('change', (e) => {
      currentRate = Number(e.target.value) || 1;
      scheduleRestart(`Velocidade ${currentRate}×`);
    });
    U.$('#ttsVoiceSelect')?.addEventListener('change', (e) => {
      currentVoiceName = e.target.value;
      scheduleRestart('Voz alterada');
    });
    U.$$('.verse-row', bodyEl).forEach((row) => {
      row.addEventListener('click', () => speakFrom(Number(row.dataset.bidx) || 0));
      row.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          speakFrom(Number(row.dataset.bidx) || 0);
        }
      });
    });

    U.openModal('#modalStudyText');
  }

  function renderLibrary() {
    const grid = U.$('#mediaLibraryGrid');
    const chip = U.$('#mediaCountChip');
    const filter = U.$('#mediaBookFilter')?.value || 'all';
    const q = U.normalizeText(U.$('#mediaSearchInput')?.value || '');
    if (!grid) return;

    const list = library.filter((item) => {
      if (filter !== 'all' && item.id !== filter) return false;
      if (!q) return true;
      const hay = U.normalizeText([item.titulo, item.resumo, item.referencia, ...(item.blocos || []), ...(item.pontosChave || [])].join(' '));
      return hay.includes(q);
    });

    if (chip) chip.textContent = `${list.length} texto${list.length === 1 ? '' : 's'}`;

    if (!list.length) {
      grid.innerHTML = `<div class="media-card media-empty"><p class="muted">Nenhum texto encontrado para este filtro.</p></div>`;
      return;
    }

    grid.innerHTML = list.map((item) => `
      <article class="media-card">
        <div class="quiz-head">
          <span class="lesson-num">Lição ${U.escapeHtml(item.numero)} • ${U.escapeHtml(item.livro)}</span>
          <span class="chip teal">${U.escapeHtml(item.referencia)}</span>
        </div>
        <h3>${U.escapeHtml(item.titulo)}</h3>
        <p class="muted" style="font-size:0.86rem;">${U.escapeHtml(item.resumo)}</p>
        <div class="btn-row" style="margin-top:auto;padding-top:6px;">
          <button type="button" class="btn btn-primary btn-sm" data-open-media="${U.escapeHtml(item.id)}">Ler &amp; Ouvir (TTS)</button>
        </div>
      </article>
    `).join('');

    U.$$('[data-open-media]', grid).forEach((btn) => {
      btn.addEventListener('click', () => {
        const item = library.find((x) => x.id === btn.dataset.openMedia);
        if (item) openStudyReader(item);
      });
    });
  }

  async function init() {
    if (loaded) return;
    loaded = true;
    try {
      const resp = await fetch('./data/midia-altar.json', { cache: 'no-cache' });
      if (!resp.ok) throw new Error('HTTP ' + resp.status);
      const data = await resp.json();
      library = Array.isArray(data.licoes) ? data.licoes : [];
    } catch (_) {
      library = Array.isArray(D.LESSONS) ? D.LESSONS : [];
    }

    const mount = U.$('#midia-app');
    if (mount) {
      mount.innerHTML = '';
    }

    U.$('#mediaBookFilter')?.addEventListener('change', renderLibrary);
    U.$('#mediaSearchInput')?.addEventListener('input', U.debounce(renderLibrary, 150));
    U.$('#btnCloseStudyModal')?.addEventListener('click', () => {
      stopTts('Parado.', true);
      U.closeModal('#modalStudyText');
    });
    U.$('#modalStudyText')?.addEventListener('click', (e) => {
      if (e.target.id === 'modalStudyText') {
        stopTts('Parado.', true);
        U.closeModal('#modalStudyText');
      }
    });

    if ('speechSynthesis' in window) {
      window.speechSynthesis.onvoiceschanged = loadVoices;
      loadVoices();
    }

    renderLibrary();
  }

  window.ALTAR_MIDIA = {
    init,
    renderLibrary,
    formatTextForTts,
    stopTts: () => stopTts('Parado.', true)
  };
  document.addEventListener('DOMContentLoaded', init);
})();
