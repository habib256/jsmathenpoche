/*
 * 2N8s3ex8.js — « Tableau de valeurs (ter) » : reprend 3N7s3ex7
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
    id: '2N8s3ex8',
    titre: 'Tableau de valeurs (ter)',
    copie_de: '3N7s3ex7',
    modules: ['champs', 'tableaux', 'repere', 'formules', 'nombres', 'nombres-reels', 'exercices/communs/3N7s1fonctions', 'exercices/communs/3N7s3calculs', 'exercices/communs/2N8s1calculs'],
    // (x + a)/(x + b) et les abscisses de l'original ; on écarte les deux cas où une valeur est exactement −0,125 (arrondi ambigu)
    preparer: function (alea) {
      const s = F().jusqua(function () { return { a: alea.signe() * alea.entier(2, 6), b: alea.signe() * alea.entier(1, 3) }; }, function (v) { return v.a !== v.b && !(v.a === -2 * v.b && Math.abs(v.b) === 3); });
      const x = { '1': [-5, -4, -3, -2, -1.5, -0.5, 0, 2, 4, 5], '2': [-5, -4, -3, -2.5, -1.5, -1, 0, 2, 4, 5], '3': [-5, -4, -3.5, -2.5, -2, -1, 0, 2, 4, 5], '-1': [-5, -3, -1, 0, 0.5, 1.5, 2, 3, 4, 5], '-2': [-5, -3, -1, 0, 1, 1.5, 2.5, 3, 4, 5], '-3': [-5, -3, -1, 0, 1, 2, 2.5, 3.5, 4, 5] }[s.b];
      const signe = function (n) { return (n < 0 ? ' − ' : ' + ') + Math.abs(n); }, h = 3 + 2 * Math.abs(s.a - s.b);
      return { f: 'f', a: s.a, b: s.b, formule: '(x' + signe(s.a) + ')/(x' + signe(s.b) + ')', x: x.map(function (n) { return 2 * n; }), cadre: { x: { min: -6, max: 6 }, y: { min: -h, max: h, pas: h > 8 ? 5 : 2, petit: 1 } } };
    },
    figure: function (q, zone) { return D().figureTableau(q, zone); },
    consigne: function (q, champ) { const v = F().ecrit(-q.b, 0); return D().consigneTableau(q, champ, '[−5 ; ' + v + '[ ∪ ]' + v + ' ; 5]'); }
  });
  if (typeof module !== 'undefined') module.exports = exo;
})(typeof window !== 'undefined' ? window : global);
