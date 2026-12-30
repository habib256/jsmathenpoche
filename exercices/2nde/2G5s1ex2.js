/*
 * 2G5s1ex2.js — « Retrouver le symétrique »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const COMMUNS = ['exercices/communs/2G5s1rotations']; // chargé avant l'exercice, qui s'en sert dès sa définition

  const definir = function () {
    const R = MEP.rotations2G5, V3 = Math.sqrt(3), E = 1.25, L = 420, H = 330;
    const ecran = function (p) { return [97 + E * p[0], 4 + E * p[1]]; };
    const copier = function (motif, x, y) { return motif.map(function (p) { return p[2] === undefined ? [p[0] + x, p[1] + y] : [p[0] + x, p[1] + y, p[2]]; }); };
    // Un motif : points du contour ; un troisième nombre (1) marque le point de contrôle d'une courbe
    const HEXA = [[30, 0], [15, 15 * V3], [-15, 15 * V3], [-30, 0], [-15, -15 * V3], [15, -15 * V3]];
    const F1 = [[20, 40], [0, 40], [0, 0], [20, 0], [10, 10], [20, 20], [30, 30]], F1R = [[-20, 40], [0, 40], [0, 0], [-20, 0], [-30, 10], [-20, 20], [-10, 30]];
    const F2 = [[30, 0], [0, 0, 1], [0, -30], [-30, -30, 1], [-30, 0], [0, 0, 1], [0, 30], [30, 30, 1]], F2R = [[30, 0], [30, -30, 1], [0, -30], [0, 0, 1], [-30, 0], [-30, 30, 1], [0, 30], [0, 0, 1]];
    const CROIX = [[10, -30], [10, -10], [30, -10], [30, 10], [10, 10], [10, 30], [-10, 30], [-10, 10], [-30, 10], [-30, -10], [-10, -10], [-10, -30]];
    const TRII = [[0, 0, [[0, 0], [50, 0], [0, 25]]], [0, 50, [[0, 0], [50, 0], [0, -25]]], [0, 25, [[0, 0], [50, 25], [50, -25]]], [50, 25, [[0, -25], [50, 0], [0, 25]]], [50, 0, [[0, 0], [50, 0], [50, 25]]], [50, 50, [[0, 0], [50, 0], [50, -25]]]];
    const F3 = [[0, 0, [[0, 0], [40, 0, 1], [40, 40], [0, 40, 1], [0, 80]]], [80, 0, [[0, 0], [0, 40, 1], [-40, 40], [-40, 0, 1], [-80, 0]]], [80, 80, [[0, 0], [-40, 0, 1], [-40, -40], [0, -40, 1], [0, -80]]], [0, 80, [[0, 0], [0, -40, 1], [40, -40], [40, 0, 1], [80, 0]]]];
    const F4 = [[30, 0], [20, 10], [20, 20], [10, 20], [0, 30], [-10, 20], [-20, 20], [-20, 10], [-30, 0], [-20, -10], [-20, -20], [-10, -20], [0, -30], [10, -20], [20, -20], [20, -10]], F4B = [[30, 0], [20, 10], [10, 10], [10, 20], [0, 30], [-10, 20], [-10, 10], [-20, 10], [-30, 0], [-20, -10], [-10, -10], [-10, -20], [0, -30], [10, -20], [10, -10], [20, -10]];
    // Un pavage : poser(i, j) donne les pièces d'une case ; axes : droites possibles [point, direction] ; loin : distance minimale entre une figure et son image
    const PAVAGES = [
      { poser: function (i, j) { return [copier(HEXA, 90 * i, 30 * V3 * j), copier(HEXA, 45 + 90 * i, 15 * V3 + 30 * V3 * j)]; }, loin: 180, axes: function (k) { return k % 2 ? [[240 + 30 * (k >> 1), 0], [1, -V3]] : [[30 * (k >> 1), 0], [1, V3]]; } },
      { poser: function (i, j) { return [copier(F1, 40 * i, 40 * j), copier(F1R, 40 + 40 * i, 40 * j)]; }, loin: 120 },
      { poser: function (i, j) { return [copier(F2, 60 * i, 60 * j), copier(F2R, 30 + 60 * i, 30 + 60 * j)]; }, loin: 100, axes: function (k) { return k % 2 ? [[270 + 30 * (k >> 1), 0], [1, -1]] : [[30 * (k >> 1), 0], [1, 1]]; } },
      { poser: function (i, j) { const x = 40 * i + (j % 2 ? 20 : 0), y = 20 * V3 * j; return [[[x, y], [x - 20, y + 20 * V3], [x + 20, y + 20 * V3]], [[x, y], [x + 40, y], [x + 20, y + 20 * V3]]]; }, loin: 100, axes: function (k) { return k % 2 ? [[120 + 20 * (k >> 1), 0], [0, 1]] : [[0, 20 * V3 * (3 + (k >> 1) % 4)], [1, 0]]; } },
      { poser: function (i, j) { const x = 50 * i, y = 30 * j; return [[[x, y + 30], [x + 50, y + 30], [x, y]], [[x + 50, y], [x, y], [x + 50, y + 30]]]; }, loin: 100 },
      { poser: function (i, j) { return [[10, -10], [70, 10], [30, 30], [-10, 50], [50, 70]].map(function (p) { return copier(CROIX, p[0] + 100 * i, p[1] + 100 * j); }); }, loin: 100, axes: function (k, c) { const m = [-2, -1, 1, 2][(k >> 1) % 4], s = k % 2 ? 1 : -1; return [[c[0] + 40 * m, c[1] - (20 + 40 * m) * s], [1, s]]; } },
      { poser: function (i, j) { return TRII.map(function (t) { return copier(t[2], t[0] + 100 * i, t[1] + 50 * j); }); }, loin: 130, axes: function (k) { return k % 2 ? [[150 + 50 * ((k >> 1) % 3), 0], [0, 1]] : [[0, 125 + 25 * ((k >> 1) % 4)], [1, 0]]; } },
      { poser: function (i, j) { return F3.map(function (t) { return copier(t[2], t[0] + 80 * i, t[1] + 80 * j); }); }, loin: 120 },
      { poser: function (i, j) { return [copier(F4, 60 * i, 60 * j), copier(F4B, 30 + 60 * i, 30 + 60 * j)]; }, loin: 150, axes: function (k) { return k % 2 ? [[270 + 30 * (k >> 1), 0], [1, -1]] : [[30 * (k >> 1), 0], [1, 1]]; } },
      { poser: function (i, j) { const x = 60 * i - 15 * j, y = 30 * (j + 1); return [[[x, y], [x + 60, y], [x + 75, y - 30], [x + 15, y - 30]]]; }, loin: 120 }
    ];
    const milieu = function (a, b) { return [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]; };
    const cle = function (t) { return t.map(function (p) { return Math.round(p[0] * 2 + .2) + ';' + Math.round(p[1] * 2 + .2) + (p[2] ? 'c' : ''); }).sort().join(' '); };
    const centre = function (t) { const x = t.map(function (p) { return p[0]; }), y = t.map(function (p) { return p[1]; }); return milieu([Math.min.apply(0, x), Math.min.apply(0, y)], [Math.max.apply(0, x), Math.max.apply(0, y)]); };
    const dedans = function (t) { // le point de la pièce le plus loin de son contour, pour y poser l'étoile
      const l = [], c = centre(t);
      t.forEach(function (p, i) {
        if (p[2]) return;
        const s = t[(i + 1) % t.length], f = s[2] ? t[(i + 2) % t.length] : s;
        for (let k = 0; k < (s[2] ? 8 : 1); k++) { const u = k / 8, v = 1 - u; l.push(s[2] ? [v * v * p[0] + 2 * u * v * s[0] + u * u * f[0], v * v * p[1] + 2 * u * v * s[1] + u * u * f[1]] : p); }
      });
      let mieux = [c, 0];
      for (let x = -40; x <= 40; x++) for (let y = -40; y <= 40; y++) {
        const p = [c[0] + x, c[1] + y];
        let dans = false, d = 1e9;
        l.forEach(function (a, i) {
          const b = l[(i + 1) % l.length], w = [b[0] - a[0], b[1] - a[1]], k = Math.max(0, Math.min(1, ((p[0] - a[0]) * w[0] + (p[1] - a[1]) * w[1]) / (w[0] * w[0] + w[1] * w[1] || 1)));
          d = Math.min(d, R.distance(p, [a[0] + k * w[0], a[1] + k * w[1]]));
          if ((a[1] > p[1]) !== (b[1] > p[1]) && p[0] < a[0] + (p[1] - a[1]) * w[0] / w[1]) dans = !dans;
        });
        if (dans && d > mieux[1] + .01) mieux = [p, d];
      }
      return mieux;
    };
    const memoire = [];
    const pieces = function (n) { // seulement les pièces entières
      if (memoire[n]) return memoire[n];
      const l = [];
      for (let j = -2; j < 14; j++) for (let i = -3; i < 14; i++) PAVAGES[n].poser(i, j).forEach(function (t) { if (t.every(function (p) { return p[0] > -1 && p[0] < L + 1 && p[1] > -1 && p[1] < H + 1; })) l.push(t); });
      return (memoire[n] = l);
    };
    const bougerPar = function (q) {
      if (q.O) return function (p) { return [2 * q.O[0] - p[0], 2 * q.O[1] - p[1]]; };
      const a = q.axe[0], d = q.axe[1], n2 = d[0] * d[0] + d[1] * d[1];
      return function (p) { const t = ((p[0] - a[0]) * d[0] + (p[1] - a[1]) * d[1]) / n2; return [2 * (a[0] + t * d[0]) - p[0], 2 * (a[1] + t * d[1]) - p[1]]; };
    };
    const image = function (q) { // rang de la pièce image, ou -1
      const f = bougerPar(q), l = pieces(q.pavage), c = cle(l[q.rang].map(function (p) { const v = f(p); return p[2] ? [v[0], v[1], 1] : v; }));
      return l.findIndex(function (t) { return cle(t) === c; });
    };
    const forme = function (t) {
      const p = t.map(ecran);
      if (!t.some(function (x) { return x[2]; })) return ['polygone', p];
      let d = 'M' + p[0].join(' ');
      for (let i = 1; i < t.length; i++) { if (t[i][2]) { d += 'Q' + p[i].join(' ') + ' ' + p[(i + 1) % t.length].join(' '); i++; } else d += 'L' + p[i].join(' '); }
      return ['chemin', d + 'Z'];
    };
    const bouts = function (axe) { // l'axe, limité à la feuille
      const a = axe[0], d = axe[1], l = [];
      const ajouter = function (t) { const p = [a[0] + t * d[0], a[1] + t * d[1]]; if (p[0] > -1.01 && p[0] < L + 1.01 && p[1] > -1.01 && p[1] < H + 1.01) l.push([t, p]); };
      if (d[0]) { ajouter((-1 - a[0]) / d[0]); ajouter((L + 1 - a[0]) / d[0]); }
      if (d[1]) { ajouter((-1 - a[1]) / d[1]); ajouter((H + 1 - a[1]) / d[1]); }
      l.sort(function (x, y) { return x[0] - y[0]; });
      return l.length < 2 ? null : [l[0][1], l[l.length - 1][1]];
    };
    const texte = function (s, p, t) { MEP.svg('text', { 'class': 'lettre tr-nom', x: p[0].toFixed(1), y: p[1].toFixed(1), 'text-anchor': 'middle' }, s, t); };
    const dessus = function (q) {
      return function (g) {
        if (q.O) { MEP.tracerFormes(g, [['point', ecran(q.O), 'O']]); return; }
        const b = bouts(q.axe).map(ecran), d = R.distance(b[0], b[1]), haut = b[0][1] < b[1][1] ? 0 : 1, p = b[haut], v = b[1 - haut];
        MEP.svg('line', { 'class': 'trait', style: 'stroke:#8a1c12;stroke-width:4', x1: b[0][0], y1: b[0][1], x2: b[1][0], y2: b[1][1] }, g);
        texte(g, q.axe[1][1] === 0 ? [b[1][0] + 24, b[1][1] + 6] : [p[0] + 30 * (v[0] - p[0]) / d + (p[0] > 360 ? 36 : -36), p[1] + 30 * (v[1] - p[1]) / d], '(d)');
      };
    };
    return R.exercice({
      id: '2G5s1ex2',
      titre: 'Retrouver le symétrique',
      questions: 10,
      modules: R.MODULES.concat('zones'),
      tirer: function (numero, alea, partie) {
        if (!partie.ordre) partie.ordre = alea.melange([0, 1, 2, 3, 4, 5, 6, 7, 8, 9]);
        const n = partie.ordre[numero - 1], v = PAVAGES[n], l = pieces(n), axial = !!v.axes && alea.entier(0, 1) === 1;
        return R.jusque(function () {
          const q = { numero: numero, pavage: n, rang: alea.entier(0, l.length - 1) }, t = l[q.rang], c = centre(t);
          if (axial) { q.axe = v.axes(alea.entier(0, 13), c); const b = bouts(q.axe); if (!b || R.distance(b[0], b[1]) < 200) return null; }
          else { const u = alea.un(l), w = u.filter(function (p) { return !p[2]; }), i = alea.entier(0, w.length - 1), a = w[i], m = alea.entier(0, 2); q.O = m === 0 ? a : m === 1 ? milieu(a, w[(i + 1) % w.length]) : centre(u); if (n === 7 && m === 1) return null; q.O = [q.O[0], q.O[1]]; }
          const i = image(q);
          if (i < 0 || i === q.rang) return null;
          const e = centre(l[i]);
          if (R.distance(c, e) < v.loin || (!axial && (Math.abs(c[0] - e[0]) < 5 || Math.abs(c[1] - e[1]) < 5))) return null;
          return q;
        });
      },
      page: function (q) {
        const l = pieces(q.pavage), but = 'p' + image(q), t = l[q.rang], f = bougerPar(q);
        const point = t.filter(function (p) { return !p[2]; })[0], A = ecran(point), B = ecran(f(point));
        return {
          texte: 'Touche l’image de la figure grisée, marquée d’une étoile, par la symétrie ' + (q.O ? 'de centre O.' : 'd’axe (d).'),
          figure: {
            saisie: { type: 'zones', nom: 'figure', nombre: 1, annonce: false, zones: l.map(function (x, i) { return { id: 'p' + i, forme: forme(x), etiquette: 'pièce ' + (i + 1) }; }).filter(function (z, i) { return i !== q.rang; }),
              fond: function (s) { const x = forme(t); MEP.svg(x[0] === 'chemin' ? 'path' : 'polygon', Object.assign({ fill: '#8b939b', stroke: '#1c2733', 'stroke-width': 3 }, x[0] === 'chemin' ? { d: x[1] } : { points: x[1].join(' ') }), s); const e = dedans(t), c = ecran(e[0]), T = Math.min(26, 2 * E * e[1]); MEP.svg('text', { x: c[0].toFixed(1), y: (c[1] + .35 * T).toFixed(1), 'text-anchor': 'middle', 'font-size': T.toFixed(1), fill: '#fff' }, s, '★'); }, dessus: dessus(q) },
            verifier: function (r) { return MEP.comparerZones({ zones: r.figure }, [but]); }, solution: but,
            corriger: function (s) { MEP.svg('line', { 'class': 'trait', style: 'stroke-width:3;stroke-dasharray:8 5', x1: A[0], y1: A[1], x2: B[0], y2: B[1] }, s); [A, B].forEach(function (p) { MEP.svg('circle', { cx: p[0], cy: p[1], r: 5, fill: '#1c2733' }, s); }); }
          },
          plus: l.map(function (x, i) { return 'p' + i; }).filter(function (x, i) { return x !== but && i !== q.rang; }).slice(0, 3).map(function (x) { return [{ figure: x }, 'faux']; }),
          exp: q.O ? 'O est le milieu de tous les segments qui joignent un point et son symétrique : en faisant un demi-tour autour de O, la figure grisée vient sur son image. Les pointillés joignent un point et son image.' : 'La droite (d) est la médiatrice de tous les segments qui joignent un point et son symétrique : en pliant suivant (d), la figure grisée vient sur son image. Les pointillés joignent un point et son image.'
        };
      },
      remarques: { vide: 'Il faut toucher une figure !' },
      aide: function (zone) {
        const s = R.svg(zone, 'À gauche, deux figures symétriques par rapport à un axe ; à droite, deux figures symétriques par rapport à un point', 640, 240);
        const F = [[60, 60], [110, 80], [90, 130], [50, 150]], g = F.map(function (p) { return [300 - p[0], p[1]]; }), D = F.map(function (p) { return [p[0] + 310, p[1] - 20]; }), K = [480, 115], h = D.map(function (p) { return [2 * K[0] - p[0], 2 * K[1] - p[1]]; });
        const joindre = function (a, b) { MEP.svg('line', { 'class': 'trait', style: 'stroke-width:1.5;stroke-dasharray:6 4', x1: a[0], y1: a[1], x2: b[0], y2: b[1] }, s); };
        joindre(F[2], g[2]); joindre(D[1], h[1]);
        MEP.tracerFormes(s, [['polygone', F], ['polygone', g], ['segment', [150, 20], [150, 190]], ['polygone', D], ['polygone', h], ['point', K, 'K']]);
        texte(s, [150, 222], 'pliage'); texte(s, [480, 232], 'demi-tour');
        R.puces(zone, ['*Symétrie axiale :* si on plie suivant l’axe, les deux figures se superposent. L’axe est la médiatrice de tous les segments joignant un point et son symétrique.', '*Symétrie centrale :* si on effectue un demi-tour autour du centre, les deux figures se superposent. Le centre est le milieu de tous les segments joignant un point et son symétrique.', 'Remarque : deux figures symétriques peuvent se chevaucher.']);
      }
    });
  };

  if (typeof module !== 'undefined') module.exports = definir();
  else COMMUNS.reduce(function (avant, f) { return avant.then(function () { return MEP.charger(f + '.js'); }); }, Promise.resolve()).then(function () { MEP.lancer(definir()); });
})(typeof window !== 'undefined' ? window : global);
