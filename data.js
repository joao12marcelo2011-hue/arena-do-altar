/* Arena do Altar v1.1 — Agregador único dos módulos de dados */
(function () {
  'use strict';
  window.ALTAR_DATA = {
    ...(window.ALTAR_DADOS || {}),
    ...(window.ALTAR_QUESTOES || {})
  };
})();
