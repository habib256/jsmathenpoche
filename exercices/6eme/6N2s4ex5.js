/*
 * 6N2s4ex5.js — « Division posée classique (diviseur supérieur à 10) »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;

  const exo = {
    id: '6N2s4ex5',
    titre: 'Division posée classique (diviseur supérieur à 10)',
    questions: 5,
    essais: 2,
    large: true,
    modules: ['nombres', 'operations-posees', 'exercices/communs/6N2posees'],
    tirer: function (numero, alea) {
      const n = function (a, b) { return alea.entier(a, b); };
      let a, b, q;
      do {
        b = numero === 3 ? 100 * n(1, 9) + 10 * n(0, 9) + n(1, 9) : 10 * n(1, 9) + n(1, 9);
        q = numero < 4 ? n(3, 9) : 10 * (numero === 4 ? n(1, 9) : n(3, 9)) + n(0, 9);
        a = b * q + n(0, b - 1);
      } while (numero === 3 || numero === 5 ? a < 1000 : a < 100 || a > 999);
      return MEP.posees.division(String(a), b);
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
    consigne: function () { return [MEP.posees.p('Effectue cette division. Fais les soustractions et les retenues de tête : écris seulement le quotient et les restes.'), MEP.posees.p('Tu peux laisser vides les cases des zéros inutiles, à gauche des nombres.')]; },
    aide: function (zone) {
      const P = MEP.posees;
      zone.append(P.p('Exemple : 1 683 divisé par 48. On n’écrit que les restes.'), P.fixe(MEP.divisionPosee('1683', '48')),
        P.liste(['1 puis 16 sont plus petits que 48 : on prend 168.',
          'En 168, combien de fois 48 ? 3 × 48 = 144 et 4 × 48 = 192, trop grand. C’est donc 3 fois. 168 − 144 = 24.',
          'On abaisse le 3 : 243. 5 × 48 = 240, donc 5 fois. 243 − 240 = 3.',
          'Le reste est 3. Il est plus petit que 48 : la division est finie.']),
        P.p('Pour trouver vite, écris au brouillon les premiers multiples du diviseur.'));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
