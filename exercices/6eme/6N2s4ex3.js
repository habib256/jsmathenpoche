/*
 * 6N2s4ex3.js — « Division assistée (diviseur inférieur à 10) »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;

  // Diviseur le plus petit, le plus grand ; dividende le plus petit, le plus grand.
  const TIRAGES = [[3, 9, 10, 99], [2, 9, 100, 999], [2, 7, 100, 999], [2, 9, 1000, 9999], [2, 7, 100, 999]];

  const exo = {
    id: '6N2s4ex3',
    titre: 'Division assistée (diviseur inférieur à 10)',
    questions: 5,
    essais: 2,
    large: true,
    modules: ['nombres', 'operations-posees', 'exercices/communs/6N2posees'],
    tirer: function (numero, alea) {
      const n = function (a, b) { return alea.entier(a, b); };
      let b, q, r, a;
      do {
        b = n(TIRAGES[numero - 1][0], TIRAGES[numero - 1][1]);
        q = [n(4, 9), 10 * n(1, 9) + n(1, 9), 100 * n(1, 4) + 10 * n(1, 9) + n(1, 9), 100 * n(1, 9) + 10 * n(1, 9) + n(1, 9), 100 * n(1, 4) + n(1, 9)][numero - 1];
        r = n(0, b - 1);
        a = b * q + r;
      } while (a < TIRAGES[numero - 1][2] || a > TIRAGES[numero - 1][3]);
      return MEP.posees.division(String(a), b, { assistee: true });
    },
    remarques: { vide: 'Effectue la division !', incomplet: 'Réponse incomplète !', ecriture: 'Écris un seul chiffre par case !' },
    messages: { reste: 'Corrige les erreurs ! Le dernier reste doit être plus petit que le diviseur.', faux: 'Corrige les erreurs !' },
    verifier: function (q, reponse) { return MEP.posees.analyser(q, reponse).code; },
    fautes: function (q, reponse) { return MEP.posees.analyser(q, reponse).fautes; },
    solution: function (q) { return q.op.solution; },
    saisie: function (q) { return q.op.saisie; },
    figure: function (q, zone, champ) { zone.append(q.op.dessin(champ)); },
    exemples: function (q) { return MEP.posees.exemples(q); },
    explication: function (q) { return MEP.posees.expliquerDivision(q); },
    consigne: function () { return [MEP.posees.p('Effectue cette division. Écris aussi les produits à soustraire.'), MEP.posees.p('Fais les retenues de tête. Tu peux laisser vides les cases des zéros inutiles, à gauche des nombres.')]; },
    aide: function (zone) {
      const P = MEP.posees;
      zone.append(P.p('Exemple : 1 268 divisé par 6.'), P.fixe(MEP.divisionPosee('1268', '6', { assistee: true })),
        P.liste(['1 est plus petit que 6 : on prend 12. En 12, combien de fois 6 ? 2 fois. 2 × 6 = 12 et 12 − 12 = 0.',
          'On abaisse le 6. En 6, combien de fois 6 ? 1 fois. 1 × 6 = 6 et 6 − 6 = 0.',
          'On abaisse le 8. En 8, combien de fois 6 ? 1 fois. 1 × 6 = 6 et 8 − 6 = 2.',
          'Le reste est 2. Il est plus petit que 6 : la division est finie.']),
        P.p('Si le nombre est plus petit que le diviseur, on écrit 0 au quotient, puis on abaisse le chiffre suivant.'));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
