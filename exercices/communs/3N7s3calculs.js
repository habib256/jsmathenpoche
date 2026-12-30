/*
 * 3N7s3calculs.js — aires en fonction de x, tableaux de valeurs, antécédents par le calcul (3N7 séries 3 et 4)
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
// Se sert de 3N7s1fonctions.js (MEP.fonctions3N7). Situations : { t: genre, p: noms des points, k: réglages du dessin en centièmes, longueurs entières }.
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const F = function () { return MEP.fonctions3N7; };
  const h = function (b, a, c) { return MEP.html(b, a, c); };
  const TRAIT = { fill: 'none', stroke: '#24415c', 'stroke-width': 2.5, 'stroke-linejoin': 'round' };
  let numero = 0;

  /* ---------- Dessin ---------- */
  const poly = function (s, points, plus) { MEP.svg('polygon', Object.assign({}, TRAIT, { points: points.map(function (p) { return p.join(','); }).join(' ') }, plus), s); };
  const trait = function (s, a, b, plus) { MEP.svg('path', Object.assign({}, TRAIT, { d: 'M' + a.join(' ') + 'L' + b.join(' ') }, plus), s); };
  const tirets = { 'stroke-dasharray': '7 6', 'stroke-width': 1.8 };
  const lettre = function (s, p, dx, dy, nom) { MEP.lettre(p[0] + dx, p[1] + dy, nom, s); };
  const sur = function (a, b, k) { return [a[0] + k * (b[0] - a[0]), a[1] + k * (b[1] - a[1])]; };
  const droit = function (s, p, dx, dy) { MEP.svg('path', Object.assign({}, TRAIT, { d: 'M' + (p[0] + dx) + ' ' + p[1] + 'v' + dy + 'h' + -dx, 'stroke-width': 1.6 }), s); };
  const cote = function (s, a, b, x, y, texte) { // double flèche, et sa longueur écrite en (x ; y)
    const l = Math.hypot(b[0] - a[0], b[1] - a[1]), u = [(b[0] - a[0]) / l, (b[1] - a[1]) / l], fin = { 'stroke-width': 1.4 };
    trait(s, a, b, fin);
    [[a, 8], [b, -8]].forEach(function (e) { [-4, 4].forEach(function (c) { trait(s, [e[0][0] + e[1] * u[0] - c * u[1], e[0][1] + e[1] * u[1] + c * u[0]], e[0], fin); }); });
    s.append(MEP.formuleSvg(texte || 'x', { x: x, y: y, taille: 22, ancre: 'milieu' }));
  };
  const code = function (s, a, b) { // deux petits traits au milieu de [ab]
    const l = Math.hypot(b[0] - a[0], b[1] - a[1]), u = [(b[0] - a[0]) / l, (b[1] - a[1]) / l];
    [-3, 3].forEach(function (d) { const c = [(a[0] + b[0]) / 2 + u[0] * d, (a[1] + b[1]) / 2 + u[1] * d]; trait(s, [c[0] - 7 * u[1], c[1] + 7 * u[0]], [c[0] + 7 * u[1], c[1] - 7 * u[0]], { 'stroke-width': 1.8 }); });
  };
  const hachures = function (s) {
    const id = 'h3N7' + ++numero, p = MEP.svg('pattern', { id: id, width: 10, height: 10, patternUnits: 'userSpaceOnUse', patternTransform: 'rotate(45)' }, MEP.svg('defs', {}, s));
    MEP.svg('path', { d: 'M0 0V10', stroke: '#1f5fa8', 'stroke-width': 2, 'stroke-opacity': .5 }, p);
    return { fill: 'url(#' + id + ')', stroke: 'none' };
  };

  // Chaque genre : tirer(alea), enonce(q), attendu(q) (écriture en ligne), lignes(q) (calcul, sans le résultat), hauteur, dessin(s, q)
  const CM = 'Les longueurs sont en cm.', LIBRE = 'Les longueurs sont en cm. Les dimensions ne sont pas respectées sur la figure.';
  const lettres = function (alea, n, m) { return alea.parmi(n, 'ABCDEFG'.split('')).concat(alea.parmi(m || 0, 'MNPQ'.split(''))); };
  const m = function (t) { return '$' + t + '$'; };
  const dec = function (n, d) { return MEP.decimal(1000 * n / d, 3).texte(); }; // quotient décimal exact
  const G = {
    /* Série 3, exercice 1 */
    hauteur: { note: CM, hauteur: 345, tirer: function (alea) { const b = alea.entier(5, 10); return { p: alea.parmi(3, 'ABCDEFG'.split('')).concat('H', alea.un(['M', 'N'])), b: b, h: alea.entier(2, b - 2), deux: alea.entier(0, 1), k: [alea.entier(48, 70), alea.entier(35, 65)] }; },
      enonce: function (q) { const p = q.p; return ['On considère le triangle ' + m(p[0] + p[1] + p[2]) + ' et ' + m(p[3]) + ', le pied de la hauteur issue de ' + m(p[0]) + '. Le point ' + m(p[4]) + ' est un point de ' + m('[' + p[1] + p[2] + ']') + '.',
        'On donne ' + m(p[0] + p[3] + ' = ' + q.h) + ', ' + m(p[1] + p[2] + ' = ' + q.b) + ' et on pose ' + m(p[1] + p[4] + ' = x') + '.', 'On note $f(x)$ l’aire, en cm², du triangle ' + m(p[0] + p[4] + p[q.deux ? 2 : 1]) + '. Exprime $f(x)$ en fonction de $x$.']; },
      attendu: function (q) { return q.deux ? '(' + q.b + '−x)×' + q.h + '/2' : 'x×' + q.h + '/2'; },
      lignes: function (q) { const p = q.p; return ['(' + (q.deux ? p[4] + p[2] : p[1] + p[4]) + '×' + p[0] + p[3] + ')/2', q.deux ? '((' + q.b + '−x)×' + q.h + ')/2' : '(x×' + q.h + ')/2']; },
      dessin: function (s, q) {
        const y = 270, B = [35, y], C = [335, y], H = sur(B, C, q.k[0] / 100), M = sur(B, H, q.k[1] / 100), A = [H[0], y - 300 * q.h / q.b];
        poly(s, [A, M, q.deux ? C : B], hachures(s)); poly(s, [A, B, C]); trait(s, A, H, tirets); trait(s, A, M); droit(s, H, 10, -10);
        lettre(s, A, 0, -14, q.p[0]); [[B, 1], [C, 2], [H, 3], [M, 4]].forEach(function (e) { lettre(s, e[0], 0, 16, q.p[e[1]]); }); cote(s, [B[0], 304], [M[0], 304], (B[0] + M[0]) / 2, 330);
      } },
    trapeze: { note: CM, hauteur: function (q) { return 100 + 300 * q.c / q.l; }, tirer: function (alea) { const l = alea.entier(5, 20); return { p: lettres(alea, 5), l: l, c: alea.entier(2, l - 4), v: alea.entier(1, 3), k: [alea.entier(30, 70)] }; },
      enonce: function (q) { const p = q.p; return ['On considère cette figure : ' + m(p[3] + p[4] + ' = ' + q.l) + ' et ' + m(p[0] + p[3] + ' = ' + q.c) + '.', 'Le point ' + m(p[2]) + ' varie sur ' + m('[' + p[3] + p[4] + ']') + ' et on note ' + m(p[2] + p[4] + ' = x') + '.',
        'On note $f(x)$ ' + ['l’aire, en cm², de ' + m(p[0] + p[1] + p[2] + p[3]), 'l’aire, en cm², de ' + m(p[1] + p[2] + p[4]), 'le périmètre, en cm, de ' + m(p[0] + p[1] + p[2] + p[3])][q.v - 1] + '. Exprime $f(x)$ en fonction de $x$.']; },
      attendu: function (q) { return ['', q.c + '×(' + q.l + '−x)', q.c + '×x/2', '2×(' + q.c + '+' + q.l + '−x)'][q.v]; },
      lignes: function (q) { const p = q.p; return [[], [p[0] + p[3] + '×' + p[3] + p[2], q.c + '×(' + q.l + '−x)'], ['(' + p[1] + p[2] + '×' + p[2] + p[4] + ')/2', '(' + q.c + '×x)/2'], ['2×(' + p[0] + p[3] + '+' + p[3] + p[2] + ')', '2×(' + q.c + '+' + q.l + '−x)']][q.v]; },
      dessin: function (s, q) {
        const v = 300 * q.c / q.l, y = 32 + v, D = [30, y], E = [330, y], C = sur(D, E, q.k[0] / 100), A = [30, 32], B = [C[0], 32];
        poly(s, q.v === 2 ? [B, C, E] : [A, B, C, D], hachures(s)); poly(s, [A, B, C, D]); poly(s, [B, C, E]); droit(s, A, 9, 9); droit(s, D, 9, -9); droit(s, B, -9, 9); droit(s, C, -9, -9);
        lettre(s, A, -6, -14, q.p[0]); lettre(s, B, 6, -14, q.p[1]); lettre(s, C, 0, 16, q.p[2]); lettre(s, D, 0, 16, q.p[3]); lettre(s, E, 0, 16, q.p[4]); cote(s, [C[0], y + 33], [E[0], y + 33], (C[0] + E[0]) / 2, y + 58);
      } },
    cuve: { hauteur: 290, nom: 'V', tirer: function (alea) { return { c: alea.entier(12, 26), k: [alea.entier(40, 70)] }; },
      enonce: function (q) { return ['Une cuve a la forme d’un cube dont l’arête mesure ' + q.c + ' cm.', 'On désigne par $x$ la hauteur, en cm, du liquide dans la cuve et par $V(x)$ le volume, en cm³, du liquide correspondant. Exprime $V(x)$ en fonction de $x$.']; },
      attendu: function (q) { return q.c + '×' + q.c + '×x'; }, lignes: function (q) { return [q.c + '×' + q.c + '×x']; },
      dessin: function (s, q) {
        const c = 160, X = 75, Y = 265, d = [80, -45], l = c * q.k[0] / 100, P = function (x, y, z) { return [X + x * c + z * d[0], Y - y + z * d[1]]; }, H = hachures(s);
        poly(s, [P(0, 0, 0), P(1, 0, 0), P(1, 0, 1), P(1, l, 1), P(0, l, 1), P(0, l, 0)], { fill: '#cfe3f7', stroke: 'none' }); poly(s, [P(0, l, 0), P(1, l, 0), P(1, l, 1), P(0, l, 1)], H);
        [[P(0, 0, 0), P(0, 0, 1)], [P(0, 0, 1), P(1, 0, 1)], [P(0, 0, 1), P(0, c, 1)], [P(0, l, 1), P(1, l, 1)], [P(0, l, 0), P(0, l, 1)]].forEach(function (e) { trait(s, e[0], e[1], tirets); });
        poly(s, [P(0, 0, 0), P(1, 0, 0), P(1, c, 0), P(0, c, 0)]); poly(s, [P(1, 0, 0), P(1, 0, 1), P(1, c, 1), P(1, c, 0)]); poly(s, [P(0, c, 0), P(1, c, 0), P(1, c, 1), P(0, c, 1)]);
        trait(s, P(0, l, 0), P(1, l, 0)); trait(s, P(1, l, 0), P(1, l, 1)); cote(s, [X - 18, Y], [X - 18, Y - l], X - 38, Y - l / 2 + 7);
      } },
    ote: { note: CM, hauteur: 205, nom: 'A', tirer: function (alea) { return { p: lettres(alea, 3), c: alea.entier(1, 10), k: [alea.entier(45, 60)] }; },
      enonce: function (q) { const p = q.p; return [m(p[0] + p[1] + p[2]) + ' est un triangle rectangle en ' + m(p[0]) + ' tel que ' + m(p[0] + p[2] + ' = 2' + p[0] + p[1]) + '. On pose ' + m(p[0] + p[1] + ' = x') + '.', 'On construit un carré de côté ' + q.c + ' à l’intérieur de ce triangle, comme l’indique la figure. Le nombre $x$ est assez grand pour que ce carré tienne dans le triangle.', 'On note $A(x)$ l’aire, en cm², de la partie hachurée. Exprime $A(x)$ en fonction de $x$.']; },
      attendu: function (q) { return 'x×2x/2−' + q.c * q.c; }, lignes: function (q) { const p = q.p; return ['(' + p[0] + p[1] + '×' + p[0] + p[2] + ')/2−' + q.c + '×' + q.c, '(x×2x)/2−' + q.c * q.c]; },
      dessin: function (s, q) {
        const A = [65, 175], B = [65, 35], C = [345, 175], c = 140 * q.k[0] / 100, K = [65, 175 - c], L = [65 + c, 175 - c], N = [65 + c, 175];
        poly(s, [K, B, C, N, L], hachures(s)); poly(s, [A, B, C]); poly(s, [K, L, N, A]); droit(s, A, 10, -10); droit(s, K, 10, 10); droit(s, L, -10, 10); droit(s, N, -10, -10);
        lettre(s, A, -8, 16, q.p[0]); lettre(s, B, 0, -14, q.p[1]); lettre(s, C, 0, 16, q.p[2]); cote(s, [44, 175], [44, 35], 24, 112);
      } },
    rectangle: { note: CM, hauteur: function (q) { return 100 + 290 * q.c / q.l; }, tirer: function (alea) { const l = alea.entier(5, 15); return { p: lettres(alea, 4).concat(alea.un(['M', 'N'])), l: l, c: alea.entier(3, l - 2), k: [alea.entier(30, 70)] }; },
      enonce: function (q) { const p = q.p; return ['Dans le rectangle ' + m(p.slice(0, 4).join('')) + ', un point ' + m(p[4]) + ' se déplace sur le segment ' + m('[' + p[0] + p[1] + ']') + '.', 'On donne ' + m(p[0] + p[1] + ' = ' + q.l) + ', ' + m(p[0] + p[3] + ' = ' + q.c) + ' et on note ' + m(p[0] + p[4] + ' = x') + '.', 'On note $f(x)$ l’aire, en cm², du trapèze ' + m(p[4] + p[1] + p[2] + p[3]) + '. Exprime $f(x)$ en fonction de $x$.']; },
      attendu: function (q) { return '(' + q.l + '−x+' + q.l + ')×' + q.c + '/2'; }, lignes: function (q) { const p = q.p; return ['((' + p[4] + p[1] + '+' + p[3] + p[2] + ')×' + p[1] + p[2] + ')/2', '((' + q.l + '−x+' + q.l + ')×' + q.c + ')/2']; },
      dessin: function (s, q) {
        const v = 290 * q.c / q.l, y = 32 + v, A = [35, y], B = [325, y], C = [325, 32], D = [35, 32], M = sur(A, B, q.k[0] / 100);
        poly(s, [M, B, C, D], hachures(s)); poly(s, [A, B, C, D]); trait(s, D, M); [[A, 9, -9], [B, -9, -9], [C, -9, 9], [D, 9, 9]].forEach(function (e) { droit(s, e[0], e[1], e[2]); });
        [[A, 16], [B, 16], [C, -14], [D, -14], [M, 16]].forEach(function (e, i) { lettre(s, e[0], 0, e[1], q.p[i]); }); cote(s, [A[0], y + 33], [M[0], y + 33], (A[0] + M[0]) / 2, y + 58);
      } },
    fahrenheit: { nom: 'F', tirer: function () { return {}; }, enonce: function () { return ['Pour passer des degrés Celsius aux degrés Fahrenheit, on multiplie par 9, puis on divise par 5 et enfin on ajoute 32.', 'Exprime la température $F(x)$, en degrés Fahrenheit, en fonction de la température $x$, en degrés Celsius.']; },
      attendu: function () { return '9×x/5+32'; }, lignes: function () { return ['(9×x)/5+32']; } },
    carres: { note: LIBRE, hauteur: 300, nom: 'A', tirer: function (alea) { const g = alea.entier(5, 20); return { p: alea.parmi(10, 'ABCDEFGHIJKL'.split('')), g: g, c: alea.entier(1, g - 2), k: [alea.entier(42, 56), alea.entier(48, 58)] }; },
      enonce: function (q) { const p = q.p; return [m(p.slice(0, 4).join('')) + ' est un carré de côté ' + q.g + '. À l’intérieur de ce carré, on construit deux autres carrés, comme l’indique la figure.', 'On a ' + m(p[0] + p[6] + ' = ' + q.c) + ' et on pose ' + m(p[6] + p[9] + ' = x') + '.', 'On note $A(x)$ l’aire, en cm², de la partie hachurée. Exprime $A(x)$ en fonction de $x$.']; },
      attendu: function (q) { return q.g * q.g + '−' + q.c * q.c + '−x²'; }, lignes: function (q) { const p = q.p; return [p[0] + p[1] + '²−' + p[0] + p[6] + '²−' + p[6] + p[9] + '²', q.g + '²−' + q.c + '²−x²']; },
      dessin: function (s, q) {
        const g = 235, c = g * q.k[0] / 100, x = (g - c) * q.k[1] / 100, R = 285, y = 270, P = [[R, y], [R - g, y], [R - g, y - g], [R, y - g], [R - c, y], [R - c, y - c], [R, y - c], [R - x, y - c], [R - x, y - c - x], [R, y - c - x]];
        poly(s, [3, 2, 1, 4, 5, 7, 8, 9].map(function (i) { return P[i]; }), hachures(s)); poly(s, P.slice(0, 4)); poly(s, [P[0], P[4], P[5], P[6]]); poly(s, [P[6], P[7], P[8], P[9]]);
        [[0, -9, -9], [4, 9, -9], [5, 9, 9], [6, -9, 9], [6, -9, -9], [7, 9, -9], [8, 9, 9], [9, -9, 9]].forEach(function (e) { droit(s, P[e[0]], e[1], e[2]); });
        [[0, 16], [0, 16], [0, -14], [0, -14], [0, 16], [-14, 0], [14, 6], [-2, 16], [-13, -6], [14, -4]].forEach(function (e, i) { lettre(s, P[i], e[0], e[1], q.p[i]); }); cote(s, [R + 32, y - c], [R + 32, y - c - x], R + 48, y - c - x / 2 + 7);
      } },
    pyramide: { hauteur: 285, nom: 'V', tirer: function (alea) { const v = alea.entier(1, 2); return { v: v, c: 3 * (v === 1 ? alea.entier(2, 10) : alea.entier(1, 8)), k: [alea.entier(0, 40)] }; },
      enonce: function (q) { return ['Le solide représenté est une pyramide régulière à base carrée.', q.v === 1 ? 'Le côté de la base mesure ' + q.c + ' cm et on note $x$ la hauteur, en cm, de cette pyramide.' : 'La hauteur de cette pyramide mesure ' + q.c + ' cm et on note $x$ la longueur, en cm, du côté de la base.', 'On note $V(x)$ le volume, en cm³, de la pyramide. Exprime $V(x)$ en fonction de $x$.']; },
      attendu: function (q) { return q.v === 1 ? q.c + '×' + q.c + '×x/3' : 'x×x×' + q.c + '/3'; }, lignes: function (q) { return ['("aire de la base"×"hauteur")/3', q.v === 1 ? '(' + q.c + '²×x)/3' : '(x²×' + q.c + ')/3']; },
      dessin: function (s, q) {
        const A = [50, 240], B = [220, 240], C = [285, 200], D = [115, 200], O = [167.5, 220], S = [167.5, 25 + q.k[0]];
        [[A, D], [D, C], [S, D], [S, O], [A, C], [B, D]].forEach(function (e, i) { trait(s, e[0], e[1], i < 4 ? tirets : { 'stroke-dasharray': '2 5', 'stroke-width': 1.4 }); });
        poly(s, [A, B, S]); poly(s, [B, C, S]); trait(s, [167.5, 209], [176, 214], { 'stroke-width': 1.6 }); trait(s, [176, 214], [176, 225], { 'stroke-width': 1.6 });
        if (q.v === 1) cote(s, [310, 220], [310, S[1]], 330, (220 + S[1]) / 2 + 7); else cote(s, [50, 256], [220, 256], 135, 280);
      } },

    /* Série 4, exercice 1 */
    inscrit: { note: CM, hauteur: 285, nom: 'A', tirer: function (alea) { return { p: lettres(alea, 4, 4), a: alea.entier(8, 24), k: [alea.entier(26, 40)] }; },
      enonce: function (q) { const p = q.p; return [m(p.slice(0, 4).join('')) + ' est un carré de côté ' + q.a + '.', m(p[4]) + ', ' + m(p[5]) + ', ' + m(p[6]) + ' et ' + m(p[7]) + ' sont des points des segments ' + m('[' + p[0] + p[1] + ']') + ', ' + m('[' + p[1] + p[2] + ']') + ', ' + m('[' + p[2] + p[3] + ']') + ' et ' + m('[' + p[3] + p[0] + ']') + ', tels que :', m(p[0] + p[4] + ' = ' + p[1] + p[5] + ' = ' + p[2] + p[6] + ' = ' + p[3] + p[7]) + '.',
        'Exprime l’aire $A(x)$, en cm², du quadrilatère ' + m(p.slice(4).join('')) + ' en fonction de la longueur $x$ du segment ' + m('[' + p[0] + p[4] + ']') + '. ($x$ est donc un nombre positif inférieur à ' + q.a + '.)']; },
      attendu: function (q) { return q.a * q.a + '−4×(x×(' + q.a + '−x)/2)'; }, lignes: function (q) { const p = q.p; return ['"Aire(' + p.slice(0, 4).join('') + ')"−4×"Aire(' + p[0] + p[4] + p[7] + ')"', q.a + '²−4×(x×(' + q.a + '−x))/2', q.a * q.a + '−2x(' + q.a + '−x)']; },
      dessin: function (s, q) {
        const c = 200, x = c * q.k[0] / 100, A = [80, 60], B = [280, 60], C = [280, 260], D = [80, 260], P = [A, B, C, D, [80 + x, 60], [280, 60 + x], [280 - x, 260], [80, 260 - x]];
        poly(s, P.slice(4), hachures(s)); poly(s, P.slice(0, 4)); poly(s, P.slice(4)); [0, 1, 2, 3].forEach(function (i) { code(s, P[i], P[i + 4]); }); [[A, 9, 9], [B, -9, 9], [C, -9, -9], [D, 9, -9]].forEach(function (e) { droit(s, e[0], e[1], e[2]); });
        [[-13, -6], [13, -6], [13, 8], [-13, 8], [0, -14], [16, 0], [0, 16], [-16, 0]].forEach(function (e, i) { lettre(s, P[i], e[0], e[1], q.p[i]); }); cote(s, [80, 30], [80 + x, 30], 80 + x / 2, 22);
      } },
    parallele: { note: LIBRE, hauteur: 296, nom: 'A', tirer: function (alea) { return Object.assign({ p: lettres(alea, 3, 2), k: [alea.entier(50, 65), alea.entier(0, 30)] }, F().jusqua(function () { return { a: alea.entier(3, 24), b: alea.entier(3, 24) }; }, function (v) { return v.a < v.b && !(5 * v.a % v.b); })); },
      enonce: function (q) { const p = q.p; return [m(p[0] + p[1] + p[2]) + ' est un triangle rectangle en ' + m(p[0]) + ', tel que ' + m(p[0] + p[1] + ' = ' + q.a) + ' et ' + m(p[0] + p[2] + ' = ' + q.b) + '.', 'À tout point ' + m(p[3]) + ' du segment ' + m('[' + p[0] + p[2] + ']') + ' distinct de ses extrémités, on associe le point ' + m(p[4]) + ' du segment ' + m('[' + p[1] + p[2] + ']') + ' tel que les droites ' + m('(' + p[3] + p[4] + ')') + ' et ' + m('(' + p[1] + p[0] + ')') + ' sont parallèles.',
        'Exprime l’aire $A(x)$, en cm², du triangle ' + m(p[1] + p[3] + p[4]) + ' en fonction de la longueur $x$ du segment ' + m('[' + p[0] + p[3] + ']') + '. ($x$ est donc un nombre positif inférieur à ' + q.b + '.)']; },
      attendu: function (q) { return q.a + 'x/2−' + q.a + 'x²/' + 2 * q.b; },
      avant: function (q) { const p = q.p; return ['Les droites ' + m('(' + p[3] + p[4] + ')') + ' et ' + m('(' + p[0] + p[1] + ')') + ' sont parallèles. D’après le théorème de Thalès dans le triangle ' + m(p.slice(0, 3).join('')) + ' :', MEP.formule(p[3] + p[4] + '/' + p[0] + p[1] + ' = ' + p[2] + p[3] + '/' + p[2] + p[0], null, { bloc: true }), 'donc ' + m(p[3] + p[4] + ' = ' + q.a + '×(' + q.b + '−x)/' + q.b + ' = ' + dec(q.a, q.b) + '(' + q.b + '−x)') + '.']; },
      lignes: function (q) { const p = q.p; return ['"Aire(' + p.slice(0, 3).join('') + ')"−"Aire(' + p[0] + p[1] + p[3] + ')"−"Aire(' + p[2] + p[4] + p[3] + ')"', dec(q.a * q.b, 2) + '−' + (q.a === 2 ? '' : dec(q.a, 2)) + 'x−' + dec(q.a, 2 * q.b) + '(' + q.b + '−x)²']; },
      dessin: function (s, q) {
        const A = [40, 230], B = [40, 80 - q.k[1]], C = [330, 230], M = sur(A, C, q.k[0] / 100), N = sur(B, C, q.k[0] / 100);
        poly(s, [B, M, N], hachures(s)); poly(s, [A, B, C]); trait(s, M, N); trait(s, M, B); droit(s, A, 10, -10); droit(s, M, 10, -10);
        lettre(s, A, 0, 16, q.p[0]); lettre(s, B, 0, -14, q.p[1]); lettre(s, C, 0, 16, q.p[2]); lettre(s, M, 0, 16, q.p[3]); lettre(s, N, 8, -14, q.p[4]); cote(s, [40, 264], [M[0], 264], (40 + M[0]) / 2, 289);
      } },
    interieur: { note: LIBRE, hauteur: 260, nom: 'A', tirer: function (alea) { return Object.assign({ p: lettres(alea, 3, 3), k: [alea.entier(40, 55), alea.entier(0, 30)] }, F().jusqua(function () { return { a: alea.entier(3, 24), b: alea.entier(3, 24) }; }, function (v) { return v.a < v.b && !(100 * v.b % v.a); })); },
      enonce: function (q) { const p = q.p; return [m(p[0] + p[1] + p[2]) + ' est un triangle rectangle en ' + m(p[0]) + ', tel que ' + m(p[0] + p[1] + ' = ' + q.a) + ' et ' + m(p[0] + p[2] + ' = ' + q.b) + '.', 'À tout point ' + m(p[3]) + ' du segment ' + m('[' + p[0] + p[1] + ']') + ' distinct de ses extrémités, on associe le point ' + m(p[4]) + ' du segment ' + m('[' + p[1] + p[2] + ']') + ' et le point ' + m(p[5]) + ' du segment ' + m('[' + p[0] + p[2] + ']') + ' tels que ' + m(p[0] + p.slice(3).join('')) + ' est un rectangle.',
        'Exprime l’aire $A(x)$, en cm², de ce rectangle en fonction de la longueur $x$ du segment ' + m('[' + p[0] + p[3] + ']') + '. ($x$ est donc un nombre positif inférieur à ' + q.a + '.)']; },
      attendu: function (q) { return q.b + 'x−' + q.b + 'x²/' + q.a; },
      avant: function (q) { const p = q.p; return [m(p[0] + p.slice(3).join('')) + ' est un rectangle, donc ' + m(p[0] + p[5] + ' = ' + p[3] + p[4]) + ' et les droites ' + m('(' + p[3] + p[4] + ')') + ' et ' + m('(' + p[0] + p[2] + ')') + ' sont parallèles. D’après le théorème de Thalès dans le triangle ' + m(p.slice(0, 3).join('')) + ' :', MEP.formule(p[3] + p[4] + '/' + p[0] + p[2] + ' = ' + p[1] + p[3] + '/' + p[1] + p[0], null, { bloc: true }), 'donc ' + m(p[3] + p[4] + ' = ' + q.b + '×(' + q.a + '−x)/' + q.a + ' = ' + dec(q.b, q.a) + '(' + q.a + '−x)') + '.']; },
      lignes: function (q) { const p = q.p; return [p[0] + p[3] + '×' + p[0] + p[5], 'x×' + dec(q.b, q.a) + '(' + q.a + '−x)']; },
      dessin: function (s, q) {
        const A = [70, 230], B = [70, 65 - q.k[1]], C = [335, 230], k = q.k[0] / 100, M = sur(A, B, k), N = sur(C, B, k), P = sur(C, A, k);
        poly(s, [A, M, N, P], hachures(s)); poly(s, [A, B, C]); poly(s, [A, M, N, P]); droit(s, A, 10, -10); droit(s, M, 10, 10); droit(s, N, -10, 10); droit(s, P, -10, -10);
        lettre(s, A, 0, 16, q.p[0]); lettre(s, B, 0, -14, q.p[1]); lettre(s, C, 0, 16, q.p[2]); lettre(s, M, -14, -8, q.p[3]); lettre(s, N, 14, -8, q.p[4]); lettre(s, P, 0, 16, q.p[5]); cote(s, [44, 230], [44, M[1]], 24, (230 + M[1]) / 2 + 7);
      } },
    accoles: { hauteur: 301, nom: 'A', tirer: function (alea) { return { p: lettres(alea, 4, 3), a: alea.entier(8, 24), k: [alea.entier(30, 40)] }; },
      enonce: function (q) { const p = q.p; return [m(p[4]) + ' est un point, distinct des extrémités, du segment ' + m('[' + p[1] + p[2] + ']') + ' de longueur ' + q.a + ' cm.', 'On pose ' + m(p[1] + p[4] + ' = x') + ' et on construit deux carrés accolés, ' + m(p[1] + p[4] + p[5] + p[0]) + ' et ' + m(p[4] + p[2] + p[3] + p[6]) + ', comme le montre la figure.',
        'Exprime en fonction de $x$ l’aire $A(x)$, en cm², du polygone ' + m(p[0] + p[5] + p[6] + p[3] + p[2] + p[1]) + '. ($x$ est donc un nombre positif inférieur à ' + q.a + '.)']; },
      attendu: function (q) { return 'x²+(' + q.a + '−x)²'; }, lignes: function (q) { const p = q.p; return [p[1] + p[4] + '²+' + p[4] + p[2] + '²', 'x²+(' + q.a + '−x)²']; },
      dessin: function (s, q) {
        const l = 290, x = l * q.k[0] / 100, y = 235, B = [35, y], C = [325, y], M = [35 + x, y], A = [35, y - x], N = [35 + x, y - x], D = [325, y - l + x], P = [35 + x, y - l + x];
        poly(s, [A, N, P, D, C, B], hachures(s)); poly(s, [A, B, M, N]); poly(s, [P, D, C, M]); [[B, 9, -9], [A, 9, 9], [N, -9, 9], [M, -9, -9], [M, 9, -9], [P, 9, 9], [D, -9, 9], [C, -9, -9]].forEach(function (e) { droit(s, e[0], e[1], e[2]); });
        [[A, -10, -12], [B, 0, 16], [C, 0, 16], [D, 6, -14], [M, 0, 16], [N, -13, -10], [P, -4, -14]].forEach(function (e, i) { lettre(s, e[0], e[1], e[2], q.p[i]); }); cote(s, [35, 269], [35 + x, 269], 35 + x / 2, 294);
      } },
    baignade: { hauteur: 260, nom: 'A', tirer: function (alea) { return { p: lettres(alea, 4), a: 100 + 2 * alea.entier(0, 99), k: [alea.entier(110, 140), alea.entier(180, 210)] }; },
      enonce: function (q) { const p = q.p; return ['Un maître-nageur dispose d’une corde de ' + q.a + ' m de longueur pour délimiter un rectangle de baignade surveillée le long de la plage : la corde forme les trois côtés ' + m('[' + p[3] + p[0] + ']') + ', ' + m('[' + p[0] + p[1] + ']') + ' et ' + m('[' + p[1] + p[2] + ']') + '.', 'On désigne par $x$ la distance, en m, qui sépare les bouées ' + m(p[0]) + ' et ' + m(p[1]) + ' de la plage.',
        'Exprime en fonction de $x$ l’aire $A(x)$, en m², du rectangle ' + m(p.join('')) + ' ainsi formé. ($x$ est donc un nombre positif inférieur à ' + q.a / 2 + '.)']; },
      attendu: function (q) { return 'x×(' + q.a + '−2x)'; }, lignes: function (q) { const p = q.p; return [p[0] + p[3] + '×' + p[0] + p[1], 'x×(' + q.a + '−2x)']; },
      dessin: function (s, q) {
        const y = 195, A = [80, y - q.k[0]], B = [80 + q.k[1], y - q.k[0]], C = [80 + q.k[1], y], D = [80, y];
        MEP.svg('path', { d: 'M10 ' + y + 'H350Q300 235 200 240Q100 250 10 ' + y + 'Z', fill: '#f4e3b2', stroke: '#8a6d1f', 'stroke-width': 1.5 }, s); poly(s, [A, B, C, D], hachures(s));
        trait(s, D, A); trait(s, A, B); trait(s, B, C); [[A, 9, 9], [B, -9, 9], [C, -9, -9], [D, 9, -9]].forEach(function (e) { droit(s, e[0], e[1], e[2]); });
        [A, B].forEach(function (p) { MEP.svg('circle', { cx: p[0], cy: p[1], r: 6, fill: '#c8500a', stroke: '#24415c', 'stroke-width': 1.5 }, s); });
        MEP.svg('text', { x: 175, y: 226, 'text-anchor': 'middle', 'font-size': 18, fill: '#4a3a0c' }, s, 'plage'); [[A, -15, -14], [B, 15, -14], [C, 12, 16], [D, -10, 16]].forEach(function (e, i) { lettre(s, e[0], e[1], e[2], q.p[i]); }); cote(s, [56, y], [56, A[1]], 36, (y + A[1]) / 2 + 7);
      } }
  };
  const MAL = { vide: 'Il faut saisir une réponse !', ecriture: 'Ton expression est mal écrite !', parenthese: 'Il manque une parenthèse !', signes: 'Il y a deux signes à la suite : il manque des parenthèses !', lettres: 'La seule lettre permise est x !' };
  // Écriture en ligne d'un polynôme, sans espace
  const serre = function (P) { return F().ecrirePoly(P).replace(/\s/g, ''); };
  const par = function (t) { return t[0] === '−' ? '(' + t + ')' : t; };

  const C = MEP.calculs3N7 = {
    MAL: MAL, serre: serre, par: par,

    /* ---------- Exprimer f(x) (s3ex1, s4ex1) ---------- */
    tirer: function (t, alea) { return Object.assign({ t: t }, G[t].tirer(alea)); },
    nom: function (q) { return G[q.t].nom || 'f'; },
    enonce: function (q, champ) { return F().blocs(G[q.t].enonce(q).concat(h('p', {}, [MEP.formule(C.nom(q) + '(x) = '), champ('reponse')])), champ); },
    attendu: function (q) { return G[q.t].attendu(q); },
    verifier: function (q, r) { return MEP.comparerExpressions(r, C.attendu(q), { lettres: ['x'] }).code; },
    solution: function (q) { return MEP.developper(C.attendu(q)); },
    expliquer: function (q) {
      const g = G[q.t], n = C.nom(q) + '(x)', l = g.lignes(q).concat(C.solution(q)).filter(function (t, i, a) { return !i || t !== a[i - 1]; });
      return F().blocs((g.avant ? g.avant(q) : []).concat(MEP.lignesFormules(l.map(function (t, i) { return [i ? '' : n, t]; }))));
    },
    exemples: function (q) { const s = C.solution(q); return [[s + '+1', 'faux'], ['(' + s + ')×2', 'faux'], ['3x+', 'ecriture']]; },
    figure: function (q, zone) {
      const g = G[q.t];
      if (!g.dessin) { zone.hidden = true; return; }
      const haut = Math.ceil(typeof g.hauteur === 'function' ? g.hauteur(q) : g.hauteur), s = MEP.svg('svg', { viewBox: '0 0 365 ' + haut, role: 'img', 'aria-label': 'Figure de l’énoncé', style: 'display:block;width:100%;max-width:' + Math.min(520, Math.round(480 * 365 / haut)) + 'px;margin:0 auto' });
      zone.append(s);
      g.dessin(s, q);
      if (g.note) zone.append(h('p', { style: 'text-align:center' }, g.note));
    },
    SAISIE: { type: 'expressions', lettres: ['x'], avec: [',', '/', '³'], max: 22 },

    /* ---------- Tableau de valeurs (s3ex5 à s3ex7) : q.P (polynôme) ou q.a et q.b ((x + a)/(x + b)) ; q.x, abscisses en demi-unités ; q.i, rang de la case ---------- */
    tableau: {
      image: function (q, i) { const n = q.x[i]; return q.P ? F().image(q.P, 5 * n, 1) : MEP.arrondiReel('(' + par(String(n + 2 * q.a).replace('-', '−')) + ')/(' + par(String(n + 2 * q.b).replace('-', '−')) + ')', 2); },
      js: function (q) { return q.P ? F().js(q.P) : function (x) { return (x + q.a) / (x + q.b); }; },
      abscisse: function (q, i) { return F().ecrit(5 * q.x[i], 1); },
      verifier: function (q, r) {
        const l = F().lire(r), v = C.tableau.image(q, q.i);
        if (l.code) return l.code;
        return l.valeur.egale(v) ? 'juste' : !q.P && F().proche(l.valeur, v, '0,01', false) ? 'arrondi' : 'faux';
      },
      consigne: function (q, champ) {
        const l = [0, 5].map(function (d) {
          const rangs = [0, 1, 2, 3, 4].map(function (i) { return i + d; });
          return h('div', { style: 'overflow-x:auto;margin:10px 0' }, [MEP.tableauDonnees([[MEP.formule('x')].concat(rangs.map(function (i) { return C.tableau.abscisse(q, i); })), [MEP.formule(q.f + '(x)')].concat(rangs.map(function (i) { return i < q.i ? C.tableau.image(q, i).texte() : i === q.i ? champ('reponse') : ''; }))])]);
        });
        return F().blocs([q.P ? '$x$ désigne un nombre quelconque.' : '$x$ désigne un nombre quelconque différent de ' + F().ecrit(-q.b, 0) + '.', 'La fonction $' + q.f + '$ est définie par :', MEP.formule(q.f + '(x) = ' + q.formule, null, { bloc: true }), q.P ? 'Complète le tableau de valeurs.' : 'Complète le tableau de valeurs, arrondies au centième.'].concat(l), champ);
      },
      figure: function (q, zone) {
        const f = C.tableau.js(q), point = function (i) { return ['point', q.x[i] / 2, f(q.x[i] / 2), '', { style: 1 }]; }, faits = [];
        for (let i = 0; i < q.i; i++) faits.push(point(i));
        const d = MEP.dessinerRepere(zone, { x: Object.assign({ pas: 1, nom: 'x' }, q.cadre.x), y: Object.assign({ nom: 'y' }, q.cadre.y), titre: 'Points de la courbe représentative de ' + q.f, objets: faits });
        return { bloquer: function () { d.ajouter((q.i === 9 ? [['courbe', f, 'C_' + q.f, q.P ? { style: 2, de: q.cadre.x.min, a: q.cadre.x.max } : { style: 2, coupure: -q.b }]] : []).concat([point(q.i)])); } };
      },
      saisie: function () { return { type: 'champs', touches: MEP.touchesReel(',−'), max: 7 }; }
    },

    /* ---------- Antécédents par le calcul (s3ex3, s3ex4) ---------- */
    // Trois sortes d'équation f(x) = d : affine, « bx » en facteur (d = c), carré seul. q = { a, b, c, d, sorte }
    relatif: function (alea, a, b) { return alea.signe() * alea.entier(a, b); },
    affine: function (alea) { const a = C.relatif(alea, 2, 13), b = C.relatif(alea, 2, 13), x = C.relatif(alea, 2, 13); return { sorte: 'affine', a: a, b: b, d: a * x + b, c: [b, a] }; },
    facteur: function (alea) { return F().jusqua(function () { const a = C.relatif(alea, 2, 13), b = C.relatif(alea, 2, 13), d = C.relatif(alea, 2, 53); return 100 * b % a ? null : { sorte: 'facteur', a: a, b: b, d: d, c: [d, b, a] }; }); },
    carre: function (alea) {
      return F().jusqua(function () {
        const a = C.relatif(alea, 2, 13), b = C.relatif(alea, 2, 23), d = C.relatif(alea, 2, 63), k = 100 * (d - b) / a, r = Math.round(Math.sqrt(Math.max(0, k)));
        return 100 * (d - b) % a || k <= 0 || r * r !== k ? null : { sorte: 'carre', a: a, b: b, d: d, r: r, c: [b, 0, a] };
      });
    },
    formule: function (q) { return F().ecrirePoly({ c: q.c, d: 0 }); },
    antecedents: function (q) { // écritures françaises, la première est 0 s'il y en a deux avec un facteur x
      const E = F().ecrit;
      return q.sorte === 'affine' ? [E((q.d - q.b) / q.a, 0)] : q.sorte === 'facteur' ? ['0', E(-100 * q.b / q.a, 2)] : q.sorte === 'carre' ? [E(q.r, 1), E(-q.r, 1)] : [E(-100 * q.b / q.a, 2)];
    },
    resoudre: function (q) {
      const E = F().ecrit, f = C.formule(q), d = E(q.d, 0), s = C.antecedents(q), diviser = function (n, a) { return E(n, 0) + ' ÷ ' + par(E(a, 0)); }, P = function (c) { return F().ecrirePoly({ c: c, d: 0 }); };
      const eq = [f + ' = ' + d];
      let fin;
      if (q.sorte === 'affine') { eq.push(P([0, q.a]) + ' = ' + E(q.d - q.b, 0)); fin = 'L’antécédent de ' + d + ' est ' + m(diviser(q.d - q.b, q.a) + ' = ' + s[0]) + '.'; }
      if (q.sorte === 'facteur') { eq.push(P([0, q.b, q.a]) + ' = 0', 'x(' + P([q.b, q.a]) + ') = 0'); fin = 'Les antécédents de ' + d + ' sont 0 et ' + m(diviser(-q.b, q.a) + ' = ' + s[1]) + '.'; }
      if (q.sorte === 'carre') { eq.push(P([q.b - q.d, 0, q.a]) + ' = 0', 'x² = ' + E(q.r * q.r, 2)); fin = 'Les antécédents de ' + d + ' sont ' + s[0] + ' et ' + s[1] + '.'; }
      if (q.sorte === 'double') { eq.push(P([q.b * q.b, 2 * q.a * q.b, q.a * q.a]) + ' = 0', '(' + P([q.b, q.a]) + ')² = 0'); fin = 'L’antécédent de ' + d + ' est ' + m(diviser(-q.b, q.a) + ' = ' + s[0]) + '.'; }
      return [MEP.lignesFormules(eq.map(function (t) { return ['', t]; })), fin];
    }
  };
})(typeof window !== 'undefined' ? window : global);
