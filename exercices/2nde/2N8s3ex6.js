/*
 * 2N8s3ex6.js — « Tableau de valeurs » : reprend 3N7s3ex5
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
    id: '2N8s3ex6',
    titre: 'Tableau de valeurs',
    copie_de: '3N7s3ex5',
    modules: ['champs', 'tableaux', 'repere', 'formules', 'nombres', 'nombres-reels', 'exercices/communs/3N7s1fonctions', 'exercices/communs/3N7s3calculs', 'exercices/communs/2N8s1calculs'],
    // (x + a)² ou x² + ax + c, sur les dix entiers de −4 à 5, comme dans l'original
    preparer: function (alea) {
      const carre = alea.un([true, false]), a = alea.signe() * alea.entier(1, 3), c = alea.signe() * alea.entier(2, 4), P = { c: carre ? [a * a, 2 * a, 1] : [c, a, 1], d: 0 }, x = [-4, -3, -2, -1, 0, 1, 2, 3, 4, 5];
      const haut = Math.max.apply(null, x.map(F().js(P)));
      return { f: 'f', a: a, carre: carre, P: P, formule: carre ? '(x' + (a < 0 ? ' − ' : ' + ') + Math.abs(a) + ')²' : F().ecrirePoly(P), x: x.map(function (n) { return 2 * n; }), cadre: { x: { min: -5, max: 6 }, y: { min: -8, max: haut + 4, pas: haut > 40 ? 10 : 5 } } };
    },
    explication: function (q) {
      const x = F().ecrit(5 * q.x[q.i], 1), y = MEP.calculs3N7.tableau.image(q, q.i).texte();
      return ['Calcul : ', MEP.formule('f(' + x + ') = ' + (q.carre ? '(' + x + (q.a < 0 ? ' − ' : ' + ') + Math.abs(q.a) + ')²' : D().calculer(q.P.c, x)) + ' = ' + y), '.'];
    },
    figure: function (q, zone) { return D().figureTableau(q, zone); },
    consigne: function (q, champ) { return D().consigneTableau(q, champ, '[−4 ; 5]'); }
  });
  if (typeof module !== 'undefined') module.exports = exo;
})(typeof window !== 'undefined' ? window : global);
