/*
 * 6G1s2ex1.js — « Nommer des droites, demi-droites, segments »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  // Une ligne qui porte deux points, A et B dans l'original, et deux directions.
  const definir = function () {
    return MEP.g1.nommer({
      id: '6G1s2ex1',
      titre: 'Nommer des droites, demi-droites, segments',
      preparer: function (alea) { // parties [i ; j] : 0 et 3 sont les bouts, 1 et 2 les points
        const droite = [0, 3], segment = [1, 2], deux = alea.entier(0, 1) ? droite : segment;
        const l = [alea.un([droite, segment]), deux, deux === droite ? segment : droite, droite, alea.un([droite, [1, 3]]), [alea.entier(0, 2), 3]];
        while (l.length < 10) { const i = alea.entier(0, 2); l.push([i, alea.entier(i + 1, 3)]); }
        return l;
      },
      tirer: function (numero, alea, partie) {
        const p = alea.parmi(2, 'ABCDEF'.split('')), d = alea.parmi(2, 'tuvwxyz'.split('')), s = partie.serie[numero - 1];
        return { noms: [d[0], p[0], p[1], d[1]], x: [30, 230, 490, 690], i: s[0], j: s[1] };
      }
    });
  };

  // Les modèles du chapitre sont chargés avant l'exercice, qui s'appuie sur eux.
  if (typeof module !== 'undefined') module.exports = definir();
  else ['6G1', '6G1plan'].reduce(function (avant, f) { return avant.then(function () { return MEP.charger('exercices/communs/' + f + '.js'); }); }, Promise.resolve()).then(function () { MEP.lancer(definir()); });
})(typeof window !== 'undefined' ? window : global);
// Pour les tests : exercices/communs/6G1.js, exercices/communs/6G1plan.js
