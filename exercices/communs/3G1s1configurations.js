/*
 * exercices/communs/3G1s1configurations.js — figures complexes des configurations de Thalès (3G1)
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP = racine.MEP || {};
  const C = MEP.configurations3G1 = MEP.configurations3G1 || {};
  // Les points s'appellent 1 à 7 dans le programme ; q.n donne les lettres affichées.
  C.lettres = function (alea, nombre) { const n = {}; alea.parmi(nombre, 'ABCDEFGHKLMNPRST'.split('')).forEach(function (l, i) { n[i + 1] = l; }); return n; };
  C.sur = function (a, b, k) { return [a[0] + k * (b[0] - a[0]), a[1] + k * (b[1] - a[1])]; };
  C.croiser = function (a, b, c, d) { // point commun aux droites (ab) et (cd)
    const u = [b[0] - a[0], b[1] - a[1]], v = [d[0] - c[0], d[1] - c[1]];
    return C.sur(a, b, ((c[0] - a[0]) * v[1] - (c[1] - a[1]) * v[0]) / (u[0] * v[1] - u[1] * v[0]));
  };
  C.tourner = function (P, angle) { const c = Math.cos(angle * Math.PI / 180), s = Math.sin(angle * Math.PI / 180), r = {}; Object.keys(P).forEach(function (n) { r[n] = [P[n][0] * c - P[n][1] * s, P[n][0] * s + P[n][1] * c]; }); return r; };
  C.cadrer = function (P, cadre) { const l = Object.keys(P), f = MEP.g3.cadrer(l.map(function (n) { return P[n]; }), cadre || [0, 0, 340, 280]), r = {}; l.forEach(function (n, i) { r[n] = f[i]; }); return r; };
  // Points bien séparés, et loin des traits qui ne passent pas par eux. alignes : ['1452', …], points sur un même trait.
  C.lisible = function (P, traits, alignes) {
    const l = Object.keys(P), G = MEP.g3;
    for (let i = 0; i < l.length; i++) for (let j = 0; j < i; j++) if (G.distance(P[l[i]], P[l[j]]) < 42) return false;
    return traits.every(function (t) {
      const a = P[t[0]], b = P[t[1]], d = G.distance(a, b);
      return l.every(function (n) {
        if (t.indexOf(n) >= 0 || alignes.some(function (x) { return x.indexOf(t[0]) >= 0 && x.indexOf(t[1]) >= 0 && x.indexOf(n) >= 0; })) return true;
        const p = P[n], u = ((p[0] - a[0]) * (b[0] - a[0]) + (p[1] - a[1]) * (b[1] - a[1])) / d, h = Math.abs((b[0] - a[0]) * (p[1] - a[1]) - (b[1] - a[1]) * (p[0] - a[0])) / d;
        return h > 18 || u < -18 || u > d + 18;
      });
    });
  };
  // q.dessin : { segments, droites, droits, marques, cercle: '12' (centre, puis un point du cercle) }
  C.figure = function (q, zone) {
    const T = MEP.t4, D = q.dessin, nom = function (r) { return T.nom(q, r); }, marques = {}, o = { points: T.renommer(q, q.P), segments: D.segments.map(nom), droites: (D.droites || []).map(nom), droits: (D.droits || []).map(nom), depasse: 26, titre: 'Figure de l’énoncé' };
    Object.keys(D.marques || {}).forEach(function (k) { marques[nom(k)] = D.marques[k]; });
    o.marques = marques;
    if (D.cercle) o.cercle = { c: q.P[D.cercle[0]], r: MEP.g3.distance(q.P[D.cercle[0]], q.P[D.cercle[1]]) };
    MEP.preuves4G2.figure(zone, o);
  };
  // Texte dont les points sont écrits #12# (chiffres remplacés par les lettres).
  C.texte = function (q, t) { return t.replace(/#(\d+)#/g, function (x, r) { return MEP.t4.nom(q, r); }); };

  if (typeof module !== 'undefined') module.exports = MEP;
})(typeof window !== 'undefined' ? window : global);
