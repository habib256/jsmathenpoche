/*
 * 4N3s6ex11.js — « Calculs type brevet (niveau 2) »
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
    id: '4N3s6ex11',
    titre: 'Calculs type brevet (niveau 2)',
    modules: ['deroulement', 'champs', 'choix', 'nombres', 'nombres-reels', 'formules', 'formules-reponses', 'exercices/communs/6N4fractions', 'exercices/communs/5N3s5sommes', 'exercices/communs/4N2s5calculs', 'exercices/communs/4N3s1puissances', 'exercices/communs/4N3s6ecritures'],
    questions: 5,
    essais: 2,
    get remarques() { return MEP.ecritures4N3.REMARQUES; },
    messages: { pas_scientifique: 'La dernière ligne n’est pas une écriture scientifique !', e1: 'Une erreur !', e2: 'Deux erreurs !', e3: 'Trois erreurs !' },
    tirer: function (numero, alea) {
      const E = MEP.ecritures4N3, P = MEP.puissances4N3, D = E.dix, X = E.ecrire, z = function (a, b) { return alea.signe() * alea.entier(a, b); }, c = function () { return alea.entier(-1, 1); };
      const dans = function (s) { return s > -6 && s < 8; }, f = function (a, b) { return '(' + a + ')/(' + b + ')'; };
      let x, l, m, k;
      if (numero === 1) {
        const p = E.chercher(function () { return [alea.entier(-2, 2), z(2, 9), alea.entier(-2, 2), z(1, 2), alea.un([-1, 2, 3])]; }, function (e) { return Math.abs(e[0] + e[2]) < 4 && dans(e[0] + e[1] + e[2] + e[3] * e[4]) && e[3] !== 1; });
        const a = E.v(alea.entier(2, 9), p[0]), b = E.v(alea.entier(2, 9), p[2]);
        k = p[1] + p[3] * p[4]; m = P.v(a + '×' + b); x = X(a, p[1]) + '×' + b + '×(' + D(p[3]) + ')^(' + P.n(p[4]) + ')'; l = a + '×' + b + '×' + D(p[1]) + '×' + D(p[3] * p[4]);
      } else if (numero === 2) {
        const p = E.chercher(function () { return [c(), z(2, 9), c(), z(2, 9), c(), z(2, 9)]; }, function (e) { return dans(e[0] + e[1] + e[2] + e[3] - e[4] - e[5]) && e[1] !== e[5] && e[3] !== e[5]; });
        const n = E.chercher(function () { return [alea.entier(2, 9), 3 * alea.entier(1, 3), alea.entier(2, 5)]; }, function (e) { return e[0] * e[1] % e[2] !== 0; }), a = E.v(n[0], p[0]), b = E.v(n[1], p[2]), d = E.v(n[2], p[4]);
        k = p[1] + p[3] - p[5]; m = P.v(f(a + '×' + b, d)); x = f(X(a, p[1]) + '×' + X(b, p[3]), X(d, p[5])); l = f(a + '×' + b, d) + '×' + f(D(p[1]) + '×' + D(p[3]), D(p[5]));
      } else if (numero === 3) {
        const p = E.chercher(function () { return [c(), z(2, 9), c(), z(2, 9), c(), z(2, 9)]; }, function (e) { return dans(e[0] + e[1] - e[2] - e[3] - e[4] - e[5]) && e[1] !== e[3] && e[1] !== e[5]; });
        const n = E.chercher(function () { return [alea.entier(2, 20), alea.entier(2, 5), alea.entier(2, 5)]; }, function (e) { const q = e[1] * e[2]; return e[0] % q !== 0 && 1000 * e[0] % q === 0; }), a = E.v(n[0], p[0]), b = E.v(n[1], p[2]), d = E.v(n[2], p[4]);
        k = p[1] - p[3] - p[5]; m = P.v(f(a, b + '×' + d)); x = f(X(a, p[1]), X(b, p[3]) + '×' + X(d, p[5])); l = f(a, b + '×' + d) + '×' + f(D(p[1]), D(p[3]) + '×' + D(p[5]));
      } else if (numero === 4) {
        const p = E.chercher(function () { return [c(), z(2, 5), c(), z(2, 9)]; }, function (e) { return dans(2 * e[0] + 2 * e[1] - e[2] - e[3]); });
        const n = E.chercher(function () { return [alea.entier(2, 9), alea.un([2, 4, 5, 8])]; }, function (e) { return e[0] * e[0] % e[1] !== 0; }), a = E.v(n[0], p[0]), b = E.v(n[1], p[2]);
        k = 2 * p[1] - p[3]; m = P.v(f(a + '²', b)); x = f('(' + X(a, p[1]) + ')²', X(b, p[3])); l = f(a + '²', b) + '×' + f(D(2 * p[1]), D(p[3]));
      } else {
        const p = E.chercher(function () { return [z(2, 9), c(), z(2, 7)]; }, function (e) { return dans(e[0] - 2 * e[1] - 2 * e[2]); }), a = E.v(alea.un([2, 4, 5]), p[1]);
        k = p[0] - 2 * p[2]; m = P.v(f('1', a + '²')); x = f(D(p[0]), '(' + X(a, p[2]) + ')²'); l = f('1', a + '²') + '×' + f(D(p[0]), D(2 * p[2]));
      }
      const d = E.fois(m, k), s = E.scientifique(d), nom = 'ABCDE'[numero - 1];
      return { corps: ['Calcule. Donne le résultat en écriture décimale, puis en écriture scientifique :'], t: { d: d, m: s.m, e: s.e }, sci: ['m', 'e'],
        lignes: [[nom, x], ['', '{d}', 'écriture décimale'], ['', '{m}×10^({e})', 'écriture scientifique']],
        detail: [[nom, x], ['', l], ['', X(m, k)], ['', d, 'écriture décimale'], ['', s.m + '×10^(' + s.e + ')', 'écriture scientifique']] };
    },
    aide: function (zone) { MEP.ecritures4N3.aideCalcul(zone); }
  };

  // Calcul à compléter : voir MEP.ecritures4N3.grille.
  ['verifier', 'fautes', 'solution', 'exemples', 'autresJustes', 'consigne', 'saisie', 'explication'].forEach(function (nom) {
    exo[nom] = function () { const g = MEP.ecritures4N3.grille; return g[nom].apply(g, arguments); };
  });

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
