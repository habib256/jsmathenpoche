/*
 * 4N5figures.js — figures des problèmes du chapitre 4N5
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
// MEP.figures4N5.<nom>(zone, donnees). Les surfaces sont repérées par des hachures et des lettres, jamais par la seule couleur.
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const TRAIT = { fill: 'none', stroke: '#24415c', 'stroke-width': 2.5, 'stroke-linejoin': 'round' };
  let numero = 0;

  const feuille = function (zone, l, h, titre) {
    const s = MEP.svg('svg', { viewBox: '0 0 ' + l + ' ' + h, role: 'img', 'aria-label': titre, style: 'width:100%;max-width:' + 1.4 * l + 'px;max-height:60vh;display:block;margin:0 auto' });
    zone.append(s);
    return s;
  };
  const poly = function (s, points, plus) { return MEP.svg('polygon', Object.assign({ points: points.map(function (p) { return p.join(','); }).join(' ') }, TRAIT, plus || {}), s); };
  const ligne = function (s, a, b, plus) { return MEP.svg('path', Object.assign({ d: 'M' + a.join(' ') + 'L' + b.join(' ') }, TRAIT, plus || {}), s); };
  const POINTILLE = { 'stroke-dasharray': '6 5', 'stroke-width': 1.8 };
  const nom = function (s, x, y, t, taille) { s.append(MEP.formuleSvg(t, { x: x, y: y, taille: taille || 20, ancre: 'milieu' })); };
  const mot = function (s, x, y, t) { MEP.svg('text', { x: x, y: y, 'text-anchor': 'middle', 'font-size': 18, 'font-weight': 'bold', fill: '#24415c', stroke: '#fff', 'stroke-width': 5, 'paint-order': 'stroke' }, s, t); };
  // n petits traits au milieu de [ab]
  const code = function (s, a, b, n) {
    const l = Math.hypot(b[0] - a[0], b[1] - a[1]), u = [(b[0] - a[0]) / l, (b[1] - a[1]) / l], m = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
    for (let i = 0; i < n; i++) { const d = (i - (n - 1) / 2) * 6, c = [m[0] + u[0] * d, m[1] + u[1] * d]; ligne(s, [c[0] - 7 * u[1] - 3 * u[0], c[1] + 7 * u[0] - 3 * u[1]], [c[0] + 7 * u[1] + 3 * u[0], c[1] - 7 * u[0] + 3 * u[1]], { 'stroke-width': 1.8 }); }
  };
  const droit = function (s, p, dx, dy) { MEP.svg('path', Object.assign({}, TRAIT, { d: 'M' + (p[0] + dx) + ' ' + p[1] + 'v' + dy + 'h' + -dx, 'stroke-width': 1.8 }), s); };
  const cote = function (s, a, b) { // double flèche
    const l = Math.hypot(b[0] - a[0], b[1] - a[1]), u = [(b[0] - a[0]) / l, (b[1] - a[1]) / l];
    ligne(s, a, b, { 'stroke-width': 1.5 });
    [[a, 1], [b, -1]].forEach(function (e) { const p = e[0], k = 9 * e[1]; MEP.svg('path', Object.assign({}, TRAIT, { d: 'M' + (p[0] + k * u[0] - 4 * u[1]) + ' ' + (p[1] + k * u[1] + 4 * u[0]) + 'L' + p.join(' ') + 'L' + (p[0] + k * u[0] + 4 * u[1]) + ' ' + (p[1] + k * u[1] - 4 * u[0]), 'stroke-width': 1.5 }), s); });
  };
  // hachures : pente 1 ou −1
  const hachures = function (s, pente, couleur) {
    const id = 'h4N5' + ++numero, d = MEP.svg('defs', {}, s), p = MEP.svg('pattern', { id: id, width: 10, height: 10, patternUnits: 'userSpaceOnUse', patternTransform: 'rotate(' + 45 * pente + ')' }, d);
    MEP.svg('rect', { width: 10, height: 10, fill: couleur, 'fill-opacity': 0.18 }, p);
    MEP.svg('path', { d: 'M0 0V10', stroke: couleur, 'stroke-width': 2, 'stroke-opacity': 0.55 }, p);
    return { fill: 'url(#' + id + ')' };
  };
  const ROUGE = '#b3261e', BLEU = '#1f5fa8';
  const rect = function (x, y, l, h) { return [[x, y], [x + l, y], [x + l, y + h], [x, y + h]]; };

  MEP.figures4N5 = {
    // Problèmes de périmètre ou d'aire (4N5s4ex4) ; o : { n (1 à 10), l (les étiquettes) }
    probleme: function (zone, o) {
      const l = o.l, n = o.n, s = feuille(zone, 340, n === 3 ? 270 : 210, 'Figure du problème : ' + o.titre);
      if (n === 1) { poly(s, [[60, 40], [290, 60], [90, 170]]); nom(s, 185, 40, l[0]); nom(s, 52, 118, l[1]); nom(s, 212, 142, l[2]); }
      if (n === 2) { poly(s, rect(60, 40, 230, 130)); ligne(s, [210, 40], [210, 170], POINTILLE); droit(s, [210, 170], 12, -12); nom(s, 250, 28, l[0]); nom(s, 40, 112, l[1]); nom(s, 135, 28, l[2]); }
      if (n === 3) { poly(s, rect(85, 40, 170, 60)); poly(s, [[85, 100], [255, 100], [170, 247]]); code(s, [85, 100], [255, 100], 1); code(s, [85, 100], [170, 247], 1); code(s, [255, 100], [170, 247], 1); nom(s, 65, 77, l[0]); nom(s, 170, 28, l[1]); }
      if (n === 4) { poly(s, rect(40, 50, 120, 120)); poly(s, [[160, 50], [310, 110], [160, 170]]); [[[40, 50], [160, 50]], [[160, 50], [160, 170]], [[40, 170], [160, 170]], [[40, 50], [40, 170]]].forEach(function (c) { code(s, c[0], c[1], 1); }); code(s, [160, 50], [310, 110], 2); code(s, [160, 170], [310, 110], 2); nom(s, 255, 62, l[0]); nom(s, 100, 36, l[1]); }
      if (n === 5) { const c = rect(20, 60, 90, 90), r = rect(145, 65, 120, 70); poly(s, c); poly(s, r); c.forEach(function (p, i) { code(s, p, c[(i + 1) % 4], 1); }); r.forEach(function (p, i) { code(s, p, r[(i + 1) % 4], i % 2 ? 3 : 2); }); nom(s, 65, 45, l[0]); nom(s, 205, 50, l[1]); nom(s, 306, 106, l[2], 18); mot(s, 65, 178, 'carré'); mot(s, 205, 163, 'rectangle'); }
      if (n === 6) { poly(s, [[60, 160], [290, 160], [150, 40]], hachures(s, 1, BLEU)); ligne(s, [150, 40], [150, 160], POINTILLE); droit(s, [150, 160], 12, -12); cote(s, [60, 176], [290, 176]); nom(s, 175, 200, l[0]); nom(s, 164, 112, l[1]); nom(s, 88, 92, l[2]); nom(s, 236, 92, l[3]); }
      if (n === 7) { poly(s, [[40, 160], [300, 160], [230, 45], [120, 45]], hachures(s, 1, BLEU)); ligne(s, [120, 45], [120, 160], POINTILLE); droit(s, [120, 160], 12, -12); cote(s, [40, 176], [300, 176]); nom(s, 170, 200, l[0]); nom(s, 136, 110, l[1]); nom(s, 175, 34, l[2]); nom(s, 64, 98, l[3]); nom(s, 286, 98, l[4]); }
      if (n === 8) { poly(s, rect(40, 40, 140, 120), hachures(s, 1, ROUGE)); poly(s, [[180, 40], [180, 160], [310, 100]], hachures(s, -1, BLEU)); ligne(s, [180, 100], [310, 100], POINTILLE); droit(s, [180, 100], 12, -12); nom(s, 110, 182, l[0]); nom(s, 24, 106, l[1]); cote(s, [180, 176], [310, 176]); nom(s, 245, 200, l[2]); }
      if (n === 9) { poly(s, rect(50, 45, 130, 75), hachures(s, 1, ROUGE)); poly(s, [[180, 45], [270, 45], [270, 180], [180, 120]], hachures(s, -1, BLEU)); ligne(s, [180, 120], [270, 120], POINTILLE); droit(s, [180, 120], 12, -12); cote(s, [50, 30], [270, 30]); nom(s, 160, 22, l[0]); nom(s, 34, 90, l[1]); nom(s, 226, 112, l[2]); cote(s, [286, 45], [286, 180]); nom(s, 306, 120, l[3]); }
      if (n === 10) { const P = [[90, 40], [50, 140], [165, 175], [290, 75]]; poly(s, rect(50, 40, 240, 135), hachures(s, 1, ROUGE)); poly(s, P, { fill: '#fff' }); poly(s, P, hachures(s, -1, BLEU)); nom(s, 70, 30, l[0]); nom(s, 190, 30, l[1]); nom(s, 34, 96, l[2]); nom(s, 34, 164, l[0]); nom(s, 108, 197, l[3]); nom(s, 306, 64, l[0]); nom(s, 306, 132, l[2]); }
    },
    // Deux figures côte à côte (4N5s6ex1, question 4) : carré de côté c, rectangle L sur l
    carreRectangle: function (zone, o) {
      const s = feuille(zone, 400, 190, 'Un carré de côté ' + o.c + ' et un rectangle de côtés ' + o.L + ' et ' + o.l + '.'), c = rect(20, 45, 110, 110), r = rect(170, 60, 150, 80);
      poly(s, c, hachures(s, 1, ROUGE)); poly(s, r, hachures(s, -1, BLEU));
      c.forEach(function (p, i) { code(s, p, c[(i + 1) % 4], 1); }); r.forEach(function (p, i) { code(s, p, r[(i + 1) % 4], i % 2 ? 3 : 2); });
      nom(s, 75, 32, o.c); nom(s, 245, 47, o.L); nom(s, 364, 106, o.l, 18);
    },
    // Un carré, puis le même agrandi (4N5s6ex1, question 5)
    deuxCarres: function (zone, o) {
      const s = feuille(zone, 400, 210, 'Un carré de côté ' + o.x + ' et un carré dont le côté mesure ' + o.a + ' centimètres de plus.'), c = rect(40, 70, 90, 90), d = rect(210, 40, 150, 150);
      poly(s, c, hachures(s, 1, ROUGE)); poly(s, d, hachures(s, -1, BLEU));
      c.forEach(function (p, i) { code(s, p, c[(i + 1) % 4], 1); }); d.forEach(function (p, i) { code(s, p, d[(i + 1) % 4], 2); });
      nom(s, 85, 57, o.x); nom(s, 285, 27, o.x + '+' + o.a); mot(s, 285, 120, o.b + ' cm² de plus');
    },
    // Triangle ABC, I sur [AB], J sur [AC], (IJ) parallèle à (BC), à l'échelle (calculs pour le dessin seulement) ; o : { p: [A, B, C, I, J], x, a, b, c, d }
    thales: function (zone, o) {
      const s = feuille(zone, 400, 270, 'Triangle ' + o.p.slice(0, 3).join('') + ', ' + o.p[3] + ' est sur [' + o.p[0] + o.p[1] + '] et ' + o.p[4] + ' est sur [' + o.p[0] + o.p[2] + '].');
      const k = o.b / o.a, AB = o.x * k, AC = o.c * k, u = (AB * AB + o.b * o.b - AC * AC) / (2 * o.b), h = Math.sqrt(AB * AB - u * u), g = Math.min(0, u), l = Math.max(o.b, u) - g, z = Math.min(280 / l, 200 / h), X = 200 - z * l / 2 - z * g;
      const B = [X, 235], C = [X + z * o.b, 235], A = [X + z * u, 235 - z * h], sur = function (P) { return [A[0] + (P[0] - A[0]) / k, A[1] + (P[1] - A[1]) / k]; }, I = sur(B), J = sur(C);
      const mi = function (P, Q, dx, dy) { return [(P[0] + Q[0]) / 2 + dx, (P[1] + Q[1]) / 2 + dy]; }, ecrit = function (P, t) { nom(s, P[0], P[1], t, 19); };
      poly(s, [A, B, C]); ligne(s, I, J);
      mot(s, A[0], A[1] - 8, o.p[0]); mot(s, B[0] - 12, B[1] + 20, o.p[1]); mot(s, C[0] + 12, C[1] + 20, o.p[2]); mot(s, I[0] - 16, I[1] + 2, o.p[3]); mot(s, J[0] + 16, J[1] + 2, o.p[4]);
      ecrit(mi(A, I, -18, 2), 'x'); ecrit(mi(I, B, -20, 6), String(o.d)); ecrit(mi(A, J, 20, 2), String(o.c)); ecrit(mi(I, J, 0, 20), String(o.a)); ecrit(mi(B, C, 0, 24), String(o.b));
      const v = [C[0] - A[0], C[1] - A[1]], L = Math.hypot(v[0], v[1]), w = [-v[1] / L * -48, v[0] / L * -48], P = [A[0] + w[0], A[1] + w[1]], Q = [C[0] + w[0], C[1] + w[1]];
      cote(s, P, Q); ecrit(mi(P, Q, 14, -2), 'y');
    }
  };

  if (typeof module !== 'undefined') module.exports = MEP;
})(typeof window !== 'undefined' ? window : global);
