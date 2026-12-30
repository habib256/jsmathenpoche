/*
 * 2G4s2ex5.js — « Calcul des coordonnées (à trous) »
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
    const C = MEP.coordonnees2G4, V = MEP.vecteurs2G3;
    return C.exercice({
      id: '2G4s2ex5',
      titre: 'Calcul des coordonnées (à trous)',
      questions: 10,
      essais: 2,
      tirer: function (numero, alea) { const n = []; for (let i = -8; i < 9; i++) n.push(i); const x = alea.parmi(2, n.filter(Boolean)), y = alea.parmi(2, n), o = [0, 0]; return { numero: numero, a: numero === 7 ? o : [x[0], y[0]], b: numero === 9 ? o : [x[1], y[1]] }; },
      page: function (q) {
        const n = q.numero === 7 ? 'OA' : q.numero === 9 ? 'AO' : 'AB', a = q.a, b = q.b, P = {};
        if (n !== 'OA') P.A = a; else P.A = b;
        if (n === 'AB') P.B = b;
        return { texte: ['On a ' + C.pt('A', P.A[0], P.A[1]) + (P.B ? ' et ' + C.pt('B', b[0], b[1]) : '') + '.', q.numero < 6 ? 'Le vecteur $vec(AB)$ avec [[A($x_A$ ; $y_A$)]] et [[B($x_B$ ; $y_B$)]] a pour coordonnées [[($x_B−x_A$ ; $y_B−y_A$)]].' : null, 'En remplaçant par les valeurs, on a :', '[[$vec(' + n + ')$({a} − {b} ; {c} − {d})]]', '[[$vec(' + n + ')$({x} ; {y})]]'].filter(Boolean),
          items: [C.nombres({ a: b[0], b: a[0], c: b[1], d: a[1], x: b[0] - a[0], y: b[1] - a[1] }, { parentheses: ['b', 'd'] })],
          apres: C.autour(P, [['vecteur', a[0], a[1], b[0], b[1], '']]), exp: (n === 'AB' ? [] : ['L’origine O du repère a pour coordonnées (0 ; 0).']).concat(C.calculVecteur(n, a, b)) };
      },
      aide: C.aideVecteur
    });
  };
  if (typeof module !== 'undefined') module.exports = definir();
  else MEP.charger('exercices/communs/2G3s1vecteurs.js').then(function () { return MEP.charger('exercices/communs/2G4s1coordonnees.js'); }).then(function () { MEP.lancer(definir()); });
})(typeof window !== 'undefined' ? window : global);
