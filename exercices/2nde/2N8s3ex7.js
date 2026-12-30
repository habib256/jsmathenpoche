/*
 * 2N8s3ex7.js — « Tableau de valeurs (bis) » : reprend 3N7s3ex6
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const F = function () { return MEP.fonctions3N7; };
  const D = function () { return MEP.calculs2N8; };
  const exo = MEP.reprendre({
    id: '2N8s3ex7',
    titre: 'Tableau de valeurs (bis)',
    copie_de: '3N7s3ex6',
    modules: ['champs', 'tableaux', 'repere', 'formules', 'nombres', 'nombres-reels', 'exercices/communs/3N7s1fonctions', 'exercices/communs/3N7s3calculs', 'exercices/communs/2N8s1calculs'],
    // Les douze fonctions x³ + ax² + bx + c de l'original, avec leurs abscisses ; une constante de −5 à 5 est ajoutée à c
    preparer: function (alea) {
      const l = alea.un([
        [6, 9, -20, [-4, -3.5, -3, -2.5, -2, -1.5, -1, 0, 1, 3]], [3, -9, -20, [-4, -3.5, -3, -2.5, -1, 0.5, 1, 1.5, 2.5, 4]], [0, -27, 0, [-4, -3.5, -3, -2.5, -1, 1, 2.5, 3, 3.5, 5]], [3, 0, -20, [-4, -2.5, -2, -1.5, -0.5, 0, 0.5, 1, 2, 4]],
        [0, -12, 0, [-4, -2.5, -2, -1.5, 0, 1.5, 2, 2.5, 3.5, 4]], [-3, -24, 0, [-4, -2.5, -2, -1.5, 0, 2, 3.5, 4, 4.5, 5]], [0, -3, -20, [-4, -2, -1.5, -1, -0.5, 0.5, 1, 2, 3, 5]], [-3, -9, 0, [-4, -2, -1.5, -1, -0.5, 1, 2.5, 3, 3.5, 5]],
        [-3, 0, 30, [-4, -2, -1, -0.5, 0, 0.5, 1.5, 2, 3, 5]], [-6, 0, 30, [-3, -2, -0.5, 0, 0.5, 2, 3.5, 4, 4.5, 5]], [-6, 9, 30, [-3, -1, 0.5, 1, 1.5, 2.5, 3, 3.5, 4, 5]], [-9, 24, 10, [-2, 0, 1, 1.5, 2, 2.5, 3.5, 4, 4.5, 5]]
      ]), P = { c: [l[2] + alea.entier(-5, 5), l[1], l[0], 1], d: 0 }, x = l[3], y = x.map(F().js(P)), haut = Math.max.apply(null, y.concat(0)), bas = Math.min.apply(null, y.concat(0)), pas = haut - bas > 80 ? 20 : 10;
      return { f: 'f', P: P, formule: F().ecrirePoly(P), x: x.map(function (n) { return 2 * n; }), cadre: { x: { min: x[0] - 1, max: x[9] + 1 }, y: { min: Math.floor(bas - pas / 2), max: Math.ceil(haut + pas / 2), pas: pas } } };
    },
    explication: function (q) {
      const x = F().ecrit(5 * q.x[q.i], 1);
      return ['Calcul : ', MEP.formule('f(' + x + ') = ' + D().calculer(q.P.c, x) + ' = ' + MEP.calculs3N7.tableau.image(q, q.i).texte()), '.'];
    },
    saisie: function () { return { type: 'champs', touches: MEP.touchesReel(',−'), max: 8 }; },
    figure: function (q, zone) { return D().figureTableau(q, zone); },
    consigne: function (q, champ) { return D().consigneTableau(q, champ, '[' + F().ecrit(5 * q.x[0], 1) + ' ; ' + F().ecrit(5 * q.x[9], 1) + ']'); }
  });
  if (typeof module !== 'undefined') module.exports = exo;
})(typeof window !== 'undefined' ? window : global);
