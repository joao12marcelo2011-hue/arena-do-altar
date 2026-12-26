/* =====================================================================
 * Arena do Altar v3.0.2 — Carregador de Configuração da Edição
 * Arquivo: ./js/config-loader.js
 * ===================================================================== */
(function () {
  'use strict';

  const CONFIG_URL = './config-edicao.json';

  const DEFAULT_CONFIG = {
    appName: 'Arena do Altar',
    edition: '2025-molde',
    bibleVersion: 'ARC',
    examDate: '',
    examSizes: [10, 15, 20, 30, 60, 97],
    defaultMinutesPerQuestion: 1.5,
    questionBanks: []
  };

  let currentConfig = { ...DEFAULT_CONFIG };
  let loaded = false;
  let loadPromise = null;

  function sanitizeConfig(raw) {
    if (!raw || typeof raw !== 'object') return { ...DEFAULT_CONFIG };

    const examSizes = Array.isArray(raw.examSizes) && raw.examSizes.length
      ? raw.examSizes
          .map((n) => Math.max(1, Math.floor(Number(n))))
          .filter((n) => Number.isFinite(n) && n > 0)
      : DEFAULT_CONFIG.examSizes.slice();

    const questionBanks = Array.isArray(raw.questionBanks)
      ? raw.questionBanks.map((p) => String(p || '').trim()).filter(Boolean)
      : [];

    const defaultMinutesPerQuestion = Number(raw.defaultMinutesPerQuestion);

    return {
      ...DEFAULT_CONFIG,
      ...raw,
      appName: String(raw.appName || DEFAULT_CONFIG.appName).trim(),
      edition: String(raw.edition || DEFAULT_CONFIG.edition).trim(),
      bibleVersion: String(raw.bibleVersion || DEFAULT_CONFIG.bibleVersion).trim(),
      examDate: String(raw.examDate || '').trim(),
      examSizes: examSizes.length ? examSizes : DEFAULT_CONFIG.examSizes.slice(),
      defaultMinutesPerQuestion:
        Number.isFinite(defaultMinutesPerQuestion) && defaultMinutesPerQuestion > 0
          ? defaultMinutesPerQuestion
          : DEFAULT_CONFIG.defaultMinutesPerQuestion,
      questionBanks
    };
  }

  function applyConfigToDom(cfg) {
    if (!cfg) return;

    if (cfg.appName && document.title && !document.title.includes(cfg.appName)) {
      document.title = `${cfg.appName} — Estudo Bíblico`;
    }

    const countdownEl = document.getElementById('examCountdown');
    if (countdownEl && cfg.examDate) {
      const target = new Date(`${cfg.examDate}T08:00:00`);
      if (!Number.isNaN(target.getTime())) {
        const diffDays = Math.ceil((target.getTime() - Date.now()) / 86400000);
        if (diffDays > 0) {
          countdownEl.textContent = `Faltam ${diffDays} dia${diffDays === 1 ? '' : 's'} para a prova`;
        } else if (diffDays === 0) {
          countdownEl.textContent = 'É hoje! Boa prova!';
        } else {
          const [y, m, d] = cfg.examDate.split('-');
          const br = y && m && d ? `${d}/${m}/${y}` : cfg.examDate;
          countdownEl.textContent = `Prova realizada (${br})`;
        }
      }
    }
  }

  async function load(force = false) {
    if (loaded && !force) return currentConfig;
    if (loadPromise && !force) return loadPromise;

    loadPromise = (async () => {
      try {
        const res = await fetch(CONFIG_URL, { cache: 'no-cache' });
        if (res && res.ok) {
          const json = await res.json();
          currentConfig = sanitizeConfig(json);
        } else {
          currentConfig = { ...DEFAULT_CONFIG };
        }
      } catch (_) {
        /* offline, arquivo ausente ou protocolo file://: usa defaults */
        currentConfig = { ...DEFAULT_CONFIG };
      }

      loaded = true;
      window.ALTAR_EDITION_CONFIG = currentConfig;
      applyConfigToDom(currentConfig);

      try {
        window.dispatchEvent(new CustomEvent('altar:config-loaded', { detail: currentConfig }));
      } catch (_) {
        /* noop */
      }

      return currentConfig;
    })();

    return loadPromise;
  }

  window.ALTAR_EDITION_CONFIG = currentConfig;
  window.ALTAR_CONFIG_LOADER = {
    get: () => currentConfig,
    isLoaded: () => loaded,
    load,
    ready: () => (loadPromise || load())
  };

  // Dispara o carregamento assim que o script for lido
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => { load(); });
  } else {
    load();
  }
})();
