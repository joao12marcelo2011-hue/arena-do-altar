/* Arena do Altar v1.3 — Agregador de Dados (mescla banco principal + banco extra) */
(function () {
  'use strict';

  const dados = window.ALTAR_DADOS || {};
  const q = window.ALTAR_QUESTOES || {};
  const x = window.ALTAR_QUESTOES_EXTRAS || {};

  window.ALTAR_DATA = {
    ...dados,
    QUESTIONS: [...(q.QUESTIONS || []), ...(x.QUESTIONS || [])],
    SHORT_ANSWERS: [...(q.SHORT_ANSWERS || []), ...(x.SHORT_ANSWERS || [])],
    FLASHCARDS: [...(q.FLASHCARDS || []), ...(x.FLASHCARDS || [])],
    PAIR_ROUNDS: [...(q.PAIR_ROUNDS || []), ...(x.PAIR_ROUNDS || [])],
    CHRONO_ROUNDS: q.CHRONO_ROUNDS || [],
    SCHEDULE_ITEMS: q.SCHEDULE_ITEMS || [],
    MEDALS: q.MEDALS || []
  };
})();
