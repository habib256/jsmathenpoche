/*
 * 6G1s2ex8.js — « Comparer des longueurs »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  // Deux segments horizontaux, de longueurs voisines (3 à 19 unités d'écart, soit 1 à 6 mm).
  const definir = function () { return MEP.g1.comparer({ id: '6G1s2ex8',
    titre: 'Comparer des longueurs',
    tirer: function (numero, alea) {
      const l = alea.entier(50, 249), x = alea.entier(120, 330);
      let a, b;
      do { a = alea.entier(0, 19); b = alea.entier(0, 19); } while (Math.abs(a - b) < 3);
      return { A: [x, 130], B: [x + l, 130], C: [x + a, 250], D: [x + l + b, 250] };
    } }); };

  // Les modèles du chapitre sont chargés avant l'exercice, qui s'appuie sur eux.
  if (typeof module !== 'undefined') module.exports = definir();
  else ['6G1', '6G1plan'].reduce(function (avant, f) { return avant.then(function () { return MEP.charger('exercices/communs/' + f + '.js'); }); }, Promise.resolve()).then(function () { MEP.lancer(definir()); });
})(typeof window !== 'undefined' ? window : global);
// Pour les tests : exercices/communs/6G1.js, exercices/communs/6G1plan.js
