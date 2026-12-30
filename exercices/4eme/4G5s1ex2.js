/*
 * 4G5s1ex2.js — « Reconnaître, nommer »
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
  const IDS = ['quadri', 'cylindre-penche', 'penche', 'cylindre', 'penta', 'pave', 'carree', 'prisme', 'cone', 'pave-carre', 'tetra1', 'tetra2'];
  const TRAPUS = { 'cylindre-penche': 'oblique', penche: 'oblique', pave: 'rectangle', prisme: 'triangle' };
  const PYRAMIDES = { penta: 'cinq', tetra1: 'trois', tetra2: 'trois' };
  const QUESTIONS = [
    { texte: 'un prisme droit à base carrée', bons: ['pave-carre'], pieges: TRAPUS, pourquoi: 'Les faces latérales d’un prisme droit sont des rectangles. D’après les codages, ses bases sont des carrés.' },
    { texte: 'un cylindre de révolution', bons: ['cylindre'], pieges: { 'cylindre-penche': 'oblique' }, pourquoi: 'Un cylindre de révolution s’obtient en faisant tourner un rectangle autour d’un de ses côtés. L’axe est perpendiculaire aux bases.' },
    { texte: 'un cône de révolution', bons: ['cone'], pieges: {}, pourquoi: 'Un cône de révolution s’obtient en faisant tourner un triangle rectangle autour d’un côté de l’angle droit. Sa base est un disque.' },
    { texte: 'un tétraèdre', bons: ['tetra1', 'tetra2'], pieges: { quadri: 'pastetra', carree: 'pastetra', penta: 'pastetra' }, pourquoi: 'Un tétraèdre est une pyramide à base triangulaire : il a quatre faces, toutes triangulaires.' },
    { texte: 'une pyramide dont la base est un quadrilatère', bons: ['quadri', 'carree'], pieges: PYRAMIDES, pourquoi: 'La base de cette pyramide a quatre côtés, et ses quatre faces latérales sont des triangles qui ont un sommet commun. Un carré est un quadrilatère.' }
  ];
  const NATURES = [
    { id: 'quadri', texte: 'une pyramide dont la base est un quadrilatère', dessins: [['quadri', 0], ['quadri', 1], ['carree', 0], ['carree', 1]], pourquoi: 'Ses faces latérales sont des triangles qui ont un sommet commun, et sa base a quatre côtés.' },
    { id: 'cylindre', texte: 'un cylindre de révolution', dessins: [['cylindre', 0], ['cylindre', 1]], pourquoi: 'Il s’obtient en faisant tourner un rectangle autour d’un de ses côtés. Ses deux bases sont des disques.' },
    { id: 'cone', texte: 'un cône de révolution', dessins: [['cone', 0], ['cone', 1]], pourquoi: 'Il s’obtient en faisant tourner un triangle rectangle autour d’un côté de l’angle droit. Il a une seule base, un disque.' },
    { id: 'prisme', texte: 'un prisme', dessins: [['prisme', 0], ['prisme', 1], ['penche', 0], ['penche', 1]], pourquoi: 'Il a deux bases superposables et parallèles, et ses faces latérales sont des parallélogrammes.' },
    { id: 'tetra', texte: 'une pyramide à base triangulaire', dessins: [['tetra1', 0], ['tetra1', 1], ['tetra2', 0], ['tetra2', 1]], pourquoi: 'Ses quatre faces sont des triangles : c’est un tétraèdre.' }
  ];

  // Deux dessins par solide : genre, dimensions, vue, angles droits, codages [sommet, sommet, nombre de traits].
  const EGALES = function (a, b, c) { return [['A', 'B', a], ['C', 'D', a], ['E', 'F', a], ['G', 'H', a], ['B', 'C', b], ['D', 'A', b], ['F', 'G', b], ['H', 'E', b], ['A', 'E', c], ['B', 'F', c], ['C', 'G', c], ['D', 'H', c]]; };
  const pave = function (l, p, h, codes) { return ['pave', { longueur: l, largeur: p, hauteur: h, noms: 'ABCDEFGH' }, 'cavaliere', ['ABF', 'FBC', 'ABC'], codes]; };
  const pyramide = function (base, sommet, vue, axe, droits) { return ['pyramide', Object.assign({ base: base, sommet: sommet, noms: 'ABCDEFG'.slice(0, base.length) + 'S' }, axe ? { axe: axe } : {}), vue, droits]; };
  const QUADRI = [[0, 0], [4.6, .4], [5.2, 3.2], [-.8, 3.6]], CARRE = [[0, 0], [4, 0], [4, 4], [0, 4]], PENTA = [[0, 0], [3, -.8], [5, 1.4], [3.4, 3.8], [0, 3.2]];
  const DESSINS = {
    quadri: [pyramide(QUADRI, [2.6, 1.8, 5], [25, 22]), pyramide(QUADRI, [3.4, 2.6, 4.6], [35, 18], 'x')],
    penche: [['prisme', { base: [[0, 0], [4, 0], [4, 3], [0, 3]], hauteur: 5, decalage: [1.6, 1.2], noms: 'ABCDEFGH' }, 'cavaliere'], ['prisme', { base: [[0, 0], [5, 0], [5, 3], [0, 3]], hauteur: 3.4, decalage: [-1.8, 1], noms: 'ABCDEFGH' }, 'cavaliere']],
    penta: [pyramide(PENTA, [2.4, 1.5, 5], [20, 24]), pyramide(PENTA, [2.2, 1.6, 5], [-30, 24])],
    pave: [pave(5, 3, 3.8, EGALES(1, 2, 3)), pave(3.6, 5, 2.8, EGALES(1, 2, 3))],
    carree: [pyramide(CARRE, [0, 0, 4.6], [28, 24], '', ['SAB', 'SAD', 'BAD']), pyramide(CARRE, [4, 0, 4.6], [-28, 24], '', ['SBA', 'SBC', 'ABC'])],
    prisme: [['prisme', { base: [[0, 0], [5, 0], [2, 3.6]], hauteur: 4, noms: 'ABCDEF' }, [15, 24], ['BAD', 'ABE', 'EBC']], ['prisme', { base: [[0, 0], [4.4, 0], [1.6, 3.4]], hauteur: 6, axe: 'y', noms: 'ABCDEF' }, 'cavaliere', ['BAD', 'ABE', 'EBC']]],
    'pave-carre': [pave(3, 3, 5, EGALES(1, 1, 2)), pave(5.4, 3, 3, EGALES(2, 1, 1))],
    tetra1: [pyramide([[0, 0], [5, 0], [1.4, 4]], [1.8, 1.4, 4.6], [20, 24]), pyramide([[0, 0], [5, 0], [2.4, 4]], [4, 1, 4.4], [-25, 24])],
    tetra2: [pyramide([[0, 0], [4.6, 0], [0, 4]], [0, 0, 4.8], [30, 20], '', ['SAB', 'SAC', 'BAC']), pyramide([[0, 0], [4.8, .4], [1.6, 4.2]], [2, 1.6, 6], [40, 22])],
    cone: [['cone', { rayon: 2.4, hauteur: 5 }, [0, 20]], ['cone', { rayon: 2.6, hauteur: 5, axe: 'x' }, [35, 15]]],
    cylindre: [['cylindre', { rayon: 2.2, hauteur: 4.6 }, [0, 20]], ['cylindre', { rayon: 2.2, hauteur: 5, axe: 'x' }, [35, 15]]]
  };
  const ellipse = function (cx, cy, rx, ry, a, b) { const p = function (t) { return (cx + rx * Math.cos(t * Math.PI / 180)).toFixed(1) + ' ' + (cy + ry * Math.sin(t * Math.PI / 180)).toFixed(1); }; let d = 'M' + p(a); for (let t = a + 6; t <= b; t += 6) d += 'L' + p(t); return d; };
  // Dessine un solide dans le rectangle [x, y, largeur, hauteur].
  const solide = function (parent, id, tour, c) {
    const g = MEP.svg('g', {}, parent);
    if (id === 'cylindre-penche') { // bases horizontales, génératrices penchées
      const s = tour ? -1 : 1, k = c[3] / 122, m = c[0] + c[2] / 2, x = m - 26 * s * k, X = m + 26 * s * k, y = c[1] + 106 * k, Y = c[1] + 16 * k, rx = 40 * k, ry = 13 * k;
      const trait = function (d, cache) { MEP.svg('path', { d: d, style: 'fill:none;stroke:#1c2733;stroke-width:' + (cache ? '1.8;stroke-dasharray:6 5' : '2.2') }, g); };
      MEP.svg('path', { d: ellipse(x, y, rx, ry, 0, 180) + 'L' + (X - rx) + ' ' + Y + ellipse(X, Y, rx, ry, 180, 360).replace('M', 'L') + 'Z', style: 'fill:#eaf2fa' }, g);
      trait(ellipse(X, Y, rx, ry, 0, 360)); trait(ellipse(x, y, rx, ry, 0, 180)); trait(ellipse(x, y, rx, ry, 180, 360), true);
      trait('M' + (x - rx) + ' ' + y + 'L' + (X - rx) + ' ' + Y + 'M' + (x + rx) + ' ' + y + 'L' + (X + rx) + ' ' + Y);
      return;
    }
    const f = DESSINS[id][tour], o = { vue: f[2], noms: false, cadre: c, marge: 0 };
    if (f[3]) o.droits = f[3];
    if (id === 'cylindre') { o.points = { _O: 'base', _P: 'haut', _A: ['cercle', 'base', tour ? 0 : -40], _B: ['cercle', 'haut', tour ? 0 : -40] }; o.segments = [['_O', '_P', 'fin'], ['_O', '_A', 'fin'], ['_P', '_B', 'fin'], ['_A', '_B', 'fin']]; o.droits = [['_P', '_O', '_A'], ['_O', '_P', '_B'], ['_O', '_A', '_B']]; }
    if (id === 'cone') { o.points = { _O: 'base', _S: 'sommet', _A: ['cercle', 'base', tour ? 0 : -40] }; o.segments = [['_O', '_S', 'fin'], ['_O', '_A', 'fin'], ['_S', '_A', 'fin']]; o.droits = [['_S', '_O', '_A']]; }
    const d = MEP.dessinerSolide(g, MEP.solide(f[0], f[1]), o);
    (f[4] || []).forEach(function (z) {
      const a = d.ecran(z[0]), b = d.ecran(z[1]), n = z[2], l = Math.hypot(b[0] - a[0], b[1] - a[1]), u = [(b[0] - a[0]) / l, (b[1] - a[1]) / l];
      for (let i = 0; i < n; i++) {
        const k = (i - (n - 1) / 2) * 4, m = [(a[0] + b[0]) / 2 + u[0] * k, (a[1] + b[1]) / 2 + u[1] * k], v = [-u[1] * 5 + u[0] * 2, u[0] * 5 + u[1] * 2];
        MEP.svg('path', { d: 'M' + (m[0] - v[0]).toFixed(1) + ' ' + (m[1] - v[1]).toFixed(1) + 'L' + (m[0] + v[0]).toFixed(1) + ' ' + (m[1] + v[1]).toFixed(1), style: 'stroke:#7f0a0d;stroke-width:1.8' }, g);
      }
    });
  };

  const exo = {
    id: '4G5s1ex2',
    titre: 'Reconnaître, nommer',
    questions: 10,
    essais: 2,
    modules: ['figures', 'solides', 'zones', 'choix'],
    remarques: { vide: function (q) { return q && q.nature !== undefined ? 'Il faut préciser la nature de ce solide !' : 'Il faut choisir un solide !'; } },
    messages: {
      faux: 'Faux !', oblique: 'Ce solide est penché : il n’est pas droit !', rectangle: 'Regarde bien les codages : ce prisme droit n’a pas de face carrée !', triangle: 'La base de ce prisme droit est un triangle !',
      cinq: 'La base de cette pyramide a cinq côtés !', trois: 'La base de cette pyramide est un triangle !', pastetra: 'C’est une pyramide, mais sa base n’est pas un triangle !'
    },
    // Cinq solides à toucher, puis cinq solides à nommer.
    preparer: function (alea) { return alea.melange([0, 1, 2, 3, 4]).concat(alea.melange([0, 1, 2, 3, 4])); },
    tirer: function (numero, alea, partie) {
      const n = partie.serie[numero - 1];
      if (numero > 5) return { nature: n, dessin: alea.entier(0, NATURES[n].dessins.length - 1) };
      return { type: n, places: alea.melange(IDS), tours: IDS.map(function () { return alea.entier(0, 1); }) };
    },
    verifier: function (q, r) {
      if (!r) return 'vide';
      if (q.nature !== undefined) { const c = typeof r === 'string' ? r : r.reponse; return !c ? 'vide' : c === NATURES[q.nature].id ? 'juste' : 'faux'; }
      const x = r.zones, t = QUESTIONS[q.type];
      return !x ? 'vide' : t.bons.indexOf(x) >= 0 ? 'juste' : t.pieges[x] || 'faux';
    },
    solution: function (q) { return q.nature !== undefined ? NATURES[q.nature].id : { zones: QUESTIONS[q.type].bons[0] }; },
    autresJustes: function (q) { return q.nature !== undefined ? [] : QUESTIONS[q.type].bons.slice(1).map(function (z) { return { zones: z }; }); },
    exemples: function (q) {
      if (q.nature !== undefined) return NATURES.filter(function (n, i) { return i !== q.nature; }).map(function (n) { return [n.id, 'faux']; });
      const t = QUESTIONS[q.type];
      return IDS.filter(function (z) { return t.bons.indexOf(z) < 0; }).map(function (z) { return [{ zones: z }, t.pieges[z] || 'faux']; });
    },
    explication: function (q) {
      if (q.nature !== undefined) return 'Ce solide est ' + NATURES[q.nature].texte + '. ' + NATURES[q.nature].pourquoi;
      const n = QUESTIONS[q.type].bons.map(function (z) { return q.places.indexOf(z) + 1; }).sort(function (a, b) { return a - b; });
      return QUESTIONS[q.type].pourquoi + (n.length > 1 ? ' Les solides ' + n.join(' et ') + ' conviennent.' : ' C’est le solide ' + n[0] + '.');
    },
    consigne: function (q) {
      if (q.nature !== undefined) return 'Ce solide est :';
      return [MEP.html('p', {}, ['Touche ', MEP.html('strong', {}, QUESTIONS[q.type].texte), '.']), MEP.html('p', { 'class': 'mode' }, 'Les angles droits et les longueurs égales sont codés sur les dessins.')];
    },
    place: function (i) { return [(i % 4) * L, Math.floor(i / 4) * H]; },
    large: true,
    saisie: function (q) {
      if (q.nature !== undefined) return { type: 'choix', choix: NATURES.map(function (n) { return [n.id, n.texte]; }), colonnes: 1 };
      return { type: 'zones', nombre: 1, largeur: 4 * L, hauteur: 3 * H, dessus: function (g) { MEP.svg('g', { 'class': 'dessins-4G5s1ex2', style: 'pointer-events:none' }, g); },
        zones: q.places.map(function (z, i) { const p = exo.place(i); return { id: z, etiquette: 'solide ' + (i + 1), coche: [p[0] + L - 24, p[1] + 22], forme: ['polygone', [[p[0] + 4, p[1] + 4], [p[0] + L - 4, p[1] + 4], [p[0] + L - 4, p[1] + H - 4], [p[0] + 4, p[1] + H - 4]]] }; }) };
    },
    figure: function (q, zone, champ) {
      if (q.nature !== undefined) {
        const d = NATURES[q.nature].dessins[q.dessin], svg = MEP.svg('svg', { viewBox: '0 0 480 360', role: 'img', 'aria-label': 'Un solide en perspective' }, zone);
        return solide(svg, d[0], d[1], [90, 40, 300, 280]);
      }
      zone.append(champ('zones'));
      const g = zone.querySelector('g.dessins-4G5s1ex2');
      if (g) q.places.forEach(function (z, i) { const p = exo.place(i); solide(g, z, q.tours[IDS.indexOf(z)], [p[0] + 34, p[1] + 26, L - 68, H - 48]); MEP.svg('text', { x: p[0] + 20, y: p[1] + 24, style: 'font-size:18px;font-weight:700;text-anchor:middle;fill:#1c2733' }, g, String(i + 1)); });
    },
    aide: function (zone) {
      const h = MEP.html;
      zone.append(h('ul', {}, ['Un prisme a deux bases superposables et parallèles. Il est droit si ses faces latérales sont des rectangles. Sinon il est penché. Il peut être couché : la base n’est pas toujours en bas.',
        'Un cylindre de révolution s’obtient en faisant tourner un rectangle autour d’un de ses côtés : ses bases sont deux disques, et son axe leur est perpendiculaire.',
        'Une pyramide a une seule base, un polygone. Ses faces latérales sont des triangles qui ont un sommet commun. On la nomme d’après sa base.', 'Une pyramide à base triangulaire s’appelle aussi un tétraèdre. Un quadrilatère est un polygone à quatre côtés : le carré en est un.',
        'Un cône de révolution s’obtient en faisant tourner un triangle rectangle autour d’un côté de l’angle droit : sa base est un disque.'].map(function (t) { return h('li', {}, t); })));
      const svg = MEP.svg('svg', { viewBox: '0 0 400 220', 'class': 'schema', role: 'img', 'aria-label': 'Pyramide à base hexagonale' }, zone);
      MEP.dessinerSolide(svg, MEP.solide('pyramide', { cotes: 6, cote: 2, hauteur: 4, noms: 'ABCDEFS' }), {});
      zone.append(h('p', { 'class': 'mode' }, 'Cette pyramide a pour base l’hexagone ABCDEF et pour sommet S.'));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
