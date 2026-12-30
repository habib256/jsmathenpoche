/*
 * 4G5s2ex1.js — « Reconnaître le patron (pyramide) »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;

  // Pyramides inscrites dans le cube ABCDEFGH, d'arête 3 cm. base : ses sommets, en commençant par celui où l'arête du cube va au sommet s.
  // genre : 'carre' (base : une face du cube), 'coin' (trois arêtes du cube partent du même sommet), 'regulier' (toutes les arêtes sont des diagonales de faces).
  const PYRAMIDES = [
    { nom: 'CABFE', genre: 'carre', base: 'BFEA', s: 'C' }, { nom: 'GABCD', genre: 'carre', base: 'CDAB', s: 'G' }, { nom: 'EDCGH', genre: 'carre', base: 'HGCD', s: 'E' }, { nom: 'AEFGH', genre: 'carre', base: 'EFGH', s: 'A' },
    { nom: 'BEFG', genre: 'coin', base: 'FEG', s: 'B' }, { nom: 'BDCG', genre: 'coin', base: 'CDB', s: 'G' }, { nom: 'ACFH', genre: 'regulier', base: 'ACF', s: 'H' }, { nom: 'BDEG', genre: 'regulier', base: 'BDE', s: 'G' }
  ];
  const A = 3, D = 3 * Math.SQRT2;
  const CARRE = [[0, 0], [A, 0], [A, A], [0, A]];
  const SOLIDES = {
    carre: function (noms) { return MEP.solide('pyramide', { base: CARRE, sommet: [0, 0, A], noms: noms }); },
    coin: function (noms) { return MEP.solide('pyramide', { base: [[0, 0], [A, 0], [0, A]], sommet: [0, 0, A], noms: noms }); },
    regulier: function (noms) { return MEP.solide('pyramide', { base: [[0, 0], [D, 0], [D / 2, D * Math.sqrt(3) / 2]], sommet: [D / 2, D * Math.sqrt(3) / 6, D * Math.sqrt(2 / 3)], noms: noms }); },
    centre: function (noms) { return MEP.solide('pyramide', { base: CARRE, sommet: [A / 2, A / 2, A], noms: noms }); },
    basse: function (noms) { return MEP.solide('pyramide', { base: CARRE, sommet: [0, 0, 2], noms: noms }); }
  };
  const long = function (a, b) { return Math.hypot(a[0] - b[0], a[1] - b[1]); };

  const exo = {
    id: '4G5s2ex1',
    titre: 'Reconnaître le patron (pyramide)',
    questions: 5,
    essais: 1,
    modules: ['instruments', 'solides', 'patrons', 'choix'],
    styles: ['instruments'],
    remarques: { vide: 'Il faut choisir Oui ou Non !' },
    messages: { oui: 'Faux ! Ce dessin n’est pas un patron de cette pyramide.', non: 'Faux ! Ce dessin est bien un patron de cette pyramide.' },
    // dessin : 0, un patron de la pyramide ; 1, une figure qui ne se referme pas ; 2, un patron d'une autre pyramide.
    preparer: function (alea) {
      const d = alea.melange(alea.un([[0, 0, 1], [0, 0, 2], [0, 1, 2]])), t = alea.un([[0, 1], [0, 2], [1, 0], [2, 0]]);
      return alea.melange(alea.parmi(3, [0, 1, 2, 3]).map(function (p, i) { return [p, d[i]]; }).concat([[alea.entier(4, 5), t[0]], [alea.entier(6, 7), t[1]]]));
    },
    tirer: function (numero, alea, partie) {
      const x = partie.serie[numero - 1], g = PYRAMIDES[x[0]].genre;
      return { pyramide: x[0], dessin: x[1], quart: alea.entier(0, 3), face: alea.entier(0, g === 'carre' ? 3 : 2), bout: alea.entier(0, 1), racine: alea.entier(0, 1), autre: alea.un(['centre', 'basse']) };
    },
    p: function (q) { return PYRAMIDES[q.pyramide]; },
    // Le dessin : { patron, Q, X1, X2 } ; [Q X1] et [Q X2] se rejoignent quand on plie.
    patron: function (q) {
      const p = exo.p(q), g = q.dessin !== 2 ? p.genre : p.genre === 'carre' ? q.autre : p.genre === 'coin' ? 'regulier' : 'coin', s = SOLIDES[g](p.base + p.s), o = { tourner: 90 * q.quart };
      if (g === 'coin' && q.racine) { // la face équilatérale au milieu, sinon un triangle rectangle
        o.racine = p.base.slice(1) + p.s;
        o.arbre = {};
        s.nomsFaces.forEach(function (n) { if (n.split('').sort().join('') !== o.racine.split('').sort().join('')) o.arbre[n] = o.racine; });
      }
      const plat = MEP.patron(s, o), r = plat.pieces.filter(function (x) { return o.racine ? x.noms.slice().sort().join('') === o.racine.split('').sort().join('') : x.id === s.nomsFaces[0]; })[0].noms, n = r.length;
      const X = (p.base + p.s).split('').filter(function (x) { return r.indexOf(x) < 0; })[0], i = q.face % n, a = r[i], b = r[(i + 1) % n], Q = q.bout ? b : a, voisin = q.bout ? r[(i + 2) % n] : r[(i + n - 1) % n];
      const f = a + b + X + ':', v = Q + voisin + X + ':'; // la face touchée et sa voisine
      if (q.dessin === 1) { const x = plat.point(f + X), c = plat.point(f + Q); o.deplacer = {}; o.deplacer[f + X] = [.32 * (c[0] - x[0]), .32 * (c[1] - x[1])]; }
      return { solide: s, options: o, patron: MEP.patron(s, o), Q: f + Q, X1: v + X, X2: f + X };
    },
    verifier: function (q, r) { const c = r && r.choix; return !c ? 'vide' : c === exo.solution(q) ? 'juste' : c; },
    solution: function (q) { return q.dessin ? 'non' : 'oui'; },
    faces: function (q) {
      const g = exo.p(q).genre;
      return g === 'carre' ? 'La pyramide ' + exo.p(q).nom + ' a pour faces un carré, deux triangles rectangles isocèles (des moitiés de faces du cube) et deux triangles rectangles dont les côtés de l’angle droit sont une arête du cube et une diagonale d’une face.'
        : g === 'coin' ? 'La pyramide ' + exo.p(q).nom + ' a pour faces trois triangles rectangles isocèles (des moitiés de faces du cube) et un triangle équilatéral, dont les côtés sont des diagonales de faces.'
          : 'Les quatre faces de la pyramide ' + exo.p(q).nom + ' sont des triangles équilatéraux, dont les côtés sont des diagonales de faces du cube.';
    },
    explication: function (q) {
      return exo.faces(q) + (q.dessin === 0 ? ' Le dessin a bien ces faces, et les côtés à assembler ont la même longueur : c’est un patron de cette pyramide.'
        : q.dessin === 1 ? ' Sur le dessin, les deux segments montrés doivent se rejoindre quand on plie, et ils n’ont pas la même longueur : ce n’est pas un patron.' : ' Le dessin n’a pas ces faces : c’est un patron d’une autre pyramide.');
    },
    pose: function (q) { const p = exo.patron(q); return Object.assign({ patron: p.patron, echelle: 30, cadre: [250, 24, 470, 330], noms: false }, p.options); },
    // Même place que MEP.dessinerPatron, calculée sans dessin.
    ecran: function (q) {
      const p = exo.patron(q), b = MEP.bornesPatron(p.patron), c = exo.pose(q).cadre;
      return function (cle) { const x = p.patron.point(cle); return [c[0] + c[2] / 2 + 30 * (x[0] - (b[0] + b[2]) / 2), c[1] + c[3] / 2 + 30 * (x[1] - (b[1] + b[3]) / 2)]; };
    },
    etapes: function (q) {
      const p = exo.patron(q), e = exo.ecran(q), Q = e(p.Q), X1 = e(p.X1), X2 = e(p.X2), l = long(Q, X1), cap = function (x) { return Math.atan2(x[1] - Q[1], x[0] - Q[0]) * 180 / Math.PI; }, compas = function (x) { return { compas: { x: Q[0], y: Q[1], ecart: l, rotation: cap(x) } }; };
      const seg = function (x) { return [{ type: 'segment', a: Q, b: x }]; };
      return [{ texte: 'On prend cette longueur avec le compas.', instruments: compas(X1), objets: seg(X1) },
        { texte: q.dessin === 1 ? 'Ces deux segments doivent se rejoindre, mais ils n’ont pas la même longueur.' : 'Ces deux segments se rejoignent quand on plie : ils ont la même longueur. C’est vrai aussi pour les autres côtés à assembler.', instruments: compas(X2), objets: seg(X2) }]
        .concat(q.dessin === 2 ? [{ texte: 'La figure se referme, mais ses faces ne sont pas celles de la pyramide ' + exo.p(q).nom + ' : ce dessin est un patron d’une autre pyramide.', cacher: ['compas'], objets: seg(X1) }] : []);
    },
    consigne: function (q) {
      const h = MEP.html;
      return [h('p', {}, 'On considère la pyramide ' + exo.p(q).nom + ' inscrite dans le cube ABCDEFGH. Le dessin de droite peut-il être un patron de cette pyramide ?'), h('p', { 'class': 'mode' }, 'Tu peux comparer des longueurs avec le compas ou la règle. Les faces ABFE et DCGH du cube sont dessinées en vraie grandeur ; les arêtes fuyantes sont plus courtes.')];
    },
    saisie: { type: 'choix', choix: [['oui', 'Oui'], ['non', 'Non']], colonnes: 2 },
    figure: function (q, zone) {
      const plan = MEP.creerPlan(zone, { outils: ['compas', 'regle'], modes: [], largeur: 740, hauteur: 380, objets: [] }), g = MEP.svg('g', {}, zone.querySelector('.calque-donnees')), p = exo.p(q);
      MEP.dessinerSolide(g, MEP.solide('cube', { cote: A, noms: 'ABCDEFGH' }), { vue: 'cavaliere', echelle: 30, cadre: [30, 100, 170, 170], dedans: p.base + p.s });
      const dessin = MEP.svg('g', {}, g);
      MEP.dessinerPatron(dessin, exo.patron(q).solide, exo.pose(q));
      return {
        lire: function (choix) { return { choix: choix, plan: plan.lire() }; },
        corriger: function () { if (!q.dessin) { MEP.vider(dessin); MEP.dessinerPatron(dessin, exo.patron(q).solide, Object.assign(exo.pose(q), { noms: true })); } plan.animer(exo.etapes(q)); },
        bloquer: plan.bloquer
      };
    },
    aide: function (zone) {
      const h = MEP.html, svg = MEP.svg('svg', { viewBox: '0 0 460 230', 'class': 'schema', role: 'img', 'aria-label': 'Un pavé droit avec une pyramide inscrite' }, zone);
      MEP.dessinerSolide(svg, MEP.solide('pave', { longueur: 4, largeur: 3, hauteur: 2.5, noms: 'IJKLMNOP' }), { vue: 'cavaliere', dedans: 'IJKLM' });
      zone.append(h('ul', {}, ['Cherche la nature de chaque face de la pyramide : une moitié de face du cube est un triangle rectangle isocèle ; un triangle formé de trois diagonales de faces est équilatéral.', 'Le dessin doit avoir ces faces, avec les mêmes longueurs.', 'Quand on plie, deux côtés qui se rejoignent doivent avoir la même longueur. Vérifie avec le compas : prends la longueur de l’un et reporte-la sur l’autre.', 'Exemple : dans ce pavé droit, la pyramide de base IJKL et de sommet M a une arête [IM] perpendiculaire à sa base : les faces MIJ et MIL sont des triangles rectangles en I.'].map(function (t) { return h('li', {}, t); })));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
