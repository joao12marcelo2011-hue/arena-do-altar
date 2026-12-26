(async () => {
  try {
    const res = await fetch('./data/estudo-licoes.json');
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = await res.json();

    window.ARENA_ESTUDO = data;
    window.ALTAR_TEXTOS = {
      ...data.referencias,
      ...data.estudosAParte
    };

    document.dispatchEvent(new CustomEvent('arena:estudo-ready', { detail: data }));
  } catch (err) {
    console.error('[Arena do Altar] Falha ao carregar estudo-licoes.json:', err);
  }
})();
