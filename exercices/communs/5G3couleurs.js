/*
 * exercices/communs/5G3couleurs.js — coder et colorier les côtés, les diagonales et les angles d’un parallélogramme
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP = racine.MEP || {};
  // À charger avec zones et 6G3figures. Une figure : { p: [A, B, C, D], o: centre }, dans une feuille de 720 sur 420.
  const C = MEP.couleurs5 = {};
  C.modules = ['figures', 'zones', 'exercices/communs/6G3figures', 'exercices/communs/5G3couleurs'];
  C.COTES = ['AB', 'BC', 'CD', 'DA'];
  C.DEMIS = function (c) { return ['A', 'B', 'C', 'D'].map(function (n) { return c + n; }); }; // OA, OB, OC, OD
  const arrondi = function (p) { return [Math.round(p[0] * 10) / 10, Math.round(p[1] * 10) / 10]; };
  const finir = function (p) { p = p.map(arrondi); return { p: p, o: arrondi(MEP.g3.milieu(p[0], p[2])) }; };
  const dedans = function (p, mx, my) { return p.every(function (s) { return s[0] >= mx && s[0] <= 720 - mx && s[1] >= my && s[1] <= 420 - my; }); };
  const D = function (a, b) { return MEP.g3.distance(a, b); };

  // Parallélogramme ni rectangle, ni losange : cela se voit.
  C.parallelogramme = function (alea) {
    for (;;) {
      const a = [alea.entier(80, 260), alea.entier(60, 130)], b = [alea.entier(430, 610), alea.entier(60, 130)], d = [alea.entier(80, 260), alea.entier(290, 360)];
      const p = [a, b, [b[0] + d[0] - a[0], b[1] + d[1] - a[1]], d];
      if (dedans(p, 60, 45) && Math.abs(D(a, b) - D(a, d)) > 50 && Math.abs(D(a, p[2]) - D(b, d)) > 70 && Math.min(D(a, p[2]), D(b, d)) > 260) return finir(p);
    }
  };
  // Rectangle, losange ou carré un peu tourné ; marge : place gardée autour.
  C.particulier = function (alea, genre, marge) {
    for (;;) {
      const a = genre === 'carre' ? alea.entier(105, 130) : alea.entier(150, 230), b = genre === 'carre' ? a : alea.entier(90, 130), t = alea.signe() * alea.entier(5, 25) * Math.PI / 180;
      if (genre === 'losange' && a - b < 50 || genre === 'rectangle' && a - b < 45) continue;
      const l = genre === 'losange' ? [[-a, 0], [0, -b], [a, 0], [0, b]] : [[-a, -b], [a, -b], [a, b], [-a, b]];
      const p = l.map(function (s) { return [360 + s[0] * Math.cos(t) - s[1] * Math.sin(t), 210 + s[0] * Math.sin(t) + s[1] * Math.cos(t)]; });
      if (dedans(p, marge, marge)) return finir(p);
    }
  };
  C.points = function (f, centre) { const P = {}; 'ABCD'.split('').forEach(function (n, i) { P[n] = f.p[i]; }); if (centre) P[centre] = f.o; return P; };
  // Lettre du centre : dans le secteur le plus large entre les traits qui partent de lui.
  C.lettreCentre = function (o, vers) {
    const d = vers.map(function (p) { return (Math.atan2(p[1] - o[1], p[0] - o[0]) * 180 / Math.PI + 360) % 360; }).sort(function (x, y) { return x - y; });
    let m = 0, large = 0;
    d.forEach(function (x, i) { const e = i + 1 < d.length ? d[i + 1] - x : d[0] + 360 - x; if (e > large + 1) { large = e; m = x + e / 2; } });
    const r = Math.min(60, Math.max(24, 16 / Math.sin(Math.min(large, 180) * Math.PI / 360)));
    return [Math.cos(m * Math.PI / 180) * r, Math.sin(m * Math.PI / 180) * r];
  };
  // Zones : côtés, demi-diagonales, angles.
  C.zones = function (P, noms) {
    return noms.map(function (n) { return { id: n, forme: ['segment', P[n[0]], P[n[1]]], etiquette: 'segment [' + n + ']' }; });
  };
  C.angles = function (P) {
    return 'ABCD'.split('').map(function (n, i) { return { id: n, forme: ['angle', P['DABC'[i]], P[n], P['BCDA'[i]]], etiquette: 'angle ' + 'DABC'[i] + n + 'BCDA'[i], rayon: 62 }; });
  };
  // Couleurs lues : 'AB:1 CD:2' donne { AB: '1', CD: '2' }.
  C.lire = function (r) { const c = {}; (r.zones || '').split(' ').forEach(function (m) { const t = m.split(':'); if (t[1]) c[t[0]] = t[1]; }); return c; };
  // c : { élément: couleur ou symbole } ; bons : les quatre éléments à marquer, dans l'ordre du contour ; autres : à laisser ;
  // une : les quatre pareils ; sinon, deux paires d'éléments opposés, de couleurs différentes.
  C.juger = function (c, bons, autres, une) {
    const l = bons.map(function (n) { return c[n] || ''; }), mis = l.filter(Boolean), dehors = autres.some(function (n) { return c[n]; });
    if (!mis.length && !dehors) return 'vide';
    if (dehors) return 'ailleurs';
    if (mis.length < 4) {
      const seul = mis.every(function (v) { return v === mis[0]; });
      const pair = (!l[0] || !l[2] || l[0] === l[2]) && (!l[1] || !l[3] || l[1] === l[3]) && !((l[0] || l[2]) && (l[0] || l[2]) === (l[1] || l[3]));
      return (une ? seul : pair) ? 'incomplet' : 'faux';
    }
    const paires = l[0] === l[2] && l[1] === l[3], quatre = paires && l[0] === l[1];
    if (quatre) return une ? 'juste' : 'memes';
    return paires ? (une ? 'precis' : 'juste') : 'opposes';
  };
  C.ecrire = function (noms, couleurs) { return { zones: noms.map(function (n, i) { return n + ':' + couleurs[i]; }).join(' ') }; };
  C.exemples = function (bons, autres, une) { // un cas par code
    const e = function (v) { return C.ecrire(bons, v); };
    return [[e(une ? [1, 2, 1, 2] : [1, 1, 1, 1]), une ? 'precis' : 'memes'], [e([1, 1, 2, 2]), 'opposes'], [C.ecrire(bons.slice(0, 3), une ? [1, 1, 1] : [1, 2, 1]), 'incomplet'],
      [C.ecrire(bons.slice(0, 3), [1, 2, 2]), 'faux'], [C.ecrire(autres.slice(0, 2), [1, 1]), 'ailleurs']];
  };

  if (typeof module !== 'undefined') module.exports = MEP;
})(typeof window !== 'undefined' ? window : global);
