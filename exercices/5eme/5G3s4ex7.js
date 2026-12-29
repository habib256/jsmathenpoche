/*
 * 5G3s4ex7.js — « Sur un quadrillage : le sommet manquant »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;

  const definir = function () {
    const C = MEP.g5c, G = MEP.g3;
    return C.grille({
      id: '5G3s4ex7',
      titre: 'Sur un quadrillage : le sommet manquant',
      questions: 5,
      preparer: function (alea) { return alea.melange([0, 1, 2, 3]).concat(alea.entier(0, 3)); }, // chaque sommet manque au moins une fois
      tirer: function (numero, alea, partie) {
        const l = G.lettres(alea, 4, 4), nom = l.join(''), x = function () { return alea.entier(1, C.COLONNES - 1); }, y = function () { return alea.entier(1, C.LIGNES - 1); };
        for (;;) {
          const a = [x(), y()], b = [x(), y()], c = [x(), y()], d = [a[0] + c[0] - b[0], a[1] + c[1] - b[1]], S = [a, b, c, d];
          const loin = [[a, b], [b, c], [a, c]].every(function (p) { return Math.abs(p[0][0] - p[1][0]) > 2 && Math.abs(p[0][1] - p[1][1]) > 2; });
          if (!loin || d[0] < 1 || d[1] < 1 || d[0] >= C.COLONNES || d[1] >= C.LIGNES || !G.lisible(S, 0.86, -0.86) || !G.lisible([a, b, c], 0.93, -0.93)) continue;
          return C.nommer({ nom: nom, manque: [nom[partie.serie[numero - 1]]], P: {}, centre: G.milieu(a, c) }, S);
        }
      }
    });
  };

  if (typeof module !== 'undefined') module.exports = definir();
  else ['6G3figures', '6G3construire', '6G3modeles', '5G3s4construire'].reduce(function (avant, f) { return avant.then(function () { return MEP.charger('exercices/communs/' + f + '.js'); }); }, Promise.resolve()).then(function () { MEP.lancer(definir()); });
})(typeof window !== 'undefined' ? window : global);
// Pour les tests : exercices/communs/6G3figures.js, exercices/communs/6G3construire.js, exercices/communs/6G3modeles.js, exercices/communs/5G3s4construire.js
