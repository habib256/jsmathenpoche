/*
 * 6G7s3ex2.js — « Volumes par comptage (bis) »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;

  // Vingt solides de l'original : vue, hauteurs des piles (une ligne par rangée, de l'avant vers le fond), puis les cubes absents [x, y, z].
  const SOLIDES = [
    ['droite',[[2,1,1], [2,1,1], [2,2,2]]],
    ['droite',[[2,1], [3,2]]],
    ['droite',[[1,1,1], [1,0,1], [1,1,1]]],
    ['droite',[[3,2,1,1,1], [3,1,0,1,2], [3,1,1,1,2], [3,2,2,2,2]]],
    ['droite',[[0,0,1,0,0], [0,0,1,0,0], [1,1,5,1,1]]],
    ['droite',[[2,0,0,0,0], [2,0,0,0,0], [2,0,0,0,0], [2,2,2,2,2]], [[2,3,0], [3,3,0]]],
    ['droite',[[1,2,3,2,1]]],
    ['droite',[[2,2,2,1], [2,2,2,1], [2,2,2,1], [2,2,2,1], [2,2,2,1]]],
    ['droite',[[0,1,2,1,1], [1,2,3,2,1]]],
    ['droite',[[0,1,3,2,2,0], [1,2,3,3,2,1]]],
    ['gauche',[[1,0], [2,0], [2,2]]],
    ['gauche',[[0,0,0,0,2], [0,0,2,2,0], [0,2,2,0,0], [2,2,0,0,0]]],
    ['gauche',[[4,4,4,4], [4,4,4,4], [4,4,4,4]], [[1,0,0], [1,0,1], [1,0,2], [2,0,0], [2,0,1], [2,0,2], [1,1,0], [1,1,1], [1,1,2], [2,1,0], [2,1,1], [2,1,2], [1,2,0], [1,2,1], [1,2,2], [2,2,0], [2,2,1], [2,2,2]]],
    ['gauche',[[3,1,1,3], [3,1,1,3], [3,1,1,3], [3,3,3,3]]],
    ['gauche',[[1,1,1,1,1], [1,2,2,2,1], [1,2,3,2,1], [1,2,2,2,1], [1,1,1,1,1]]],
    ['coin',[[1,0], [2,1]]],
    ['coin',[[4,1,1,2,1], [0,0,0,1,1], [0,0,0,4,1]]],
    ['coin',[[2,1,1,1], [1,0,0,1], [1,0,0,1], [3,1,1,2]]],
    ['coin',[[5,4,3,2]], [[1,0,1], [1,0,2]]],
    ['coin',[[2,2,1], [2,2,1], [2,2,1], [2,2,2]]]
  ];
  const VUES = { droite: {}, gauche: { a: 135 }, coin: { iso: true } };

  const exo = {
    id: '6G7s3ex2',
    titre: 'Volumes par comptage (bis)',
    essais: 2,
    modules: ['figures', 'exercices/communs/6G7solides'],
    remarques: { vide: 'Il faut saisir une réponse !' },
    preparer: function (alea) { return alea.parmi(10, SOLIDES.map(function (s, i) { return i; })); },
    tirer: function (numero, alea, partie) { return { solide: partie.serie[numero - 1] }; },
    cubes: function (q) {
      const s = SOLIDES[q.solide], absents = (s[2] || []).map(String);
      return MEP.solides.cubes(s[1]).filter(function (c) { return absents.indexOf(String(c[0])) < 0; });
    },
    verifier: function (q, r) { return !r ? 'vide' : Number(r) === exo.cubes(q).length ? 'juste' : 'faux'; },
    solution: function (q) { return String(exo.cubes(q).length); },
    explication: function (q) {
      const n = [];
      exo.cubes(q).forEach(function (c) { n[c[0][2]] = (n[c[0][2]] || 0) + 1; });
      return 'On compte étage par étage, du bas vers le haut : ' + n.join(' + ') + (n.length > 1 ? ' = ' + exo.solution(q) : '') + '. Le volume est ' + exo.solution(q) + ' u.v.';
    },
    exemples: function (q) { return [[String(exo.cubes(q).length + 1), 'faux']]; },
    consigne: function (q, champ) {
      return [MEP.html('p', {}, 'Dénombre les cubes unité qui composent ce solide, afin de donner son volume.'), MEP.html('p', {}, ['Volume : ', champ('reponse'), ' u.v.']),
        MEP.html('p', { 'class': 'mode' }, q.solide === 14 ? 'Ce solide est une pyramide sans trou : l’étage du bas est un carré complet.' : 'Les seuls cubes entièrement cachés sont ceux qui en portent d’autres.')];
    },
    saisie: { type: 'champs', touches: '1234567890'.split(''), max: 3, etiquette: 'Volume en unités de volume' },
    figure: function (q, zone) {
      const S = MEP.solides, s = SOLIDES[q.solide], svg = S.feuille(zone, 560, 400, 'Solide fait de cubes unité'), h = Math.max.apply(null, s[1].map(function (l) { return Math.max.apply(null, l); }));
      S.empiler(svg, S.cadrer(S.pave(s[1][0].length, s[1].length, h), [130, 15, 415, 370], Object.assign({ max: 56 }, VUES[s[0]])), exo.cubes(q));
      S.unite(svg, 20, 370, 38);
    },
    aide: function (zone) {
      const S = MEP.solides, svg = S.feuille(zone, 420, 180, 'Solide à deux étages, puis ses étages séparés', 'schema'), v = function (x, y) { return S.vue({ e: 36, x: x, y: y }); };
      S.empiler(svg, v(20, 160), S.cubes([[1, 1, 1], [1, 2, 2]]));
      S.empiler(svg, v(215, 160), S.cubes([[1, 1, 1], [1, 1, 1]]));
      S.empiler(svg, v(215, 85), S.cubes([[0, 0, 0], [0, 1, 1]]));
      S.puces(zone, ['Compte les cubes étage par étage, sans oublier les cubes cachés : un cube posé en hauteur a presque toujours un cube sous lui.', 'Ici, l’étage du bas a 6 cubes et celui du haut 2 cubes : 6 + 2 = 8. Le volume est 8 u.v.']);
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
