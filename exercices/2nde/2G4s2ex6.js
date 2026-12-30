/*
 * 2G4s2ex6.js — « Calcul des coordonnées »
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
      id: '2G4s2ex6',
      titre: 'Calcul des coordonnées',
      questions: 10,
      essais: 2,
      tirer: function (numero, alea) { const suite = function (m) { const n = []; for (let i = -m; i <= m; i++) n.push(i); return n; }, x = alea.parmi(2, suite(11).filter(Boolean)), y = alea.parmi(2, suite(10)), o = [0, 0]; return { numero: numero, l: C.lettres(alea, 2), a: numero === 8 ? o : [x[0], y[0]], b: numero === 9 ? o : [x[1], y[1]] }; },
      page: function (q) {
        const l = q.l, a = q.a, b = q.b, P = {}, n = q.numero === 8 ? 'O' + l[0] : q.numero === 9 ? l[0] + 'O' : l.join('');
        P[l[0]] = q.numero === 8 ? b : a;
        if (n === l.join('')) P[l[1]] = b;
        return { texte: ['On a ' + C.pt(l[0], P[l[0]][0], P[l[0]][1]) + (P[l[1]] ? ' et ' + C.pt(l[1], b[0], b[1]) : '') + '.'].concat(q.numero < 6 ? ['Le vecteur $vec(' + n + ')$ avec [[' + n[0] + '($x_' + n[0] + '$ ; $y_' + n[0] + '$)]] et [[' + n[1] + '($x_' + n[1] + '$ ; $y_' + n[1] + '$)]] a pour coordonnées [[($x_' + n[1] + '−x_' + n[0] + '$ ; $y_' + n[1] + '−y_' + n[0] + '$)]].'] : [], ['Donc : [[$vec(' + n + ')$({x} ; {y})]]']), items: [C.nombres({ x: b[0] - a[0], y: b[1] - a[1] })],
          apres: C.autour(P, [['vecteur', a[0], a[1], b[0], b[1], '']]), exp: (P[l[1]] ? [] : ['L’origine O du repère a pour coordonnées (0 ; 0).']).concat(C.calculVecteur(n, a, b)) };
      },
      aide: C.aideVecteur
    });
  };
  if (typeof module !== 'undefined') module.exports = definir();
  else MEP.charger('exercices/communs/2G3s1vecteurs.js').then(function () { return MEP.charger('exercices/communs/2G4s1coordonnees.js'); }).then(function () { MEP.lancer(definir()); });
})(typeof window !== 'undefined' ? window : global);
