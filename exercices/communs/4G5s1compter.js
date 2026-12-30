/*
 * 4G5s1compter.js — faces, arêtes, sommets d’un prisme ou d’une pyramide (4G5s1ex5 à 4G5s1ex8)
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;

  // Un solide est décrit par ses faces : { prisme: true, bases: ['ABC', 'DEF'], pave } ou { base: 'BCDE', sommet: 'A' }.
  const NOMBRES = ['faces', 'aretes', 'sommets', 'laterales'];
  const TITRES = { faces: 'Nombre de faces', aretes: 'Nombre d’arêtes', sommets: 'Nombre de sommets', laterales: 'Nombre de faces latérales', bases: 'Nombre de bases' };
  const tri = function (t) { return t.split('').sort().join(''); };
  const tours = function (b) { return MEP.nomsPolygone(b).map(function (n) { return n.join(''); }); };
  const ALPHABET = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';

  const K = MEP.compter4G5 = {
    ALPHABET: ALPHABET,
    tetraedre: function (d) { return !d.prisme && d.base.length === 3; },
    lettres: function (d) { return (d.prisme ? d.bases.join('') : d.base + d.sommet).split('').sort(); },
    cotes: function (d) { return (d.prisme ? d.bases[0] : d.base).length; },
    bon: function (d) {
      const n = K.cotes(d);
      return d.prisme ? { faces: String(n + 2), aretes: String(3 * n), sommets: String(2 * n), laterales: String(n), bases: '2' }
        : { faces: String(n + 1), aretes: String(2 * n), sommets: String(n + 1), laterales: String(n), base: d.base, sommet: d.sommet };
    },
    laterales: function (d) { return d.base.split('').map(function (x, i) { return d.sommet + x + d.base[(i + 1) % d.base.length]; }); },
    // Sommet qui correspond à la base écrite ; '' si ce n'est pas une base. Chaque face d'un tétraèdre est une base.
    sommetPour: function (d, base) {
      if (!K.tetraedre(d)) return tours(d.base).indexOf(base) >= 0 ? d.sommet : '';
      const l = K.lettres(d), reste = l.filter(function (x) { return base.indexOf(x) < 0; });
      return base.length === 3 && reste.length === 1 ? reste[0] : '';
    },
    fautes: function (d, r) {
      const b = K.bon(d), l = NOMBRES.concat(d.prisme ? 'bases' : []).filter(function (n) { return Number(r[n]) !== Number(b[n]); });
      if (d.prisme) return l;
      const s = K.sommetPour(d, r.base);
      if (!s) l.push('base');
      // Base fausse sur un tétraèdre : on ne peut pas dire quel sommet lui correspond.
      if (s ? r.sommet !== s : K.tetraedre(d) ? K.lettres(d).indexOf(r.sommet) < 0 : r.sommet !== d.sommet) l.push('sommet');
      return l;
    },
    verifier: function (d, r) {
      const b = K.bon(d);
      if (!r || Object.keys(b).some(function (n) { return !r[n]; })) return 'vide';
      const f = K.fautes(d, r);
      if (!f.length) return 'juste';
      if (f.join() === 'base') {
        if (tri(r.base) === tri(d.base)) return 'croise';
        if (K.laterales(d).some(function (l) { return tri(l) === tri(r.base); })) return 'laterale';
      }
      if (f.join() === 'sommet' && K.tetraedre(d)) return 'correspond';
      return 'faux';
    },
    autresJustes: function (d) {
      if (d.prisme) return [];
      const b = K.bon(d), l = K.tetraedre(d) ? K.lettres(d).reduce(function (m, s) { return m.concat(tours(K.lettres(d).filter(function (x) { return x !== s; }).join(''))); }, []) : tours(d.base);
      return l.filter(function (n) { return n !== d.base; }).map(function (n) { return Object.assign({}, b, { base: n, sommet: K.sommetPour(d, n) }); });
    },
    exemples: function (d) {
      const b = K.bon(d), f = function (x) { return Object.assign({}, b, x); }, l = [[f({ faces: b.laterales }), 'faux'], [f({ aretes: b.sommets }), 'faux'], [f({ sommets: '' }), 'vide']];
      if (d.prisme) return l.concat([[f({ bases: '1' }), 'faux']]);
      if (K.tetraedre(d)) return l.concat([[f({ sommet: d.base[0] }), 'correspond']]);
      return l.concat([[f({ base: d.base[1] + d.base[0] + d.base.slice(2) }), 'croise'], [f({ base: K.laterales(d)[0] }), 'laterale'], [f({ sommet: d.base[0] }), 'faux']]);
    },
    explication: function (d) {
      const n = K.cotes(d);
      if (d.prisme) return 'Chaque base a ' + n + ' côtés. Il y a donc ' + n + ' faces latérales, et ' + n + ' + 2 = ' + (n + 2) + ' faces en tout. Il y a 2 × ' + n + ' = ' + 2 * n + ' sommets. Il y a ' + n + ' arêtes sur chaque base et ' + n + ' arêtes latérales : 3 × ' + n + ' = ' + 3 * n + ' arêtes.';
      return 'La base ' + d.base + ' a ' + n + ' côtés. Il y a donc ' + n + ' faces latérales, et ' + n + ' + 1 = ' + (n + 1) + ' faces en tout. Il y a ' + n + ' + 1 = ' + (n + 1) + ' sommets. Il y a ' + n + ' arêtes sur la base et ' + n + ' arêtes latérales : 2 × ' + n + ' = ' + 2 * n + ' arêtes.'
        + (K.tetraedre(d) ? ' Ce solide est un tétraèdre : chacune de ses quatre faces peut servir de base ; le sommet correspondant est le point qui n’est pas sur cette face.' : '');
    },
    aide: function (zone) {
      const h = MEP.html, li = function (l) { return h('ul', {}, l.map(function (x) { return h('li', {}, x); })); };
      MEP.creerSolideTournant(zone, { solide: ['pyramide', { cotes: 6, cote: 2, hauteur: 4, noms: 'ABCDEFS' }], hauteur: 240 });
      zone.append(li(['Une pyramide a une seule base, un polygone. Ses faces latérales sont des triangles qui se rejoignent au sommet de la pyramide.', 'Il y a une face latérale pour chaque côté de la base.', 'Exemple : la base ABCDEF de cette pyramide a six côtés. Il y a 6 faces latérales, 7 faces, 7 sommets et 12 arêtes. Le sommet de la pyramide est S.', 'Pour nommer une base, écris ses sommets dans l’ordre, en suivant ses côtés.', 'Une pyramide à base triangulaire s’appelle un tétraèdre : n’importe laquelle de ses faces peut servir de base.']));
      MEP.creerSolideTournant(zone, { solide: ['prisme', { cotes: 6, cote: 2, hauteur: 3, noms: 'ABCDEFGHIJKL' }], hauteur: 240 });
      zone.append(li(['Un prisme droit a deux bases superposables et parallèles. Ses faces latérales sont des rectangles.', 'Exemple : la base ABCDEF de ce prisme a six côtés. Il a 2 bases, 6 faces latérales, 8 faces, 12 sommets et 18 arêtes.']));
    },
    consigne: function (d, champ, dansUnCube) {
      const h = MEP.html, noms = K.titres(d);
      return [h('p', {}, (dansUnCube ? 'Dans ce cube, ' + (d.prisme ? 'un prisme droit est tracé' : 'une pyramide est tracée') + ' en trait épais. Fais tourner le cube' : 'Fais tourner ' + (d.prisme ? 'ce prisme droit' : 'cette pyramide')) + ', puis complète le tableau.'),
        MEP.tableauDonnees(Object.keys(K.bon(d)).map(function (n) { return [noms[n], champ(n)]; }))].concat(K.tetraedre(d) ? h('p', { 'class': 'mode' }, 'Choisis une base, puis le sommet qui lui correspond.') : []);
    },
    saisie: function (d) {
      const noms = K.titres(d), c = {};
      Object.keys(K.bon(d)).forEach(function (n) { c[n] = n === 'base' || n === 'sommet' ? { max: n === 'sommet' ? 1 : 12, touches: K.lettres(d), etiquette: noms[n] } : { max: 2, touches: '1234567890'.split(''), etiquette: noms[n] }; });
      return { type: 'champs', champs: c };
    },
    titres: function (d) { const t = K.tetraedre(d); return Object.assign({ base: t ? 'Nom d’une base' : 'Nom de la base', sommet: t ? 'Nom du sommet correspondant' : 'Nom du sommet de la pyramide' }, TITRES); },

    /* ---------- Solides seuls (4G5s1ex5 et 4G5s1ex6) ---------- */

    // Pyramides irrégulières : base, puis sommet, en unités, l'axe vertical vers le haut.
    PYRAMIDES: [
      [[[0, 0], [100, 0], [0, 100]], [0, 0, 150]],
      [[[-50, -50], [50, -50], [50, 50], [-50, 50]], [50, -50, 100]],
      [[[-50, 0], [50, 0], [50, 100], [-50, 100]], [0, 0, 150]],
      [[[-50, -75], [50, -75], [50, 75], [-50, 75]], [0, 0, 200]],
      [[[60, -60], [50, 50], [-60, 60], [-50, -50]], [0, 0, 150]],
      [[[60, -60], [80, 50], [-80, 60], [-50, -50]], [0, 0, 150]],
      [[[90, 0], [20, 50], [-70, 50], [-60, -30], [30, -50]], [0, 0, 110]],
      [[[0, -75], [-37.5, -10], [-112.5, -10], [-150, -75], [-112.5, -140], [-37.5, -140]], [0, 0, 125]]
    ],
    PRISMES: [[[[-50, -50], [50, -50], [50, 50]], 150], [[[-50, -50], [50, -50], [50, 50], [-50, 50]], 100], [[[50, -50], [50, 50], [-50, 50], [-100, 0], [-50, -50]], 100]],
    VUES: [[25, 22], [-28, 25], [35, -20], [60, 24]],
    // genres : par exemple 'PPpRr' : P pyramide régulière, p irrégulière, R prisme régulier, r irrégulier.
    preparerSeuls: function (alea, genres) {
      const reg = alea.parmi(2, [3, 4, 5, 6, 7, 8, 9, 10, 11, 12]), irr = alea.parmi(2, [0, 1, 2, 3, 4, 5, 6, 7]);
      return alea.melange(genres.split('').map(function (g) { return { genre: g, type: g === 'P' ? reg.pop() : g === 'p' ? irr.pop() : g === 'R' ? alea.entier(3, 12) : alea.entier(0, 2) }; }));
    },
    tirerSeul: function (alea, s) { return { genre: s.genre, type: s.type, lettre: /p/i.test(s.genre) ? alea.entier(0, 10) : 0, vue: alea.entier(0, 3) }; },
    solideSeul: function (q) {
      const regulier = q.genre === 'P' || q.genre === 'R', n = regulier ? q.type : (q.genre === 'p' ? K.PYRAMIDES : K.PRISMES)[q.type][0].length;
      if (/r/i.test(q.genre)) return { prisme: true, bases: [ALPHABET.slice(0, n), ALPHABET.slice(n, 2 * n)] };
      return { sommet: ALPHABET[q.lettre], base: ALPHABET.slice(q.lettre + 1, q.lettre + 1 + n) };
    },
    dessinSeul: function (q, plein) {
      const d = K.solideSeul(q), n = K.cotes(d), poly = [];
      if (q.genre === 'P' || q.genre === 'R') for (let i = 0; i < n; i++) poly.push([75 * Math.cos(2 * Math.PI * i / n), 75 * Math.sin(2 * Math.PI * i / n)]);
      const f = q.genre === 'p' ? K.PYRAMIDES[q.type] : q.genre === 'r' ? K.PRISMES[q.type] : [poly, d.prisme ? 150 : [0, 0, 150]];
      const s = d.prisme ? ['prisme', { base: f[0], hauteur: f[1], noms: d.bases.join('') }] : ['pyramide', { base: f[0], sommet: f[1], noms: d.base + d.sommet }];
      return { solide: s, vue: K.VUES[q.vue], dessin: plein ? { cachees: false } : {} };
    },
    // Solide plein : le nom d'un sommet caché n'est pas écrit sur la face qui le cache.
    montrerPlein: function (zone, q) {
      const o = K.dessinSeul(q, true), s = MEP.solide(o.solide[0], o.solide[1]);
      const moins = function (a, b) { return a.map(function (x, i) { return x - b[i]; }); }, scal = function (a, b) { return a[0] * b[0] + a[1] * b[1] + a[2] * b[2]; };
      const milieu = [0, 1, 2].map(function (i) { return s.sommets.reduce(function (t, p) { return t + p[i]; }, 0) / s.sommets.length; });
      const normales = s.faces.map(function (f) {
        const p = f.map(function (i) { return s.sommets[i]; }), u = moins(p[1], p[0]), v = moins(p[2], p[0]), n = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]];
        return scal(n, moins(p[0], milieu)) < 0 ? n.map(function (x) { return -x; }) : n;
      });
      let t = null;
      Object.defineProperty(o.dessin, 'noms', { enumerable: true, get: function () { // relu à chaque image, pour la vue du moment
        const oeil = MEP.regardSolide(t ? t.vue() : o.vue).oeil, vus = {};
        s.faces.forEach(function (f, i) { if (scal(normales[i], oeil) > 0) f.forEach(function (k) { vus[s.noms[k]] = true; }); });
        return Object.keys(vus);
      } });
      o.solide = s;
      t = MEP.creerSolideTournant(zone, o);
    },

    /* ---------- Solides inscrits dans un cube (4G5s1ex7 et 4G5s1ex8) ---------- */

    // Points : 0 à 3 une face du cube, 4 à 7 en face ; [a, b] : le milieu du segment. Pyramides : sommet, puis base.
    DANS_CUBE: {
      pyramide: [[4, 0, 1, 2, 3], [[4, 6], 0, 1, 2, 3], [0, 1, 5, 7, 3], [[4, 6], [0, 1], [1, 2], [2, 3], [0, 3]], [5, [0, 1], [1, 2], [2, 6], [6, 7], [4, 7], [0, 4]], [4, 0, 1, 3], [4, 0, [4, 5], 7], [0, 5, 7, 3], [[5, 6], [0, 1], 1, 2, [2, 3], [0, 3]]],
      prisme: [[[0, 1], [1, 2], [2, 3], [0, 3]], [0, 1, 3], [[0, 1], 1, 3, [0, 3]], [0, [0, 1], [0, 3]], [0, 1, [0, 2]], [1, 2, 3, [0, 3], [0, 2]], [0, 1, [0, 2], [0, 3]], [[0, 1], 1, 2, [2, 3]]]
    },
    preparerCube: function (alea, pyramides) {
      return alea.melange(alea.parmi(pyramides, [0, 1, 2, 3, 4, 5, 6, 7, 8]).map(function (t) { return ['pyramide', t]; }).concat(alea.parmi(5 - pyramides, [0, 1, 2, 3, 4, 5, 6, 7]).map(function (t) { return ['prisme', t]; })));
    },
    pointsCube: function (genre, type) { // les points du solide, dans l'ordre : base, puis sommet ou autre base
      const l = K.DANS_CUBE[genre][type], haut = function (p) { return Array.isArray(p) ? p.map(function (x) { return x + 4; }) : p + 4; };
      return genre === 'prisme' ? l.concat(l.map(haut)) : l.slice(1).concat([l[0]]);
    },
    tirerCube: function (alea, s) {
      const n = 8 + K.pointsCube(s[0], s[1]).filter(Array.isArray).length, debut = alea.entier(0, 9);
      return { genre: s[0], type: s[1], lettres: alea.melange(ALPHABET.slice(debut, debut + n).split('')).join(''), vue: alea.entier(0, 3) };
    },
    solideCube: function (q) {
      let k = 8;
      const cube = q.lettres.slice(0, 8), points = {}, l = K.pointsCube(q.genre, q.type).map(function (p) {
        if (!Array.isArray(p)) return cube[p];
        const nom = q.lettres[k++];
        points[nom] = ['milieu', cube[p[0]], cube[p[1]]];
        return nom;
      }).join(''), n = l.length;
      const d = q.genre === 'prisme' ? { prisme: true, bases: [l.slice(0, n / 2), l.slice(n / 2)] } : { base: l.slice(0, n - 1), sommet: l[n - 1] };
      return Object.assign(d, { cube: cube, points: points });
    },
    dessinCube: function (q, contour) {
      const d = K.solideCube(q), n = K.cotes(d), dessin = { points: d.points };
      if (contour) { // les arêtes seulement, sans couleur à l'intérieur
        const l = [];
        for (let i = 0; i < n; i++) {
          const j = (i + 1) % n;
          if (d.prisme) l.push([d.bases[0][i], d.bases[0][j]], [d.bases[1][i], d.bases[1][j]], [d.bases[0][i], d.bases[1][i]]); else l.push([d.base[i], d.base[j]], [d.base[i], d.sommet]);
        }
        dessin.aretes = l;
      } else if (d.prisme && q.type === 5) { // base non convexe : le prisme est donné par ses faces, pas par ses seuls sommets
        const cube = MEP.solide('cube', { cote: 4, noms: d.cube }), base = d.bases[0].split('').map(function (x) { return MEP.pointSolide(cube, x, d.points).slice(0, 2); });
        const aire = base.reduce(function (s, a, i) { const b = base[(i + 1) % n]; return s + a[0] * b[1] - a[1] * b[0]; }, 0), tour = function (l) { return aire > 0 ? l : l.slice().reverse(); };
        dessin.dedans = MEP.solide('prisme', { base: tour(base), hauteur: 4, noms: tour(d.bases[0].split('')).concat(tour(d.bases[1].split(''))) });
      } else dessin.dedans = d.prisme ? d.bases.join('') : d.base + d.sommet;
      return { solide: ['cube', { cote: 4, noms: d.cube }], vue: K.VUES[q.vue], dessin: dessin };
    }
  };

  if (typeof module !== 'undefined') module.exports = MEP;
})(typeof window !== 'undefined' ? window : global);
