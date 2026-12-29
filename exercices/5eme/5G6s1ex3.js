/*
 * 5G6s1ex3.js — « Nommer des solides »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;

  const L = 190, H = 170;
  const IDS = ['prisme-penche', 'cylindre-penche', 'parallelepipede', 'cylindre', 'prisme-trapeze', 'pave', 'pyramide', 'prisme-triangle', 'cone', 'pave-carre', 'cube'];
  const QUESTIONS = [
    { texte: 'un cube', bons: ['cube'], pieges: { 'pave-carre': 'carree' }, pourquoi: 'Un cube est un prisme droit particulier : toutes ses faces sont des carrés. Deux faces opposées quelconques sont ses bases.' },
    { texte: 'un parallélépipède non rectangle', bons: ['parallelepipede'], pieges: { pave: 'rectangle', 'pave-carre': 'rectangle', cube: 'rectangle' }, pourquoi: 'Un parallélépipède est un prisme dont les six faces sont des parallélogrammes. Celui-ci n’est pas rectangle : certaines de ses faces ne sont pas des rectangles.' },
    { texte: 'un pavé droit à base carrée', bons: ['pave-carre', 'cube'], pieges: { parallelepipede: 'oblique' }, pourquoi: 'Un pavé droit est un prisme droit dont les bases sont des rectangles. Ici, deux faces opposées sont des carrés. Un cube convient aussi, car toutes ses faces sont des carrés.' },
    { texte: 'un prisme droit à base non rectangulaire', bons: ['prisme-trapeze', 'prisme-triangle'], pieges: { 'prisme-penche': 'oblique', parallelepipede: 'oblique', pave: 'rectangulaire', 'pave-carre': 'rectangulaire', cube: 'rectangulaire' }, pourquoi: 'Les faces latérales d’un prisme droit sont des rectangles. Les deux autres faces sont ses bases : ici, un triangle ou un trapèze.' },
    { texte: 'un cylindre de révolution', bons: ['cylindre'], pieges: { 'cylindre-penche': 'oblique' }, pourquoi: 'Un cylindre de révolution s’obtient en faisant tourner un rectangle autour d’un de ses côtés. Ses bases sont des disques et son axe leur est perpendiculaire.' }
  ];
  const dessiner = function (g) { MEP.svg('g', { 'class': 'dessins-5G6s1ex3', style: 'pointer-events:none' }, g); };

  // genre, dimensions, vue, angles droits, codages [sommet, sommet, nombre de traits] : deux dessins par solide.
  const TRAPEZE = [[0, 0], [5, 0], [3, 3], [0, 3]];
  const EGALES = function (a, b, c) { return [['A', 'B', a], ['C', 'D', a], ['E', 'F', a], ['G', 'H', a], ['B', 'C', b], ['D', 'A', b], ['F', 'G', b], ['H', 'E', b], ['A', 'E', c], ['B', 'F', c], ['C', 'G', c], ['D', 'H', c]]; };
  const pave = function (l, p, h, codes) { return ['pave', { longueur: l, largeur: p, hauteur: h, noms: 'ABCDEFGH' }, 'cavaliere', ['ABF', 'FBC', 'ABC'], codes]; };
  // Le parallélépipède est penché dans les deux directions : penché dans une seule, il serait aussi un prisme droit à base non rectangulaire.
  const DESSINS = {
    'prisme-penche': [['prisme', { base: TRAPEZE, hauteur: 5, decalage: [2.4, 0], noms: 'ABCDEFGH' }, 'cavaliere'], ['prisme', { base: [[0, 0], [3.4, 0], [4.6, 3], [0, 3]], hauteur: 5, decalage: [-2.4, 0], noms: 'ABCDEFGH' }, 'cavaliere']],
    parallelepipede: [['prisme', { base: [[0, 0], [4, 0], [4, 3], [0, 3]], hauteur: 5, decalage: [1.6, 1.2], noms: 'ABCDEFGH' }, 'cavaliere'], ['prisme', { base: [[0, 0], [5, 0], [5, 3], [0, 3]], hauteur: 3.4, decalage: [-1.8, 1], noms: 'ABCDEFGH' }, 'cavaliere']],
    'prisme-trapeze': [['prisme', { base: TRAPEZE, hauteur: 3.6, noms: 'ABCDEFGH' }, 'cavaliere', ['BAE', 'ABF', 'FBC', 'DAE']], ['prisme', { base: TRAPEZE, hauteur: 5, axe: 'y', noms: 'ABCDEFGH' }, 'cavaliere', ['BAE', 'ABF', 'FBC', 'DAE']]],
    pave: [pave(5, 3, 3.8, EGALES(1, 2, 3)), pave(3.6, 5, 2.8, EGALES(1, 2, 3))],
    pyramide: [['pyramide', { base: [[0, 0], [4, 0], [4, 4], [0, 4]], hauteur: 5, noms: 'ABCDS' }, [30, 20]], ['pyramide', { base: [[0, 0], [5, 0], [4, 3.4], [0, 3]], hauteur: 4.4, noms: 'ABCDS' }, [-35, 22]]],
    'prisme-triangle': [['prisme', { base: [[0, 0], [5, 0], [2, 3.6]], hauteur: 4, noms: 'ABCDEF' }, [15, 24], ['BAD', 'ABE', 'EBC']], ['prisme', { base: [[0, 0], [4.4, 0], [1.6, 3.4]], hauteur: 6, axe: 'y', noms: 'ABCDEF' }, 'cavaliere', ['BAD', 'ABE', 'EBC']]],
    'pave-carre': [pave(3, 3, 5, EGALES(1, 1, 2)), pave(5.4, 3, 3, EGALES(2, 1, 1))],
    cube: [pave(4, 4, 4, EGALES(1, 1, 1)), ['pave', { longueur: 4, largeur: 4, hauteur: 4, noms: 'ABCDEFGH' }, { cavaliere: [135, .5] }, ['BAE', 'EAD', 'BAD'], EGALES(1, 1, 1)]],
    cone: [['cone', { rayon: 2.4, hauteur: 5 }, [0, 20]], ['cone', { rayon: 2.6, hauteur: 5, axe: 'x' }, [35, 15]]],
    cylindre: [['cylindre', { rayon: 2.2, hauteur: 4.6 }, [0, 20]], ['cylindre', { rayon: 2.2, hauteur: 5, axe: 'x' }, [35, 15]]]
  };
  const ellipse = function (cx, cy, rx, ry, a, b) { const p = function (t) { return (cx + rx * Math.cos(t * Math.PI / 180)).toFixed(1) + ' ' + (cy + ry * Math.sin(t * Math.PI / 180)).toFixed(1); }; let d = 'M' + p(a); for (let t = a + 6; t <= b; t += 6) d += 'L' + p(t); return d; };
  const solide = function (parent, id, tour, p) {
    const g = MEP.svg('g', {}, parent);
    if (id === 'cylindre-penche') { // bases horizontales, génératrices penchées
      const s = tour ? -1 : 1, x = p[0] + 95 - 26 * s, X = p[0] + 95 + 26 * s, y = p[1] + 132, Y = p[1] + 44;
      const trait = function (d, cache) { MEP.svg('path', { d: d, style: 'fill:none;stroke:#1c2733;stroke-width:' + (cache ? '1.8;stroke-dasharray:6 5' : '2.2') }, g); };
      MEP.svg('path', { d: ellipse(x, y, 40, 13, 0, 180) + 'L' + (X - 40) + ' ' + Y + ellipse(X, Y, 40, 13, 180, 360).replace('M', 'L') + 'Z', style: 'fill:#eaf2fa' }, g);
      trait(ellipse(X, Y, 40, 13, 0, 360)); trait(ellipse(x, y, 40, 13, 0, 180)); trait(ellipse(x, y, 40, 13, 180, 360), true);
      trait('M' + (x - 40) + ' ' + y + 'L' + (X - 40) + ' ' + Y + 'M' + (x + 40) + ' ' + y + 'L' + (X + 40) + ' ' + Y);
      return;
    }
    const f = DESSINS[id][tour], rond = id === 'cylindre' || id === 'cone', o = { vue: f[2], noms: false, cadre: [p[0] + 34, p[1] + 26, L - 68, H - 48], marge: 0 };
    if (f[3]) o.droits = f[3];
    if (rond) { o.points = { _O: 'base', _S: id === 'cone' ? 'sommet' : 'haut', _A: ['cercle', 'base', tour ? 0 : -40] }; o.segments = [['_O', '_S', 'fin'], ['_O', '_A', 'fin']]; o.droits = [['_S', '_O', '_A']]; }
    const d = MEP.dessinerSolide(g, MEP.solide(f[0], f[1]), o);
    (f[4] || []).forEach(function (c) {
      const a = d.ecran(c[0]), b = d.ecran(c[1]), n = c[2], l = Math.hypot(b[0] - a[0], b[1] - a[1]), u = [(b[0] - a[0]) / l, (b[1] - a[1]) / l];
      for (let i = 0; i < n; i++) {
        const k = (i - (n - 1) / 2) * 4, m = [(a[0] + b[0]) / 2 + u[0] * k, (a[1] + b[1]) / 2 + u[1] * k], v = [-u[1] * 5 + u[0] * 2, u[0] * 5 + u[1] * 2];
        MEP.svg('path', { d: 'M' + (m[0] - v[0]).toFixed(1) + ' ' + (m[1] - v[1]).toFixed(1) + 'L' + (m[0] + v[0]).toFixed(1) + ' ' + (m[1] + v[1]).toFixed(1), style: 'stroke:#7f0a0d;stroke-width:1.8' }, g);
      }
    });
  };

  const exo = {
    id: '5G6s1ex3',
    titre: 'Nommer des solides',
    questions: 5,
    essais: 2,
    modules: ['figures', 'solides', 'zones'],
    remarques: { vide: 'Il faut toucher une figure !' },
    messages: {
      faux: 'Faux !', oblique: 'Ce solide est penché : il n’est pas droit !', rectangle: 'Ce solide est un parallélépipède rectangle !', carree: 'Un pavé droit à base carrée a deux faces carrées. Regarde bien les codages !',
      rectangulaire: 'La base de ce prisme droit est un rectangle !'
    },
    preparer: function (alea) { return alea.melange([0, 1, 2, 3, 4]); },
    // places : les onze solides dans l'ordre d'affichage ; tours : deux dessins possibles pour chacun.
    tirer: function (numero, alea, partie) { return { type: partie.serie[numero - 1], places: alea.melange(IDS), tours: IDS.map(function () { return alea.entier(0, 1); }) }; },
    verifier: function (q, r) {
      const x = r.zones, t = QUESTIONS[q.type];
      if (!x) return 'vide';
      if (t.bons.indexOf(x) >= 0) return 'juste';
      return (t.pieges || {})[x] || 'faux';
    },
    solution: function (q) { return { zones: QUESTIONS[q.type].bons[0] }; },
    autresJustes: function (q) { return QUESTIONS[q.type].bons.slice(1).map(function (z) { return { zones: z }; }); },
    exemples: function (q) { return IDS.map(function (z) { const r = { zones: z }; return [r, exo.verifier(q, r)]; }).filter(function (x) { return x[1] !== 'juste'; }); },
    numeros: function (q) { return QUESTIONS[q.type].bons.map(function (z) { return q.places.indexOf(z) + 1; }).sort(function (a, b) { return a - b; }); },
    explication: function (q) { const n = exo.numeros(q); return QUESTIONS[q.type].pourquoi + (n.length > 1 ? ' Les solides ' + n.join(' et ') + ' conviennent.' : ' C’est le solide ' + n[0] + '.'); },
    consigne: function (q) { return [MEP.html('p', {}, ['Touche ', MEP.html('strong', {}, QUESTIONS[q.type].texte), '.']), MEP.html('p', { 'class': 'mode' }, 'Les angles droits et les longueurs égales sont codés sur les dessins.')]; },
    place: function (i) { return [(i % 4) * L, Math.floor(i / 4) * H]; },
    large: true,
    saisie: { type: 'zones', nombre: 1, largeur: 4 * 190, hauteur: 3 * 170, zones: function (q) {
      return q.places.map(function (z, i) { const p = exo.place(i); return { id: z, etiquette: 'solide ' + (i + 1), coche: [p[0] + L - 24, p[1] + 22], forme: ['polygone', [[p[0] + 4, p[1] + 4], [p[0] + L - 4, p[1] + 4], [p[0] + L - 4, p[1] + H - 4], [p[0] + 4, p[1] + H - 4]]] }; });
    }, dessus: function (g) { dessiner(g); } },
    figure: function (q, zone, champ) {
      zone.append(champ('zones'));
      const g = zone.querySelector('g.dessins-5G6s1ex3');
      if (g) { MEP.vider(g); q.places.forEach(function (z, i) { const p = exo.place(i); solide(g, z, q.tours[IDS.indexOf(z)], p); MEP.svg('text', { x: p[0] + 20, y: p[1] + 24, style: 'font-size:18px;font-weight:700;text-anchor:middle;fill:#1c2733' }, g, String(i + 1)); }); }
    },
    aide: function (zone) {
      const h = MEP.html, svg = MEP.svg('svg', { viewBox: '0 0 400 220', 'class': 'schema', role: 'img', 'aria-label': 'Prisme droit à base pentagonale' });
      zone.append(svg);
      MEP.dessinerSolide(svg, MEP.solide('prisme', { base: [[0, 0], [4, 0], [5, 2.4], [2.2, 4], [-.6, 2.2]], hauteur: 4, noms: 'ABCDEFGHIJ' }), { vue: [20, 22], noms: false, droits: ['BAF', 'ABG', 'GBC'] });
      zone.append(h('ul', {}, ['Un prisme a deux bases superposables et parallèles. Ses autres faces sont ses faces latérales.', 'Un prisme est droit si ses faces latérales sont des rectangles, comme sur ce dessin. Sinon il est penché. Il peut être couché : la base n’est pas toujours en bas.',
        'Un parallélépipède a six faces, qui sont des parallélogrammes. Si toutes ses faces sont des rectangles, c’est un parallélépipède rectangle, ou pavé droit.', 'Un cube est un pavé droit dont toutes les faces sont des carrés. Un carré est aussi un rectangle.',
        'Un cylindre de révolution s’obtient en faisant tourner un rectangle autour d’un de ses côtés : ses bases sont deux disques, et son axe leur est perpendiculaire.'].map(function (t) { return h('li', {}, t); })));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
