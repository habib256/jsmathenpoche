/*
 * 6G4figures.js — figures de la série 6G4s1 : points, côtés et noms des angles
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
// Une figure : { lignes: [[xa, ya, xb, yb], …], cercle: [x, y, r], points: […], angles: […] }.
//   points (numérotés à partir de 1), avec le décalage dx, dy de leur nom :
//     [ligne, t, dx, dy]          sur la ligne (numérotée à partir de 0) ; t = 0 au départ, 1 à l'arrivée
//     [[ligne, ligne], dx, dy]    à l'intersection de deux lignes
//     ['c', ligne, signe, dx, dy] à l'intersection d'une ligne et du cercle
//   angles : [sommet, point du 1er côté, point du 2e côté, { r: rayon du secteur, f: place du numéro,
//     sens: imposé pour un angle plat, bulle: [x, y] }].
// Les autres points d'un même côté sont trouvés par le calcul : aucun nom juste ne peut être oublié.
(function (racine) {
  'use strict';
  const MEP = racine.MEP = racine.MEP || {};
  const F = MEP.figuresAngles = {};
  const cap = function (a, b) { return Math.atan2(b[1] - a[1], b[0] - a[0]) * 180 / Math.PI; };
  const ecart = function (u, v) { return ((v - u + 540) % 360 + 360) % 360 - 180; };
  const polaire = function (p, r, d) { return [p[0] + r * Math.cos(d * Math.PI / 180), p[1] + r * Math.sin(d * Math.PI / 180)]; };

  // Figures à plusieurs angles : 6G4s1ex7, ex8 et ex9 (les bulles ne servent qu'à ex9).
  const ETOILE = {
    lignes: [[358, 146, 596, 15], [358, 146, 415, 8], [358, 146, 190, 238.47], [358, 146, 172, 68], [358, 146, 513, 211]],
    points: [[0, .74, 6, -20], [4, .62, -8, 22], [0, 0, 0, 24], [3, .6, 8, -20], [1, .88, 20, 4], [4, .92, -2, 22], [2, .88, 10, 20], [3, .92, 8, -20]],
    angles: [[3, 5, 1, { r: 42, bulle: [436, 66] }], [3, 1, 2, { r: 56, bulle: [474, 154] }], [3, 7, 2, { r: 46, bulle: [365, 222] }], [3, 7, 4, { r: 62, bulle: [240, 164] }],
      [3, 4, 5, { r: 74, bulle: [322, 44] }], [3, 5, 2, { r: 92, f: .64, bulle: [540, 98] }]]
  };
  const TRIANGLE = {
    lignes: [[189, 191, 420, 19], [420, 19, 506, 236], [506, 236, 189, 191], [189, 191, 461.108, 122.726]],
    points: [[0, 1, 10, -14], [1, .478, 18, -2], [1, 1, 16, 8], [0, 0, -16, 6]],
    angles: [[1, 4, 2, { r: 34, bulle: [405, 80] }], [2, 4, 1, { r: 30, bulle: [530, 70] }], [2, 4, 3, { r: 34, bulle: [405, 168] }], [3, 4, 2, { r: 44, bulle: [540, 190] }],
      [4, 2, 3, { r: 62, bulle: [282, 236] }], [4, 2, 1, { r: 74, bulle: [230, 90] }]]
  };
  const SECANTES = {
    lignes: [[213, 234, 535, 38], [170, 46, 560, 290.8], [428.6, 15, 451.4, 315.4]],
    points: [[[0, 2], 20, 12], [[1, 2], -18, 12], [[0, 1], 0, 24], [1, .2, 8, -18], [0, .91, 8, 18], [1, .05, -4, 20], [1, .92, 12, -16], [0, .07, -12, -14], [2, .05, -18, 0], [2, .93, -20, 0]],
    angles: [[1, 9, 5, { r: 42, bulle: [488, 26] }], [1, 5, 2, { r: 60, bulle: [560, 122] }], [3, 4, 1, { r: 50, bulle: [306, 82] }], [2, 7, 10, { r: 40, bulle: [494, 302] }],
      [1, 9, 2, { r: 60, sens: -1, bulle: [364, 50] }], [3, 4, 8, { r: 64, bulle: [222, 158] }], [2, 10, 3, { r: 52, bulle: [372, 246] }]]
  };
  const DROITES = {
    lignes: [[107, 21, 655, 209], [105, 245, 568, 15], [466.2, 144.23, 370, 254.8], [541.02, 169.9, 668, 43]],
    points: [[0, .3, -4, 20], [[0, 1], 0, 24], [0, .6555, 8, -18], [0, .792, 0, 22], [3, .56, 18, 10], [1, .8, 4, 20], [0, .06, -2, 20], [1, .12, 6, 20], [2, .84, 18, 6], [0, .92, 0, -18], [3, .92, 18, 10], [1, .93, 6, 20]],
    angles: [[4, 10, 5, { r: 48, bulle: [646, 148] }], [4, 5, 3, { r: 34, bulle: [530, 100] }], [3, 10, 9, { r: 40, bulle: [492, 226] }], [3, 9, 2, { r: 52, bulle: [352, 196] }],
      [2, 8, 1, { r: 60, bulle: [258, 130] }], [2, 1, 6, { r: 56, bulle: [366, 24] }]]
  };
  const GRANDE = {
    lignes: [[64, 64, 654, 14], [654, 14, 650, 238], [344, 8, 388, 130], [388, 130, 684, 87], [388, 130, 650, 238], [388, 130, 339, 250], [388, 130, 64, 238], [64, 238, 339, 250], [64, 64, 388, 130]],
    points: [[0, 0, -14, 0], [[0, 2], -14, -14], [0, 1, 16, 0], [[1, 3], 18, 14], [1, 1, 16, 6], [2, 1, -30, 8], [5, 1, 16, 10], [6, 0, 0, 0]],
    angles: [[1, 2, 6, { r: 70, bulle: [180, 72] }], [2, 3, 6, { r: 36, bulle: [452, 60] }], [6, 2, 5, { r: 40, f: .3, bulle: [512, 102] }], [6, 4, 5, { r: 60, bulle: [520, 146] }], [3, 1, 4, { r: 46, bulle: [572, 56] }],
      [4, 6, 5, { r: 42, bulle: [596, 140] }], [5, 4, 6, { r: 36, bulle: [604, 186] }], [6, 5, 8, { r: 48, bulle: [440, 212] }], [7, 6, 8, { r: 44, bulle: [276, 196] }], [8, 7, 6, { r: 66, bulle: [184, 222] }]]
  };
  GRANDE.points[7] = [6, 1, -14, 8];

  F.toutes = {
    etoile: ETOILE, triangle: TRIANGLE, secantes: SECANTES, droites: DROITES, grande: GRANDE,
    // 6G4s1ex2, une figure par question ; deux angles y sont marqués, sauf à la première.
    cotes1: { lignes: [[433, 183, 640, 88], [433, 183, 650, 245]], points: [[0, 0, -20, 0], [0, .85, -4, -22], [1, .8, -4, 22]], angles: [[1, 2, 3, { r: 44 }]] },
    cotes2: { lignes: [[469, 194, 675, 102], [469, 194, 682, 254], [229, 230, 140, 78], [229, 230, 330, 72]],
      points: [[0, 0, -20, 0], [0, .78, -4, -22], [1, .8, 0, 22], [2, 0, 0, 20], [2, .8, -20, 6], [3, .88, 20, 6]], angles: [[1, 2, 3, { r: 44 }], [4, 5, 6, { r: 44 }]] },
    cotes3: { lignes: [[254, 238, 401, 77], [254, 238, 650, 157], [340, 143.81, 557, 129]],
      points: [[0, 0, -18, 6], [[0, 2], -20, -2], [0, .88, -20, -4], [2, .42, 0, -20], [1, .54, 4, 22]], angles: [[1, 2, 5, { r: 50 }], [2, 3, 4, { r: 40 }]] },
    cotes4: { lignes: [[301, 234, 445, 72], [301, 234, 152, 110], [301, 234, 697, 154]],
      points: [[0, 0, 0, 20], [0, .64, -20, -6], [0, .88, -20, -6], [1, .86, -14, 16], [2, .54, 4, 22]], angles: [[1, 4, 2, { r: 62 }], [1, 2, 5, { r: 50 }]] },
    cotes5: { lignes: [[275, 233, 425, 70], [275, 233, 126, 108], [275, 233, 672, 153]],
      points: [[0, 0, 0, 20], [0, .64, -20, -6], [0, .88, -20, -6], [1, .74, -14, 16], [2, .54, 4, 22]], angles: [[1, 4, 2, { r: 52 }], [1, 4, 5, { r: 90, f: .86 }]] },
    cotes6: { lignes: [[178, 234, 281, 120], [281, 120, 575, 154], [575, 154, 178, 234]],
      points: [[0, 0, -16, 6], [0, 1, 0, -18], [1, 1, 18, 4]], angles: [[2, 1, 3, { r: 40 }], [1, 2, 3, { r: 50 }]] },
    cotes7: { lignes: [[225, 178, 428, 93], [225, 178, 434, 240], [418, 171, 250, 97.6], [418, 171, 270, 253]],
      points: [[0, 0, -18, 0], [0, .88, 6, 20], [1, .85, 4, -18], [2, 0, 18, 0], [[1, 3], 0, 24], [2, .88, 10, -18]], angles: [[1, 2, 3, { r: 40 }], [4, 5, 6, { r: 44 }]] },
    cotes8: { cercle: [360, 160, 110.6], lignes: [[272, 227, 448, 93], [360, 160, 470.6, 160], [272, 227, 470.6, 160]],
      points: [[1, 0, -8, -18], [0, 1, 14, -12], [1, 1, 18, 0], [0, 0, -14, 14]], angles: [[4, 2, 3, { r: 54 }], [1, 2, 3, { r: 44 }]] },
    cotes9: { lignes: [[200, 60, 525, 60], [525, 60, 525, 190], [525, 190, 200, 190], [200, 190, 200, 60], [200, 60, 525, 190], [525, 60, 200, 190]],
      points: [[0, 0, -14, -12], [0, 1, 14, -12], [1, 1, 14, 12], [2, 1, -14, 12], [[4, 5], 0, -22]], angles: [[1, 3, 4, { r: 40 }], [5, 3, 4, { r: 36 }]] },
    cotes10: { lignes: [[230, 40, 230, 250], [185, 33.76, 478, 230.66], [130, 148, 500, 148]],
      points: [[[0, 1], 20, -10], [[0, 2], -18, -16], [[1, 2], 10, -20], [0, .9, -20, 0], [1, .9, 20, -8], [2, .92, 0, -20]], angles: [[3, 6, 2, { r: 42, sens: 1 }], [1, 3, 2, { r: 38 }]] },
    // 6G4s1ex6 : deux, quatre, puis huit noms.
    noms1: { lignes: [[-16, -83, -150, 67], [-16, -83, 155, 89]], points: [[0, 0, 0, -18], [0, .86, -18, -8], [1, .82, 18, -8]], angles: [[1, 2, 3, { r: 40 }]] },
    noms2: { lignes: [[160, 47, -158, -100], [160, 47, -158, 99], [-158, -100, -158, 99]], points: [[0, 0, 18, 0], [0, 1, -16, -6], [1, 1, -16, 6]], angles: [[1, 2, 3, { r: 60 }]] },
    noms3: { lignes: [[144, -28, -152, -95], [144, -28, -166, 56], [144, -28, 2, 106]], points: [[0, 0, 18, 0], [0, .72, 4, -20], [2, .8, -18, -8], [1, .52, 0, -20], [1, .78, 0, -20]], angles: [[1, 2, 3, { r: 60, f: .3 }]] },
    noms4: { lignes: [[-140, 60, -78, -103], [-140, 60, 187, 19]], points: [[0, 0, -16, 6], [0, .8, -20, 0], [1, .78, 4, 22], [1, .5, 4, 22]], angles: [[1, 2, 3, { r: 40 }]] },
    noms5: { lignes: [[-44, -83, -166, 99], [-44, -83, 184, 71], [-154, -5, 171, 2]], points: [[0, 0, 0, -18], [[0, 2], -18, -16], [[1, 2], 12, -18], [1, .8, 14, -16]], angles: [[1, 2, 3, { r: 40 }]] },
    noms6: { lignes: [[-138, 45, -35, -92], [-138, 45, 130, -88], [-138, 45, 157, 100]], points: [[0, 0, -16, 8], [2, .7, 4, -20], [1, .5, -4, -20], [1, .8, -4, -20], [0, .8, -20, 0]], angles: [[1, 3, 2, { r: 60 }]] },
    noms7: { lignes: [[6, 88, -131, -101], [6, 88, 145, -75], [-137, -87.3, 135, -45], [-80, -14.7, 84, 21]], points: [[0, 0, 0, 20], [[0, 3], -18, 12], [[0, 2], -14, 18], [[1, 2], 20, 12], [[1, 3], 18, 14]], angles: [[1, 2, 5, { r: 46 }]] },
    noms8: { lignes: [[142, -16, -75, -106], [142, -16, -142, 111], [-122, 4, 55, -104], [-122, 4, 158, 101]],
      points: [[0, 0, 18, 0], [[1, 3], 0, 24], [1, .86, -8, -20], [[0, 2], 0, -22], [0, .84, -6, 20], [2, 0, -18, 0], [3, .9, 6, -20], [2, .88, 16, 12]], angles: [[1, 4, 2, { r: 44 }]] },
    noms9: { lignes: [[-125, 100, 115, -75], [-125, 100, 160, 100], [-38, -103, -38, 112], [-38, -103, 124, 112]],
      points: [[0, 0, -16, 6], [[0, 2], -14, -16], [[0, 3], 22, 2], [[1, 2], 16, -16], [[1, 3], 18, -14], [2, 0, 0, -16]], angles: [[1, 2, 4, { r: 40 }]] },
    noms10: { cercle: [28, 8, 90], lignes: [[-131, 9, 140, -101], [-131, 9, 125, 72], [74.6, -83.3, -15.8, 93.7], [28, 8, 71.9, 86.6]],
      points: [[0, 0, -16, 0], ['c', 0, -1, -14, -18], ['c', 0, 1, -16, -14], ['c', 1, -1, -14, 20], ['c', 1, 1, 14, 20], [3, 0, 20, 0]], angles: [[1, 2, 4, { r: 40 }]] },
    // 6G4s1ex10 : trois, six, six, puis douze angles à colorier.
    couleurs1: { lignes: [[310, 216, 634, 36], [634, 36, 706, 198], [706, 198, 310, 216]], points: [[0, 0, -16, 4], [0, 1, 4, -16], [1, 1, 16, 10]],
      angles: [[1, 2, 3, { r: 84 }], [2, 3, 1, { r: 60 }], [3, 1, 2, { r: 60 }]] },
    couleurs2: { lignes: [[303, 227.98, 618, 51.82], [285, 216.04, 678, 197.42], [518, 205, 556, 8]],
      points: [[[0, 1], -6, -20], [[1, 2], 0, 22], [[0, 2], -14, -14], [1, .93, 4, 20], [0, .93, 10, 18], [2, .92, -20, 0]],
      angles: [[1, 2, 3, { r: 76 }], [2, 1, 3, { r: 40 }], [2, 4, 3, { r: 48 }], [3, 1, 2, { r: 48 }], [3, 5, 2, { r: 44 }], [3, 5, 6, { r: 50 }]] },
    couleurs3: { lignes: [[457, 115, 282, 22], [457, 115, 692, 240], [457, 115, 295, 211], [457, 115, 622, 17.2], [457, 115, 502, 8]],
      points: [[0, 0, 0, 24], [0, .76, 6, -20], [3, .8, 10, 18], [1, .62, -8, 20], [2, .66, 8, 20], [0, .95, 6, -20], [4, .92, -20, 2], [3, .96, 10, 18], [1, .95, -8, 20], [2, .95, 8, 20]],
      angles: [[1, 9, 3, { r: 50 }], [1, 8, 7, { r: 52 }], [1, 9, 7, { r: 84, f: .2 }], [1, 2, 7, { r: 52 }], [1, 2, 3, { r: 118, f: .3 }], [1, 10, 2, { r: 58 }]] },
    couleurs4: { lignes: [[493, 5.2, 720, 216.8], [262, 149.8, 707, 17.9], [272, 79.9, 648, 251.4], [452, 231, 688, 99]],
      points: [[[0, 1], 4, -20], [[0, 3], 2, -22], [[2, 3], 0, 24], [[1, 2], -2, -22], [1, .5, -4, -18], [2, .9, 10, -18], [0, .05, -18, 6], [1, .95, 4, 20], [3, .94, 8, 20], [0, .93, 18, -8], [3, .05, 14, 16], [1, .04, 4, 20], [2, .04, 6, -18]],
      angles: [[1, 7, 5, { r: 40 }], [1, 10, 5, { r: 36 }], [1, 8, 2, { r: 40 }], [2, 7, 3, { r: 40 }], [2, 10, 3, { r: 36 }], [2, 9, 10, { r: 40 }],
        [3, 6, 11, { r: 38 }], [3, 13, 11, { r: 38 }], [3, 13, 9, { r: 36 }], [4, 13, 5, { r: 42 }], [4, 3, 5, { r: 52 }], [4, 3, 12, { r: 42 }]] }
  };

  const croiser = function (u, v) {
    const ux = u[2] - u[0], uy = u[3] - u[1], vx = v[2] - v[0], vy = v[3] - v[1];
    const t = ((v[0] - u[0]) * vy - (v[1] - u[1]) * vx) / (ux * vy - uy * vx);
    return [u[0] + t * ux, u[1] + t * uy];
  };
  const placerPoint = function (f, p) {
    if (p[0] === 'c') {
      const l = f.lignes[p[1]], c = f.cercle, L = Math.hypot(l[2] - l[0], l[3] - l[1]), ux = (l[2] - l[0]) / L, uy = (l[3] - l[1]) / L;
      const k = (c[0] - l[0]) * ux + (c[1] - l[1]) * uy, d = Math.hypot(l[0] + k * ux - c[0], l[1] + k * uy - c[1]);
      const t = k + p[2] * Math.sqrt(c[2] * c[2] - d * d);
      return { p: [l[0] + t * ux, l[1] + t * uy], nom: [p[3], p[4]] };
    }
    if (Array.isArray(p[0])) return { p: croiser(f.lignes[p[0][0]], f.lignes[p[0][1]]), nom: [p[1], p[2]] };
    const l = f.lignes[p[0]], t = p[1];
    return { p: [l[0] + t * (l[2] - l[0]), l[1] + t * (l[3] - l[1])], nom: [p[2], p[3]], croix: t > 0 && t < 1 };
  };
  const pretes = {};
  // Figure prête à dessiner : points placés, angles mesurés, points de chaque côté.
  F.figure = function (nom) {
    if (pretes[nom]) return pretes[nom];
    const f = F.toutes[nom], points = f.points.map(function (p) { return placerPoint(f, p); });
    // Points situés sur la demi-droite d'origine s qui passe par a, le point cité en premier.
    const cote = function (s, a) {
      const S = points[s - 1].p, d = cap(S, points[a - 1].p), r = [a];
      points.forEach(function (q, i) { if (i !== s - 1 && i !== a - 1 && Math.abs(ecart(d, cap(S, q.p))) < 1) r.push(i + 1); });
      return r;
    };
    return pretes[nom] = {
      lignes: f.lignes, cercle: f.cercle, points: points,
      angles: f.angles.map(function (a) {
        const o = a[3] || {}, S = points[a[0] - 1].p, depart = cap(S, points[a[1] - 1].p);
        let b = ecart(depart, cap(S, points[a[2] - 1].p));
        if (o.sens) b = o.sens * 180;
        return { sommet: a[0], cote1: cote(a[0], a[1]), cote2: cote(a[0], a[2]), depart: depart, balayage: b, r: o.r || 44, f: o.f || .5, bulle: o.bulle };
      })
    };
  };
  // Tous les noms d'un angle, le plus simple d'abord.
  F.noms = function (angle, lettres) {
    const l = function (i) { return lettres[i - 1]; }, r = [];
    angle.cote1.forEach(function (i) { angle.cote2.forEach(function (j) { r.push(l(i) + l(angle.sommet) + l(j), l(j) + l(angle.sommet) + l(i)); }); });
    return r;
  };
  // Tous les noms d'un côté : [SA), [SB)…
  F.demiDroites = function (angle, cote, lettres) { return angle[cote].map(function (i) { return '[' + lettres[angle.sommet - 1] + lettres[i - 1] + ')'; }); };

  // Trois couleurs, toujours accompagnées d'un numéro.
  F.COULEURS = [['orange', '#f0a830'], ['bleu', '#6fb1ea'], ['vert', '#7fcf86']];
  F.pastille = function (i, couleur) { // numéro sur fond de couleur, dans le texte
    const c = couleur || F.COULEURS[i];
    return MEP.html('span', { 'class': 'pastille-angle', style: 'display:inline-block;min-width:34px;padding:2px 6px;border:2px solid #1c2733;border-radius:6px;text-align:center;font-weight:bold;background:' + c[1], 'aria-label': 'angle ' + (i + 1) + ', ' + c[0] }, String(i + 1));
  };
  F.numero = function (p, texte, parent) {
    MEP.svg('text', { x: p[0].toFixed(1), y: p[1].toFixed(1), dy: '.35em', style: 'font-size:16px;font-weight:bold;stroke:#fff;stroke-width:4px;paint-order:stroke;pointer-events:none' }, parent, texte);
  };
  F.milieuSecteur = function (f, a, r) { return polaire(f.points[a.sommet - 1].p, r, a.depart + a.balayage * a.f); };
  F.secteur = function (f, a, couleur, parent) {
    const g = MEP.svg('g', {}, parent), S = f.points[a.sommet - 1].p;
    MEP.secteur(S[0], S[1], a.r, a.depart, a.balayage, g);
    if (couleur) g.firstChild.setAttribute('style', 'fill:' + couleur + ';fill-opacity:.8');
    return g;
  };

  // options : secteurs [{ angle (rang), couleur, numero }], bulles (rangs), avant(svg) : ce qui passe sous les traits.
  F.dessiner = function (zone, nom, lettres, options) {
    const o = options || {}, f = F.figure(nom), xs = [], ys = [];
    const voir = function (x, y, m) { xs.push(x - m, x + m); ys.push(y - m, y + m); };
    f.lignes.forEach(function (l) { voir(l[0], l[1], 4); voir(l[2], l[3], 4); });
    f.points.forEach(function (p) { voir(p.p[0] + p.nom[0], p.p[1] + p.nom[1], 13); });
    f.angles.forEach(function (a) { for (let k = 0; k <= 4; k++) { const p = polaire(f.points[a.sommet - 1].p, a.r + 4, a.depart + a.balayage * k / 4); voir(p[0], p[1], 0); } });
    if (f.cercle) voir(f.cercle[0], f.cercle[1], f.cercle[2] + 4);
    (o.bulles || []).forEach(function (i) { const b = f.angles[i].bulle; voir(b[0], b[1], 14); voir(b[0] - 30, b[1], 6); voir(b[0] + 30, b[1], 6); });
    const x0 = Math.min.apply(null, xs), y0 = Math.min.apply(null, ys);
    const svg = MEP.svg('svg', { viewBox: [x0, y0, Math.max.apply(null, xs) - x0, Math.max.apply(null, ys) - y0].map(function (v) { return v.toFixed(1); }).join(' '),
      role: 'img', 'aria-label': 'Figure ; points ' + lettres.join(', ') }, zone);
    // Les grands secteurs d'abord : les petits restent visibles par-dessus.
    const secteurs = (o.secteurs || []).slice().sort(function (u, v) { return f.angles[v.angle].r - f.angles[u.angle].r; });
    secteurs.forEach(function (s) { F.secteur(f, f.angles[s.angle], s.couleur, svg); });
    if (o.avant) o.avant(svg, f);
    if (f.cercle) MEP.svg('circle', { 'class': 'trait', cx: f.cercle[0], cy: f.cercle[1], r: f.cercle[2] }, svg);
    const traits = MEP.svg('g', { style: 'pointer-events:none' }, svg);
    f.lignes.forEach(function (l) { MEP.trait([l[0], l[1]], [l[2], l[3]], traits); });
    f.points.forEach(function (p, i) {
      if (p.croix) MEP.croix(p.p[0], p.p[1], traits);
      MEP.lettre(p.p[0] + p.nom[0], p.p[1] + p.nom[1], lettres[i], traits);
    });
    secteurs.forEach(function (s) { if (s.numero) { const a = f.angles[s.angle]; F.numero(F.milieuSecteur(f, a, a.r + 13), String(s.numero), svg); } });
    return svg;
  };

  /* ---------- Nommer trois angles : 6G4s1ex8 et 6G4s1ex9 ---------- */

  const CHAMPS = ['n1', 'n2', 'n3'];
  let derniere = null;
  const N = F.nommer = {
    tirer: function (nom, alea) {
      const f = F.figure(nom);
      return { figure: nom, lettres: alea.lettres(f.points.length), angles: alea.parmi(3, f.angles.map(function (a, i) { return i; })) };
    },
    noms: function (q, i) { return F.noms(F.figure(q.figure).angles[q.angles[i]], q.lettres); },
    fautes: function (q, r) { return CHAMPS.filter(function (n, i) { return N.noms(q, i).indexOf(r[n]) < 0; }); },
    verifier: function (q, r) {
      const vides = CHAMPS.filter(function (n) { return !r[n]; }).length;
      if (vides) return vides === 3 ? 'vide' : 'incomplet';
      if (CHAMPS.some(function (n) { return r[n].length !== 3; })) return 'notation';
      return ['juste', 'deux', 'une', 'faux'][N.fautes(q, r).length];
    },
    // La correction garde les noms justes de l'élève, même s'il a choisi d'autres points des côtés.
    lire: function (q) { return function (r) { derniere = { q: q, r: r }; return r; }; },
    solution: function (q) {
      const r = derniere && derniere.q === q ? derniere.r : {};
      return CHAMPS.reduce(function (s, n, i) { const l = N.noms(q, i); s[n] = l.indexOf(r[n]) >= 0 ? r[n] : l[0]; return s; }, {});
    },
    autresJustes: function (q) {
      const s = N.solution(q), l = [];
      CHAMPS.forEach(function (n, i) { N.noms(q, i).forEach(function (v) { const r = Object.assign({}, s); r[n] = v; l.push(r); }); });
      return l;
    },
    exemples: function (q) {
      const s = N.solution(q), mal = function (n) { return n[1] + n[0] + n[2]; }, avec = function (v) { return Object.assign({}, s, v); };
      return [[avec({ n1: mal(s.n1) }), 'deux'], [avec({ n1: mal(s.n1), n3: mal(s.n3) }), 'une'], [avec({ n1: mal(s.n1), n2: mal(s.n2), n3: mal(s.n3) }), 'faux'],
        [avec({ n2: s.n2.slice(0, 2) }), 'notation'], [avec({ n3: '' }), 'incomplet']].concat(N.autresJustes(q).map(function (r) { return [r, 'juste']; }));
    },
    explication: function (q, couleurs) {
      const f = F.figure(q.figure);
      return ['Sommets : '].concat(q.angles.map(function (a, i) { return (i ? ', ' : '') + q.lettres[f.angles[a].sommet - 1] + ' pour l’angle ' + (couleurs ? F.COULEURS[i][0] : i + 1); }),
        '. La lettre du sommet est au milieu ; les deux autres nomment un point de chaque côté.');
    }
  };
  F.secteursNumerotes = function (q) {
    return q.angles.map(function (a, i) { return { angle: a, couleur: F.COULEURS[i][1], numero: i + 1 }; });
  };
  F.aideNoms = function (zone) {
    const h = MEP.html, svg = MEP.svg('svg', { viewBox: '0 0 340 130', 'class': 'schema', role: 'img', 'aria-label': 'Angle de sommet S ; R est sur un côté, T et U sont sur l’autre' }, zone);
    MEP.secteur(50, 100, 45, -27, 27, svg);
    MEP.trait([50, 100], [210, 18.5], svg);
    MEP.trait([50, 100], [320, 100], svg);
    MEP.lettre(32, 100, 'S', svg);
    [[170, 39, 162, 20, 'R'], [160, 100, 160, 118, 'T'], [250, 100, 250, 118, 'U']].forEach(function (p) { MEP.croix(p[0], p[1], svg); MEP.lettre(p[2], p[3], p[4], svg); });
    zone.append(h('p', {}, 'Repère d’abord le sommet de l’angle marqué : sa lettre est toujours au milieu du nom.'),
      h('p', {}, 'Suis ensuite chaque côté à partir du sommet : les deux autres lettres nomment un point de chaque côté.'),
      h('p', {}, ['Ici, le sommet est S : l’angle se nomme ', MEP.chapeau('RST'), ', ', MEP.chapeau('TSR'), ', ', MEP.chapeau('RSU'), ' ou ', MEP.chapeau('USR'), '.']));
  };

  if (typeof module !== 'undefined') module.exports = MEP;
})(typeof window !== 'undefined' ? window : global);
