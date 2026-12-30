/*
 * 4N3s6ex9.js — « Calculs »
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
    id: '4N3s6ex9',
    titre: 'Calculs',
    modules: ['deroulement', 'champs', 'choix', 'nombres', 'nombres-reels', 'formules', 'formules-reponses', 'exercices/communs/6N4fractions', 'exercices/communs/5N3s5sommes', 'exercices/communs/4N2s5calculs', 'exercices/communs/4N3s1puissances', 'exercices/communs/4N3s6ecritures'],
    questions: 5,
    essais: 2,
    get remarques() { return MEP.ecritures4N3.REMARQUES; },
    get messages() { return Object.assign({ pas_scientifique: 'La dernière ligne n’est pas une écriture scientifique !' }, MEP.ecritures4N3.erreurs(5)); },
    tirer: function (numero, alea) {
      const E = MEP.ecritures4N3, P = MEP.puissances4N3, op = numero === 2 || numero === 5 ? '−' : '+';
      const p = E.chercher(function () {
        const a = numero < 3 ? alea.entier(2, 4) : numero === 3 ? alea.entier(-4, -2) : alea.entier(-3, -2);
        return [a, numero === 2 ? a - alea.entier(1, 2) : a + alea.signe() * (numero === 5 ? 1 : alea.entier(1, 2))];
      }, function (e) { return numero !== 3 || e[1] > -6; });
      const m = numero === 1 ? E.v(alea.entier(2, 9), 0) : numero === 3 ? E.v(alea.entier(11, 99), -1) : numero === 4 ? E.v(alea.entier(2, 9), -1) : E.v(alea.entier(1, 9) * 10 + alea.entier(1, 9), -1);
      const n = String(alea.entier(2, 9)), x = E.ecrire(m, p[0]) + op + E.ecrire(n, p[1]), a = E.fois(m, p[0]), b = E.fois(n, p[1]), d = P.v(a + op + b), s = E.scientifique(d), nom = 'ABCDE'[numero - 1];
      return { corps: ['Calcule. Donne le résultat en écriture décimale, puis en écriture scientifique :'], t: { a: a, b: b, d: d, m: s.m, e: s.e }, sci: ['m', 'e'], echange: op === '+' ? [['a'], ['b']] : null,
        lignes: [[nom, x], ['', '{a}' + op + '{b}'], ['', '{d}', 'écriture décimale'], ['', '{m}×10^({e})', 'écriture scientifique']],
        detail: [[nom, x], ['', a + op + b], ['', d, 'écriture décimale'], ['', E.ecrire(s.m, Number(s.e.replace('−', '-'))), 'écriture scientifique']] };
    },
    aide: function (zone) {
      const P = MEP.puissances4N3, E = MEP.ecritures4N3;
      zone.append(P.p('Pour ajouter ou soustraire, il n’y a pas de règle sur les exposants : on calcule d’abord chaque terme en écriture décimale.'), MEP.lignesFormules([['K', '7,6×10^(5)−8×10^(4)'], ['', '760 000−80 000'], ['', '680 000', 'écriture décimale'], ['', '6,8×10^(5)', 'écriture scientifique']]), MEP.lignesFormules([['L', '6,5×10^(−3)−9×10^(−4)'], ['', '0,0065−0,0009'], ['', '0,0056', 'écriture décimale'], ['', '5,6×10^(−3)', 'écriture scientifique']]), P.p(E.DEFINITION));
    }
  };

  // Calcul à compléter : voir MEP.ecritures4N3.grille.
  ['verifier', 'fautes', 'solution', 'exemples', 'autresJustes', 'consigne', 'saisie', 'explication'].forEach(function (nom) {
    exo[nom] = function () { const g = MEP.ecritures4N3.grille; return g[nom].apply(g, arguments); };
  });

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
