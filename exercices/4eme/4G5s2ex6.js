/*
 * 4G5s2ex6.js — « Reconnaissance de patrons »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;

  const NATURES = [
    { id: 'prisme', texte: 'Le patron d’un prisme', pourquoi: 'Il y a deux bases superposables, et des rectangles pour les faces latérales : c’est le patron d’un prisme droit.' },
    { id: 'cylindre', texte: 'Le patron d’un cylindre', pourquoi: 'Il y a deux disques superposables, un de chaque côté d’un rectangle : c’est le patron d’un cylindre.' },
    { id: 'pyramide', texte: 'Le patron d’une pyramide', pourquoi: 'Il y a une base, et un triangle pour chaque côté de cette base : c’est le patron d’une pyramide.' },
    { id: 'cone', texte: 'Le patron d’un cône', pourquoi: 'Il y a un seul disque, et une portion de disque pour la surface latérale : c’est le patron d’un cône.' },
    { id: 'quelconque', texte: 'Une figure quelconque' }
  ];
  const carre = [[0, 0], [4, 0], [4, 4], [0, 4]];
  const plat = function (genre, dims, options) { return function () { return MEP.patron([genre, dims], options || {}).pieces.map(function (p) { return p.contour; }); }; };
  const disque = function (x, y, r) { const l = []; for (let a = 0; a < 360; a += 4) l.push([x + r * Math.cos(a * Math.PI / 180), y + r * Math.sin(a * Math.PI / 180)]); return l; };
  const rectangle = function (l, h) { return [[0, 0], [l, 0], [l, h], [0, h]]; };
  // Cylindre : rayon, hauteur, place des disques le long du rectangle (de 0 à 1).
  const cylindre = function (r, h, haut, bas) { return function () { const L = 2 * Math.PI * r; return [rectangle(L, h), disque(haut * L, -r, r), disque(bas * L, h + r, r)]; }; };
  // Cône : rayon, génératrice, place du disque le long de l'arc.
  const secteur = function (r, G) { const a = 360 * r / G, l = [[0, 0]]; for (let k = 0; k <= 60; k++) { const t = (90 - a / 2 + a * k / 60) * Math.PI / 180; l.push([G * Math.cos(t), G * Math.sin(t)]); } return l; };
  const pose = function (r, G, f) { const a = 360 * r / G, t = (90 - a / 2 + a * f) * Math.PI / 180; return disque((G + r) * Math.cos(t), (G + r) * Math.sin(t), r); };
  const cone = function (r, G, f) { return function () { return [secteur(r, G), pose(r, G, f)]; }; };
  const TRIANGLE = [[0, 0], [4, 0], [1.6, 3]];
  // [dessin, rotation en degrés]
  const DESSINS = {
    pyramide: [[plat('pyramide', { base: carre, hauteur: 4.6, noms: 'ABCDS' }), 0], [plat('pyramide', { cotes: 6, cote: 2, hauteur: 3.4, noms: 'ABCDEFS' }), 0], [plat('tetraedre', { arete: 4, noms: 'ABCD' }), 15],
      [plat('pyramide', { base: carre, sommet: [0, 0, 4], noms: 'ABCDS' }), 0], [plat('pyramide', { base: carre, hauteur: 4.6, noms: 'ABCDS' }, { arbre: { SBC: 'SAB', SCD: 'SBC', SDA: 'SCD', ABCD: 'SAB' } }), 20]],
    prisme: [[plat('prisme', { cotes: 6, cote: 1.6, hauteur: 4, noms: 'ABCDEFGHIJKL' }), 0], [plat('prisme', { base: [[0, 0], [4, 0], [2.6, 2.4], [0, 2.4]], hauteur: 4, noms: 'ABCDEFGH' }), 0], [plat('pave', { longueur: 4, largeur: 2, hauteur: 3, noms: 'ABCDEFGH' }), 90],
      [plat('prisme', { base: TRIANGLE, hauteur: 4, noms: 'ABCDEF' }), 0], [plat('prisme', { base: [[0, 0], [3, 0], [0, 3]], hauteur: 3.6, noms: 'ABCDEF' }), 25]],
    cylindre: [[cylindre(1, 5, .3, .3), 90], [cylindre(1, 3, .2, .2), 0], [cylindre(1, 3.4, .7, .35), 90], [cylindre(1, 5, .5, .85), 0], [cylindre(1.3, 3, .4, .6), 15]],
    cone: [[cone(2, 3, .5), 90], [cone(1.5, 3, .5), 180], [cone(1.6, 5, .5), 90], [cone(1.5, 4.5, .4), 0], [cone(1, 6, .5), 80]],
    quelconque: [
      [function () { return [[[0, 0], [5.6, 0], [2.8, -3]], disque(2.8, 1.1, 1.1)]; }, 90, 'Un disque est accolé à un triangle. Pour un cône, il faudrait une portion de disque, dont le bord est un arc de cercle.'],
      [function () { const L = 2 * Math.PI; return [rectangle(L, 3), disque(.25 * L, -1, 1), disque(.75 * L, -1, 1)]; }, 0, 'Les deux disques sont du même côté du rectangle : en repliant, ils se placeraient l’un sur l’autre et le cylindre resterait ouvert.'],
      [function () { const p = plat('pyramide', { base: carre, hauteur: 4.6, noms: 'ABCDS' })(); return p.slice(0, p.length - 1); }, 0, 'La base a quatre côtés, mais il n’y a que trois triangles : il manque une face.'],
      [function () { return [rectangle(3, 4), [[3, 0], [6, 0], [6, 4], [3, 4]], [[6, 0], [9, 0], [9, 4], [6, 4]], [[3, 0], [6, 0], [4.5, -2.598]], [[3, 4], [6, 4], [6, 7], [3, 7]]]; }, 0, 'Les deux bases d’un prisme sont superposables. Ici, l’une est un triangle et l’autre un carré.'],
      [function () { return [secteur(1.5, 4.5), pose(1.5, 4.5, .15), pose(1.5, 4.5, .85)]; }, 0, 'Il y a une portion de disque et deux disques. Un cône n’a qu’une seule base.']
    ]
  };

  const exo = {
    id: '4G5s2ex6',
    titre: 'Reconnaissance de patrons',
    questions: 10,
    essais: 2,
    modules: ['figures', 'solides', 'patrons', 'choix'],
    remarques: { vide: 'Il faut sélectionner une réponse !' },
    // Chaque nature deux fois, avec deux dessins différents.
    preparer: function (alea) { return alea.melange(NATURES.reduce(function (l, n) { return l.concat(alea.parmi(2, [0, 1, 2, 3, 4]).map(function (d) { return [n.id, d]; })); }, [])); },
    tirer: function (numero, alea, partie) { return { nature: partie.serie[numero - 1][0], dessin: partie.serie[numero - 1][1], tour: alea.entier(0, 3) }; },
    verifier: function (q, r) { return !r ? 'vide' : r === q.nature ? 'juste' : 'faux'; },
    solution: function (q) { return q.nature; },
    explication: function (q) { return q.nature === 'quelconque' ? DESSINS.quelconque[q.dessin][2] : NATURES.filter(function (n) { return n.id === q.nature; })[0].pourquoi; },
    consigne: function () { return 'Ce dessin est visiblement :'; },
    saisie: { type: 'choix', choix: NATURES.map(function (n) { return [n.id, n.texte]; }), colonnes: 1 },
    pieces: function (q) {
      const d = DESSINS[q.nature][q.dessin], a = (d[1] + 90 * q.tour) * Math.PI / 180;
      return d[0]().map(function (c) { return c.map(function (p) { return [p[0] * Math.cos(a) - p[1] * Math.sin(a), p[0] * Math.sin(a) + p[1] * Math.cos(a)]; }); });
    },
    figure: function (q, zone) {
      const L = 520, H = 420, svg = MEP.svg('svg', { viewBox: '0 0 ' + L + ' ' + H, role: 'img', 'aria-label': 'Un dessin formé de plusieurs pièces accolées' }, zone), l = exo.pieces(q), tous = l.reduce(function (m, c) { return m.concat(c); }, []);
      const b = [0, 1].map(function (i) { const v = tous.map(function (p) { return p[i]; }); return [Math.min.apply(null, v), Math.max.apply(null, v)]; }), k = Math.min((L - 50) / (b[0][1] - b[0][0]), (H - 50) / (b[1][1] - b[1][0]));
      l.forEach(function (c) { MEP.svg('path', { 'class': 'pat-piece', d: 'M' + c.map(function (p) { return (L / 2 + k * (p[0] - (b[0][0] + b[0][1]) / 2)).toFixed(1) + ' ' + (H / 2 + k * (p[1] - (b[1][0] + b[1][1]) / 2)).toFixed(1); }).join('L') + 'Z' }, svg); });
    },
    aide: function (zone) {
      const h = MEP.html, dessin = function (titre, s) { MEP.dessinerPatron(MEP.svg('svg', { viewBox: '0 0 400 230', 'class': 'schema', role: 'img', 'aria-label': titre }, zone), s, { noms: false }); };
      dessin('Patron d’une pyramide à base pentagonale', ['pyramide', { cotes: 5, cote: 2, hauteur: 1.6, noms: 'ABCDES' }]);
      zone.append(h('ul', {}, ['Pyramide : une seule base, et autant de triangles que la base a de côtés. Ici, la base a cinq côtés.', 'Prisme droit : deux bases superposables, et des rectangles.', 'Cylindre : deux disques superposables et un rectangle.', 'Cône : un disque et une portion d’un disque plus grand.', 'Imagine que tu replies la figure : chaque face doit trouver sa place, sans trou ni superposition.'].map(function (t) { return h('li', {}, t); })));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
