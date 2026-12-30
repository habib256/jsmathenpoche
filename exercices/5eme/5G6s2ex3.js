/*
 * 5G6s2ex3.js — « Patron de prisme »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;

  // Longueurs en dixièmes de centimètre dans les tirages.
  const TRIANGLE = ['AB', 'BC', 'CA'];
  const t = function (n) { return MEP.nb(String(n)).fois(MEP.nb('0,1')).texte(); };
  const m = function (n) { return t(n).replace(',', '.'); };
  const cosinus = function (a, b, c) { return (a * a + c * c - b * b) / (2 * a * c); }; // angle entre a et c, seulement pour choisir une forme lisible

  const exo = {
    id: '5G6s2ex3',
    titre: 'Patron de prisme',
    questions: 5,
    essais: 2,
    modules: ['solides', 'nombres'],
    remarques: { vide: 'Il faut régler le patron !' },
    messages: {
      aucune: 'Aucune de tes dimensions n’est correcte !', une: 'Une seule de tes dimensions est correcte !', deux: 'Deux dimensions sont correctes !', trois: 'Trois dimensions sont correctes !',
      perimetre: 'Tu as réglé le périmètre de la base, pas un de ses côtés !'
    },
    tirer: function (numero, alea) {
      const E = alea.entier;
      if (numero === 3) return { genre: 'regulier', n: 6, cote: 3 * E(4, 6), hauteur: E(42, 72) };
      if (numero === 5) return { genre: 'regulier', n: 4, cote: 4 * E(4, 7), hauteur: E(40, 65) };
      const hauteur = 2 * E(21, 60);
      if (numero === 4) { // triangle isocèle : deux côtés codés égaux
        let a, b;
        do { a = E(40, 110); b = E(45, 90); } while (a === b || 2 * b < a + 20 || a + 2 * b >= 240);
        return { genre: 'isocele', cotes: [a, b, b], hauteur: hauteur };
      }
      for (;;) {
        const a = E(40, 140), b = E(40, 140), c = E(40, 140), k = cosinus(a, b, c);
        const lisible = a + 20 < b + c && a > Math.abs(b - c) + 20 && (k < .866 && k > .573 || k < .423 && k > -.707);
        if (numero === 1 && lisible && a + b + c < 240 && a !== b && b !== c && a !== c) return { genre: 'triangle', cotes: [a, b, c], hauteur: hauteur };
        const angle = 5 * E(12, 24);
        if (numero === 2 && a !== b && 2 * (a + b) < 240 && angle !== 90) return { genre: 'parallelogramme', cotes: [a, b], angle: angle, hauteur: hauteur };
      }
    },
    bon: function (q) {
      if (q.genre === 'regulier') return { cote: m(q.cote), hauteur: m(q.hauteur) };
      const r = {};
      q.cotes.forEach(function (c, i) { r[TRIANGLE[i]] = m(c); });
      r.hauteur = m(q.hauteur);
      return r;
    },
    comparer: function (q, r) { return MEP.comparerReglages(r, exo.bon(q), { permutables: q.genre === 'regulier' ? [] : [Object.keys(exo.bon(q)).slice(0, -1)] }); },
    verifier: function (q, r) {
      const c = exo.comparer(q, r);
      if (c.code === 'vide' || c.code === 'juste') return c.code;
      if (q.genre === 'regulier' && r.cote === m(q.n * q.cote)) return 'perimetre';
      return ['aucune', 'une', 'deux', 'trois'][c.justes.length];
    },
    fautes: function (q, r) { return exo.comparer(q, r).fautes; },
    solution: function (q) { return exo.bon(q); },
    autresJustes: function (q) {
      const b = exo.bon(q);
      if (q.genre === 'regulier') return [];
      return q.cotes.length === 2 ? [Object.assign({}, b, { AB: b.BC, BC: b.AB })] : [Object.assign({}, b, { AB: b.BC, BC: b.CA, CA: b.AB }), Object.assign({}, b, { BC: b.CA, CA: b.BC })];
    },
    exemples: function (q) {
      const b = exo.bon(q), l = [];
      l.push([Object.assign({}, b, { hauteur: '3.1' }), ['', '', 'une', 'deux', 'trois'][Object.keys(b).length]]);
      if (q.genre === 'regulier') l.push([Object.assign({}, b, { cote: m(q.n * q.cote) }), 'perimetre'], [{ cote: '1.1', hauteur: '3.1' }, 'aucune']);
      return l;
    },
    explication: function (q) {
      const h = ' La hauteur du prisme, ' + t(q.hauteur) + ' cm, est l’autre dimension de tous les rectangles.';
      if (q.genre === 'regulier') return 'La base a ' + (q.n === 6 ? 'six' : 'quatre') + ' côtés de même longueur : ' + t(q.n * q.cote) + ' ÷ ' + q.n + ' = ' + t(q.cote) + '. Chaque côté mesure ' + t(q.cote) + ' cm.' + h;
      if (q.genre === 'parallelogramme') return 'La base est un parallélogramme : ses côtés opposés sont égaux. Les largeurs des rectangles sont ' + t(q.cotes[0]) + ' cm et ' + t(q.cotes[1]) + ' cm, deux fois chacune.' + h;
      return 'Les largeurs des rectangles sont les longueurs des trois côtés de la base : ' + q.cotes.slice(0, -1).map(function (c) { return t(c) + ' cm'; }).join(', ') + ' et ' + t(q.cotes[q.cotes.length - 1]) + ' cm.' + h;
    },
    consigne: function (q) {
      const h = MEP.html, base = { triangle: 'La base est un triangle.', isocele: 'La base est un triangle isocèle : les traits rouges marquent ses côtés égaux.', parallelogramme: 'La base est un parallélogramme.' }[q.genre]
        || 'La base est un ' + (q.n === 6 ? 'hexagone régulier' : 'carré') + ' de périmètre ' + t(q.n * q.cote) + ' cm.';
      return [h('p', {}, 'Règle les dimensions du patron pour qu’il corresponde au prisme droit représenté.'), h('p', {}, base),
        h('p', { 'class': 'mode' }, 'Tire les poignées ou utilise les boutons. La figure n’est pas à l’échelle du patron.' + (q.genre === 'regulier' ? '' : ' Tu peux donner les côtés de la base dans n’importe quel ordre.'))];
    },
    saisie: function (q) {
      const n = function (nom, depart, max) { return { min: 1, max: max, pas: .1, depart: depart, etiquette: nom }; };
      const o = { type: 'solides:patron', solide: 'prisme', hauteurDessin: 300, unite: 'cm', reglages: {} };
      if (q.genre === 'regulier') { o.base = 'ABCDEF'.slice(0, q.n).split(''); o.regulier = true; o.noms = false; /* aucun nom ne sert ici, et ils se chevauchent autour d'un petit hexagone */ o.reglages.cote = n('Côté de la base', 1, 12); } else {
        o.base = q.genre === 'parallelogramme' ? ['A', 'B', 'C', 'D'] : ['A', 'B', 'C'];
        if (q.angle) o.angleBase = q.angle;
        q.cotes.forEach(function (c, i) { o.reglages[TRIANGLE[i]] = n(TRIANGLE[i], 3, q.angle ? 9 : 11.5); }); // les côtés tirés vont jusqu'à 7,9 ou 10,9 cm
      }
      o.reglages.hauteur = n('Hauteur', 3, 13);
      return o;
    },
    base: function (q) {
      if (q.genre === 'regulier') return null;
      const a = q.cotes[0], b = q.cotes[1];
      if (q.genre === 'parallelogramme') { const r = q.angle * Math.PI / 180, x = b * Math.cos(r), y = b * Math.sin(r); return [[0, 0], [a, 0], [a + x, y], [x, y]]; }
      const c = q.cotes[2], x = (a * a + c * c - b * b) / (2 * a);
      return [[0, 0], [a, 0], [x, Math.sqrt(c * c - x * x)]];
    },
    figure: function (q, zone, champ) {
      const svg = MEP.svg('svg', { viewBox: '0 0 720 200', 'class': 'schema', role: 'img', 'aria-label': 'Prisme droit en perspective' }), base = exo.base(q);
      zone.append(svg);
      const n = base ? base.length : q.n, bas = 'ABCDEF'.slice(0, n), haut = 'GHIJKL'.slice(0, n);
      const s = MEP.solide('prisme', Object.assign(base ? { base: base } : { cotes: n, cote: q.cote }, { hauteur: q.hauteur, noms: bas + haut }));
      const cotes = [[bas[0], haut[0], t(q.hauteur) + ' cm']];
      if (base) q.cotes.forEach(function (c, i) { if (q.genre !== 'isocele' || i < 2) cotes.push([haut[i], haut[(i + 1) % n], t(c) + ' cm']); });
      const d = MEP.dessinerSolide(svg, s, { vue: [25, 32], noms: false, cotes: cotes, cadre: [90, 18, 540, 166] });
      if (q.genre === 'isocele') [[1, 2], [2, 0]].forEach(function (l) { // codage des côtés égaux
        const a = d.ecran(haut[l[0]]), b = d.ecran(haut[l[1]]), L = Math.hypot(b[0] - a[0], b[1] - a[1]) / 7, x = (a[0] + b[0]) / 2, y = (a[1] + b[1]) / 2, u = [(b[0] - a[0]) / L, (b[1] - a[1]) / L];
        [-3, 3].forEach(function (e) { const k = e / 7; MEP.svg('path', { d: 'M' + (x + k * u[0] - u[1]) + ' ' + (y + k * u[1] + u[0]) + 'L' + (x + k * u[0] + u[1]) + ' ' + (y + k * u[1] - u[0]), style: 'stroke:#a4161a;stroke-width:2.2' }, svg); });
      });
      zone.append(champ('patron'));
    },
    aide: function (zone) {
      const h = MEP.html, svg = MEP.svg('svg', { viewBox: '0 0 520 260', 'class': 'schema', role: 'img', 'aria-label': 'Un prisme à base triangulaire et son patron' }), s = MEP.solide('prisme', { base: [[0, 0], [4, 0], [1, 2.8]], hauteur: 5, noms: 'ABCDEF' });
      zone.append(svg);
      MEP.dessinerSolide(svg, s, { cadre: [30, 30, 150, 200], noms: false });
      MEP.dessinerPatron(svg, s, { cadre: [225, 20, 270, 220], noms: false });
      zone.append(h('ul', {}, ['Le patron d’un prisme droit est formé de deux bases superposables et d’un rectangle pour chaque côté de la base.', 'Tous les rectangles ont un côté égal à la hauteur du prisme.', 'L’autre côté d’un rectangle est égal au côté de la base qu’il touche une fois plié.',
        'Exemple : si la base a pour côtés 4 cm, 4,1 cm et 3 cm, les trois rectangles ont ces largeurs.', 'Si une base a tous ses côtés égaux, un côté est égal au périmètre divisé par le nombre de côtés.'].map(function (x) { return h('li', {}, x); })));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
