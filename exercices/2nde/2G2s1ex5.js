/*
 * 2G2s1ex5.js — « Avec une isométrie »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const COMMUNS = ['exercices/communs/2G5s1rotations', 'exercices/communs/2G2s1isometries']; // chargé avant l'exercice, qui s'en sert dès sa définition

  const definir = function () {
    const R = MEP.rotations2G5, f1 = { style: '1' }, f2 = { style: '2' }, sol = function (o) { return Object.assign({ si: 'sol' }, o); };
    // Question 5, en centimètres de l'original (échelle 18) : T, puis T1 par translation, T2 par rotation, T3 par symétrie axiale
    const T = [[-8, 2], [-5, 5], [-4, -3]], VECTEUR = [[-9, 6], [-4, 8]], AXE = [[-3, -5], [1, 4]], CENTRE = [-1, -3], ANGLE = 67;
    const carte = function (p) { return [385 + 21 * p[0], 225 - 21 * p[1]]; };
    const quatre = function () {
      const t = T.map(carte), v = VECTEUR.map(carte), a = AXE.map(carte), c = carte(CENTRE), o = {}, poser = function (k, l, style) {
        l.forEach(function (p, i) { o['P' + k + i] = ['point', p[0], p[1], { nom: '' }]; });
        o['t' + k] = ['polygone', 'P' + k + 0, 'P' + k + 1, 'P' + k + 2, { style: style }];
        const m = [0, 1].map(function (i) { return (l[0][i] + l[1][i] + l[2][i]) / 3; });
        o['n' + k] = ['texte', m[0], m[1], k ? 'T' + k : 'T'];
      };
      poser(0, t, '1');
      poser(1, t.map(function (p) { return [p[0] + v[1][0] - v[0][0], p[1] + v[1][1] - v[0][1]]; }), '2');
      poser(2, t.map(function (p) { return R.tourner(p, c, ANGLE); }), '3');
      poser(3, t.map(function (p) { const d = [a[1][0] - a[0][0], a[1][1] - a[0][1]], k = ((p[0] - a[0][0]) * d[0] + (p[1] - a[0][1]) * d[1]) / (d[0] * d[0] + d[1] * d[1]); return [2 * (a[0][0] + k * d[0]) - p[0], 2 * (a[0][1] + k * d[1]) - p[1]]; }), '2');
      Object.assign(o, { U: ['point', t[1][0], t[1][1], { cache: true }], W: ['point', t[1][0] + v[1][0] - v[0][0], t[1][1] + v[1][1] - v[0][1], { cache: true }], u: ['vecteur', 'U', 'W', sol({ nom: 'u' })],
        X: ['point', a[0][0], a[0][1], { cache: true }], Y: ['point', a[1][0], a[1][1], { cache: true }], d: ['droite', 'X', 'Y', sol({ nom: '(d)' })], O: ['point', c[0], c[1], sol()] });
      return o;
    };
    const fig = function (q) {
      const c = q.cas, o = {}, p = q.p;
      if (c === 5) return { objets: quatre(), mobiles: [], titre: 'Quatre triangles T, T1, T2 et T3' };
      Object.keys(p).forEach(function (x) { o[x] = ['point', p[x][0], p[x][1]]; });
      if (c === 1) {
        Object.assign(o, { D: ['image', 'C', 'translation', 'B', 'A'], F: ['image', 'E', 'translation', 'B', 'A'], q1: ['polygone', 'A', 'B', 'C', 'D', f1], q2: ['polygone', 'A', 'B', 'E', 'F', f2], s1: ['segment', 'D', 'F', { style: 'epais' }], s2: ['segment', 'C', 'E', { style: 'epais' }],
          v: ['vecteur', 'B', 'A', sol({ style: '3' })], v1: ['vecteur', 'E', 'F', sol({ style: '3' })], v2: ['vecteur', 'C', 'D', sol({ style: '3' })] });
      } else if (c === 2) {
        Object.assign(o, { t: ['polygone', 'A', 'B', 'C', f1], I: ['milieu', 'A', 'C'], J: ['milieu', 'A', 'B'], K: ['milieu', 'B', 'C'], k1: ['codage', 'A', 'I', 2], k2: ['codage', 'I', 'C', 2], k3: ['codage', 'A', 'J', 2], k4: ['codage', 'J', 'B', 2], k5: ['codage', 'B', 'K', 1], k6: ['codage', 'K', 'C', 1],
          s1: ['segment', 'B', 'I', { style: 'epais' }], s2: ['segment', 'C', 'J', { style: 'epais' }], d: ['droite', 'A', 'K', sol({ style: '3' })] });
      } else if (c === 3) {
        Object.assign(o, { D: ['image', 'A', 'translation', 'B', 'C'], t1: ['polygone', 'A', 'B', 'D', f1], t2: ['polygone', 'C', 'D', 'B', f2], s: ['segment', 'A', 'C'], O: ['milieu', 'A', 'C'], k1: ['codage', 'A', 'O', 1], k2: ['codage', 'O', 'C', 1], k3: ['codage', 'B', 'O', 2], k4: ['codage', 'O', 'D', 2],
          w: ['cercle', 'O', 12, sol({ style: '3' })] });
      } else {
        o.K = ['point', q.K[0], q.K[1], { cache: true, inerte: true }];
        ['A', 'B', 'C'].forEach(function (x) { o[x + '’'] = ['image', x, 'rotation', 'K', q.angle, 'indirect']; });
        Object.assign(o, { t1: ['polygone', 'A', 'B', 'C', f1], t2: ['polygone', 'A’', 'B’', 'C’', f2] });
        return { objets: o, mobiles: ['A', 'B', 'C'], garder: ['A', 'B', 'C', 'A’', 'B’', 'C’'], titre: 'Le triangle ABC et son image A’B’C’', accepte: ouvert,
          mesures: ['A', 'B', 'C'].map(function (x) { return { nom: 'Angle ' + x + 'O' + x + '’', valeur: function (g) { return g.existe('O') ? g.angle(x, 'O', x + '’') : NaN; }, unite: '°', si: function (g) { return g.existe('O'); } }; }) };
      }
      return { objets: o, mobiles: [], titre: ['', 'Deux parallélogrammes ABCD et ABEF', 'Un triangle ABC isocèle en A', 'Un parallélogramme ABCD de centre O'][c] };
    };
    // Les médiatrices de [AA’] et [BB’] se coupent nettement
    const ouvert = function (g) {
      const K = g.point('K'), cap = function (x) { return MEP.direction(K, g.point(x)); };
      return ['A', 'B', 'C'].every(function (x) { return g.distance('K', x) > 45; }) && [['A', 'B'], ['B', 'C'], ['A', 'C']].every(function (c) { const e = Math.abs(cap(c[0]) - cap(c[1])) % 180; return e > 12 && e < 168; }) && g.angle('A', 'C', 'B') > 15 && g.angle('A', 'B', 'C') > 15 && g.angle('B', 'A', 'C') > 15;
    };
    const NATURES = [['rotation', 'une rotation'], ['axiale', 'une symétrie axiale'], ['translation', 'une translation']];
    return R.exercice({
      id: '2G2s1ex5',
      titre: 'Avec une isométrie',
      essais: 1,
      tirer: function (numero, alea, partie) {
        if (!partie.ordre) partie.ordre = alea.melange([1, 2, 3]);
        const c = numero < 4 ? partie.ordre[numero - 1] : numero, r = function (x, sx, a, y, sy, b) { return R.cm(x + sx * .1 * alea.entier(0, a), y + sy * .1 * alea.entier(0, b)).map(Math.round); };
        if (c === 5) return { numero: numero, cas: c };
        return R.jusque(function () {
          const q = { numero: numero, cas: c };
          if (c === 1) q.p = { A: r(0, 1, 9, 0, 1, 9), B: r(-4, -1, 9, 1, 1, 9), C: r(-3, -1, 9, 0, -1, 9), E: r(-1, -1, 9, 2, 1, 9) };
          if (c === 2) {
            q.p = { A: r(-3, -1, 19, 0, 1, 9), B: r(3, 1, 14, 2, 1, 9) };
            const l = R.distance(q.p.A, q.p.B), t = alea.entier(330, 354) * Math.PI / 180;
            q.p.C = [q.p.A[0] + l * Math.cos(t), q.p.A[1] - l * Math.sin(t)].map(function (x) { return Math.round(x * 100) / 100; });
          }
          if (c === 3) q.p = { A: r(-1, -1, 19, 2, 1, 14), B: r(3, 1, 9, 0, 1, 9), C: r(0, 1, 9, -1, -1, 9) };
          if (c === 4) { q.p = { A: r(-5, -1, 9, 1, 1, 9), B: r(-3, -1, 9, 3, 1, 9), C: r(-2, -1, 9, 0, -1, 9) }; q.K = r(0, -1, 9, -1, -1, 9); q.angle = alea.entier(50, 109); }
          const d = fig(q), g = MEP.figureDe(d, ''), l = Object.keys(d.objets).filter(function (x) { return /^[A-Z]’?$/.test(x); }).map(function (x) { return g.point(x); });
          if (!l.every(function (x) { return x[0] > 28 && x[0] < 692 && x[1] > 28 && x[1] < 392; }) || l.some(function (x, i) { return l.some(function (y, j) { return i < j && R.distance(x, y) < 22; }); })) return null;
          return c === 4 && !ouvert(g) ? null : q;
        });
      },
      page: function (q) {
        const c = q.cas, d = fig(q);
        if (c === 1) return { fig: d, texte: ['ABCD et ABEF sont deux parallélogrammes. Les triangles DAF et CBE sont isométriques, car le triangle DAF est l’image du triangle CBE par la translation qui transforme', '{a}'], att: { a: R.liste('BA', [['AB', 'A en B'], ['BA', 'B en A'], ['CB', 'C en B']], { boutons: true }) },
          exp: 'ABEF est un parallélogramme : la translation qui transforme B en A transforme aussi E en F. De même, ABCD est un parallélogramme : elle transforme C en D. DAF est donc l’image de CBE par la translation qui transforme B en A.' };
        if (c === 2) return { fig: d, texte: ['ABC est un triangle isocèle en A. I, J et K sont les milieux respectifs des segments [AC], [AB] et [BC].', 'Les triangles BIC et BJC sont isométriques, car le triangle BJC est l’image du triangle BIC par la symétrie d’axe', '{a}'], att: { a: R.liste('AK', [['IJ', '(IJ)'], ['BI', '(BI)'], ['AK', '(AK)']], { boutons: true }) },
          exp: 'ABC est un triangle isocèle en A, donc la médiane issue de A est un axe de symétrie du triangle ABC. La symétrie d’axe (AK) échange B et C, ainsi que I et J : le triangle BJC est l’image du triangle BIC.' };
        if (c === 3) return { fig: d, texte: ['ABCD est un parallélogramme de centre O.', 'Les triangles ABD et CDB sont isométriques, car le triangle CDB est l’image du triangle ABD par la symétrie centrale de centre', '{a}'], att: { a: R.liste('O', [['O', 'O'], ['A', 'A'], ['B', 'B']], { boutons: true }) },
          exp: 'O est le centre de symétrie du parallélogramme : la symétrie de centre O échange A et C, ainsi que B et D. CDB est donc l’image de ABD par la symétrie de centre O.' };
        if (c === 4) return { texte: ['Les triangles ABC et A’B’C’ sont isométriques, car l’un est l’image de l’autre par une rotation qui transforme A en A’, B en B’ et C en C’.', 'Construis le centre O de cette rotation, puis donne une valeur approchée au degré de l’angle de cette rotation.', 'Angle de la rotation : {a}°'], att: { a: R.nombre(q.angle) },
          figure: { saisie: { type: 'figure-dynamique:outils', nom: 'figure', outils: ['mediatrice', 'segment', 'milieu', 'perpendiculaire', 'intersection', 'cercle', 'nommer'], noms: ['O'], depart: d }, solution: MEP.ecrireConstruction({ d1: ['mediatrice', 'A', 'A’'], d2: ['mediatrice', 'B', 'B’'], O: ['intersection', 'd1', 'd2'] }),
            verifier: function (r) { return MEP.verifierConstruction(d, r.figure, function (g) { return !g.existe('O') ? 'absent' : R.distance(g.point('O'), g.point('K')) < .5; }); } },
          plus: [], exp: 'Le centre de la rotation est équidistant de A et de A’ : il appartient donc à la médiatrice de [AA’]. De même, il appartient à la médiatrice de [BB’]. O est le point commun de ces deux droites, et ^AOA’^ = ^BOB’^ = ' + q.angle + '°.' };
        return { fig: d, texte: ['On affirme que les triangles T, T1, T2 et T3 sont isométriques, car :', 'T1 est l’image de T par {a}', 'T2 est l’image de T par {b}', 'T3 est l’image de T par {c}'], att: { a: R.liste('translation', NATURES), b: R.liste('rotation', NATURES), c: R.liste('axiale', NATURES) },
          exp: 'T1 est l’image de T par la translation de vecteur vec(u), T2 par la rotation de centre O et d’angle ' + ANGLE + '° dans le sens direct, T3 par la symétrie d’axe (d). Ces transformations conservent les longueurs : les quatre triangles sont isométriques.' };
      },
      toujoursExpliquer: true,
      remarques: {
        vide: function (q) { return q.cas === 4 ? 'Il faut construire le centre O de la rotation !' : 'Il faut choisir une réponse !'; },
        incomplet: function (q, r) { return q.cas === 5 ? 'Il faut répondre pour T1, T2 et T3 !' : r && r.figure ? 'Il faut saisir une valeur pour l’angle de la rotation !' : 'Il faut construire le centre O de la rotation !'; },
        absent: 'Il faut construire le centre O de la rotation, et lui donner son nom avec l’outil « Nommer » !'
      },
      messages: { deforme: 'Le point O n’est placé qu’à l’œil : construis-le avec les outils !' },
      aide: function (zone) {
        R.puces(zone, ['Une translation, une rotation, une symétrie axiale ou une symétrie centrale transforme un triangle en un triangle isométrique.', '*Translation :* la figure glisse sans tourner.', '*Symétrie axiale :* la figure est retournée, comme si on pliait la feuille suivant l’axe.', '*Rotation :* la figure tourne autour du centre. Le centre est à égale distance d’un point et de son image : il est sur la médiatrice du segment qui les joint.', '*Symétrie centrale :* c’est un demi-tour. Le centre est le milieu du segment qui joint un point et son image.']);
      }
    });
  };

  if (typeof module !== 'undefined') module.exports = definir();
  else COMMUNS.reduce(function (avant, f) { return avant.then(function () { return MEP.charger(f + '.js'); }); }, Promise.resolve()).then(function () { MEP.lancer(definir()); });
})(typeof window !== 'undefined' ? window : global);
