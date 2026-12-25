/* Arena do Altar v2.4 — Textos de Estudo & Leitura Guiada TTS (com persistência) */
(function () {
  'use strict';

  const U = window.ALTAR_UTILS;
  const D = window.ALTAR_DATA || {};
  if (!U) return;

  const TTS_POS_KEY = 'arena_do_altar_tts_pos_v1';
  const TTS_PREFS_KEY = 'arena_do_altar_tts_prefs_v1';

  const LIVROS_TTS = {
    'Gn': 'Gênesis', 'Êx': 'Êxodo', 'Ex': 'Êxodo', 'Lv': 'Levítico',
    'Nm': 'Números', 'Dt': 'Deuteronômio', 'Js': 'Josué',
    '1Sm': 'Primeiro Samuel', '2Sm': 'Segundo Samuel',
    '1Rs': 'Primeiro Reis', '2Rs': 'Segundo Reis',
    '1Cr': 'Primeiro Crônicas', '2Cr': 'Segundo Crônicas',
    'Ed': 'Esdras', 'Ne': 'Neemias', 'Jó': 'Jó', 'Sl': 'Salmos',
    'Ec': 'Eclesiastes', 'Is': 'Isaías', 'Dn': 'Daniel',
    'Os': 'Oséias', 'Am': 'Amós', 'Mq': 'Miqueias', 'Hc': 'Habacuque',
    'Zc': 'Zacarias', 'Ml': 'Malaquias',
    'Mt': 'Mateus', 'Mc': 'Marcos', 'Lc': 'Lucas', 'Jo': 'João',
    'At': 'Atos', 'Rm': 'Romanos',
    '1Co': 'Primeira Coríntios', '2Co': 'Segunda Coríntios',
    'Gl': 'Gálatas', 'Ef': 'Efésios', 'Fp': 'Filipenses',
    'Cl': 'Colossenses', 'Hb': 'Hebreus', '1Pe': 'Primeira Pedro',
    'Ap': 'Apocalipse'
  };

  const SIG_PATTERN = Object.keys(LIVROS_TTS)
    .sort((a, b) => b.length - a.length)
    .join('|');

  // Fronteira segura para siglas com acento (Êx, Jó) em qualquer WebView/navegador
  const PRE = '(^|[^A-Za-zÀ-ÿ0-9])';
  const RE_CAP_VERS_DOUBLE_DOT = new RegExp(PRE + '(' + SIG_PATTERN + ')\\s+(\\d+)\\.(\\d+)\\.(\\d+)(?![0-9])', 'g');
  const RE_CAP_VERS_MULTI_DASH = new RegExp(PRE + '(' + SIG_PATTERN + ')\\s+(\\d+)\\.(\\d+)[–-](\\d+)[–-](\\d+)(?![0-9])', 'g');
  const RE_CAP_VERS_RANGE = new RegExp(PRE + '(' + SIG_PATTERN + ')\\s+(\\d+)\\.(\\d+)[–-](\\d+)(?:,(\\d+))?(?![0-9])', 'g');
  const RE_CAP_VERS_LIST = new RegExp(PRE + '(' + SIG_PATTERN + ')\\s+(\\d+)\\.(\\d+),(\\d+)(?![0-9])', 'g');
  const RE_CAP_VERS = new RegExp(PRE + '(' + SIG_PATTERN + ')\\s+(\\d+)\\.(\\d+)(?![0-9])', 'g');
  const RE_CAP_RANGE = new RegExp(PRE + '(' + SIG_PATTERN + ')\\s+(\\d+)[–-](\\d+)(?![0-9])', 'g');
  const RE_CAP_ONLY = new RegExp(PRE + '(' + SIG_PATTERN + ')\\s+(\\d+)(?![0-9]|\\.[0-9]|[–-][0-9])', 'g');

  let library = [];
  let loaded = false;
  let activeItemId = null;
  let activeBlocks = [];
  let activeIdx = 0;
  let activeCharOffset = 0;
  let isSpeaking = false;
  let isPaused = false;
  let currentRate = 1;
  let currentVoiceName = '';
  let voices = [];
  let restartTimer = null;

  function loadJson(key, fallback) {
    try {
      const raw = JSON.parse(localStorage.getItem(key) || 'null');
      return raw && typeof raw === 'object' && !Array.isArray(raw) ? raw : fallback;
    } catch (_) {
      return fallback;
    }
  }

  function saveJson(key, data) {
    try { localStorage.setItem(key, JSON.stringify(data)); } catch (_) { /* noop */ }
  }

  function loadTtsPrefs() {
    const p = loadJson(TTS_PREFS_KEY, {});
    const r = Number(p.rate);
    if (Number.isFinite(r) && r >= 0.7 && r <= 1.8) currentRate = r;
    if (typeof p.voiceName === 'string') currentVoiceName = p.voiceName;
  }

  function saveTtsPrefs() {
    saveJson(TTS_PREFS_KEY, { rate: currentRate, voiceName: currentVoiceName });
  }

  function getSavedPos(id) {
    if (!id) return null;
    const map = loadJson(TTS_POS_KEY, {});
    const entry = map[id];
    if (!entry || typeof entry !== 'object') return null;
    return {
      idx: Math.max(0, Math.floor(Number(entry.idx) || 0)),
      charOffset: Math.max(0, Math.floor(Number(entry.charOffset) || 0)),
      updatedAt: Number(entry.updatedAt) || 0
    };
  }

  function savePos(id, idx, charOffset = 0) {
    if (!id) return;
    const map = loadJson(TTS_POS_KEY, {});
    map[id] = {
      idx: Math.max(0, Math.floor(idx)),
      charOffset: Math.max(0, Math.floor(charOffset)),
      updatedAt: Date.now()
    };
    saveJson(TTS_POS_KEY, map);
  }

  function clearPos(id) {
    if (!id) return;
    const map = loadJson(TTS_POS_KEY, {});
    delete map[id];
    saveJson(TTS_POS_KEY, map);
  }

  function normalizeLang(lang) {
    return String(lang || '').replace(/_/g, '-').toLowerCase();
  }

  function normalizarParaTTS(texto) {
    let t = String(texto || '')
      // Remove rótulos editoriais no início do parágrafo
      .replace(/^\s*cabe[cç]alho(?:\s+e\s+reflex[aã]o)?(?:\s*\([^)]*\))?\s*[:—–-]\s*/i, '')
      .replace(/^\s*objetivos?\s*[:—–-]\s*/i, '')
      // Remove reticências entre colchetes e ícones/mojibake que atrapalham a voz
      .replace(/\[\s*(?:…|\.\.\.)\s*\]/g, '')
      .replace(/\u00f0\u009f\u0094\u008e/g, '')
      .replace(/\uD83D\uDD0E|\u26A0\uFE0F?/g, '');

    t = t.replace(RE_CAP_VERS_DOUBLE_DOT, (_, pre, sig, cap, v1, v2) =>
      `${pre}${LIVROS_TTS[sig] || sig}, capítulo ${cap}, versículos ${v1} a ${v2}`);
    t = t.replace(RE_CAP_VERS_MULTI_DASH, (_, pre, sig, cap, v1, v2, v3) =>
      `${pre}${LIVROS_TTS[sig] || sig}, capítulo ${cap}, versículos ${v1}, ${v2} e ${v3}`);
    t = t.replace(RE_CAP_VERS_RANGE, (_, pre, sig, cap, v1, v2, vExtra) =>
      `${pre}${LIVROS_TTS[sig] || sig}, capítulo ${cap}, versículos ${v1} a ${v2}${vExtra ? ` e ${vExtra}` : ''}`);
    t = t.replace(RE_CAP_VERS_LIST, (_, pre, sig, cap, v1, v2) =>
      `${pre}${LIVROS_TTS[sig] || sig}, capítulo ${cap}, versículos ${v1} e ${v2}`);
    t = t.replace(RE_CAP_VERS, (_, pre, sig, cap, v) =>
      `${pre}${LIVROS_TTS[sig] || sig}, capítulo ${cap}, versículo ${v}`);
    t = t.replace(RE_CAP_RANGE, (_, pre, sig, c1, c2) =>
      `${pre}${LIVROS_TTS[sig] || sig}, capítulos ${c1} a ${c2}`);
    t = t.replace(RE_CAP_ONLY, (_, pre, sig, cap) =>
      `${pre}${LIVROS_TTS[sig] || sig}, capítulo ${cap}`);

    return t
      .replace(/\ba\.C\./gi, 'antes de Cristo')
      .replace(/\bd\.C\./gi, 'depois de Cristo')
      .replace(/\bs\/d\b/gi, 'sem data')
      .replace(/,\s*sd(?=[,.)\s]|$)/gi, ', sem data')
      .replace(/\bL0?([1-4])\s*×\s*L0?([1-4])\b/g, (_, a, b) => `Lição ${Number(a)} versus Lição ${Number(b)}`)
      .replace(/\bL0?([1-4])\b/g, (_, n) => `Lição ${Number(n)}`)
      .replace(/(\d+)\s*×/g, '$1 vezes')
      .replace(/≈\s*/g, 'cerca de ')
      .replace(/§\s*(\d+)/g, 'parágrafo $1')
      .replace(/\s*→\s*/g, ', para ')
      .replace(/\bNT\b/g, 'Novo Testamento')
      .replace(/\bAT\b/g, 'Antigo Testamento')
      .replace(/\bARC\b/g, 'Almeida Revista e Corrigida')
      .replace(/\bACF\b/g, 'Almeida Corrigida Fiel')
      .replace(/\bNVI\b/g, 'Nova Versão Internacional')
      .replace(/\bpt-BR\b/gi, 'português do Brasil')
      .replace(/\bTTS\b/g, 'leitura por voz')
      .replace(/\bpp?\.\s*(\d+)(?:\s*[–-]\s*(\d+))?/gi, (_, p1, p2) =>
        (p2 ? `páginas ${p1} a ${p2}` : `página ${p1}`))
      .replace(/\bvv?\.\s*(\d+)(?:\s*[–-]\s*(\d+))?/gi, (_, v1, v2) =>
        (v2 ? `versículos ${v1} a ${v2}` : `versículo ${v1}`))
      .replace(/\bcaps?\.\s*(\d+)(?:\s*[–-]\s*(\d+))?/gi, (_, c1, c2) =>
        (c2 ? `capítulos ${c1} a ${c2}` : `capítulo ${c1}`))
      .replace(/\bcf\.\s*/gi, 'confira ')
      .replace(/\bobs\.:?\s*/gi, 'observação: ')
      .replace(/\s{2,}/g, ' ')
      .trim();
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
      .replace(/\bCOUADEPE\b/g, 'Couadépe')
      .replace(/\bIEADPE\b/g, 'Ieadépe');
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
    if (!currentValid && voices[0]) currentVoiceName = voices[0].name;

    const sel = U.$('#ttsVoiceSelect');
    if (sel && voices.length) {
      sel.innerHTML = voices
        .map((v) => `<option value="${U.escapeHtml(v.name)}"${v.name === currentVoiceName ? ' selected' : ''}>${U.escapeHtml(formatVoiceLabel(v))}</option>`)
        .join('');
    }
    return voices;
  }

  function clearRestartTimer() {
    if (restartTimer) { clearTimeout(restartTimer); restartTimer = null; }
  }

  function highlightBlock(idx, shouldScroll = true) {
    U.$$('.verse-row', U.$('#studyModalBody') || document).forEach((el, i) => {
      const isCur = i === idx;
      el.classList.toggle('verse-active', isCur);
      if (isCur && shouldScroll) el.scrollIntoView({ block: 'center', behavior: 'smooth' });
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
      } else if (isPaused || activeIdx > 0 || activeCharOffset > 0) {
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
    if (stopBtn) stopBtn.disabled = !supported || (!isSpeaking && !isPaused && activeIdx === 0 && activeCharOffset === 0);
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
      activeCharOffset = 0;
      clearPos(activeItemId);
      highlightBlock(-1, false);
    } else if (activeItemId && activeBlocks.length) {
      savePos(activeItemId, activeIdx, activeCharOffset);
    }
    const st = U.$('#ttsStatus');
    if (st && statusMsg) st.textContent = statusMsg;
    updateTtsControls();
  }

  function pauseTts() {
    if (!isSpeaking) return;
    clearRestartTimer();
    isSpeaking = false;
    isPaused = true;
    savePos(activeItemId, activeIdx, activeCharOffset);
    if ('speechSynthesis' in window) {
      try { window.speechSynthesis.cancel(); } catch (_) { /* noop */ }
    }
    const st = U.$('#ttsStatus');
    if (st) st.textContent = `Pausado e salvo no parágrafo ${activeIdx + 1} de ${activeBlocks.length}.`;
    updateTtsControls();
  }

  function speakFrom(idx, reason = '', startOffset = 0) {
    if (!('speechSynthesis' in window)) {
      U.toast('Sem suporte a TTS neste navegador.');
      return;
    }
    if (!activeBlocks.length) return;
    clearRestartTimer();

    // Evita sobreposição caso o mini-player de lições (extras-v23.js) esteja falando
    if (window.ALTAR_TTS && typeof window.ALTAR_TTS.isPlaying === 'function' && window.ALTAR_TTS.isPlaying()) {
      try { window.ALTAR_TTS.stop(); } catch (_) { /* noop */ }
    }

    try { window.speechSynthesis.cancel(); } catch (_) { /* noop */ }
    loadVoices();

    activeIdx = Math.max(0, Math.min(activeBlocks.length - 1, idx));
    activeCharOffset = Math.max(0, Math.floor(startOffset));
    savePos(activeItemId, activeIdx, activeCharOffset);

    isSpeaking = true;
    isPaused = false;
    updateTtsControls();

    const playStep = () => {
      if (!isSpeaking) return;
      if (activeIdx >= activeBlocks.length) {
        stopTts('Leitura concluída!', true);
        renderLibrary();
        return;
      }

      const fullFormatted = formatTextForTts(activeBlocks[activeIdx]);
      if (!fullFormatted) {
        activeIdx += 1;
        activeCharOffset = 0;
        playStep();
        return;
      }

      highlightBlock(activeIdx, true);
      updateTtsControls();
      savePos(activeItemId, activeIdx, activeCharOffset);

      const baseOffset = Math.min(activeCharOffset, Math.max(0, fullFormatted.length - 1));
      let chunk = fullFormatted.slice(baseOffset);
      let chunkStart = baseOffset;
      // Ajusta para não começar no meio de uma palavra e mantém o índice real de retomada
      if (baseOffset > 0 && /[A-Za-zÀ-ÿ0-9]/.test(fullFormatted[baseOffset - 1] || '')) {
        const nextSpace = chunk.indexOf(' ');
        if (nextSpace >= 0 && nextSpace < 24) {
          chunkStart = baseOffset + nextSpace + 1;
          chunk = fullFormatted.slice(chunkStart);
        }
      }

      const st = U.$('#ttsStatus');
      if (st) {
        st.textContent = reason
          ? `${reason} — parágrafo ${activeIdx + 1} de ${activeBlocks.length}…`
          : `Lendo parágrafo ${activeIdx + 1} de ${activeBlocks.length}…`;
        reason = '';
      }

      const utter = new SpeechSynthesisUtterance(chunk);
      const v = voices.find((item) => item.name === currentVoiceName);
      if (v) {
        utter.voice = v;
        utter.lang = normalizeLang(v.lang) === 'pt-br' ? 'pt-BR' : String(v.lang).replace(/_/g, '-');
      } else {
        utter.lang = 'pt-BR';
      }
      utter.rate = currentRate;

      utter.onboundary = (ev) => {
        if (!isSpeaking) return;
        if (typeof ev.charIndex === 'number' && ev.charIndex >= 0) {
          activeCharOffset = chunkStart + ev.charIndex;
          savePos(activeItemId, activeIdx, activeCharOffset);
        }
      };

      utter.onend = () => {
        if (!isSpeaking) return;
        activeIdx += 1;
        activeCharOffset = 0;
        savePos(activeItemId, activeIdx, 0);
        playStep();
      };

      utter.onerror = (ev) => {
        if (ev && (ev.error === 'interrupted' || ev.error === 'canceled')) return;
        isSpeaking = false;
        isPaused = false;
        savePos(activeItemId, activeIdx, activeCharOffset);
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
    const keepOffset = activeCharOffset;
    try { window.speechSynthesis.cancel(); } catch (_) { /* noop */ }
    const st = U.$('#ttsStatus');
    if (st) st.textContent = `${reason} — aplicando ao parágrafo ${keepIdx + 1}…`;
    restartTimer = setTimeout(() => {
      restartTimer = null;
      speakFrom(keepIdx, reason, keepOffset);
    }, 180);
  }

  function openStudyReader(item) {
    loadTtsPrefs();
    // Pausa o anterior mantendo o progresso salvo no localStorage
    if (activeItemId && (isSpeaking || isPaused)) stopTts('', false);

    activeItemId = item.id;
    activeBlocks = Array.isArray(item.blocos) ? item.blocos : [];
    const saved = getSavedPos(item.id);
    if (saved && saved.idx < activeBlocks.length && (saved.idx > 0 || saved.charOffset > 0)) {
      activeIdx = saved.idx;
      activeCharOffset = saved.charOffset;
      isPaused = true;
    } else {
      activeIdx = 0;
      activeCharOffset = 0;
      isPaused = false;
    }
    isSpeaking = false;

    const refEl = U.$('#studyModalRef');
    const titleEl = U.$('#studyModalTitle');
    const bodyEl = U.$('#studyModalBody');
    if (refEl) refEl.textContent = `Lição ${item.numero} • ${item.referencia}`;
    if (titleEl) titleEl.textContent = item.titulo;
    if (!bodyEl) return;

    const ttsSupported = 'speechSynthesis' in window;
    const hasSaved = activeIdx > 0 || activeCharOffset > 0;
    const statusInitial = !ttsSupported
      ? 'Seu navegador não suporta leitura por voz (TTS).'
      : hasSaved
        ? `Retomar de onde parou: parágrafo ${activeIdx + 1} de ${activeBlocks.length} (salvo).`
        : 'Toque em qualquer parágrafo ou em “Ouvir”.';

    const pontos = Array.isArray(item.pontosChave) && item.pontosChave.length
      ? `<div class="study-block"><h4>Pontos-Chave</h4><ul class="study-keylist">${item.pontosChave.map((p) => `<li>${U.escapeHtml(p)}</li>`).join('')}</ul></div>`
      : '';

    bodyEl.innerHTML = `
      <div class="tts-panel tts-panel-sticky">
        <div class="tts-controls tts-controls-grid">
          <button type="button" class="btn btn-primary btn-sm tts-btn-play" id="ttsPlayBtn"${ttsSupported ? '' : ' disabled'}>${hasSaved ? '▶ Retomar' : '▶ Ouvir'}</button>
          <button type="button" class="btn btn-sm" id="ttsPrevBtn"${ttsSupported ? '' : ' disabled'}>◀ Ant.</button>
          <button type="button" class="btn btn-sm" id="ttsNextBtn"${ttsSupported ? '' : ' disabled'}>Próx. ▶</button>
          <button type="button" class="btn btn-danger btn-sm" id="ttsStopBtn"${ttsSupported ? '' : ' disabled'}>↺ Zerar</button>
          <select id="ttsRateSelect" class="tts-select" aria-label="Velocidade da voz">
            <option value="0.85"${currentRate === 0.85 ? ' selected' : ''}>0.85×</option>
            <option value="1"${currentRate === 1 ? ' selected' : ''}>1.0×</option>
            <option value="1.2"${currentRate === 1.2 ? ' selected' : ''}>1.2×</option>
            <option value="1.4"${currentRate === 1.4 ? ' selected' : ''}>1.4×</option>
          </select>
          <select id="ttsVoiceSelect" class="tts-select tts-voice-select" aria-label="Voz em português (pt-BR / pt)"></select>
        </div>
        <p class="tts-status" id="ttsStatus">${U.escapeHtml(statusInitial)}</p>
      </div>
      <div class="study-block">
        <h4>Resumo</h4>
        <p class="study-paragraph">${U.escapeHtml(item.resumo)}</p>
      </div>
      <div class="study-block">
        <h4>Texto de Estudo (toque p/ ouvir e salvar posição)</h4>
        ${activeBlocks.map((b, idx) => `<p class="verse-row${idx === activeIdx && hasSaved ? ' verse-active' : ''}" tabindex="0" data-bidx="${idx}"><span class="verse-num">${idx + 1}.</span>${U.escapeHtml(b)}</p>`).join('')}
      </div>
      ${pontos}
    `;

    loadVoices();
    updateTtsControls();

    U.$('#ttsPlayBtn')?.addEventListener('click', () => {
      if (isSpeaking) pauseTts();
      else speakFrom(activeIdx, isPaused ? 'Retomando' : '', activeCharOffset);
    });
    U.$('#ttsPrevBtn')?.addEventListener('click', () => speakFrom(Math.max(0, activeIdx - 1), '', 0));
    U.$('#ttsNextBtn')?.addEventListener('click', () => speakFrom(Math.min(activeBlocks.length - 1, activeIdx + 1), '', 0));
    U.$('#ttsStopBtn')?.addEventListener('click', () => {
      stopTts('Posição zerada. Pronto para começar do início.', true);
      renderLibrary();
    });
    U.$('#ttsRateSelect')?.addEventListener('change', (e) => {
      currentRate = Number(e.target.value) || 1;
      saveTtsPrefs();
      scheduleRestart(`Velocidade ${currentRate}×`);
    });
    U.$('#ttsVoiceSelect')?.addEventListener('change', (e) => {
      currentVoiceName = e.target.value;
      saveTtsPrefs();
      scheduleRestart('Voz alterada');
    });
    U.$$('.verse-row', bodyEl).forEach((row) => {
      row.addEventListener('click', () => speakFrom(Number(row.dataset.bidx) || 0, '', 0));
      row.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          speakFrom(Number(row.dataset.bidx) || 0, '', 0);
        }
      });
    });

    U.openModal('#modalStudyText');
    if (hasSaved) setTimeout(() => highlightBlock(activeIdx, true), 160);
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

    grid.innerHTML = list.map((item) => {
      const saved = getSavedPos(item.id);
      const totalB = (item.blocos || []).length;
      const savedBadge = saved && saved.idx < totalB && (saved.idx > 0 || saved.charOffset > 0)
        ? `<span class="chip gold">Parou no §${saved.idx + 1}/${totalB}</span>`
        : '';
      const btnLbl = savedBadge ? `Retomar §${saved.idx + 1}` : 'Ler & Ouvir (TTS)';
      return `
        <article class="media-card">
          <div class="quiz-head">
            <span class="lesson-num">Lição ${U.escapeHtml(item.numero)} • ${U.escapeHtml(item.livro)}</span>
            <span class="chip teal">${U.escapeHtml(item.referencia)}</span>
          </div>
          <h3>${U.escapeHtml(item.titulo)}</h3>
          <p class="muted" style="font-size:0.86rem;">${U.escapeHtml(item.resumo)}</p>
          <div class="btn-row" style="margin-top:auto;padding-top:6px;">
            <button type="button" class="btn btn-primary btn-sm" data-open-media="${U.escapeHtml(item.id)}">${U.escapeHtml(btnLbl)}</button>
            ${savedBadge}
          </div>
        </article>
      `;
    }).join('');

    U.$$('[data-open-media]', grid).forEach((btn) => {
      btn.addEventListener('click', () => {
        const item = library.find((x) => x.id === btn.dataset.openMedia);
        if (item) openStudyReader(item);
      });
    });
  }

  function closeModalPreservingProgress() {
    // Salva posição em vez de zerar
    stopTts('Progresso salvo.', false);
    U.closeModal('#modalStudyText');
    renderLibrary();
  }

  async function init() {
    if (loaded) return;
    loaded = true;
    loadTtsPrefs();
    try {
      const resp = await fetch('./data/midia-altar.json', { cache: 'no-cache' });
      if (!resp.ok) throw new Error('HTTP ' + resp.status);
      const data = await resp.json();
      const parsed = data && Array.isArray(data.licoes) ? data.licoes : [];
      library = parsed.length ? parsed : (Array.isArray(D.LESSONS) ? D.LESSONS : []);
    } catch (_) {
      library = Array.isArray(D.LESSONS) ? D.LESSONS : [];
    }

    const mount = U.$('#midia-app');
    if (mount) mount.innerHTML = '';

    U.$('#mediaBookFilter')?.addEventListener('change', renderLibrary);
    U.$('#mediaSearchInput')?.addEventListener('input', U.debounce(renderLibrary, 150));
    U.$('#btnCloseStudyModal')?.addEventListener('click', closeModalPreservingProgress);
    U.$('#modalStudyText')?.addEventListener('click', (e) => {
      if (e.target.id === 'modalStudyText') closeModalPreservingProgress();
    });

    if ('speechSynthesis' in window) {
      if (typeof window.speechSynthesis.addEventListener === 'function') {
        window.speechSynthesis.addEventListener('voiceschanged', loadVoices);
      } else {
        window.speechSynthesis.onvoiceschanged = loadVoices;
      }
      loadVoices();
    }

    renderLibrary();
  }

  window.ALTAR_MIDIA = {
    init,
    renderLibrary,
    normalizarParaTTS,
    formatTextForTts,
    // Mantém o ponto salvo quando outro módulo interrompe o TTS
    stopTts: () => {
      stopTts('Progresso salvo.', false);
      renderLibrary();
    }
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
