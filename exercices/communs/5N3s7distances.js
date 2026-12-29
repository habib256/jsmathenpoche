/*
 * 5N3s7distances.js — distance de deux points d’une droite graduée (série 5N3s7) : tirages, abscisses
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
// q : { noms: ['A', 'K'], a: '-3', b: '5' } et, pour le dessin, { rangs: [7, 15], decalage: 0, grandes: ['-10', '0', '10'] }.
(function (racine) {
  'use strict';
  const MEP = racine.MEP = racine.MEP || {};

  // Trois grandes graduations, dix petits intervalles entre deux. decalage : rang de la première, sur 28 intervalles.
  // Chaque droite : [decalage, fonction qui renvoie [premier nombre, valeur d'un petit intervalle], en unités du dernier rang décimal, décimales].
  const DROITES = {
    zero: [0, function () { return [-10, 1]; }, 0],
    dizaines: [0, function (a) { return [-10 * a.entier(2, 7), 1]; }, 0],
    dizaines2: [0, function (a) { return [-10 * a.entier(3, 7), 1]; }, 0],
    unites: [5, function (a) { return [-a.entier(3, 10), 1]; }, 0],
    dixiemes: [0, function () { return [-20, 1]; }, 1],
    milliers: [5, function (a) { return [-1000 * a.entier(1, 10), 10]; }, 0],
    centiemes: [8, function (a) { return [-10 * (a.entier(1, 9) * 1000 + a.entier(0, 1) * a.entier(1, 9) + 1), 1]; }, 3],
    centiemes2: [8, function (a) { return [-10 * (a.entier(1, 9) * 1000 + a.entier(0, 1) * a.entier(1, 9) * 100 + a.entier(0, 1) * a.entier(1, 9) + 1), 1]; }, 3],
    deux: [0, function () { return [-70, 2]; }, 1],
    cinq: [8, function () { return [-70, 5]; }, 1]
  };
  const NOMS = ['ABCDEFGHIJ', 'KLMNOPQRST'];
  const ecrit = function (n, d) { return MEP.decimal(n, d).texte(0, false); };

  const D = MEP.distances = {
    noms: function (numero) { return NOMS.map(function (l) { return l[numero - 1]; }); },
    // Deux places différentes sur la droite, comptées à partir de la première grande graduation.
    places: function (alea, decalage) {
      const min = decalage ? -decalage : 1, a = alea.entier(min, 28 - decalage);
      let b;
      do b = alea.entier(min, 28 - decalage); while (b === a);
      return [a, b];
    },
    tirer: function (type, numero, alea) {
      const d = DROITES[type], t = d[1](alea), p = D.places(alea, d[0]), v = function (place) { return ecrit(t[0] + place * t[1], d[2]); };
      return { noms: D.noms(numero), a: v(p[0]), b: v(p[1]), rangs: [p[0] + d[0], p[1] + d[0]], decalage: d[0], grandes: [v(0), v(10), v(20)], pas: ecrit(t[1], d[2]) };
    },
    grand: function (q) { return MEP.nb(q.a).compare(q.b) > 0 ? MEP.nb(q.a) : MEP.nb(q.b); },
    petit: function (q) { return MEP.nb(q.a).compare(q.b) > 0 ? MEP.nb(q.b) : MEP.nb(q.a); },
    distance: function (q) { return D.grand(q).moins(D.petit(q)); },
    abscisse: function (n) { return MEP.ecrireRelatif(n, { plus: true }); }, // +5, −3, 0
    // « AK = (+5) − (−3) »
    difference: function (q) { const S = MEP.sommesRelatifs; return q.noms.join('') + ' = ' + S.affiche(D.grand(q)) + ' − ' + S.affiche(D.petit(q)); },
    // Fin du calcul : « 5 + 3 = 8 »
    calcul: function (q) { return MEP.ecrireSomme([D.grand(q), D.petit(q).oppose()]) + ' = ' + D.distance(q).texte(); },
    enonce: function (q) {
      return ['L’abscisse du point ' + q.noms[0] + ' est ' + D.abscisse(q.a) + '.', 'L’abscisse du point ' + q.noms[1] + ' est ' + D.abscisse(q.b) + '.'].map(function (t) { return MEP.html('p', {}, t); });
    },
    // Distance tapée : vide, ecriture, zeros, negatif, juste, faux.
    verifier: function (q, r) {
      const lu = MEP.sommesRelatifs.lire(r);
      return lu.code || (lu.valeur.egale(D.distance(q)) ? 'juste' : lu.valeur.signe() < 0 ? 'negatif' : 'faux');
    },
    exemples: function (q) {
      const d = D.distance(q), t = MEP.saisi(d);
      return [['−' + t, 'negatif'], ['+' + t, 'juste'], [MEP.saisi(d.plus(1)), 'faux'], ['−−3', 'ecriture'], ['5,', 'ecriture'], ['0' + t, 'zeros']];
    }
  };

  if (typeof module !== 'undefined') module.exports = MEP;
})(typeof window !== 'undefined' ? window : global);
