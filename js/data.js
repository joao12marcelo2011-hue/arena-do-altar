/* Arena do Altar v1.2 — Agregador único dos módulos de dados */
(function () {
  'use strict';

  const D = window.ALTAR_DADOS || {};
  const Q = window.ALTAR_QUESTOES || {};
  const E = window.ALTAR_QUESTOES_EXTRAS || {};

  window.ALTAR_DATA = {
    ...D,
    ...Q,
    QUESTIONS: [
      ...(Array.isArray(Q.QUESTIONS) ? Q.QUESTIONS : []),
      ...(Array.isArray(E.QUESTIONS) ? E.QUESTIONS : [])
    ],
    SHORT_ANSWERS: [
      ...(Array.isArray(Q.SHORT_ANSWERS) ? Q.SHORT_ANSWERS : []),
      ...(Array.isArray(E.SHORT_ANSWERS) ? E.SHORT_ANSWERS : [])
    ],
    FLASHCARDS: [
      ...(Array.isArray(Q.FLASHCARDS) ? Q.FLASHCARDS : []),
      ...(Array.isArray(E.FLASHCARDS) ? E.FLASHCARDS : [])
    ],
    PAIR_ROUNDS: [
      ...(Array.isArray(Q.PAIR_ROUNDS) ? Q.PAIR_ROUNDS : []),
      ...(Array.isArray(E.PAIR_ROUNDS) ? E.PAIR_ROUNDS : [])
    ],
    CHRONO_ROUNDS: [
      ...(Array.isArray(Q.CHRONO_ROUNDS) ? Q.CHRONO_ROUNDS : []),
      ...(Array.isArray(E.CHRONO_ROUNDS) ? E.CHRONO_ROUNDS : [])
    ]
  };
})();
