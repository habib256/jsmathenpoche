/*
 * 4G5s3pyramides.js — pyramides inscrites dans un cube : faces, longueurs approchées, aires
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP = racine.MEP || {};
  const NB = String.fromCharCode(160);
  const h = function () { return MEP.html.apply(null, arguments); };

  // Une face : [sommets, nature, sommet principal, [longueur, segment], [longueur, segment], diviseur].
  // Longueurs : c arête du cube, d diagonale d'une face du cube, e côté de la petite base (cas 3), h hauteur d'un triangle, m moitié d'une arête.
  // k, r : la longueur h (ou e) vaut c × k × √r avant l'arrondi. pieds : { triangle: [hauteur, milieu, côté] }.
  const demi = function (nom, en, x, y) { return [nom, 'ri', en, ['c', x], ['c', y], 2]; };
  const CAS = [
    { sommet: 'E', base: 'ABCD', points: {}, faces: [['ABCD', 'carre', '', ['c', 'AB'], ['c', 'AB'], 1], demi('ABE', 'A', 'AB', 'AE'), demi('ADE', 'A', 'AD', 'AE'), ['BCE', 'rect', 'B', ['c', 'BC'], ['d', 'EB'], 2], ['CDE', 'rect', 'D', ['c', 'CD'], ['d', 'ED'], 2]] },
    { sommet: 'I', base: 'ABCD', points: { I: ['milieu', 'E', 'G'] }, dit: 'I est le centre de la face EFGH.', h: '√(5)/2', faces: [['ABCD', 'carre', '', ['c', 'AB'], ['c', 'AB'], 1]].concat(['AB', 'BC', 'CD', 'AD'].map(function (s) { return ['I' + s, 'iso', 'I', ['c', s], ['h', 'IJ'], 2, ['J', s]]; })) },
    { sommet: 'A', base: 'BDHF', points: {}, h: '√(6)/2', faces: [['BDHF', 'rectangle', '', ['c', 'BF'], ['d', 'FH'], 1], demi('ABF', 'B', 'AB', 'BF'), demi('ADH', 'D', 'AD', 'DH'), demi('ABD', 'A', 'AB', 'AD'), ['AFH', 'equi', '', ['d', 'FH'], ['h', 'AI'], 2, ['I', 'FH']]] },
    { sommet: 'I', base: 'JKLM', points: { I: ['milieu', 'E', 'G'], J: ['milieu', 'A', 'B'], K: ['milieu', 'B', 'C'], L: ['milieu', 'C', 'D'], M: ['milieu', 'D', 'A'] }, dit: 'J, K, L et M sont les milieux des arêtes [AB], [BC], [CD] et [DA]. I est le centre de la face EFGH.', e: '√(2)/2', h: '(3×√(2))/4',
      faces: [['JKLM', 'carre', '', ['e', 'JK'], ['e', 'JK'], 1]].concat(['JK', 'KL', 'LM', 'JM'].map(function (s) { return ['I' + s, 'iso', 'I', ['e', s], ['h', 'IN'], 2, ['N', s]]; })) },
    { sommet: 'A', base: 'BDE', points: {}, h: '√(6)/2', faces: [['BDE', 'equi', '', ['d', 'BD'], ['h', 'EI'], 2, ['I', 'BD']], demi('ABE', 'A', 'AB', 'AE'), demi('ADE', 'A', 'AD', 'AE'), demi('ABD', 'A', 'AB', 'AD')] },
    { sommet: 'E', base: 'AHI', points: { I: ['milieu', 'E', 'F'] }, dit: 'I est le milieu de l’arête [EF].', h: '√(3)/2', faces: [['AHI', 'iso', 'I', ['d', 'AH'], ['h', 'IJ'], 2, ['J', 'AH']], demi('AEH', 'E', 'AE', 'EH'), ['AEI', 'rect', 'E', ['c', 'AE'], ['m', 'EI'], 2], ['EHI', 'rect', 'E', ['c', 'EH'], ['m', 'EI'], 2]] },
    { sommet: 'D', base: 'AFH', points: {}, h: '√(6)/2', seul: true, faces: [['AFH', 'equi', '', ['d', 'AH'], ['h', 'FI'], 2, ['I', 'AH']], ['ADF', 'rect', 'A', ['c', 'AD'], ['d', 'AF'], 2], demi('ADH', 'D', 'AD', 'DH'), ['DFH', 'rect', 'H', ['c', 'DH'], ['d', 'HF'], 2]] },
    { sommet: 'A', base: 'CFH', points: {}, h: '√(6)/2', faces: [['CFH', 'equi', '', ['d', 'CH'], ['h', 'FI'], 2, ['I', 'CH']], ['ACF', 'equi', '', ['d', 'CF'], ['h', 'AI'], 2, ['I', 'CF']], ['AFH', 'equi', '', ['d', 'FH'], ['h', 'AI'], 2, ['I', 'FH']], ['ACH', 'equi', '', ['d', 'CH'], ['h', 'AI'], 2, ['I', 'CH']]] }
  ];
  const MODULES = ['solides', 'nombres', 'nombres-reels', 'champs', 'exercices/communs/4G5s3pyramides'];
  const NATURES = { par: 'un parallélogramme', rectangle: 'un rectangle', losange: 'un losange', carre: 'un carré', quel: 'un triangle quelconque', iso: 'un triangle isocèle', rect: 'un triangle rectangle', ri: 'un triangle rectangle isocèle', equi: 'un triangle équilatéral' };
  const crochets = function (s) { return '[' + s + ']'; };
  const et = function (l) { return l.length < 2 ? l.join('') : l.slice(0, -1).join(', ') + ' et ' + l[l.length - 1]; };
  const p = function (c) { return h('p', {}, c); };

  const TYPES = { laterale: 'latérale', totale: 'totale' };
  const K = MEP.pyramides4G5 = {
    TYPES: TYPES,
    CAS: CAS, MODULES: MODULES, NATURES: NATURES, et: et, p: p,
    CALCULATRICE: { sans: ['cos', 'sin', 'tan', 'acos', 'asin', 'atan', '^', 'inverse', '×10^'] },
    touches: '1234567890,'.split(''),
    nom: function (k) { return CAS[k].sommet + CAS[k].base; },
    arete: function (alea) { return 2 * alea.entier(10, 48); }, // en dixièmes de centimètre : de 2 à 9,6
    // Les longueurs données : arrondies au dixième quand elles ne sont pas décimales.
    longueurs: function (q) {
      const c = MEP.decimal(q.c, 1), s = CAS[q.cas], approche = function (k) { return MEP.nb(MEP.arrondiReel(MEP.saisi(c) + '×' + k, 1)); };
      return { c: c, m: MEP.decimal(q.c / 2, 1), d: approche('√(2)'), e: s.e ? approche(s.e) : null, h: s.h ? approche(s.h) : null };
    },
    exacte: function (l) { return l[0] === 'c' || l[0] === 'm'; },
    aireFace: function (q, f) { const l = K.longueurs(q), x = l[f[3][0]].fois(l[f[4][0]]); return f[5] === 2 ? x.fois(MEP.decimal(5, 1)) : x; },
    // Les faces utiles, réunies quand elles ont la même aire : [[face, face…], …], la base à la fin.
    groupes: function (q) {
      const s = CAS[q.cas], r = [];
      s.faces.filter(function (f) { return f[0] !== s.faces[0][0]; }).forEach(function (f) {
        const g = r.filter(function (x) { return x[0][1] === f[1] && x[0][3][0] === f[3][0] && x[0][4][0] === f[4][0]; })[0];
        if (g) g.push(f); else r.push([f]);
      });
      if (q.type === 'totale') r.push([s.faces[0]]);
      return r;
    },
    aire: function (q) { return K.groupes(q).reduce(function (t, g) { return t.plus(K.aireFace(q, g[0]).fois(MEP.decimal(g.length, 0))); }, MEP.decimal(0, 0)); },
    approchee: function (faces) { return faces.some(function (f) { return !K.exacte(f[3]) || !K.exacte(f[4]); }); },
    // Ce que l'énoncé donne pour calculer l'aire de ces faces.
    indications: function (q, faces) {
      const l = K.longueurs(q), dits = [], milieux = [], valeurs = [];
      const ajouter = function (liste, t) { if (liste.indexOf(t) < 0) liste.push(t); };
      const vues = {};
      faces.forEach(function (f) {
        [f[3], f[4]].forEach(function (x) {
          if (K.exacte(x) || vues[x[0]]) return; // une longueur déjà donnée suffit
          vues[x[0]] = true;
          if (x[0] === 'h') ajouter(milieux, f[6][0] + ' est le milieu de ' + crochets(f[6][1]) + '.');
          ajouter(valeurs, x[1] + NB + '≈' + NB + l[x[0]].texte() + NB + 'cm');
        });
      });
      if (valeurs.length) dits.push(milieux.join(' ') + (milieux.length ? ' ' : '') + 'On donne ' + et(valeurs) + '.');
      return dits;
    },
    enonce: function (q) {
      const s = CAS[q.cas], l = K.longueurs(q);
      return [p('Le solide ABCDEFGH est un cube d’arête ' + l.c.texte() + NB + 'cm. Le solide ' + K.nom(q.cas) + ' est une pyramide de sommet ' + s.sommet + ' et de base ' + s.base + '.' + (s.dit ? ' ' + s.dit : '')),
        p('Les arêtes de la pyramide sont en trait épais. Tu peux faire tourner le solide.')];
    },
    calcul: function (q, f) { // « (AB × IJ) ÷ 2 = (4 × 3,5) ÷ 2 = 7 »
      const l = K.longueurs(q), pose = function (a, b) { const t = a + ' × ' + b; return f[5] === 2 ? '(' + t + ') ÷ 2' : t; };
      return pose(f[3][1], f[4][1]) + ' = ' + pose(l[f[3][0]].texte(), l[f[4][0]].texte()) + ' = ' + K.aireFace(q, f).texte();
    },
    pourquoi: function (f) {
      const n = f[0];
      if (f[1] === 'carre') return 'La face ' + n + ' est un carré.';
      if (f[1] === 'rectangle') return 'La face ' + n + ' est un rectangle.';
      if (f[1] === 'ri') return 'Le triangle ' + n + ' est rectangle isocèle en ' + f[2] + '.';
      if (f[1] === 'rect') return 'Le triangle ' + n + ' est rectangle en ' + f[2] + '.';
      return 'Le triangle ' + n + ' est ' + (f[1] === 'equi' ? 'équilatéral' : 'isocèle en ' + f[2]) + ' : la médiane ' + crochets(f[4][1]) + ' est aussi une hauteur.';
    },
    correction: function (q) {
      const g = K.groupes(q), lignes = [], total = [];
      g.forEach(function (x, i) {
        const base = q.type === 'totale' && i === g.length - 1, a = K.aireFace(q, x[0]).texte(), f = x[0];
        const noms = x.map(function (y) { return y[0]; });
        lignes.push(p((base ? 'Pour la base : l' + K.pourquoi(f).slice(1) : K.pourquoi(f)) + ' Aire de ' + f[0] + ' : ' + K.calcul(q, f) + '.' + (x.length > 1 ? ' Les triangles ' + et(noms) + ' ont la même aire.' : '')));
        total.push(x.length > 1 ? x.length + ' × ' + a : a);
      });
      lignes.push(p('Aire ' + TYPES[q.type] + ' : ' + total.join(' + ') + ' = ' + K.aire(q).texte() + ', en cm².'));
      return lignes;
    },
    // Un décimal exact : les écritures incorrectes sont signalées sans coûter d'essai.
    juger: function (r, attendu) {
      const l = MEP.lireNombre(r || '');
      if (l.code === 'vide') return 'vide';
      if (l.code && l.code !== 'zeros' && l.code !== 'colle') return 'ecriture'; // « 1234 » sans espace est accepté
      if (l.code === 'zeros') return 'zeros';
      return l.valeur.egale(attendu) ? 'juste' : 'faux';
    },
    REMARQUES: { vide: 'Il faut saisir une réponse !', ecriture: 'Ce nombre est mal écrit !', zeros: 'Supprime les zéros inutiles !' },
    solide: function (cote) { return ['cube', { cote: cote || 4, noms: 'ABCDEFGH' }]; },
    // montrer : { faces: ['ABE'], hauteurs: [face] }
    dessin: function (cas, montrer) {
      const s = CAS[cas], m = montrer || {}, points = Object.assign({}, s.points), o = { dedans: (s.sommet + s.base).split(''), segments: [], droits: [] };
      (m.hauteurs || []).forEach(function (f) { if (!f[6]) return; points[f[6][0]] = ['milieu', f[6][1][0], f[6][1][1]]; o.segments.push([f[4][1][0], f[4][1][1], 'fort']); });
      (m.faces || []).forEach(function (n) { o.polygones = (o.polygones || []).concat({ points: n.split(''), style: 'choisi' }); });
      o.points = points;
      return o;
    },
    montrer: function (zone, q, montrer) {
      const d = K.dessin(q.cas, montrer);
      return MEP.creerSolideTournant(zone, { solide: K.solide(), points: d.points, dessin: d, vue: [25, 20], largeur: 480, hauteur: 390, etiquette: 'Pyramide ' + K.nom(q.cas) + ' dans le cube ABCDEFGH, à faire tourner' });
    },
    // Les hauteurs dont l'énoncé parle : une seule par longueur h.
    hauteurs: function (faces) { return faces.filter(function (f) { return f[6]; }).slice(0, 1); },
    figure: function (q, zone) { K.montrer(zone, q, { hauteurs: K.hauteurs(K.groupes(q).map(function (g) { return g[0]; })) }); },
    enoncer: function (q, champ) { // questions des exercices 2, 3 et 6
      const f = K.groupes(q).map(function (g) { return g[0]; }), i = K.indications(q, f);
      return K.enonce(q).concat(i.map(p), [p(K.approchee(f) ? 'Avec ces valeurs, donne une valeur approchée de l’aire ' + TYPES[q.type] + ' de cette pyramide, sans arrondir ton résultat :' : 'Calcule l’aire ' + TYPES[q.type] + ' de cette pyramide :'),
        p([h('span', { style: 'white-space:nowrap' }, [champ('reponse'), NB + 'cm²'])])]);
    },
    // Exemple traité : une autre pyramide, dans un cube de 10 cm.
    aide: function (zone, type) {
      const svg = MEP.svg('svg', { viewBox: '0 0 360 300', role: 'img', 'aria-label': 'Pyramide CEFGH dans un cube' }), l = [];
      zone.append(svg);
      MEP.dessinerSolide(svg, MEP.solide('cube', { cote: 4, noms: 'ABCDEFGH' }), { dedans: 'CEFGH', vue: [25, 20] });
      l.push('Exemple : ABCDEFGH est un cube d’arête 10' + NB + 'cm. CEFGH est une pyramide de sommet C et de base EFGH. On donne CF ≈ 14,1' + NB + 'cm et CH ≈ 14,1' + NB + 'cm.');
      l.push('Les triangles CGF et CGH sont rectangles isocèles en G : aire de CGF = (10 × 10) ÷ 2 = 50.', 'Les triangles CFE et CHE sont rectangles en F et en H : aire de CFE = (EF × CF) ÷ 2 = (10 × 14,1) ÷ 2 = 70,5.');
      if (type === 'totale') l.push('La base EFGH est un carré : son aire est 10 × 10 = 100.', 'Aire totale = aire latérale + aire de la base = 2 × 50 + 2 × 70,5 + 100 = 341, en cm².');
      if (type === 'laterale') l.push('L’aire latérale est la somme des aires des faces latérales, sans la base : 2 × 50 + 2 × 70,5 = 241, en cm².');
      if (type === 'face') l.push('Pour un triangle isocèle ou équilatéral, la médiane issue du sommet principal est aussi une hauteur : elle sert à calculer l’aire.');
      l.forEach(function (t) { zone.append(p(t)); });
    }
  };

  if (typeof module !== 'undefined') module.exports = MEP;
})(typeof window !== 'undefined' ? window : global);
