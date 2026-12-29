/*
 * 5G5s3ex5.js — « Utiliser les propriétés (bis) »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;

  // Les dix figures. droites : [bout, bout, nom] ; le reste est expliqué dans 5G5coder.js. Les mesures des dessins sont exactes.
  // raisons : [donnée, donnée, conclusion], la première sert de correction.
  const sur = function (a, b, t) { return [a[0] + t * (b[0] - a[0]), a[1] + t * (b[1] - a[1])]; };
  const vers = function (p, r, d) { return [p[0] + r * Math.cos(d * Math.PI / 180), p[1] + r * Math.sin(d * Math.PI / 180)]; };
  const couper = function (a, b, c, d) { // point commun à (ab) et (cd)
    const u = [b[0] - a[0], b[1] - a[1]], v = [d[0] - c[0], d[1] - c[1]];
    return sur(a, b, ((c[0] - a[0]) * v[1] - (c[1] - a[1]) * v[0]) / (u[0] * v[1] - u[1] * v[0]));
  };
  const deux = function () { // (xx’) et (yy’) parallèles
    return { x: [80, 145], 'x’': [640, 115], y: [80, 320], 'y’': [640, 290] };
  };
  const FIGURES = [
    function () {
      const p = deux(); p.z = [450, 35]; p['z’'] = [270, 390]; p.A = couper(p.x, p['x’'], p.z, p['z’']); p.B = couper(p.y, p['y’'], p.z, p['z’']);
      return { points: p, droites: [['x', 'x’', 'xx’'], ['y', 'y’', 'yy’'], ['z', 'z’', 'zz’']], angles: ['xAz’', 'y’Bz', 'zAx’', 'yBz’', 'y’Bz’'] };
    },
    function () {
      const p = { x: [80, 205], 'x’': [640, 185], y: [80, 345], 'y’': [640, 325], D: [420, 50] }; p.A = sur(p.y, p['y’'], .52); p.B = couper(p.x, p['x’'], p.A, p.D); p.C = sur(p.y, p['y’'], .16);
      return { points: p, droites: [['x', 'x’', 'xx’'], ['y', 'y’', 'yy’'], ['A', 'D', 'AD'], ['C', 'D', 'CD']], angles: ['y’AD', 'x’BD', 'x’BA', 'DAC'] };
    },
    function () {
      const p = { A: [150, 90], B: [420, 75], D: [250, 345], E: [610, 325] }; p.C = couper(p.A, p.E, p.B, p.D);
      return { points: p, droites: [['A', 'B', 'AB'], ['D', 'E', 'DE'], ['B', 'D', 'BD'], ['A', 'E', 'AE']], angles: ['ABC', 'CDE', 'BAC', 'CED', 'BCE'], raisons: [['par:0-1', 'sec:2', 'ang:0-1'], ['par:0-1', 'sec:3', 'ang:2-3']] };
    },
    function () {
      const p = { x: [80, 285], 'x’': [640, 300], y: [80, 125], 'y’': [640, 140], z: [470, 40], 'z’': [330, 395] }; p.A = couper(p.y, p['y’'], p.z, p['z’']); p.B = couper(p.x, p['x’'], p.z, p['z’']); p.C = sur(p.y, p['y’'], .2);
      return { points: p, droites: [['x', 'x’', 'xx’'], ['y', 'y’', 'yy’'], ['z', 'z’', 'zz’'], ['B', 'C', 'BC']], angles: ['CAB', 'xBz’', 'x’Bz’', 'zAy’', 'ACB'] };
    },
    function () {
      const p = { A: [190, 95], B: [430, 85], D: [120, 300] }; p.C = [p.D[0] + 240, p.D[1] - 10]; p.y = sur(p.D, p.C, 2.1);
      return { points: p, droites: [['A', 'D', 'AD'], ['B', 'C', 'BC'], ['D', 'y', 'DC'], ['A', 'B', 'AB']], angles: ['ADC', 'BCy', 'BCD', 'DAB', 'ABC'] };
    },
    function () {
      const p = { x: [80, 110], 'x’': [640, 130], y: [80, 300], 'y’': [640, 320] }; p.B = sur(p.x, p['x’'], .62); p.A = sur(p.y, p['y’'], .42); p.C = sur(p.x, p['x’'], .2);
      return { points: p, droites: [['x', 'x’', 'xx’'], ['y', 'y’', 'yy’'], ['A', 'B', 'AB'], ['A', 'C', 'AC']], angles: ['ABC', 'BAy’', 'ABx’', 'BCA'], raisons: [['ang:0-1', 'sec:2', 'par:0-1']] };
    },
    function () {
      const p = { x: [70, 325], 'x’': [650, 325], A: [170, 325], B: [410, 325] }; p.D = vers(p.A, 235, -58); p.C = vers(p.B, 150, -58); p.u = vers(p.B, 275, -58); p.y = sur(p.D, p.C, -.55); p['y’'] = sur(p.D, p.C, 1.75);
      return { points: p, droites: [['x', 'x’', 'xx’'], ['y', 'y’', 'yy’'], ['A', 'D', 'AD'], ['B', 'u', 'BC']], angles: ['DAB', 'CBx’', 'DCB', 'uCy’'], raisons: [['ang:0-1', 'sec:0', 'par:2-3']] };
    },
    function () {
      const p = { A: [170, 80], B: [430, 95], C: [215, 315] }; p.E = sur(p.B, p.C, .46); p.D = couper(p.A, p.E, p.C, [p.C[0] + 260, p.C[1] + 15]);
      return { points: p, droites: [['A', 'B', 'AB'], ['C', 'D', 'CD'], ['A', 'D', 'AD'], ['B', 'C', 'BC']], angles: ['AEB', 'CED', 'EAB', 'CDE', 'ABE'], raisons: [['ang:2-3', 'sec:2', 'par:0-1']] };
    },
    function () {
      const p = { B: [330, 385] }; p.C = vers(p.B, 215, -70); p.u = vers(p.B, 355, -70); p.D = vers(p.B, 270, -35); p.t = vers(p.C, 215, -35); p.A = couper(p.C, vers(p.C, 100, 145), p.B, vers(p.B, 100, -148)); p.y = vers(p.C, 260, -149);
      return { points: p, droites: [['A', 't', 'AC'], ['B', 'D', 'BD'], ['B', 'u', 'BC'], ['A', 'B', 'AB'], ['C', 'y', 'Cy']], angles: ['uCt', 'CBD', 'uCy', 'CBA'], mesures: { uCt: '35°', CBD: '35°', uCy: '79°', CBA: '78°' }, raisons: [['ang:0-1', 'sec:2', 'par:0-1']] };
    },
    function () {
      const p = { x: [50, 70], 'x’': [670, 70], A: [110, 70], D: [330, 70] }; p.C = couper(p.A, vers(p.A, 100, 41), [0, 350], [100, 350]); p.F = couper(p.D, vers(p.D, 100, 42), [0, 350], [100, 350]); p.u = [120, 350]; p.E = sur(p.D, p.F, .52); p['y’'] = vers(p.E, 180, 1); p.y = vers(p.E, 400, 181); p.B = couper(p.A, p.C, p.y, p['y’']);
      return { points: p, droites: [['x', 'x’', 'AD'], ['u', 'F', 'CF'], ['A', 'C', 'AC'], ['D', 'F', 'DF'], ['y', 'y’', 'yy’']], angles: ['DAB', 'uCB', 'x’DE', 'y’EF'], mesures: { DAB: '41°', uCB: '41°', 'x’DE': '42°', 'y’EF': '41°' }, raisons: [['ang:0-1', 'sec:2', 'par:0-1']] };
    }
  ];
  const MEMES = 'Les droites (xx’) et (yy’) sont parallèles.';
  const ENONCES = [MEMES, MEMES, 'Les droites (AB) et (DE) sont parallèles.', MEMES, 'ABCD est un parallélogramme.', 'Les angles ABC et BAy’ ont la même mesure.', 'DAB = CBx’ et DCB = uCy’.', 'AEB = CED et EAB = CDE.', 'uCt = 35°, uCy = 79°, CBA = 78° et CBD = 35°.', 'DAB = 41°, x’DE = 42°, uCB = 41° et y’EF = 41°.'];
  // Propriété encadrée : angles correspondants ou alternes-internes ; les cinq premières vont des parallèles aux angles.
  const GENRES = ['alternes-internes', 'correspondants', 'alternes-internes', 'correspondants', 'correspondants', 'alternes-internes', 'correspondants', 'alternes-internes', 'correspondants', 'alternes-internes'];
  const PLUS = { 5: 'Les côtés opposés d’un parallélogramme sont parallèles. ', 9: 'Les angles uCy et CBA n’ont pas la même mesure. ', 10: 'Les angles x’DE et y’EF n’ont pas la même mesure. ', 7: 'Les angles DCB et uCy’ sont opposés par le sommet : ils ne servent pas ici. ', 8: 'Les angles AEB et CED sont opposés par le sommet : ils ne servent pas ici. ' };

  const exo = {
    id: '5G5s3ex5',
    titre: 'Utiliser les propriétés (bis)',
    essais: 2,
    modules: ['figures', 'exercices/communs/5G5angles', 'exercices/communs/5G5coder'],
    remarques: { vide: 'Code la figure avant de valider !', incomplet: 'Ta réponse est incomplète ! Il faut deux données, puis la conclusion.' },
    messages: { conclusion: 'Tes données sont justes ! Mais ce n’est pas la conclusion que donne la propriété.', echange: 'Une de tes données est en fait la conclusion !', faux: 'Tes données ne sont pas celles qu’il faut pour utiliser cette propriété !' },
    tirer: function (numero, alea) { return { numero: numero, miroir: alea.entier(0, 1) }; },
    plan: function (q) {
      const f = FIGURES[q.numero - 1]();
      if (q.miroir) Object.keys(f.points).forEach(function (n) { f.points[n] = [720 - f.points[n][0], f.points[n][1]]; });
      f.raisons = f.raisons || [['par:0-1', 'sec:2', 'ang:0-1']];
      return f;
    },
    solution: function (q) { return MEP.coder5.solution(exo.plan(q).raisons[0]); },
    verifier: function (q, r) { return MEP.coder5.verifier(exo.plan(q).raisons, r); },
    autresJustes: function (q) { return exo.plan(q).raisons.slice(1).map(MEP.coder5.solution); },
    exemples: function (q) {
      const f = exo.plan(q), s = f.raisons[0], C = MEP.coder5, d = function (a, b, c) { return C.solution([a, b, c]); }, direct = q.numero < 6, faux = direct ? 'ang:0-2' : 'par:0-3';
      return [[{ donnees: s[0], conclusion: '' }, 'incomplet'], [d(s[0], s[1], faux), 'conclusion'], [d(s[2], s[1], s[0]), 'echange'], [d(direct ? 'par:0-2' : 'ang:0-3', s[1], s[2]), 'faux'], [d(s[0], direct ? 'sec:1' : 'sec:3', s[2]), 'faux']];
    },
    propriete: function (q) {
      const h = MEP.html, g = GENRES[q.numero - 1], f = function (t) { return h('strong', { style: 'color:inherit' }, t); };
      return h('p', { style: 'margin:6px 0;padding:8px 10px;border:2px solid #1f5078;border-radius:8px;background:#eef4f9' }, q.numero < 6
        ? [f('Si '), 'deux droites parallèles sont coupées par une sécante, ', f('alors '), 'elles forment des angles ' + g + ' de même mesure.']
        : [f('Si '), 'deux droites sont coupées par une sécante en formant des angles ' + g + ' de même mesure, ', f('alors '), 'elles sont parallèles.']);
    },
    consigne: function (q) {
      const h = MEP.html;
      return [h('p', {}, h('strong', {}, 'Énoncé')), h('p', {}, MEP.angles5.chapeaux(ENONCES[q.numero - 1], exo.plan(q).angles)), exo.propriete(q), h('p', {}, 'Code sur la figure les deux données qui permettent d’utiliser cette propriété, puis la conclusion.')];
    },
    explication: function (q) {
      const f = exo.plan(q), C = MEP.coder5, r = f.raisons[0], t = function (c) { return C.phrase(f, c); }, x = t(r[0]);
      return MEP.angles5.chapeaux((PLUS[q.numero] || '') + x[0].toUpperCase() + x.slice(1) + ', et ' + t(r[1]) + '. Donc ' + t(r[2]) + '.', f.angles);
    },
    saisie: [],
    figure: function (q, zone) { const f = exo.plan(q); return MEP.coder5.creer(zone, f, f.raisons[0]); },
    aide: function (zone) {
      const h = MEP.html, C = MEP.coder5, p = { B: [90, 90], C: [500, 75], D: [90, 250], F: [500, 235], A: [380, 25], E: [190, 300] };
      p.G = couper(p.B, p.C, p.A, p.E); p.H = couper(p.D, p.F, p.A, p.E);
      const f = { points: p, droites: [['B', 'C', 'BC'], ['D', 'F', 'DF'], ['A', 'E', 'AE']], angles: ['AGC', 'AHF'] };
      const svg = MEP.svg('svg', { viewBox: '50 0 500 325', 'class': 'schema', role: 'img', 'aria-label': 'Les droites (BC) et (DF), codées parallèles, sont coupées par la sécante (AE) en G et H ; les angles AGC et AHF sont codés de même mesure' }, zone);
      C.dessiner(svg, f, ['par:0-1', 'sec:2', 'ang:0-1']);
      zone.append(h('p', {}, 'Exemple : (BC) et (DF) sont parallèles, avec la propriété « … alors elles forment des angles correspondants de même mesure ».'),
        h('ul', {}, [h('li', {}, 'Données (après « si ») : (BC) // (DF), et la sécante (AE).'), h('li', {}, MEP.angles5.chapeaux('Conclusion (après « alors ») : AGC = AHF.', f.angles)), h('li', {}, 'Si la propriété commence par des angles de même mesure, ce sont eux la donnée, avec la sécante.'), h('li', {}, 'Alternes-internes : de part et d’autre de la sécante, entre les deux droites. Correspondants : du même côté de la sécante, dans la même position.')]),
        h('p', {}, 'Choisis un codage, puis touche la figure. Pour enlever un codage, touche-le sous la figure.'));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
