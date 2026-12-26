/* Arena do Altar — Enriquecimento Visual dos Módulos (v1.0) */
(() => {
  'use strict';

  const ICONS = {
    cross: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2v20M5 9h14"/></svg>',
    scale: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v18M5 7h14M5 7l-3 7a4 4 0 0 0 6 0L5 7zm14 0l-3 7a4 4 0 0 0 6 0l-3-7z"/></svg>',
    clock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>',
    book: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>'
  };

  function injectHeroStrip(paneId, iconKey, title, subtitle, badge) {
    const pane = document.getElementById(paneId);
    if (!pane || pane.querySelector('.atlas-hero-strip')) return;
    const strip = document.createElement('div');
    strip.className = 'atlas-hero-strip';
    strip.innerHTML =
      '<div class="atlas-hero-icon" aria-hidden="true">' + ICONS[iconKey] + '</div>' +
      '<div class="atlas-hero-text"><strong>' + title + '</strong><span>' + subtitle + '</span></div>' +
      '<span class="atlas-hero-badge">' + badge + '</span>';
    pane.prepend(strip);
  }

  function enhanceTypology() {
    const grid = document.getElementById('typologyGrid');
    if (grid) {
      [...grid.children].forEach((card, i) => {
        if (card.querySelector('.mod-card-badge-row')) return;
        const row = document.createElement('div');
        row.className = 'mod-card-badge-row';
        row.innerHTML =
          '<span class="mod-num-pill">Tipo ' + String(i + 1).padStart(2, '0') + '</span>' +
          '<span class="mod-num-pill teal">Cristologia</span>';
        card.prepend(row);
      });
    }

    const manjares = document.getElementById('manjaresGrid');
    if (manjares) {
      [...manjares.children].forEach((card, i) => {
        if (card.querySelector('.mod-num-pill')) return;
        const pill = document.createElement('span');
        pill.className = 'mod-num-pill' + (i % 2 ? ' teal' : '');
        pill.style.marginBottom = '6px';
        pill.textContent = 'Elemento ' + (i + 1);
        card.prepend(pill);
      });
    }
  }

  function enhanceWorshipCompare() {
    const grid = document.getElementById('worshipCompareGrid');
    if (!grid) return;
    [...grid.children].forEach((col, colIdx) => {
      if (!col.querySelector('.mod-card-badge-row')) {
        const row = document.createElement('div');
        row.className = 'mod-card-badge-row';
        row.innerHTML = colIdx === 0
          ? '<span class="mod-num-pill">Lição 02 · AT</span><span class="mod-num-pill">6 Princípios</span>'
          : '<span class="mod-num-pill teal">Lição 04 · Malaquias</span><span class="mod-num-pill teal">4 Características</span>';
        col.prepend(row);
      }
      col.querySelectorAll('li').forEach((li, liIdx) => {
        if (li.querySelector('.worship-idx')) return;
        const idx = document.createElement('span');
        idx.className = 'worship-idx';
        idx.textContent = String(liIdx + 1);
        li.prepend(idx);
      });
    });
  }

  function enhanceTimeline() {
    const list = document.getElementById('timelineList');
    if (!list) return;
    list.querySelectorAll('.tl-item').forEach((item) => {
      if (item.querySelector('.mod-card-badge-row')) return;
      const isMl = item.classList.contains('ml');
      const row = document.createElement('div');
      row.className = 'mod-card-badge-row';
      row.innerHTML = isMl
        ? '<span class="mod-num-pill teal">Malaquias · Pós-Exílio</span>'
        : '<span class="mod-num-pill">Levítico</span>';
      item.prepend(row);
    });
  }

  function runAll() {
    injectHeroStrip('atlas-tipologia', 'cross', 'Mapa Tipológico em Cristo', 'Sacrifícios, aves e os 6 elementos da oferta de manjares', 'Lição 02');
    injectHeroStrip('atlas-adoracao', 'scale', 'Comparativo 6 × 4 da Adoração', 'Princípios do Antigo Testamento frente à verdadeira adoração', 'L02 × L04');
    injectHeroStrip('atlas-timeline', 'clock', 'Linha do Tempo Bíblica', 'Do Sinai e Tabernáculo ao ministério pós-exílico de Malaquias', 'Cronologia');
    injectHeroStrip('atlas-midia', 'book', 'Biblioteca de Estudos & Áudio', 'Sínteses offline com leitura guiada por voz nativa (TTS)', 'L01–L04');

    enhanceTypology();
    enhanceWorshipCompare();
    enhanceTimeline();
  }

  function watch(id, fn) {
    const el = document.getElementById(id);
    if (!el) return;
    new MutationObserver(fn).observe(el, { childList: true });
  }

  document.addEventListener('DOMContentLoaded', () => {
    runAll();
    watch('typologyGrid', enhanceTypology);
    watch('manjaresGrid', enhanceTypology);
    watch('worshipCompareGrid', enhanceWorshipCompare);
    watch('timelineList', enhanceTimeline);
  });
})();
