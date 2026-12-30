/*
 * 2G3s1ex3.js — « Direction, sens, longueur »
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
    const V = MEP.vecteurs2G3;
    return V.comparaison({
      id: '2G3s1ex3',
      titre: 'Direction, sens, longueur',
      tirer: function (numero, alea) {
        const l = alea.melange('ABCDEFGHIJKLMNO'.split('')), P = V.tirerDeplacements(numero, alea, { dx: [3, 8], dy: [2, 4] }), tous = P.slice();
        // Les autres points nommés, loin des précédents et des deux segments.
        const loin = function (p) {
          return tous.every(function (a) { return Math.abs(a[0] - p[0]) + Math.abs(a[1] - p[1]) > 2; }) && [[P[0], P[1]], [P[2], P[3]]].every(function (s) {
            const d = [s[1][0] - s[0][0], s[1][1] - s[0][1]], w = [p[0] - s[0][0], p[1] - s[0][1]], n = d[0] * d[0] + d[1] * d[1], k = w[0] * d[0] + w[1] * d[1], c = w[0] * d[1] - w[1] * d[0];
            return k < 0 || k > n || c * c > n;
          });
        };
        for (let i = 0; i < 400 && tous.length < 15; i++) { const p = [alea.entier(1, 25), alea.entier(1, 8)]; if (loin(p)) tous.push(p); }
        return { l: l.slice(0, tous.length), P: P, tous: tous, fleches: numero < 6 };
      },
      noms: function (q) { return [V.n(q, 'de 1 à 2'), V.n(q, 'de 3 à 4')]; },
      phrases: function (q) {
        const n = function (t) { return V.n(q, t); };
        return { avant: ['Deux droites ont la même direction lorsqu’elles sont parallèles.'], dir: n('Les droites (12) et (34) ont la même direction : {dir}'), long: n('Les segments [12] et [34] ont la même longueur : {long}'), sens: n('Le déplacement de 1 vers 2 se fait dans le même sens que celui de 3 vers 4 : {sens}') };
      },
      dessin: function (q, fini) {
        return V.fig(q, { P: V.nommer(q, q.tous.map(function (p) { return [28 * p[0], 28 * p[1]]; })), taille: [728, 252], fond: V.quadrille(26, 9, 28), fleches: q.fleches || fini ? ['12', '34'] : [], teintes: [0, 1], titre: 'Points nommés sur un quadrillage' });
      }
    });
  };
  if (typeof module !== 'undefined') module.exports = definir();
  else MEP.charger('exercices/communs/2G3s1vecteurs.js').then(function () { MEP.lancer(definir()); });
})(typeof window !== 'undefined' ? window : global);
