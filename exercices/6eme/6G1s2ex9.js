/*
 * 6G1s2ex9.js — « Comparer des longueurs (bis). »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  // Deux segments obliques : séparés jusqu'à la question 5, puis entremêlés.
  const definir = function () {
    const g1 = MEP.g1;
    return g1.comparer({ id: '6G1s2ex9',
      titre: 'Comparer des longueurs (bis).',
      tirer: function (numero, alea) {
        const point = function (x0, x1) { return [alea.entier(x0, x1), alea.entier(90, 330)]; };
        const loin = function (p, a, b) { return g1.versSegment(p, a, b) > 28; };
        for (;;) {
          const g = numero < 6 ? [60, 330, 390, 660] : [150, 570, 150, 570];
          const A = point(g[0], g[1]), B = point(g[0], g[1]), C = point(g[2], g[3]), l = g1.dist(A, B);
          if (l < 60 || l > 250) continue;
          const D = MEP.polaire(C[0], C[1], l + alea.signe() * alea.entier(5, 20), alea.entier(0, 359));
          if (D[0] < g[2] || D[0] > g[3] || D[1] < 90 || D[1] > 330) continue;
          if (loin(A, C, D) && loin(B, C, D) && loin(C, A, B) && loin(D, A, B)) return { A: A, B: B, C: C, D: D };
        }
      } });
  };

  // Les modèles du chapitre sont chargés avant l'exercice, qui s'appuie sur eux.
  if (typeof module !== 'undefined') module.exports = definir();
  else ['6G1', '6G1plan'].reduce(function (avant, f) { return avant.then(function () { return MEP.charger('exercices/communs/' + f + '.js'); }); }, Promise.resolve()).then(function () { MEP.lancer(definir()); });
})(typeof window !== 'undefined' ? window : global);
// Pour les tests : exercices/communs/6G1.js, exercices/communs/6G1plan.js
