/* Arena do Altar v1.3.2 — Módulo Textos de Estudo & Leitura Guiada TTS (pt-BR) */
(function () {
  'use strict';

  const U = window.ALTAR_UTILS;
  const D = window./* Arena do Altar v1.3 — Módulo Textos de Estudo & Leitura Guiada TTS (pt-BR / pt) */
(function () {
  'use strict';

  const U = window.ALTAR_UTILS;
  const D = window.ALTAR_DATA;

  let library = [];
  let loaded = false;
  let activeBlocks = [];
  let activeIdx = 0;
  let isSpeaking = false;
  let currentRate = 1;
  let currentVoiceName = '';
  let voices = [];
  let restartTimer = null;

  function normalizeLang(lang) {
    return String(lang || '').replace(/_/g, '-').toLowerCase();
  }

  function formatTextForTts(text) {
    return String(text || '')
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
        .map((v) => {
          const langLabel = normalizeLang(v.lang) === 'pt-br' ? 'pt-BR' : v.lang.replace(/_/g, '-');
          return `<option value="${U.escapeHtml(v.name)}"${v.name === currentVoiceName ? ' selected' : ''}>${U.escapeHtml(v.name)} (${U.escapeHtml(langLabel)})</option>`;
        })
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

  function stopTts(statusMsg = 'Parado.') {
    clearRestartTimer();
    isSpeaking = false;
    if ('speechSynthesis' in window) {
      try { window.speechSynthesis.cancel(); } catch (_) { /* noop */ }
    }
    const st = U.$('#ttsStatus');
    if (st) st.textContent = statusMsg;
  }

  function highlightBlock(idx) {
    U.$$('.verse-row', U.$('#studyModalBody') || document).forEach((el, i) => {
      el.classList.toggle('verse-active', i === idx);
      if (i === idx) el.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
    });
  }

  function speakFrom(idx, reason = '') {
    if (!('speechSynthesis' in window)) {
      U.toast('Este navegador não suporta leitura por voz (TTS).');
      return;
    }
    if (!activeBlocks.length) return;
    stopTts();
    loadVoices();
    activeIdx = Math.max(0, Math.min(activeBlocks.length - 1, idx));
    isSpeaking = true;

    const playStep = () => {
      if (!isSpeaking || activeIdx >= activeBlocks.length) {
        isSpeaking = false;
        const st = U.$('#ttsStatus');
        if (st) st.textContent = 'Leitura concluída.';
        return;
      }
      highlightBlock(activeIdx);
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
        if (st) st.textContent = 'Não foi possível reproduzir este trecho.';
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
    stopTts();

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
          <select id="ttsVoiceSelect" class="tts-select" aria-label="Voz em português (pt-BR / pt)"></select>
        </div>
        <p class="tts-status" id="ttsStatus">${ttsSupported ? 'Toque em qualquer parágrafo ou em “Ouvir”. (Mudar voz/velocidade reinicia o parágrafo atual.)' : 'Seu navegador não suporta síntese de voz (TTS).'}</p>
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
    U.$('#ttsPlayBtn')?.addEventListener('click', () => speakFrom(activeIdx));
    U.$('#ttsPrevBtn')?.addEventListener('click', () => speakFrom(Math.max(0, activeIdx - 1)));
    U.$('#ttsNextBtn')?.addEventListener('click', () => speakFrom(Math.min(activeBlocks.length - 1, activeIdx + 1)));
    U.$('#ttsStopBtn')?.addEventListener('click', () => stopTts());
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
      stopTts();
      U.closeModal('#modalStudyText');
    });
    U.$('#modalStudyText')?.addEventListener('click', (e) => {
      if (e.target.id === 'modalStudyText') {
        stopTts();
        U.closeModal('#modalStudyText');
      }
    });

    if ('speechSynthesis' in window) {
      window.speechSynthesis.onvoiceschanged = loadVoices;
      loadVoices();
    }

    renderLibrary();
  }

  window.ALTAR_MIDIA = { init, renderLibrary, stopTts };
  document.addEventListener('DOMContentLoaded', init);
})();;

  let /* Arena do Altar v1.3 — Módulo Textos de Estudo & Leitura Guiada TTS (pt-BR / pt) */
(function () {
  'use strict';

  const U = window.ALTAR_UTILS;
  const D = window.ALTAR_DATA;

  let library = [];
  let loaded = false;
  let activeBlocks = [];
  let activeIdx = 0;
  let isSpeaking = false;
  let currentRate = 1;
  let currentVoiceName = '';
  let voices = [];
  let restartTimer = null;

  function normalizeLang(lang) {
    return String(lang || '').replace(/_/g, '-').toLowerCase();
  }

  function formatTextForTts(text) {
    return String(text || '')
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
        .map((v) => {
          const langLabel = normalizeLang(v.lang) === 'pt-br' ? 'pt-BR' : v.lang.replace(/_/g, '-');
          return `<option value="${U.escapeHtml(v.name)}"${v.name === currentVoiceName ? ' selected' : ''}>${U.escapeHtml(v.name)} (${U.escapeHtml(langLabel)})</option>`;
        })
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

  function stopTts(statusMsg = 'Parado.') {
    clearRestartTimer();
    isSpeaking = false;
    if ('speechSynthesis' in window) {
      try { window.speechSynthesis.cancel(); } catch (_) { /* noop */ }
    }
    const st = U.$('#ttsStatus');
    if (st) st.textContent = statusMsg;
  }

  function highlightBlock(idx) {
    U.$$('.verse-row', U.$('#studyModalBody') || document).forEach((el, i) => {
      el.classList.toggle('verse-active', i === idx);
      if (i === idx) el.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
    });
  }

  function speakFrom(idx, reason = '') {
    if (!('speechSynthesis' in window)) {
      U.toast('Este navegador não suporta leitura por voz (TTS).');
      return;
    }
    if (!activeBlocks.length) return;
    stopTts();
    loadVoices();
    activeIdx = Math.max(0, Math.min(activeBlocks.length - 1, idx));
    isSpeaking = true;

    const playStep = () => {
      if (!isSpeaking || activeIdx >= activeBlocks.length) {
        isSpeaking = false;
        const st = U.$('#ttsStatus');
        if (st) st.textContent = 'Leitura concluída.';
        return;
      }
      highlightBlock(activeIdx);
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
        if (st) st.textContent = 'Não foi possível reproduzir este trecho.';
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
    stopTts();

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
          <select id="ttsVoiceSelect" class="tts-select" aria-label="Voz em português (pt-BR / pt)"></select>
        </div>
        <p class="tts-status" id="ttsStatus">${ttsSupported ? 'Toque em qualquer parágrafo ou em “Ouvir”. (Mudar voz/velocidade reinicia o parágrafo atual.)' : 'Seu navegador não suporta síntese de voz (TTS).'}</p>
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
    U.$('#ttsPlayBtn')?.addEventListener('click', () => speakFrom(activeIdx));
    U.$('#ttsPrevBtn')?.addEventListener('click', () => speakFrom(Math.max(0, activeIdx - 1)));
    U.$('#ttsNextBtn')?.addEventListener('click', () => speakFrom(Math.min(activeBlocks.length - 1, activeIdx + 1)));
    U.$('#ttsStopBtn')?.addEventListener('click', () => stopTts());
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
      stopTts();
      U.closeModal('#modalStudyText');
    });
    U.$('#modalStudyText')?.addEventListener('click', (e) => {
      if (e.target.id === 'modalStudyText') {
        stopTts();
        U.closeModal('#modalStudyText');
      }
    });

    if ('speechSynthesis' in window) {
      window.speechSynthesis.onvoiceschanged = loadVoices;
      loadVoices();
    }

    renderLibrary();
  }

  window.ALTAR_MIDIA = { init, renderLibrary, stopTts };
  document.addEventListener('DOMContentLoaded', init);
})(); = [];
  let loaded = false;
  let activeBlocks = [];
  let activeIdx = 0;
  let isSpeaking = false;
  let speakToken = 0;
  let currentRate = 1;
  let currentVoiceName = '';
  let voices = [];

  function normalizeLang(lang) {
    return String(lang || '').replace(/_/g, '-').toLowerCase();
  }

  function formatTextForTts(text) {
    return String(text || '')
      .replace(/\bWayyiqra\b/gi, 'Vai-icrá')
      .replace(/\bLeuitikón\b/gi, 'Leuiticôn')
      .replace(/\bOlah\b/gi, 'Olhá')
      .replace(/\bshelami\b/gi, 'shelamí')
      .replace(/\bShelamim\b/gi, 'Shelamim')
      .replace(/\bMalakhyah\b/gi, 'Malaquiá')
      .replace(/\bMaleachy\b/gi, 'Malaquí')
      .replace(/\bMal['’]?akhi\b/gi, 'Malaquí')
      .replace(/\bporneia\b/gi, 'pornéia');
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
    if (sel) {
      if (voices.length) {
        sel.innerHTML = voices
          .map((v) => `<option value="${U.escapeHtml(v.name)}"${v.name === currentVoiceName ? ' selected' : ''}>${U.escapeHtml(v.name)} (${U.escapeHtml(v.lang)})</option>`)
          .join('');
      } else {
        sel.innerHTML = '<option value="">Voz padrão do aparelho</option>';
      }
    }
    return voices;
  }

  function stopTts() {
    speakToken += 1;
    isSpeaking = false;
    if ('speechSynthesis' in window) {
      try { window.speechSynthesis.cancel(); } catch (_) { /* noop */ }
    }
    const st = U.$('#ttsStatus');
    if (st) st.textContent = 'Parado.';
  }

  function highlightBlock(idx) {
    U.$$('.verse-row', U.$('#studyModalBody') || document).forEach((el, i) => {
      el.classList.toggle('verse-active', i === idx);
      if (i === idx) el.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
    });
  }

  function speakFrom(idx) {
    if (!('speechSynthesis' in window)) {
      U.toast('Este navegador não suporta leitura por voz (TTS).');
      return;
    }
    if (!activeBlocks.length) return;
    stopTts();
    loadVoices();

    const myToken = speakToken;
    activeIdx = Math.max(0, Math.min(activeBlocks.length - 1, idx));
    isSpeaking = true;

    const playStep = () => {
      if (!isSpeaking || myToken !== speakToken || activeIdx >= activeBlocks.length) {
        if (myToken === speakToken && activeIdx >= activeBlocks.length) {
          isSpeaking = false;
          const stDone = U.$('#ttsStatus');
          if (stDone) stDone.textContent = 'Leitura concluída.';
        }
        return;
      }

      highlightBlock(activeIdx);
      const st = U.$('#ttsStatus');
      if (st) st.textContent = `Lendo parágrafo ${activeIdx + 1} de ${activeBlocks.length}…`;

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
        if (!isSpeaking || myToken !== speakToken) return;
        activeIdx += 1;
        playStep();
      };
      utter.onerror = (ev) => {
        if (myToken !== speakToken) return;
        if (ev && (ev.error === 'canceled' || ev.error === 'interrupted')) return;
        isSpeaking = false;
        if (st) st.textContent = 'Não foi possível reproduzir este trecho.';
      };
      window.speechSynthesis.speak(utter);
    };

    playStep();
  }

  function openStudyReader(item) {
    activeBlocks = Array.isArray(item.blocos) ? item.blocos : [];
    activeIdx = 0;
    stopTts();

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
          <select id="ttsVoiceSelect" class="tts-select" aria-label="Voz pt-BR"></select>
        </div>
        <p class="tts-status" id="ttsStatus">${ttsSupported ? 'Toque em qualquer parágrafo ou em “Ouvir”.' : 'Seu navegador não suporta síntese de voz (TTS).'}</p>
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
    U.$('#ttsPlayBtn')?.addEventListener('click', () => speakFrom(activeIdx));
    U.$('#ttsPrevBtn')?.addEventListener('click', () => speakFrom(Math.max(0, activeIdx - 1)));
    U.$('#ttsNextBtn')?.addEventListener('click', () => speakFrom(Math.min(activeBlocks.length - 1, activeIdx + 1)));
    U.$('#ttsStopBtn')?.addEventListener('click', stopTts);
    U.$('#ttsRateSelect')?.addEventListener('change', (e) => {
      currentRate = Number(e.target.value) || 1;
      if (isSpeaking) speakFrom(activeIdx);
    });
    U.$('#ttsVoiceSelect')?.addEventListener('change', (e) => {
      currentVoiceName = e.target.value;
      if (isSpeaking) speakFrom(activeIdx);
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
    if (mount) mount.innerHTML = '';

    U.$('#mediaBookFilter')?.addEventListener('change', renderLibrary);
    U.$('#mediaSearchInput')?.addEventListener('input', U.debounce(renderLibrary, 150));
    U.$('#btnCloseStudyModal')?.addEventListener('click', () => {
      stopTts();
      U.closeModal('#modalStudyText');
    });
    U.$('#modalStudyText')?.addEventListener('click', (e) => {
      if (e.target.id === 'modalStudyText') {
        stopTts();
        U.closeModal('#modalStudyText');
      }
    });

    if ('speechSynthesis' in window) {
      window.speechSynthesis.onvoiceschanged = loadVoices;
      loadVoices();
    }

    renderLibrary();
  }

  window.ALTAR_MIDIA = { init, renderLibrary, stopTts };
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
