/*
 * 3N5s3figures.js — figures des problèmes (3N5s3ex5 et 3N5s3ex6)
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
// MEP.figures3N5(zone, { genre, points, l }) : l, les étiquettes ; points, les noms des sommets. Deux surfaces : hachures différentes.
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const TRAIT = { fill: 'none', stroke: '#24415c', 'stroke-width': 2.5, 'stroke-linejoin': 'round' };
  let numero = 0;
  const poly = function (s, points, plus) { return MEP.svg('polygon', Object.assign({ points: points.map(function (p) { return p.join(','); }).join(' ') }, TRAIT, plus || {}), s); };
  const ligne = function (s, a, b, plus) { MEP.svg('path', Object.assign({ d: 'M' + a.join(' ') + 'L' + b.join(' ') }, TRAIT, plus || {}), s); };
  const nom = function (s, x, y, t) { s.append(MEP.formuleSvg(t, { x: x, y: y, taille: 20, ancre: 'milieu' })); };
  const code = function (s, a, b, n) { // n petits traits au milieu de [ab]
    const l = Math.hypot(b[0] - a[0], b[1] - a[1]), u = [(b[0] - a[0]) / l, (b[1] - a[1]) / l];
    for (let i = 0; i < n; i++) { const d = (i - (n - 1) / 2) * 6, c = [(a[0] + b[0]) / 2 + u[0] * d, (a[1] + b[1]) / 2 + u[1] * d]; ligne(s, [c[0] - 7 * u[1], c[1] + 7 * u[0]], [c[0] + 7 * u[1], c[1] - 7 * u[0]], { 'stroke-width': 1.8 }); }
  };
  const droit = function (s, p, dx, dy) { MEP.svg('path', Object.assign({}, TRAIT, { d: 'M' + (p[0] + dx) + ' ' + p[1] + 'v' + dy + 'h' + -dx, 'stroke-width': 1.6 }), s); };
  const cote = function (s, a, b) { // double flèche
    const l = Math.hypot(b[0] - a[0], b[1] - a[1]), u = [(b[0] - a[0]) / l, (b[1] - a[1]) / l];
    ligne(s, a, b, { 'stroke-width': 1.4 });
    [[a, 9], [b, -9]].forEach(function (e) { const p = e[0], k = e[1]; ligne(s, [p[0] + k * u[0] - 4 * u[1], p[1] + k * u[1] + 4 * u[0]], p, { 'stroke-width': 1.4 }); ligne(s, [p[0] + k * u[0] + 4 * u[1], p[1] + k * u[1] - 4 * u[0]], p, { 'stroke-width': 1.4 }); });
  };
  const hachures = function (s, pente, couleur) {
    const id = 'h3N5' + ++numero, d = MEP.svg('defs', {}, s), p = MEP.svg('pattern', { id: id, width: 12, height: 12, patternUnits: 'userSpaceOnUse', patternTransform: 'rotate(' + 45 * pente + ')' }, d);
    MEP.svg('path', { d: 'M0 0V12', stroke: couleur, 'stroke-width': 2, 'stroke-opacity': 0.5 }, p);
    return { fill: 'url(#' + id + ')' };
  };
  const BLEU = '#1f5fa8', ROUGE = '#b3261e';
  const GENRES = {
    // Rectangle (l[0] sur x) et triangle équilatéral de côté x, accolés par le côté x.
    rectangle: { h: 250, titre: 'Rectangle et triangle équilatéral ayant un côté commun', dessin: function (s, l) {
      const A = [120, 25], B = [120, 195], C = [190, 195], D = [190, 25], E = [337, 110];
      poly(s, [A, B, C, D]); poly(s, [D, C, E]);
      code(s, A, B, 1); code(s, D, C, 1); code(s, D, E, 1); code(s, C, E, 1); code(s, A, D, 2); code(s, B, C, 2); droit(s, B, 11, -11); droit(s, A, 11, 11); droit(s, C, -11, -11);
      cote(s, [98, 25], [98, 195]); nom(s, 78, 117, l[1]); cote(s, [120, 212], [190, 212]); nom(s, 155, 238, l[0]);
    } },
    // Rectangle P1P2P5P6 et trapèze P2P3P4P5 : l = [AC, x, AF, DF]
    trapeze: { h: 270, titre: 'Rectangle et trapèze rectangle ayant un côté commun', dessin: function (s, l, P) {
      const A = [80, 60], F = [80, 190], B = [130, 60], E = [130, 190], C = [225, 60], D = [265, 190];
      poly(s, [A, B, E, F], hachures(s, 1, BLEU)); poly(s, [B, C, D, E], hachures(s, -1, ROUGE)); droit(s, A, 11, 11); droit(s, F, 11, -11); droit(s, B, 11, 11); droit(s, E, 11, -11);
      [[A, -12, -8], [B, 0, -10], [C, 12, -6], [D, 15, 8], [E, 12, 22], [F, -14, 10]].forEach(function (p, i) { MEP.lettre(p[0][0] + p[1], p[0][1] + p[2], P[i], s); });
      cote(s, [80, 28], [225, 28]); nom(s, 152, 21, l[0]); cote(s, [50, 60], [50, 190]); nom(s, 28, 132, l[2]);
      cote(s, [80, 212], [130, 212]); nom(s, 105, 234, l[1]); cote(s, [80, 244], [265, 244]); nom(s, 172, 266, l[3]);
    } },
    // Carré de côté x et triangle isocèle construit sur un côté du carré.
    carre: { h: 300, titre: 'Carré et triangle isocèle ayant un côté commun', dessin: function (s, l) {
      const A = [130, 20], B = [270, 20], C = [270, 160], D = [130, 160], E = [200, 280];
      poly(s, [A, B, C, D]); poly(s, [D, C, E]);
      [[A, B], [B, C], [C, D], [D, A]].forEach(function (c) { code(s, c[0], c[1], 1); }); code(s, D, E, 2); code(s, C, E, 2); [[A, 1, 1], [B, -1, 1], [C, -1, -1], [D, 1, -1]].forEach(function (c) { droit(s, c[0], 11 * c[1], 11 * c[2]); });
      cote(s, [108, 20], [108, 160]); nom(s, 88, 96, l[0]); cote(s, [289, 171], [219, 291]); nom(s, 278, 246, l[1]);
    } },
    // Trapèzes P1P2P5P6 (au-dessus) et P1P2P3P4 (au-dessous) : l = [AD, x, AF, BE, x + 2]
    trapezes: { h: 330, titre: 'Deux trapèzes rectangles ayant un côté commun', dessin: function (s, l, P) {
      const A = [130, 170], B = [210, 170], C = [250, 250], D = [130, 250], E = [210, 25], F = [130, 72];
      poly(s, [A, B, E, F], hachures(s, 1, BLEU)); poly(s, [A, B, C, D], hachures(s, -1, ROUGE)); droit(s, A, 11, -11); droit(s, B, -11, -11); droit(s, A, 11, 11); droit(s, D, 11, -11);
      [[A, -13, 0], [B, 14, 8], [C, 14, 2], [D, -13, 8], [E, 12, -6], [F, -12, -8]].forEach(function (p, i) { MEP.lettre(p[0][0] + p[1], p[0][1] + p[2], P[i], s); });
      cote(s, [100, 72], [100, 170]); nom(s, 74, 128, l[2]); cote(s, [100, 170], [100, 250]); nom(s, 74, 217, l[0]); cote(s, [240, 25], [240, 170]); nom(s, 264, 104, l[3]);
      cote(s, [130, 274], [250, 274]); nom(s, 190, 298, l[4]); nom(s, 170, 152, l[1]);
    } }
  };
  MEP.figures3N5 = function (zone, o) {
    const g = GENRES[o.genre], s = MEP.svg('svg', { viewBox: '0 0 380 ' + g.h, role: 'img', 'aria-label': g.titre, 'class': 'figure', style: 'width:100%;max-width:460px;max-height:60vh;display:block;margin:0 auto' });
    zone.append(s);
    g.dessin(s, o.l, o.points);
  };
  if (typeof module !== 'undefined') module.exports = MEP;
})(typeof window !== 'undefined' ? window : global);
