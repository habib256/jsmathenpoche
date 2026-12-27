/*
 * 6G1s2ex2.js — « Nommer des droites, demi-droites, segments (bis) »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  // De 2 à 7 points sur la ligne ; les directions ne sont plus nommées à partir de la question 7.
  const definir = function () {
    return MEP.g1.nommer({
      id: '6G1s2ex2',
      titre: 'Nommer des droites, demi-droites, segments (bis)',
      tirer: function (numero, alea) {
        const n = numero < 4 ? alea.entier(2, 4) : numero < 6 ? alea.entier(3, 6) : alea.entier(4, 7), fin = n + 1;
        const p = alea.parmi(n, 'ABCDEFGHIJK'.split('')), d = numero < 7 ? alea.parmi(2, 'tuvwxyz'.split('')) : [null, null];
        let i, j;
        if (numero < 4) { // droite ou segment
          i = alea.entier(0, n - 1);
          j = i === 0 ? fin : alea.entier(i + 1, n);
        } else if (numero < 6) { i = alea.entier(1, n); j = fin; // demi-droite vers la droite
        } else if (alea.entier(0, 1)) { i = 0; j = alea.entier(2, fin); // demi-droite vers la gauche, ou droite
        } else { i = alea.entier(1, n - 1); j = n; }
        const pas = 560 / (n - 1), x = [30];
        for (let k = 0; k < n; k++) x.push(80 + k * pas + (k > 0 && k < n - 1 ? alea.entier(-Math.floor(pas / 5), Math.floor(pas / 5)) : 0));
        return { noms: [d[0]].concat(p, d[1]), x: x.concat(690), i: i, j: j };
      }
    });
  };

  // Les modèles du chapitre sont chargés avant l'exercice, qui s'appuie sur eux.
  if (typeof module !== 'undefined') module.exports = definir();
  else ['6G1', '6G1plan'].reduce(function (avant, f) { return avant.then(function () { return MEP.charger('exercices/communs/' + f + '.js'); }); }, Promise.resolve()).then(function () { MEP.lancer(definir()); });
})(typeof window !== 'undefined' ? window : global);
// Pour les tests : exercices/communs/6G1.js, exercices/communs/6G1plan.js
