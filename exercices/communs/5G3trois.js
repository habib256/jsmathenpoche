/*
 * exercices/communs/5G3trois.js — trois points donnés, trois parallélogrammes à compléter
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP = racine.MEP || {};
  const T = MEP.troisParas = {};

  // Place des six points, en nombres de vecteurs u et v ; les trois premiers sont donnés. Les quadrilatères sont rangés dans l'ordre des points à trouver.
  const VARIANTES = {
    1: { points: [[0, 1], [1, 1], [1, 2], [0, 0], [0, 2], [2, 2]], quads: ['1324', '1235', '1263'] },
    2: { points: [[1, 1], [1, 2], [0, 2], [0, 3], [2, 1], [0, 1]], quads: ['1243', '1523', '1236'] },
    3: { points: [[0, 1], [1, 2], [0, 2], [-1, 1], [1, 3], [1, 1]], quads: ['1234', '1253', '1623'] },
    4: { points: [[0, 1], [1, 1], [0, 2], [1, 0], [1, 2], [-1, 2]], quads: ['1423', '1253', '1236'] }
  };
  // Tirage en carreaux : u va vers la droite et monte un peu, v descend et va un peu vers la gauche. Le coin de la figure est en (0, 0).
  T.tirer = function (alea, type) {
    const u = [alea.entier(5, 7), -alea.entier(0, 2)], v = [-alea.entier(0, 2), alea.entier(3, 5)], V = VARIANTES[type], a = 65 + alea.entier(0, 17);
    const p = V.points.map(function (c) { return [c[0] * u[0] + c[1] * v[0], c[0] * u[1] + c[1] * v[1]]; }), noms = p.map(function (x, i) { return String.fromCharCode(a + i); });
    const coin = [0, 1].map(function (k) { return Math.min.apply(null, p.map(function (x) { return x[k]; })); }), P = {};
    p.forEach(function (x, i) { P[noms[i]] = [x[0] - coin[0], x[1] - coin[1]]; });
    return { type: type, noms: noms, P: P, taille: [0, 1].map(function (k) { return Math.max.apply(null, noms.map(function (n) { return P[n][k]; })); }), quads: V.quads.map(function (t) { return t.replace(/\d/g, function (i) { return noms[i - 1]; }); }) };
  };
  T.deplacer = function (P, f) { const r = {}; Object.keys(P).forEach(function (n) { r[n] = f(P[n]); }); return r; };
  T.donnes = function (q) { return q.noms.slice(0, 3); };
  T.cherches = function (q) { return q.noms.slice(3); };
  // Pour chaque point cherché X, le parallélogramme nommé à partir de lui : X, un voisin, le sommet opposé, l'autre voisin.
  T.tour = function (q, i) { const n = q.quads[i], k = n.indexOf(q.noms[3 + i]); return n.slice(k) + n.slice(0, k); };
  T.consigne = function (q) {
    const l = T.cherches(q);
    return 'Place les points ' + l[0] + ', ' + l[1] + ' et ' + l[2] + ' pour que les quadrilatères ' + q.quads[0] + ', ' + q.quads[1] + ' et ' + q.quads[2] + ' soient des parallélogrammes.';
  };
  T.messages = { deux: 'Deux points sont bien placés !', un: 'Un point est bien placé !', faux: 'Faux !' };
  T.code = function (bons) { return ['faux', 'un', 'deux', 'juste'][bons]; };
  T.verification = 'Pour vérifier : chacun des trois points donnés est le milieu d’un segment formé par deux des points à placer.';

  if (typeof module !== 'undefined') module.exports = MEP;
})(typeof window !== 'undefined' ? window : global);
