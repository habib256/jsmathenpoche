/*
 * 5G1s6ex2.js — « Symétries dans un pavage »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  /* ---------- Pavage de triangles : 7 colonnes, 4 rangées ; chaque carré est coupé en trois triangles ---------- */

  const C = 96, X0 = 8, Y0 = 34, COLONNES = 7, RANGEES = 4;
  const CARRE = [[[0, 0], [0, 1], [0.5, 1]], [[0, 0], [1, 0], [0.5, 1]], [[1, 0], [1, 1], [0.5, 1]]];
  const triangle = function (genre, i, j, k) { // genre 1 : une rangée sur deux est retournée ; genre 2 : une colonne sur deux
    return CARRE[k].map(function (p) {
      const u = genre === 2 ? [p[1], p[0]] : p.slice();
      if (genre === 2 && i % 2) u[0] = 1 - u[0];
      if (genre === 1 && j % 2) u[1] = 1 - u[1];
      return [X0 + C * (i + u[0]), Y0 + C * (j + u[1])];
    });
  };

  /* ---------- Pavage de tortues : 6 colonnes, 4 rangées ; une tortue sur deux a fait un demi-tour ---------- */

  const L = 112, H = 98, TX = 24, TY = 22; // les têtes du bord restent dans la feuille
  const bosse = function (long, creux, forme) { // un bord : une bosse, puis le même creux ; il est son propre symétrique par rapport à son milieu
    const l = [];
    for (let i = 0; i <= 40; i++) { const t = i / 40, u = t < 0.5 ? (t - 0.26) / 0.17 : (t - 0.74) / 0.17, r = Math.abs(u) >= 1 ? 0 : forme === 'pointe' ? 1 - Math.abs(u) : Math.sqrt(1 - u * u); l.push([(t - 0.5) * long, (t < 0.5 ? 1 : -1) * creux * r]); }
    return l;
  };
  const TORTUE = [].concat( // tête à droite, pattes en haut et en bas, queue à gauche
    bosse(L, 13).map(function (p) { return [p[0], -H / 2 - p[1]]; }), bosse(H, 22).map(function (p) { return [L / 2 + p[1], p[0]]; }),
    bosse(L, 13).map(function (p) { return [-p[0], H / 2 + p[1]]; }), bosse(H, 11, 'pointe').map(function (p) { return [-L / 2 - p[1], -p[0]]; }));
  const place = function (i, j) { const s = (i + j) % 2 ? -1 : 1, x = TX + L * (i + 0.5), y = TY + H * (j + 0.5); return function (p) { return [x + s * p[0], y + s * p[1]]; }; };

  /* ---------- Les pièces ---------- */

  const pieces = function (q) {
    const l = [];
    if (q.genre) for (let j = 0; j < RANGEES; j++) for (let i = 0; i < COLONNES; i++) for (let k = 0; k < 3; k++) l.push({ id: 't' + i + j + k, points: triangle(q.genre, i, j, k), nom: 'triangle ' + (3 * i + k + 1) + ' de la rangée ' + (j + 1) });
    else for (let j = 0; j < 4; j++) for (let i = 0; i < 6; i++) l.push({ id: 'p' + i + j, points: TORTUE.map(place(i, j)), nom: 'tortue ' + (i + 1) + ' de la rangée ' + (j + 1), sens: (i + j) % 2, i: i, j: j });
    return l;
  };
  const centreDe = function (p) { return [0, 1].map(function (k) { return p.reduce(function (s, x) { return s + x[k]; }, 0) / p.length; }); };
  const transformer = function (q, qui) { return function (p) { return [qui === 'd2' ? p[0] : 2 * q.M[0] - (qui === 'd1' ? 2 * (q.M[0] - q.d1) : 0) - p[0], qui === 'd1' ? p[1] : 2 * (qui === 'd2' ? q.d2 : q.M[1]) - p[1]]; }; };
  const imageDe = function (q, l, piece, qui) { // la pièce symétrique, si elle est dans le pavage
    const c = transformer(q, qui)(centreDe(piece.points));
    return l.filter(function (x) { const d = centreDe(x.points); return Math.hypot(c[0] - d[0], c[1] - d[1]) < 1; })[0];
  };
  const exo = {
    id: '5G1s6ex2',
    titre: 'Symétries dans un pavage',
    essais: 2,
    modules: ['figures', 'zones'],
    remarques: { vide: function (q) { return q.genre ? 'Il faut toucher un triangle !' : 'Il faut toucher une tortue !'; }, depart: function (q) { return q.genre ? 'C’est le triangle de départ : touche son symétrique !' : 'C’est la tortue de départ : touche sa symétrique !'; } },
    messages: {
      autre: function (q) { return 'Attention, on demande la symétrie par rapport ' + exo.quoi(q) + ' !'; },
      sens: 'Après un demi-tour, la tortue a la tête de l’autre côté !', faux: 'Faux !'
    },
    // Q1-6 : pavage de triangles ; la droite (d1), puis la droite (d2), puis le point, deux fois. Q7-10 : pavage de tortues, toujours le point.
    tirer: function (numero, alea) {
      for (;;) {
        const q = { genre: numero < 7 ? numero % 2 + 1 : 0, qui: numero < 7 ? ['M', 'd1', 'd2'][numero % 3] : 'M' };
        if (q.genre) {
          const x = alea.parmi(2, [1, 2, 3, 4, 5, 6]), y = alea.parmi(2, [1, 2, 3]);
          q.M = [X0 + C * x[0], Y0 + C * y[0]]; q.d1 = X0 + C * x[1]; q.d2 = Y0 + C * y[1];
        } else q.M = numero % 2 ? [TX + L * (alea.entier(1, 4) + 0.5), TY + H * alea.entier(1, 3)] : [TX + L * alea.entier(2, 4), TY + H * (alea.entier(1, 2) + 0.5)]; // milieu d'un bord
        const l = pieces(q), p = alea.un(l), i = imageDe(q, l, p, q.qui);
        if (!i) continue;
        q.piece = p.id; q.image = i.id;
        return q;
      }
    },
    quoi: function (q) { return q.qui === 'M' ? 'au point M' : 'à la droite (' + q.qui + ')'; },
    consigne: function (q) { return q.genre ? 'Touche le symétrique du triangle colorié par rapport ' + exo.quoi(q) + '.' : 'Touche la symétrique de la tortue coloriée par rapport au point M.'; },
    saisie: function (q) {
      const l = pieces(q), chemin = function (p) { return 'M' + p.map(function (x) { return x[0].toFixed(1) + ' ' + x[1].toFixed(1); }).join('L') + 'Z'; }, donnee = l.filter(function (p) { return p.id === q.piece; })[0];
      return { type: 'zones', nombre: 1, largeur: 720, hauteur: 436, annonce: false, etiquette: 'Pavage : touche la pièce demandée',
        zones: l.map(function (p) { return { id: p.id, forme: ['polygone', p.points], etiquette: p.nom + (p === donnee ? ', colorié au départ'.replace('é ', q.genre ? 'é ' : 'ée ') : '') }; }),
        dessus: function (g) {
          MEP.svg('path', { d: chemin(donnee.points), fill: '#1d5fa8', 'fill-opacity': 0.75, stroke: '#1c2733', 'stroke-width': 2 }, g);
          if (!q.genre) l.forEach(function (t) { // carapace et œil
            const p = place(t.i, t.j), o = t === donnee ? '#fff' : '#5d6b78', trait = function (d, ferme) { MEP.svg('path', { d: 'M' + d.map(p).map(function (x) { return x[0].toFixed(1) + ' ' + x[1].toFixed(1); }).join('L') + (ferme ? 'Z' : ''), fill: 'none', stroke: o, 'stroke-width': 1.6 }, g); };
            const six = [0, 60, 120, 180, 240, 300].map(function (a) { return MEP.polaire(0, 0, 1, a); }), e = p([L / 2 + 10, -H * 0.24]);
            trait(six.map(function (s) { return [30 * s[0] - 4, 28 * s[1]]; }), true); trait(six.map(function (s) { return [14 * s[0] - 4, 13 * s[1]]; }), true);
            six.forEach(function (s) { trait([[14 * s[0] - 4, 13 * s[1]], [30 * s[0] - 4, 28 * s[1]]]); });
            MEP.svg('circle', { cx: e[0], cy: e[1], r: 3.5, fill: t === donnee ? '#fff' : '#1c2733' }, g);
          });
          if (q.genre) [['d1', [q.d1, Y0 - 8], [q.d1, Y0 + 4 * C + 8], [q.d1, 13]], ['d2', [X0 - 6, q.d2], [X0 + 7 * C + 6, q.d2], [X0 + 7 * C + 23, q.d2]]].forEach(function (d) {
            MEP.svg('path', { 'class': 'axe', style: 'stroke:#a81414;stroke-width:3.5', d: 'M' + d[1].join(' ') + 'L' + d[2].join(' ') }, g);
            MEP.svg('text', { x: d[3][0], y: d[3][1], dy: '.35em', 'font-size': 18, 'font-weight': 'bold', style: 'fill:#a81414' }, g, '(' + d[0] + ')');
          });
          MEP.svg('circle', { cx: q.M[0], cy: q.M[1], r: 8, fill: '#a81414', stroke: '#fff', 'stroke-width': 2.5 }, g);
          MEP.svg('text', { x: q.M[0] + 17, y: q.M[1] - 17, dy: '.35em', 'font-size': 20, 'font-weight': 'bold', style: 'fill:#a81414;stroke:#fff;stroke-width:5;paint-order:stroke;stroke-linejoin:round' }, g, 'M');
        } };
    },
    figure: function (q, zone, champ) { zone.append(champ('zones')); },
    solution: function (q) { return { zones: q.image }; },
    autres: function (q, l) { const p = l.filter(function (x) { return x.id === q.piece; })[0]; return q.genre ? ['M', 'd1', 'd2'].filter(function (n) { return n !== q.qui; }).map(function (n) { return imageDe(q, l, p, n); }).filter(Boolean) : []; },
    verifier: function (q, r) {
      const code = MEP.comparerZones(r, q.image);
      if (code !== 'faux') return code;
      if (r.zones === q.piece) return 'depart';
      const l = pieces(q), de = function (id) { return l.filter(function (p) { return p.id === id; })[0]; };
      if (!q.genre) return de(r.zones).sens === de(q.piece).sens ? 'sens' : 'faux';
      return exo.autres(q, l).some(function (p) { return p.id === r.zones; }) ? 'autre' : 'faux';
    },
    exemples: function (q) {
      const l = pieces(q), autres = exo.autres(q, l), p = l.filter(function (x) { return x.id === q.piece; })[0];
      const libre = l.filter(function (x) { return x.id !== q.piece && x.id !== q.image && autres.indexOf(x) < 0; });
      return (q.genre ? [[{ zones: libre[0].id }, 'faux']] : [[{ zones: libre.filter(function (x) { return x.sens === p.sens; })[0].id }, 'sens'], [{ zones: libre.filter(function (x) { return x.sens !== p.sens; })[0].id }, 'faux']]).concat([[{ zones: q.piece }, 'depart']], autres.map(function (x) { return [{ zones: x.id }, 'autre']; }));
    },
    explication: function (q) {
      return q.qui !== 'M' ? 'En pliant le long de la droite (' + q.qui + '), les deux triangles se superposent.' : 'Après un demi-tour autour du point M, ' + (q.genre ? 'les deux triangles' : 'les deux tortues') + ' se superposent.';
    },
    aide: function (zone) {
      const svg = MEP.svg('svg', { viewBox: '0 0 560 200', 'class': 'schema', role: 'img', 'aria-label': 'À gauche, un triangle et son symétrique par rapport à une droite ; à droite, un triangle et son symétrique par rapport à un point' }, zone);
      const grille = function (x, y, n, m) { let d = ''; for (let i = 0; i <= n; i++) d += 'M' + (x + 40 * i) + ' ' + y + 'v' + 40 * m; for (let j = 0; j <= m; j++) d += 'M' + x + ' ' + (y + 40 * j) + 'h' + 40 * n; MEP.svg('path', { d: d, fill: 'none', stroke: '#b9c6d3', 'stroke-width': 1.5 }, svg); };
      const f = function (p, plein) { MEP.svg('path', { d: 'M' + p.map(function (x) { return x.join(' '); }).join('L') + 'Z', fill: plein ? '#1d5fa8' : '#fff', stroke: '#1c2733', 'stroke-width': 2, 'stroke-dasharray': plein ? 'none' : '7 4' }, svg); };
      const fleche = function (a, b) { MEP.svg('path', { d: 'M' + a.join(' ') + 'L' + b.join(' '), fill: 'none', stroke: '#a81414', 'stroke-width': 2, 'stroke-dasharray': '6 5' }, svg); };
      grille(20, 20, 6, 4); grille(300, 20, 6, 4);
      f([[60, 60], [60, 140], [100, 140]], true); f([[220, 60], [220, 140], [180, 140]]);
      f([[340, 20], [340, 100], [380, 100]], true); f([[500, 180], [500, 100], [460, 100]]);
      fleche([60, 60], [220, 60]); fleche([340, 20], [500, 180]);
      MEP.svg('path', { 'class': 'axe', style: 'stroke:#a81414', d: 'M140 8V192' }, svg);
      MEP.svg('circle', { cx: 420, cy: 100, r: 7, fill: '#a81414' }, svg);
      zone.append(MEP.html('ul', {}, ['Par rapport à une droite : imagine que tu plies le pavage le long de cette droite.', 'Par rapport à un point : imagine que tu fais tourner le pavage d’un demi-tour autour de ce point.', 'Suis un sommet de la pièce coloriée : compte les carreaux jusqu’à la droite ou jusqu’au point, puis continue autant de l’autre côté.', 'Relis bien ce qui est demandé : un point ou une droite, et laquelle.'].map(function (t) { return MEP.html('li', {}, t); })));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
