/*
 * 4N3s6ex10.js — « Calculs type brevet (niveau 1) »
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
    id: '4N3s6ex10',
    titre: 'Calculs type brevet (niveau 1)',
    modules: ['deroulement', 'champs', 'choix', 'nombres', 'nombres-reels', 'formules', 'formules-reponses', 'exercices/communs/6N4fractions', 'exercices/communs/5N3s5sommes', 'exercices/communs/4N2s5calculs', 'exercices/communs/4N3s1puissances', 'exercices/communs/4N3s6ecritures'],
    questions: 5,
    essais: 2,
    get remarques() { return MEP.ecritures4N3.REMARQUES; },
    get messages() { return Object.assign({ pas_scientifique: 'La dernière ligne n’est pas une écriture scientifique !' }, MEP.ecritures4N3.erreurs(5)); },
    // Produit, puissance d'une puissance, puissance d'un produit, quotient, inverse.
    tirer: function (numero, alea) {
      const E = MEP.ecritures4N3, P = MEP.puissances4N3, D = E.dix, z = function (a, b) { return alea.signe() * alea.entier(a, b); };
      let x, l1, l2, m, k;
      if (numero === 1) {
        const p = E.chercher(function () { return [z(2, 9), z(2, 9), alea.entier(-2, 2), alea.entier(-2, 2)]; }, function (e) { const c = e[2] + e[3], s = Math.abs(e[0] + e[1] + c + 1); return c !== -1 && c !== -2 && s > 2 && s < 7; });
        const n = E.chercher(function () { return [alea.entier(11, 99), alea.entier(2, 9)]; }, function (e) { return e[0] * e[1] % 10 === 0; }), a = E.v(n[0], p[2]), b = E.v(n[1], p[3]);
        x = E.ecrire(a, p[0]) + '×' + E.ecrire(b, p[1]); l1 = a + '×' + b + '×' + D(p[0]) + '×' + D(p[1]); m = P.v(a + '×' + b); k = p[0] + p[1]; l2 = m + '×10^(' + P.n(p[0]) + '+' + P.par(P.n(p[1])) + ')';
      } else if (numero === 2) {
        const p = E.chercher(function () { return [alea.entier(-3, 3), z(2, 6), z(1, 3)]; }, function (e) { return e[0] !== -1 && e[2] !== 1 && Math.abs(e[1] * e[2] + e[0] + 1) < 7; });
        m = E.v(alea.entier(11, 99), p[0]); k = p[1] * p[2]; x = m + '×(' + D(p[1]) + ')^(' + P.n(p[2]) + ')'; l1 = m + '×10^(' + P.n(p[1]) + '×' + P.par(P.n(p[2])) + ')';
      } else if (numero === 3) {
        const c = alea.entier(2, 3), n = E.chercher(function () { return [alea.signe(), alea.entier(2, c === 2 ? 9 : 5)]; }, function (e) { return e[0] > 0 || (c === 2 ? 10 * e[1] * e[1] < 100 : 10 * e[1] * e[1] * e[1] < 1000); });
        const p = E.chercher(function () { return z(2, 7); }, function (e) { return Math.abs((e + n[0]) * c) < 7; }), a = E.v(n[1], n[0]);
        x = '(' + E.ecrire(a, p) + ')^(' + c + ')'; l1 = a + '^(' + c + ')×(' + D(p) + ')^(' + c + ')'; m = P.v(a + '^(' + c + ')'); k = p * c; l2 = m + '×10^(' + P.n(p) + '×' + c + ')';
      } else {
        const n = numero === 4 ? E.chercher(function () { return [alea.entier(11, 21), alea.entier(-2, 2)]; }, function (e) { return e[1] >= 0 || e[1] === -2; }) : null;
        // Question 5 : l'inverse de 0,125 ; 0,2 ; 0,25 ; 0,5 ; 2 ; 4 ; 5 ; 8, multiplié ou non par 10 ou 0,1, supérieur à 1 ou inférieur à 0,1.
        const u = numero === 5 ? E.chercher(function () { return [alea.un(['0,125', '0,2', '0,25', '0,5', '2', '4', '5', '8']), alea.entier(-1, 1)]; }, function (e) { const v = MEP.foisDix(e[0], e[1]); return v.compare(1) > 0 || v.compare('0,1') < 0; }) : null;
        const c = n ? n[1] : u[1], p = E.chercher(function () { return [z(1, 9), z(1, 9)]; }, function (e) { const s = c + e[0] - e[1] + 1; return s < 9 && s > -6 && e[0] !== 1 && e[1] !== 1 && e[0] !== e[1]; }), q = '(' + D(p[0]) + ')/(' + D(p[1]) + ')';
        k = p[0] - p[1];
        if (n) { const b = E.v(alea.entier(2, 9), alea.entier(-1, 1)); m = E.v(n[0], n[1]); const a = P.v(m + '×' + b); x = '(' + E.ecrire(a, p[0]) + ')/(' + E.ecrire(b, p[1]) + ')'; l1 = a + '/' + b + '×' + q; }
        else { const b = E.fois(u[0], u[1]); m = P.v('1/' + b); x = '(' + D(p[0]) + ')/(' + E.ecrire(b, p[1]) + ')'; l1 = '1/' + b + '×' + q; }
        l2 = m + '×10^(' + P.n(p[0]) + '−' + P.par(P.n(p[1])) + ')';
      }
      const d = E.fois(m, k), s = E.scientifique(d), nom = 'ABCDE'[numero - 1];
      return { corps: ['Calcule. Donne le résultat sous la forme $a×10^(n)$, puis en écriture décimale et en écriture scientifique :'], t: { a: m, en: P.n(k), d: d, m: s.m, e: s.e }, libres: [['a', 'en']], sci: ['m', 'e'],
        lignes: [[nom, x], ['', '{a}×10^({en})'], ['', '{d}', 'écriture décimale'], ['', '{m}×10^({e})', 'écriture scientifique']],
        detail: [[nom, x], ['', l1]].concat(l2 ? [['', l2]] : [], [['', E.ecrire(m, k)], ['', d, 'écriture décimale'], ['', s.m + '×10^(' + s.e + ')', 'écriture scientifique']]) };
    },
    aide: function (zone) { MEP.ecritures4N3.aideCalcul(zone); }
  };

  // Calcul à compléter : voir MEP.ecritures4N3.grille.
  ['verifier', 'fautes', 'solution', 'exemples', 'autresJustes', 'consigne', 'saisie', 'explication'].forEach(function (nom) {
    exo[nom] = function () { const g = MEP.ecritures4N3.grille; return g[nom].apply(g, arguments); };
  });

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
