/*
 * exercices/communs/5G3compter.js — compter les parallélogrammes d’une figure
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP = racine.MEP || {};
  const C = MEP.compterParas = {};

  /* ---------- Figures : liste de parallélogrammes [origine, vecteur, vecteur], en nombres entiers ---------- */

  // Morceaux d'une même trame : h et s, les deux directions ; [x0, y0, x1, y1] compté le long de h et de s.
  const trame = function (h, s, l) {
    const v = function (x, y) { return [x * h[0] + y * s[0], x * h[1] + y * s[1]]; };
    return l.map(function (t) { return [v(t[0], t[1]), v(t[2] - t[0], 0), v(0, t[3] - t[1])]; });
  };
  C.FIGURES = {
    p3a: [[[0, 0], [75, -27], [-55, 84]], [[-55, 84], [75, -27], [140, 34]], [[0, 0], [75, -27], [85, 118]]], // prisme : ses faces se chevauchent
    p3b: [[[0, 0], [-100, -40], [80, -40]], [[0, 0], [-100, -40], [0, 60]], [[0, 0], [80, -40], [0, 60]]],
    p3c: trame([15, 5], [-12, 17], [[0, 0, 5, 5], [0, 5, 5, 8]]),
    p5a: trame([10, 0], [-4, 10], [[0, 0, 8, 8], [0, 8, 8, 14], [8, 8, 19, 14]]),
    p5b: [[[0, 0], [80, 0], [0, 40]], [[0, 40], [80, 0], [30, 40]], [[80, 40], [90, 0], [30, 40]], [[110, 80], [90, 0], [-20, 80]]],
    p6a: trame([-7, 4], [56, 56], [[0, 0, 5, 1], [5, 0, 15, 1], [15, 0, 20, 1]]),
    p6b: [[[-100, 0], [80, 0], [20, -80]], [[-20, 0], [60, 0], [20, -80]], [[-100, 0], [60, 0], [100, 80]], [[-40, 0], [80, 0], [100, 80]]],
    p6c: [[[0, 0], [36, 22], [-15, 58]], [[36, 22], [54, 33], [-15, 58]], [[0, 0], [-84, 78], [-15, 58]], [[-84, 78], [-28, 26], [-15, 58]]],
    p6d: [[[0, 0], [77, -44], [40, 69]], [[0, 0], [77, -44], [-46, -20]], [[0, 0], [-70, 40], [-46, -20]], [[-46, -20], [-70, 40], [-46, -20]]],
    p7a: trame([-10, 1], [-4, 7], [[0, 0, 5, 10], [5, 0, 10, 10], [5, 10, 10, 21], [10, 10, 20, 21]]),
    p8a: trame([10, 0], [-2, 10], [[8, 0, 16, 6], [0, 6, 8, 10], [8, 6, 16, 10], [16, 6, 20, 10]]),
    p8b: trame([10, 0], [-2, 10], [[0, 0, 8, 6], [0, 6, 8, 10], [8, 6, 16, 10], [16, 6, 20, 10]]),
    p9a: trame([10, 0], [-3, 10], [[0, 0, 12, 10], [12, 0, 18, 10], [0, 10, 12, 16], [12, 10, 18, 16]]),
    p10a: trame([10, 0], [-2, 8], [[0, 0, 4, 10], [4, 0, 10, 10], [10, 0, 18, 10], [18, 0, 24, 10]]),
    p10b: trame([10, 0], [-2, 8], [[0, 0, 6, 10], [0, 10, 6, 20], [6, 10, 15, 20], [15, 10, 24, 20], [15, 5, 24, 10]]),
    p11a: trame([10, 0], [-3, 10], [[6, 0, 10, 6], [0, 6, 6, 12], [6, 6, 10, 12], [10, 6, 18, 12], [6, 12, 10, 16]]),
    p12a: trame([10, 0], [-2, 12], [[0, 0, 4, 5], [4, 0, 8, 5], [0, 5, 4, 10], [4, 5, 8, 10], [8, 5, 18, 10]]),
    p12b: trame([14, 14], [56, -28], [[0, 0, 3, 1], [3, 0, 5, 1], [5, 0, 7, 1], [7, 0, 9, 1], [3, 1, 5, 2]]),
    p12c: trame([15, -13], [23, 59], [[0, 0, 3, 1], [0, 1, 3, 2], [3, 1, 5, 2], [5, 1, 7, 2], [7, 1, 9, 2]]),
    p13a: trame([10, -3], [0, 10], [[0, 0, 6, 4], [6, 0, 17, 4], [17, 0, 23, 4], [17, 4, 23, 10], [17, 10, 23, 14], [10, 10, 17, 14]]),
    p15a: trame([11, -3], [-1, 21], [[0, 2, 5, 5], [5, 2, 9, 5], [9, 2, 16, 5], [16, 2, 23, 5], [9, 0, 16, 2], [9, 5, 16, 8]]),
    p15b: trame([10, 0], [-1, 10], [[0, 0, 6, 4], [0, 4, 6, 12], [6, 4, 14, 12], [0, 12, 6, 18], [6, 12, 14, 18], [14, 12, 25, 18]]),
    p16a: trame([15, -4], [11, 80], [[0, 0, 6, 1], [6, 0, 10, 1], [10, 0, 13, 1], [13, 0, 17, 1], [6, 1, 10, 2], [10, 1, 13, 2]]),
    aide: trame([10, 0], [-3, 10], [[0, 0, 5, 4], [0, 4, 5, 8], [0, 8, 5, 12], [5, 8, 10, 12], [10, 8, 15, 12]]), // exemple de l'aide, jamais demandé
    p18a: trame([20, 7], [-8, 20], [[0, 0, 2, 3], [2, 0, 6, 3], [6, 0, 9, 3], [0, 3, 2, 5], [2, 3, 6, 5], [6, 3, 9, 5]])
  };
  // Une ligne par question ; un nombre de parallélogrammes, puis une figure qui en a ce nombre.
  C.TIRAGE = [[['p3a', 'p3b', 'p3c'], ['p5a', 'p5b']], [['p6a', 'p6b', 'p6c', 'p6d'], ['p7a']], [['p8a', 'p8b'], ['p9a'], ['p10a', 'p10b']], [['p11a'], ['p12a', 'p12b', 'p12c'], ['p13a']], [['p15a', 'p15b'], ['p16a'], ['p18a']]];

  /* ---------- Dénombrement, en nombres entiers ---------- */

  const plus = function (a, b) { return [a[0] + b[0], a[1] + b[1]]; }, vers = function (a, b) { return [b[0] - a[0], b[1] - a[1]]; };
  const croix = function (u, v) { return u[0] * v[1] - u[1] * v[0]; }, scalaire = function (u, v) { return u[0] * v[0] + u[1] * v[1]; };
  C.sommets = function (t) { return [t[0], plus(t[0], t[1]), plus(plus(t[0], t[1]), t[2]), plus(t[0], t[2])]; };
  const cotes = function (p) { return p.map(function (a, i) { return [a, p[(i + 1) % 4]]; }); };
  // Segments les plus longs possibles : les côtés alignés qui se touchent sont réunis.
  C.segments = function (morceaux) {
    let l = morceaux.reduce(function (r, t) { return r.concat(cotes(C.sommets(t))); }, []);
    for (let change = true; change;) {
      change = false;
      for (let i = 0; i < l.length && !change; i += 1) for (let j = i + 1; j < l.length && !change; j += 1) {
        const a = l[i][0], u = vers(a, l[i][1]);
        if (croix(u, vers(a, l[j][0])) || croix(u, vers(a, l[j][1]))) continue;
        const place = function (p) { return scalaire(u, vers(a, p)); }, s = [place(l[j][0]), place(l[j][1])], long = scalaire(u, u);
        if (Math.max(s[0], s[1]) < 0 || Math.min(s[0], s[1]) > long) continue;
        const tous = l[i].concat(l[j]).sort(function (p, q) { return place(p) - place(q); });
        l = l.filter(function (x, k) { return k !== i && k !== j; }).concat([[tous[0], tous[3]]]);
        change = true;
      }
    }
    return l;
  };
  const trace = function (segments, a, b) { // [ab] est-il entièrement dessiné ?
    return segments.some(function (s) {
      const u = vers(s[0], s[1]), long = scalaire(u, u);
      return [a, b].every(function (p) { const v = vers(s[0], p), k = scalaire(u, v); return !croix(u, v) && k >= 0 && k <= long; });
    });
  };
  const dedans = function (p, q) { // p multiplié par 2 pour rester entier
    const s = q.map(function (a, i) { const b = q[(i + 1) % 4]; return croix(vers(a, b), [p[0] - 2 * a[0], p[1] - 2 * a[1]]); });
    return s.every(function (v) { return v > 0; }) || s.every(function (v) { return v < 0; });
  };
  // Tous les parallélogrammes dessinés, avec le nombre de morceaux qui composent chacun ; les plus petits d'abord.
  C.tous = function (nom) {
    const morceaux = C.FIGURES[nom], seg = C.segments(morceaux), points = {}, vus = {}, l = [];
    morceaux.forEach(function (t) { C.sommets(t).forEach(function (p) { points[p.join(';')] = p; }); });
    const P = Object.keys(points).map(function (k) { return points[k]; });
    P.forEach(function (a) {
      P.forEach(function (b, i) {
        if (b === a || !trace(seg, a, b)) return;
        P.slice(i + 1).forEach(function (d) {
          if (d === a || !croix(vers(a, b), vers(a, d)) || !trace(seg, a, d)) return;
          const c = points[plus(b, vers(a, d)).join(';')];
          if (!c || !trace(seg, b, c) || !trace(seg, d, c)) return;
          const cle = [a, b, c, d].map(String).sort().join(' ');
          if (vus[cle]) return;
          vus[cle] = true;
          const s = [a, b, c, d];
          l.push({ s: s, n: morceaux.filter(function (t) { const q = C.sommets(t); return dedans([q[0][0] + q[2][0], q[0][1] + q[2][1]], s); }).length });
        });
      });
    });
    return l.sort(function (x, y) { return x.n - y.n || C.bas(x) - C.bas(y) || x.s[0][0] - y.s[0][0]; });
  };
  C.bas = function (x) { return Math.min.apply(null, x.s.map(function (p) { return p[1]; })); };

  /* ---------- Dessin ---------- */

  C.dessiner = function (zone, nom, titre, schema) {
    const pts = C.FIGURES[nom].reduce(function (r, t) { return r.concat(C.sommets(t)); }, []);
    const x = pts.map(function (p) { return p[0]; }), y = pts.map(function (p) { return p[1]; }), min = function (l) { return Math.min.apply(null, l); }, max = function (l) { return Math.max.apply(null, l); };
    const a = { viewBox: [min(x) - 14, min(y) - 14, max(x) - min(x) + 28, max(y) - min(y) + 28].join(' '), role: 'img', 'aria-label': titre };
    if (schema) a['class'] = 'schema';
    const svg = MEP.svg('svg', a, zone), fond = MEP.svg('g', {}, svg);
    C.segments(C.FIGURES[nom]).forEach(function (s) { MEP.trait(s[0], s[1], svg).setAttribute('style', 'stroke-linecap:round;vector-effect:non-scaling-stroke;stroke-width:' + (schema ? 1.5 : 3)); });
    return { svg: svg, fond: fond };
  };
  C.contour = function (s, parent) { return MEP.svg('path', { d: 'M' + s.map(function (p) { return p.join(' '); }).join('L') + 'Z', style: 'fill:#ffd9a0;stroke:#8a4b00;stroke-width:4;stroke-linejoin:round' }, parent); };
  C.nombre = function (p, texte, parent) { return MEP.svg('text', { x: p[0], y: p[1], dy: '.35em', 'text-anchor': 'middle', style: 'font-size:15px;font-weight:bold;fill:#222;stroke:#fff;stroke-width:3px;paint-order:stroke' }, parent, String(texte)); };
  C.milieu = function (s) { return [(s[0][0] + s[2][0]) / 2, (s[0][1] + s[2][1]) / 2]; };

  // Correction : les parallélogrammes montrés un par un, avec deux boutons.
  C.montrer = function (zone, dessin, nom) {
    const h = MEP.html, l = C.tous(nom), g = MEP.svg('g', {}, dessin.svg), dit = h('span', { role: 'status', style: 'flex:1;text-align:center;font-weight:bold' });
    let i = 0;
    const voir = function (d) {
      i = (i + d + l.length) % l.length;
      MEP.vider(dessin.fond); MEP.vider(g);
      C.contour(l[i].s, dessin.fond);
      C.nombre(C.milieu(l[i].s), i + 1, g);
      dit.textContent = 'Parallélogramme ' + (i + 1) + ' sur ' + l.length;
    };
    const bouton = function (t, d) { return h('button', { type: 'button', 'class': 'touche', style: 'min-width:120px;min-height:44px;font-size:17px', clic: function () { voir(d); } }, t); };
    zone.append(h('div', { style: 'display:flex;align-items:center;padding:4px', 'data-montrer': 'paras' }, [bouton('Précédent', -1), dit, bouton('Suivant', 1)]));
    voir(0);
  };

  if (typeof module !== 'undefined') module.exports = MEP;
})(typeof window !== 'undefined' ? window : global);
