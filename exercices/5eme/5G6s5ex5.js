/*
 * 5G6s5ex5.js — « Prismes dans des cubes »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;

  // Sommets de la base du prisme : coins 0 à 3 d'une face du cube, milieux 'm0' (du côté 0-1) à 'm3' (du côté 3-0), centre 'c' de la face.
  const PRISMES = [['m0', 'm1', 'm2', 'm3'], [0, 1, 3], ['m0', 1, 3, 'm3'], [0, 'm0', 'm3'], [0, 1, 'c'], [1, 2, 3, 'm3', 'c'], [0, 1, 'c', 'm3'], ['m0', 1, 2, 'm2']];
  // Les deux faces du cube qui portent les bases, sommets correspondants dans le même ordre.
  const FACES = [['ABCD', 'EFGH'], ['ABFE', 'DCGH'], ['ADHE', 'BCGF']];
  const VUES = [[25, 22], [-28, 25], [35, -20], [60, 24]];
  const NOMBRES = ['aretes', 'faces', 'laterales', 'sommets'];

  const exo = {
    id: '5G6s5ex5',
    titre: 'Prismes dans des cubes',
    questions: 5,
    essais: 2,
    modules: ['solides', 'nombres', 'champs'],
    remarques: { vide: 'Tu dois compléter toutes les zones de saisie !' },
    messages: { faux: 'Faux !', croise: 'Pour nommer la base, écris ses sommets dans l’ordre, en suivant ses côtés !', laterale: 'C’est bien une face du prisme, mais une face latérale, pas une base !' },
    preparer: function (alea) { return alea.parmi(5, [0, 1, 2, 3, 4, 5, 6, 7]); },
    tirer: function (numero, alea, partie) {
      const type = partie.serie[numero - 1];
      return { type: type, face: alea.entier(0, 2), quart: alea.entier(0, 3), vue: alea.entier(0, 3) };
    },
    // { bases: ['ABD', 'EFH'], points: { I: ['milieu', 'A', 'B'] } } : le sommet de rang i d'une base est en face de celui de rang i de l'autre.
    prisme: function (q) {
      const libres = 'IJKLMNOP'.split(''), points = {};
      const bases = FACES[q.face].map(function (face) {
        const coin = function (i) { return face[(i + q.quart) % 4]; };
        return PRISMES[q.type].map(function (s) {
          if (typeof s === 'number') return coin(s);
          const nom = libres.shift(), i = Number(s[1]);
          points[nom] = ['milieu'].concat(s === 'c' ? [coin(0), coin(2)] : [coin(i), coin(i + 1)]);
          return nom;
        }).join('');
      });
      return { bases: bases, points: points };
    },
    laterales: function (q) {
      const b = exo.prisme(q).bases, n = b[0].length;
      return b[0].split('').map(function (x, i) { const j = (i + 1) % n; return x + b[0][j] + b[1][j] + b[1][i]; });
    },
    // Pour un pavé droit, on peut prendre pour bases deux faces opposées quelconques.
    bases: function (q) { return exo.prisme(q).bases.concat(q.type === 0 || q.type === 7 ? exo.laterales(q) : []); },
    noms: function (liste) { return liste.reduce(function (l, b) { return l.concat(MEP.nomsPolygone(b).map(function (n) { return n.join(''); })); }, []); },
    bon: function (q) { const n = PRISMES[q.type].length; return { faces: String(n + 2), aretes: String(3 * n), sommets: String(2 * n), laterales: String(n), base: exo.prisme(q).bases[0] }; },
    fautes: function (q, r) {
      const b = exo.bon(q), l = NOMBRES.filter(function (n) { return Number(r[n]) !== Number(b[n]); });
      return exo.noms(exo.bases(q)).indexOf(r.base) < 0 ? l.concat('base') : l;
    },
    verifier: function (q, r) {
      if (!r || NOMBRES.concat('base').some(function (n) { return !r[n]; })) return 'vide';
      const f = exo.fautes(q, r), tri = function (t) { return t.split('').sort().join(''); };
      if (!f.length) return 'juste';
      if (f.join() === 'base') {
        if (exo.bases(q).some(function (b) { return tri(b) === tri(r.base); })) return 'croise';
        if (exo.noms(exo.laterales(q)).indexOf(r.base) >= 0) return 'laterale';
      }
      return 'faux';
    },
    solution: function (q) { return exo.bon(q); },
    autresJustes: function (q) { return exo.noms(exo.bases(q)).filter(function (n) { return n !== exo.bon(q).base; }).map(function (n) { return Object.assign(exo.bon(q), { base: n }); }); },
    exemples: function (q) {
      const f = function (x) { return Object.assign(exo.bon(q), x); }, b = exo.bon(q), n = b.base.length, l = [[f({ faces: b.laterales }), 'faux'], [f({ aretes: b.sommets }), 'faux'], [f({ base: '' }), 'vide']];
      if (n > 3) l.push([f({ base: b.base[1] + b.base[0] + b.base.slice(2) }), 'croise']);
      if (q.type !== 0 && q.type !== 7) l.push([f({ base: exo.laterales(q)[0] }), 'laterale']);
      return l;
    },
    explication: function (q) {
      const b = exo.prisme(q).bases, n = b[0].length, N = ['', '', '', 'trois', 'quatre', 'cinq'][n];
      return 'Les bases ' + b[0] + ' et ' + b[1] + ' ont ' + N + ' côtés. Il y a donc ' + n + ' faces latérales, et ' + n + ' + 2 = ' + (n + 2) + ' faces en tout. Il y a 2 × ' + n + ' = ' + 2 * n + ' sommets, et ' + n + ' arêtes sur chaque base et ' + n + ' arêtes latérales : 3 × ' + n + ' = ' + 3 * n + ' arêtes.'
        + (q.type === 0 || q.type === 7 ? ' Ce prisme est un pavé droit : chacune de ses faces peut servir de base.' : '');
    },
    consigne: function (q, champ) {
      const h = MEP.html, l = function (t, n) { return h('p', {}, [t + ' : ', champ(n)]); };
      return [h('p', {}, 'Un prisme droit est placé dans ce cube. Ses arêtes sont tracées en trait épais. Fais tourner le cube, puis complète.'),
        l('Nombre de faces', 'faces'), l('Nombre d’arêtes', 'aretes'), l('Nombre de sommets', 'sommets'), l('Nombre de faces latérales', 'laterales'), l('Nom d’une base', 'base')];
    },
    saisie: function (q) {
      const s = exo.prisme(q).bases.join('').split('').sort();
      return { type: 'champs', touches: '1234567890'.split('').concat(s), champs: { faces: { max: 2, etiquette: 'Nombre de faces' }, aretes: { max: 2, etiquette: 'Nombre d’arêtes' }, sommets: { max: 2, etiquette: 'Nombre de sommets' }, laterales: { max: 2, etiquette: 'Nombre de faces latérales' }, base: { max: 6, etiquette: 'Nom d’une base' } } };
    },
    figure: function (q, zone) {
      const p = exo.prisme(q);
      let dedans = p.bases.join('');
      if (q.type === 5) { // base non convexe : le prisme est donné par ses faces, pas par ses seuls sommets
        const cube = MEP.solide('cube', { cote: 4, noms: 'ABCDEFGH' }), axes = [[0, 1], [0, 2], [2, 1]][q.face];
        const base = p.bases[0].split('').map(function (x) { const c = MEP.pointSolide(cube, x, p.points); return [c[axes[0]], c[axes[1]]]; });
        const aire = base.reduce(function (s, a, i) { const b = base[(i + 1) % base.length]; return s + a[0] * b[1] - a[1] * b[0]; }, 0), tour = function (l) { return aire > 0 ? l : l.slice().reverse(); };
        dedans = MEP.solide('prisme', { base: tour(base), hauteur: 4, axe: ['z', 'y', 'x'][q.face], noms: tour(p.bases[0].split('')).concat(tour(p.bases[1].split(''))) });
      }
      MEP.creerSolideTournant(zone, { solide: ['cube', { cote: 4, noms: 'ABCDEFGH' }], vue: VUES[q.vue], dessin: { dedans: dedans, points: p.points } });
    },
    aide: function (zone) {
      const h = MEP.html;
      MEP.creerSolideTournant(zone, { solide: ['prisme', { cotes: 6, cote: 2, hauteur: 3, noms: 'ABCDEFGHIJKL' }], hauteur: 250 });
      zone.append(h('ul', {}, ['Un prisme droit a deux bases superposables et parallèles. Ses autres faces, les faces latérales, sont des rectangles.', 'Il y a une face latérale pour chaque côté de la base.', 'Pour nommer une base, écris ses sommets dans l’ordre, en suivant ses côtés.', 'Exemple : la base ABCDEF de ce prisme a six côtés. Il a donc 6 faces latérales, 8 faces, 12 sommets et 18 arêtes.'].map(function (x) { return h('li', {}, x); })));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
