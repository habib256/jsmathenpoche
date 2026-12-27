/*
 * 6N2s4ex4.js — « Division posée classique (diviseur inférieur à 10) »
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
  const TIRAGES = [[3, 9, 10, 99], [2, 9, 100, 999], [2, 6, 100, 999], [2, 9, 1000, 9999], [2, 6, 100, 999]];

  const exo = {
    id: '6N2s4ex4',
    titre: 'Division posée classique (diviseur inférieur à 10)',
    questions: 5,
    essais: 2,
    large: true,
    modules: ['nombres', 'operations-posees', 'exercices/communs/6N2posees'],
    tirer: function (numero, alea) {
      const n = function (a, b) { return alea.entier(a, b); };
      let b, q, r, a;
      do {
        b = n(TIRAGES[numero - 1][0], TIRAGES[numero - 1][1]);
        q = [n(4, 9), 10 * n(1, 9) + n(1, 9), 100 * n(1, 4) + 10 * n(1, 9) + n(1, 9), 100 * n(1, 9) + 10 * n(1, 9) + n(1, 9), alea.un([100 * n(1, 4) + n(1, 9), 100 * n(1, 4) + 10 * n(1, 9)])][numero - 1]; // question 5 : un zéro au quotient, jamais en premier
        r = n(0, b - 1);
        a = b * q + r;
      } while (a < TIRAGES[numero - 1][2] || a > TIRAGES[numero - 1][3]);
      return MEP.posees.division(String(a), b, { assistee: false });
    },
    remarques: { vide: 'Effectue la division !', incomplet: 'Réponse incomplète !', ecriture: 'Écris un seul chiffre par case !' },
    messages: { reste: 'Corrige les erreurs ! Le dernier reste doit être plus petit que le diviseur.', faux: 'Corrige les erreurs !' },
    verifier: function (q, reponse) { return MEP.posees.analyser(q, reponse).code; },
    fautes: function (q, reponse) { return MEP.posees.analyser(q, reponse).fautes; },
    solution: function (q) { return q.op.solution; },
    saisie: function (q) { return q.op.saisie; },
    figure: function (q, zone, champ) { zone.append(q.op.dessin(champ)); },
    exemples: function (q) { return MEP.posees.exemples(q); },
    // Étapes où le quotient reçoit un zéro (après son premier chiffre).
    zeros: function (q) {
      const a = String(q.a), b = Number(q.b), l = [];
      let r = 0, commence = false;
      for (let i = 0; i < a.length; i++) {
        r = 10 * r + Number(a[i]);
        if (r >= b) commence = true;
        else if (commence) l.push('On abaisse le ' + a[i] + '. En ' + r + ', combien de fois ' + b + ' ? 0 fois : on écrit 0 au quotient, et le reste est ' + r + '. ');
        r %= b;
      }
      return l.join('');
    },
    explication: function (q) { return exo.zeros(q) + MEP.posees.expliquerDivision(q); },
    consigne: function () { return [MEP.posees.p('Effectue cette division. Fais les soustractions et les retenues de tête : écris seulement le quotient et les restes.'), MEP.posees.p('Tu peux laisser vides les cases des zéros inutiles, à gauche des nombres.')]; },
    aide: function (zone) {
      const P = MEP.posees;
      zone.append(P.p('Exemple : 1 683 divisé par 7. On n’écrit que les restes.'), P.fixe(MEP.divisionPosee('1683', '7')),
        P.liste(['1 est plus petit que 7 : on prend 16. En 16, combien de fois 7 ? 2 fois. 2 × 7 = 14 et 16 − 14 = 2.',
          'On abaisse le 8 : 28. En 28, combien de fois 7 ? 4 fois. 4 × 7 = 28 et 28 − 28 = 0.',
          'On abaisse le 3. En 3, combien de fois 7 ? 0 fois. On écrit 0 au quotient. Le reste est 3.',
          '3 est plus petit que 7 : la division est finie.']));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
