/*
 * 5N5s5ex1.js — « Variation en géométrie »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const T = function (n) { return MEP.nb(n).texte(); };
  const blocs = function (l) { return l.map(function (t) { return MEP.html('span', { style: 'display:block;margin-top:4px' }, t); }); };
  const PI = Math.PI;
  const long = function (nom, a, b) { return { nom: nom, valeur: function (g) { return g.distance(a, b); }, unite: 'cm' }; };
  const entre = function (a, b, min, max) { return function (g) { const d = g.distance(a, b); return d > 30 * min - .1 && d < 30 * max + .1; }; }; // en cm
  const angle = function (g) { const o = g.point('O'), b = g.point('B'), a = Math.atan2(o[1] - b[1], b[0] - o[0]) * 180 / PI; return a < -1e-9 ? a + 360 : a; }; // de 0 à 360°, de A vers B, sens direct
  const dehors = function (g, a, b) { const x = g.point('H')[0]; return x < g.point(a)[0] - 1 || x > g.point(b)[0] + 1; }; // pied de la hauteur en dehors de la base
  // Sur une demi-droite dont le second point est à 300 unités : positions de 1, 2… cm
  const surDemi = function (l) { return function () { return l.map(function (n) { return n / 10; }); }; };

  // Secteur : l'arc et l'angle, dessinés de A vers B
  const secteur = function (r, plein) {
    return function (g, zone) {
      const a = angle(g), arc = function (k) { const x = 360 + k * Math.cos(a * PI / 180), y = 210 - k * Math.sin(a * PI / 180); return (360 + k) + ' 210A' + k + ' ' + k + ' 0 ' + (a > 180 ? 1 : 0) + ' 0 ' + x + ' ' + y; };
      if (plein) MEP.svg('path', { 'class': 'fd-poly', d: 'M360 210L' + arc(30 * r) + 'Z' }, zone);
      else MEP.svg('path', { d: 'M' + arc(30 * r), style: 'fill:none;stroke:#1f4e79;stroke-width:6' }, zone);
      MEP.svg('path', { d: 'M' + arc(26), style: 'fill:none;stroke:#333;stroke-width:2' }, zone);
    };
  };
  const cercle = function (q, plein) {
    return { objets: { O: ['point', 360, 210, { lettre: [-16, 18] }], A: ['point', 360 + 30 * q.r, 210, { lettre: [18, 16] }], c: ['cercle', 'O', 'A', { style: 'fin' }], B: ['sur', 'c', 360 - q.a], u: ['segment', 'O', 'A'], v: ['segment', 'O', 'B'], k: ['cote', 'O', 'A'] },
      pas: 1, dessin: secteur(q.r, plein), accepte: function (g) { const a = angle(g); return a > 4.9 && a < 355.1; }, x: { max: 360, pas: 30, ecrire: 60 },
      mesures: [{ nom: 'angle', valeur: angle, unite: '°' }, plein ? { nom: 'aire', valeur: function (g) { return PI * 900 * q.r * q.r * Math.round(angle(g)) / 360; }, unite: 'cm²', arrondi: 2 } : { nom: 'arc', valeur: function (g) { return 60 * PI * q.r * Math.round(angle(g)) / 360; }, unite: 'cm', arrondi: 2 }] };
  };
  const degres = function () { return [30, 90, 150, 240].map(function (a) { return 360 - a; }); };
  const tirerSecteur = function (alea) { return { r: alea.entier(3, 5), a: 5 * alea.entier(4, 16) }; };

  // Cylindre de rayon r et de hauteur h (en cm), base de centre (360 ; 360)
  const cylindre = function (r, h, zone) {
    const x = 30 * r, y = x / 4, haut = 360 - 30 * h, trait = 'fill:none;stroke:#333;stroke-width:2.5';
    MEP.svg('path', { 'class': 'fd-poly', d: 'M' + (360 - x) + ' 360V' + haut + 'A' + x + ' ' + y + ' 0 0 1 ' + (360 + x) + ' ' + haut + 'V360A' + x + ' ' + y + ' 0 0 1 ' + (360 - x) + ' 360Z' }, zone);
    MEP.svg('path', { d: 'M' + (360 - x) + ' ' + haut + 'A' + x + ' ' + y + ' 0 0 0 ' + (360 + x) + ' ' + haut, style: trait }, zone);
    MEP.svg('path', { d: 'M' + (360 - x) + ' 360A' + x + ' ' + y + ' 0 0 1 ' + (360 + x) + ' 360', style: trait + ';stroke-dasharray:8 6' }, zone);
  };

  // axes : titres des deux grandeurs ; positions : place du point mobile pour chaque relevé de la correction ; courbe : f(x) ; fin : dernière abscisse tracée
  const SITUATIONS = {
    triangle: { mobile: 'C', titre: 'Triangle CEF', axes: ['Hauteur (cm)', 'Aire (cm²)'],
      tirer: function (alea) { const b = alea.entier(4, 12), x = alea.entier(0, 8); return { b: b, x: 60 + 15 * x, c: 60 + 15 * x + 30 * alea.entier(1, b - 1), h: alea.entier(4, 9) }; }, // h : demi-centimètres
      figure: function (q) {
        return { objets: { E: ['point', q.x, 390, { lettre: [-14, 14] }], F: ['point', q.x + 30 * q.b, 390, { lettre: [14, 14] }], C: ['point', q.c, 390 - 15 * q.h], H: ['projete', 'C', 'EF', { cache: true }], t: ['polygone', 'E', 'F', 'C'], p: ['segment', 'E', 'H', { style: 'tirets', si: function (g) { return dehors(g, 'E', 'F'); } }], h: ['segment', 'C', 'H', { style: 'tirets' }], d: ['angle', 'C', 'H', 'F', { droit: true }], k: ['cote', 'E', 'F'] },
          accepte: function (g) { const h = g.distance('C', 'EF') / 30; return g.point('C')[1] < 380 && h > .49 && h < 11.51 && h * q.b < 100.01; }, x: { max: 12, pas: 1 }, y: [50, 5],
          mesures: [{ nom: 'hauteur', valeur: function (g) { return g.distance('C', 'EF'); }, unite: 'cm' }, { nom: 'aire', calcul: function (v) { return v.hauteur.fois(q.b).fois(MEP.decimal(5, 1)); }, unite: 'cm²', arrondi: 2 }] };
      },
      positions: function (q) { return [1, 3, 5, 7].map(function (h) { return [q.c, 390 - 30 * h]; }); }, courbe: function (q) { return function (x) { return q.b * x / 2; }; }, fin: function (q) { return Math.min(12, 100 / q.b); },
      enonce: function (q) { return 'Le côté [EF] du triangle CEF mesure ' + q.b + ' cm. On fait varier la hauteur issue de C.'; }, question: 'L’aire du triangle est-elle proportionnelle à cette hauteur ?',
      dire: function (q) { return 'Aire = hauteur × ' + q.b + ' ÷ 2 : on passe de la hauteur à l’aire en multipliant toujours par ' + T(MEP.decimal(5 * q.b, 1)) + '.'; } },
    perimetre: { mobile: 'B', titre: 'Carré ABCD', axes: ['Côté (cm)', 'Périmètre (cm)'], tirer: function (alea) { return { c: alea.entier(4, 16) }; },
      figure: function (q) { return Object.assign(carre(q, 11.5), { y: [50, 5], mesures: [long('côté', 'A', 'B'), { nom: 'périmètre', calcul: function (v) { return v['côté'].fois(4); }, unite: 'cm' }] }); },
      positions: surDemi([1, 3, 6, 9]), courbe: function () { return function (x) { return 4 * x; }; }, fin: function () { return 12; },
      enonce: function () { return 'On fait varier la longueur du côté du carré ABCD.'; }, question: 'Le périmètre du carré est-il proportionnel à la longueur de son côté ?', dire: function () { return 'Périmètre = côté × 4 : on passe du côté au périmètre en multipliant toujours par 4.'; } },
    carre: { mobile: 'B', carre: true, titre: 'Carré ABCD', axes: ['Côté (cm)', 'Aire (cm²)'], tirer: function (alea) { return { c: alea.entier(4, 14) }; },
      figure: function (q) { return Object.assign(carre(q, 10), { y: [100, 10], mesures: [long('côté', 'A', 'B'), { nom: 'aire', calcul: function (v) { return v['côté'].fois(v['côté']); }, unite: 'cm²', arrondi: 2 }] }); },
      positions: surDemi([2, 4, 6, 9]), courbe: function () { return function (x) { return x * x; }; }, fin: function () { return 10; },
      enonce: function () { return 'On fait varier la longueur du côté du carré ABCD.'; }, question: 'L’aire du carré est-elle proportionnelle à la longueur de son côté ?', dire: function () { return 'Par exemple, l’aire est de 4 cm² pour un côté de 2 cm et de 16 cm² pour un côté de 4 cm. Le côté est 2 fois plus grand, mais l’aire est 4 fois plus grande.'; } },
    base: { mobile: 'E', titre: 'Triangle DEF', axes: ['Base DE (cm)', 'Aire (cm²)'], tirer: function (alea) { const b = alea.entier(4, 8); return { b: b, h: alea.entier(4, 8), f: 60 + 15 * alea.entier(3, 2 * b - 1) }; },
      figure: function (q) {
        return { objets: { D: ['point', 60, 390, { lettre: [-14, 14] }], X: ['point', 360, 390, { cache: true }], s: ['demi-droite', 'D', 'X', { cache: true }], E: ['sur', 's', q.b / 10, { lettre: [14, 16] }], F: ['point', q.f, 390 - 30 * q.h], H: ['projete', 'F', 's', { cache: true }], t: ['polygone', 'D', 'E', 'F'], p: ['segment', 'E', 'H', { style: 'tirets', si: function (g) { return dehors(g, 'D', 'E'); } }], h: ['segment', 'F', 'H', { style: 'tirets' }], a: ['angle', 'F', 'H', 'D', { droit: true }], k: ['cote', 'F', 'H'] },
          accepte: function (g) { const b = g.distance('D', 'E') / 30; return b > .49 && b < 12.01 && b * q.h < 100.01; }, x: { max: 12, pas: 1 }, y: [50, 5],
          mesures: [long('base', 'D', 'E'), { nom: 'aire', calcul: function (v) { return v.base.fois(q.h).fois(MEP.decimal(5, 1)); }, unite: 'cm²', arrondi: 2 }] };
      },
      positions: surDemi([2, 5, 8, 11]), courbe: function (q) { return function (x) { return q.h * x / 2; }; }, fin: function (q) { return Math.min(12, 100 / q.h); },
      enonce: function (q) { return 'Dans le triangle DEF, la hauteur issue de F mesure ' + q.h + ' cm. On fait varier la base [DE].'; }, question: 'L’aire du triangle est-elle proportionnelle à la longueur DE ?',
      dire: function (q) { return 'Aire = DE × ' + q.h + ' ÷ 2 : on passe de la longueur DE à l’aire en multipliant toujours par ' + T(MEP.decimal(5 * q.h, 1)) + '.'; } },
    rectangle: { mobile: 'F', titre: 'Rectangle EFGH', axes: ['Longueur EF (cm)', 'Aire (cm²)'], tirer: function (alea) { return { l: alea.entier(4, 12), k: alea.entier(6, 15) }; }, // demi-centimètres
      figure: function (q) {
        return { objets: { E: ['point', 90, 390, { lettre: [-14, 14] }], X: ['point', 390, 390, { cache: true }], s: ['demi-droite', 'E', 'X', { cache: true }], F: ['sur', 's', q.l / 20, { lettre: [14, 16] }], H: ['point', 90, 390 - 15 * q.k], G: ['image', 'F', 'translation', 'E', 'H'], r: ['polygone', 'E', 'F', 'G', 'H'], k: ['cote', 'H', 'E'] },
          accepte: entre('E', 'F', .5, 12), x: { max: 12, pas: 1 }, y: q.k > 8 ? [100, 10] : [50, 5], mesures: [long('EF', 'E', 'F'), { nom: 'aire', calcul: function (v) { return v.EF.fois(MEP.decimal(5 * q.k, 1)); }, unite: 'cm²', arrondi: 2 }] };
      },
      positions: surDemi([2, 5, 8, 11]), courbe: function (q) { return function (x) { return q.k * x / 2; }; }, fin: function () { return 12; },
      enonce: function (q) { return 'Dans le rectangle EFGH, la longueur EH est de ' + T(MEP.decimal(5 * q.k, 1)) + ' cm. On fait varier la longueur EF.'; }, question: 'L’aire du rectangle est-elle proportionnelle à la longueur EF ?',
      dire: function (q) { const k = T(MEP.decimal(5 * q.k, 1)); return 'Aire = EF × ' + k + ' : on passe de la longueur EF à l’aire en multipliant toujours par ' + k + '.'; } },
    cercle: { mobile: 'A', arrondi: true, titre: 'Cercle de centre O', axes: ['Rayon OA (cm)', 'Périmètre (cm)'], tirer: function (alea) { return { r: alea.entier(2, 7) }; },
      figure: function (q) { return Object.assign(rayon(q, 6.5), { y: [45, 5], mesures: [long('rayon', 'O', 'A'), { nom: 'périmètre', valeur: function (g) { return 2 * PI * g.distance('O', 'A'); }, unite: 'cm', arrondi: 2 }] }); },
      positions: surDemi([1, 2, 4, 6]), courbe: function () { return function (x) { return 2 * PI * x; }; }, fin: function () { return 7; },
      enonce: function () { return 'On fait varier le rayon OA du cercle de centre O.'; }, question: 'Le périmètre du cercle est-il proportionnel à son rayon ?', dire: function () { return 'Périmètre = rayon × 2 × π : on passe du rayon au périmètre en multipliant toujours par 2 × π.'; } },
    disque: { mobile: 'A', carre: true, arrondi: true, titre: 'Disque de centre O', axes: ['Rayon OA (cm)', 'Aire (cm²)'], tirer: function (alea) { return { r: alea.entier(2, 7) }; },
      figure: function (q) { return Object.assign(rayon(q, 5.5, true), { y: [100, 10], mesures: [long('rayon', 'O', 'A'), { nom: 'aire', valeur: function (g) { return PI * g.distance('O', 'A') * g.distance('O', 'A'); }, unite: 'cm²', arrondi: 2 }] }); },
      positions: surDemi([1, 2, 4, 5]), courbe: function () { return function (x) { return PI * x * x; }; }, fin: function () { return 5.6; },
      enonce: function () { return 'On fait varier le rayon OA du disque de centre O.'; }, question: 'L’aire du disque est-elle proportionnelle à son rayon ?', dire: function () { return 'Par exemple, l’aire est d’environ 12,57 cm² pour un rayon de 2 cm et d’environ 50,27 cm² pour un rayon de 4 cm. Le rayon est 2 fois plus grand, mais l’aire est 4 fois plus grande.'; } },
    arc: { mobile: 'B', arrondi: true, titre: 'Arc de cercle AB', axes: ['Angle AOB (°)', 'Longueur de l’arc (cm)'], tirer: tirerSecteur, figure: function (q) { return Object.assign(cercle(q), { y: [35, 5] }); },
      positions: degres, courbe: function (q) { return function (x) { return 2 * PI * q.r * x / 360; }; }, fin: function () { return 360; },
      enonce: function (q) { return 'Le cercle de centre O a un rayon de ' + q.r + ' cm. On fait varier l’angle qui correspond à l’arc AB tracé en gras.'; }, question: 'La longueur de l’arc est-elle proportionnelle à la mesure de l’angle ?',
      dire: function (q) { return 'Pour 360°, la longueur est celle du cercle entier : 2 × π × ' + q.r + '. Pour un angle 2 fois plus petit, l’arc est 2 fois plus court.'; } },
    secteur: { mobile: 'B', arrondi: true, titre: 'Secteur circulaire AOB', axes: ['Angle AOB (°)', 'Aire (cm²)'], tirer: tirerSecteur, figure: function (q) { return Object.assign(cercle(q, true), { y: [80, 10] }); },
      positions: degres, courbe: function (q) { return function (x) { return PI * q.r * q.r * x / 360; }; }, fin: function () { return 360; },
      enonce: function (q) { return 'Le disque de centre O a un rayon de ' + q.r + ' cm. On fait varier l’angle du secteur circulaire AOB, en couleur.'; }, question: 'L’aire du secteur est-elle proportionnelle à la mesure de son angle ?',
      dire: function (q) { return 'Pour 360°, l’aire est celle du disque entier : π × ' + q.r + ' × ' + q.r + '. Pour un angle 2 fois plus petit, l’aire est 2 fois plus petite.'; } },
    prisme: { mobile: 'D', titre: 'Prisme droit ABCDEF', axes: ['Hauteur AD (cm)', 'Aire latérale (cm²)'],
      tirer: function (alea) { for (;;) { const q = { ab: alea.entier(4, 8), ac: alea.entier(3, 8), bc: alea.entier(3, 8), h: alea.entier(4, 10) }, c = sommet(q); if (q.ab < q.ac + q.bc && c.z > 1.5 && c.x > .3 && c.x + .35 * c.z < q.ab - .5) return q; } }, // le point C reste derrière la face avant
      figure: function (q) {
        const c = sommet(q), C = [180 + 30 * (c.x + .35 * c.z), 390 - 10.5 * c.z], milieu = function (a, b, dx, dy, t) { return ['texte', (a[0] + b[0]) / 2 + dx, (a[1] + b[1]) / 2 + dy, t]; }, A = [180, 390], B = [180 + 30 * q.ab, 390];
        return { objets: { A: ['point', A[0], A[1], { lettre: [-14, 14] }], B: ['point', B[0], B[1], { lettre: [14, 14] }], C: ['point', C[0], C[1], { lettre: [0, 18] }], X: ['point', 180, 90, { cache: true }], s: ['demi-droite', 'A', 'X', { cache: true }], D: ['sur', 's', q.h / 20, { lettre: [-18, 0] }], E: ['image', 'B', 'translation', 'A', 'D', { lettre: [18, 0] }], F: ['image', 'C', 'translation', 'A', 'D'],
          f: ['polygone', 'A', 'B', 'E', 'D'], t: ['polygone', 'D', 'E', 'F'], u: ['segment', 'A', 'C', { style: 'tirets' }], v: ['segment', 'B', 'C', { style: 'tirets' }], w: ['segment', 'C', 'F', { style: 'tirets' }], k: ['cote', 'A', 'B'] },
          accepte: entre('A', 'D', .5, 8), x: { max: 9, pas: 1 }, y: [200, 20], mesures: [long('hauteur', 'A', 'D'), { nom: 'aire latérale', calcul: function (v) { return v.hauteur.fois(q.ab + q.ac + q.bc); }, unite: 'cm²' }] };
      },
      positions: surDemi([1, 3, 5, 8]), courbe: function (q) { return function (x) { return (q.ab + q.ac + q.bc) * x; }; }, fin: function (q) { return Math.min(9, 200 / (q.ab + q.ac + q.bc)); },
      enonce: function (q) { return 'Ce prisme droit est dessiné en perspective. Les côtés de sa base mesurent AB = ' + q.ab + ' cm, AC = ' + q.ac + ' cm et BC = ' + q.bc + ' cm. On fait varier sa hauteur.'; }, question: 'L’aire latérale du prisme est-elle proportionnelle à sa hauteur ?',
      dire: function (q) { const p = q.ab + q.ac + q.bc; return 'Aire latérale = périmètre de la base × hauteur, et ' + q.ab + ' + ' + q.ac + ' + ' + q.bc + ' = ' + p + '. On passe de la hauteur à l’aire latérale en multipliant toujours par ' + p + '.'; } },
    cylindre: { mobile: 'S', arrondi: true, titre: 'Cylindre', axes: ['Hauteur OS (cm)', 'Volume (cm³)'], tirer: function (alea) { return { r: alea.entier(2, 4), h: alea.entier(3, 8) }; }, // h : demi-centimètres
      figure: function (q) {
        return { objets: { O: ['point', 360, 360, { lettre: [-16, 4] }], X: ['point', 360, 60, { cache: true }], s: ['demi-droite', 'O', 'X', { cache: true }], S: ['sur', 's', q.h / 20], R: ['point', 360 + 30 * q.r, 360, { cache: true }], u: ['segment', 'O', 'S', { style: 'tirets' }], v: ['segment', 'O', 'R'], k: ['texte', 360 + 15 * q.r, 384 + 7.5 * q.r, q.r + ' cm'] },
          dessin: function (g, zone) { cylindre(q.r, g.distance('O', 'S') / 30, zone); }, accepte: entre('O', 'S', .5, 7.5), x: { max: 8, pas: 1 }, y: [[100, 10], [250, 25], [400, 50]][q.r - 2],
          mesures: [long('hauteur', 'O', 'S'), { nom: 'volume', valeur: function (g) { return PI * 900 * q.r * q.r * g.distance('O', 'S'); }, unite: 'cm³', arrondi: 2 }] };
      },
      positions: surDemi([1, 3, 5, 7]), courbe: function (q) { return function (x) { return PI * q.r * q.r * x; }; }, fin: function () { return 7.9; },
      enonce: function (q) { return 'Le rayon de la base de ce cylindre est de ' + q.r + ' cm. On fait varier sa hauteur.'; }, question: 'Le volume du cylindre est-il proportionnel à sa hauteur ?',
      dire: function (q) { return 'Volume = π × ' + q.r + ' × ' + q.r + ' × hauteur : on passe de la hauteur au volume en multipliant toujours par ' + q.r * q.r + ' × π.'; } },
    rayon: { mobile: 'A', carre: true, arrondi: true, titre: 'Cylindre', axes: ['Rayon OA (cm)', 'Volume (cm³)'], tirer: function (alea) { return { r: alea.entier(4, 5), h: alea.entier(5, 9) }; }, // demi-centimètres
      figure: function (q) {
        return { objets: { O: ['point', 360, 360, { lettre: [-16, 4] }], X: ['point', 660, 360, { cache: true }], s: ['demi-droite', 'O', 'X', { cache: true }], A: ['sur', 's', q.r / 20, { lettre: [18, 12] }], S: ['point', 360, 360 - 15 * q.h, { cache: true }], u: ['segment', 'O', 'S', { style: 'tirets' }], v: ['segment', 'O', 'A'], k: ['cote', 'S', 'O'] },
          dessin: function (g, zone) { cylindre(g.distance('O', 'A') / 30, q.h / 2, zone); }, accepte: entre('O', 'A', .5, 5.5), x: { max: 7, pas: 1 }, y: [450, 50],
          mesures: [long('rayon', 'O', 'A'), { nom: 'volume', valeur: function (g) { return PI * 15 * q.h * g.distance('O', 'A') * g.distance('O', 'A'); }, unite: 'cm³', arrondi: 2 }] };
      },
      positions: surDemi([1, 2, 4, 5]), courbe: function (q) { return function (x) { return PI * q.h * x * x / 2; }; }, fin: function () { return 5.6; },
      enonce: function (q) { return 'La hauteur de ce cylindre est de ' + T(MEP.decimal(5 * q.h, 1)) + ' cm. On fait varier le rayon de sa base.'; }, question: 'Le volume du cylindre est-il proportionnel au rayon de sa base ?',
      dire: function () { return 'Quand le rayon est 2 fois plus grand, l’aire de la base est 4 fois plus grande, et le volume aussi.'; } }
  };
  function carre(q, max) {
    return { objets: { A: ['point', 60, 390, { lettre: [-14, 14] }], X: ['point', 360, 390, { cache: true }], s: ['demi-droite', 'A', 'X', { cache: true }], B: ['sur', 's', q.c / 20, { lettre: [14, 16] }], D: ['image', 'B', 'rotation', 'A', 90, 'direct'], C: ['image', 'D', 'translation', 'A', 'B'], c: ['polygone', 'A', 'B', 'C', 'D'] }, accepte: entre('A', 'B', .5, max), x: { max: 12, pas: 1 } };
  }
  function rayon(q, max, plein) {
    const colorier = function (g, zone) { MEP.svg('circle', { 'class': 'fd-poly', cx: 360, cy: 210, r: g.distance('O', 'A') }, zone); };
    return { dessin: plein ? colorier : undefined, objets: { O: ['point', 360, 210, { lettre: [-16, 0] }], X: ['point', 660, 210, { cache: true }], s: ['demi-droite', 'O', 'X', { cache: true }], A: ['sur', 's', q.r / 20, { lettre: [18, 16] }], c: ['cercle', 'O', 'A'], u: ['segment', 'O', 'A'] }, accepte: entre('O', 'A', .5, max), x: { max: 7, pas: 1 } };
  }
  // Sommet C du triangle de base ABC, vu de dessus : x le long de [AB], z vers l'arrière
  function sommet(q) { const x = (q.ac * q.ac + q.ab * q.ab - q.bc * q.bc) / (2 * q.ab); return { x: x, z: Math.sqrt(Math.max(0, q.ac * q.ac - x * x)) }; }

  const exo = {
    id: '5N5s5ex1',
    titre: 'Variation en géométrie',
    questions: 10,
    essais: 1,
    modules: ['figure-dynamique', 'choix', 'repere', 'nombres'],
    remarques: { vide: 'Il faut faire des relevés, puis choisir une réponse !', incomplet: 'Il faut relever au moins quatre valeurs différentes !', choix: 'Il faut choisir une réponse !' },
    messages: { faux: 'Non !' },
    // La première situation est toujours le triangle ; les sept suivantes sont mélangées, puis viennent les deux cylindres.
    preparer: function (alea) { return { ordre: ['triangle'].concat(alea.melange(['perimetre', 'carre', alea.un(['base', 'rectangle']), alea.un(['cercle', 'disque']), 'arc', 'secteur', 'prisme']), alea.melange(['cylindre', 'rayon'])) }; },
    tirer: function (numero, alea, partie) { const s = partie.serie.ordre[numero - 1]; return Object.assign({ s: s }, SITUATIONS[s].tirer(alea)); },
    // Description complète pour « figure-dynamique »
    description: function (q) {
      const S = SITUATIONS[q.s], f = S.figure(q), y = f.y;
      return { objets: f.objets, dessin: f.dessin, mobiles: [S.mobile], pas: f.pas || 3, echelle: 30, accepte: f.accepte, mesures: f.mesures, titre: S.titre,
        releves: { min: 4, max: 6, colonnes: f.mesures.map(function (m) { return m.nom; }), entetes: S.axes, graphique: { x: Object.assign({ min: 0, nom: S.axes[0] }, f.x), y: { min: 0, max: y[0], pas: y[1], nom: S.axes[1] } } } };
    },
    // Places du point mobile pour les relevés de la correction
    places: function (q) { const S = SITUATIONS[q.s]; return S.positions(q).map(function (p) { const o = {}; o[S.mobile] = p; return o; }); },
    prop: function (q) { return SITUATIONS[q.s].carre ? 'non' : 'oui'; },
    verifier: function (q, r) { const e = MEP.verifierReleves(r.releves, 4); return e !== 'juste' ? e : !r.prop ? 'choix' : r.prop === exo.prop(q) ? 'juste' : 'faux'; },
    solution: function (q) { return { figure: '', releves: MEP.releverFigure(exo.description(q), exo.places(q)), prop: exo.prop(q) }; },
    explication: function (q) {
      const S = SITUATIONS[q.s];
      return blocs(exo.prop(q) === 'oui'
        ? ['OUI. La représentation graphique est une portion de droite qui passe par l’origine du repère.', S.dire(q)]
        : ['NON. La représentation graphique n’est pas une portion de droite : les points ne sont pas alignés avec l’origine du repère.', S.dire(q)]);
    },
    consigne: function (q) {
      const S = SITUATIONS[q.s], p = function (t) { return MEP.html('p', {}, t); };
      return [p(S.enonce(q)), p('Déplace le point ' + S.mobile + ' et appuie sur « Relever ». Fais au moins quatre relevés différents.' + (S.arrondi ? ' Les résultats sont arrondis au centième.' : '')), p(MEP.html('strong', {}, S.question))];
    },
    saisie: function (q) { return [Object.assign({ type: 'figure-dynamique' }, exo.description(q)), { type: 'choix', groupes: { prop: { etiquette: 'Proportionnalité', choix: [['oui', 'OUI'], ['non', 'NON']] } } }]; },
    figure: function (q, zone, champ) {
      const releves = champ('releves');
      zone.append(champ('figure'), releves);
      return { bloquer: function () { // la question est finie : on trace la courbe avec les points relevés
        const cadre = releves.querySelector('.fd-graphique'), g = exo.description(q).releves.graphique, f = SITUATIONS[q.s].courbe(q);
        const points = MEP.lireReleves(releves.getAttribute('data-valeur')).map(function (l) { return ['point', l[0], l[1], '', { style: 1 }]; });
        const fin = SITUATIONS[q.s].fin(q);
        if (!cadre) return;
        MEP.vider(cadre);
        MEP.dessinerRepere(cadre, Object.assign({}, g, { objets: [['courbe', f, '', { de: 0, a: fin, style: 2 }]].concat(points) }));
      } };
    },
    aide: function (zone) {
      const p = function (t) { return MEP.html('p', {}, t); }, graphique = function (f) {
        const d = MEP.html('div', { style: 'max-width:300px;margin:0 auto' });
        MEP.dessinerRepere(d, { x: { min: 0, max: 6, ecrire: [0], nom: 'Une grandeur' }, y: { min: 0, max: 6, ecrire: [0], nom: 'Une autre grandeur' }, objets: [['courbe', f, '', { de: 0, a: 6, style: 1 }]] });
        return d;
      };
      zone.append(p('La représentation graphique d’une situation de proportionnalité est une portion d’une droite qui passe par l’origine du repère.'),
        graphique(function (x) { return x * x / 7; }), p('Ce n’est pas une portion de droite : ce graphique ne représente pas une situation de proportionnalité.'),
        graphique(function (x) { return 2 + x / 2; }), p('C’est une portion de droite, mais elle ne passe pas par l’origine : ce graphique ne représente pas une situation de proportionnalité.'),
        graphique(function (x) { return 3 * x / 4; }), p('C’est une portion de droite et elle passe par l’origine : ce graphique représente une situation de proportionnalité.'));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
