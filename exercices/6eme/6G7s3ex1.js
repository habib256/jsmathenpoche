/*
 * 6G7s3ex1.js — « Volume par comptage »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;

  const exo = {
    id: '6G7s3ex1',
    titre: 'Volume par comptage',
    questions: 5,
    essais: 2,
    modules: ['figures', 'exercices/communs/6G7solides'],
    remarques: { vide: 'Il faut saisir une réponse !' },
    tirer: function (numero, alea) { return { L: alea.entier(1, 7), l: alea.entier(1, 5), h: alea.entier(1, 5) }; },
    volume: function (q) { return q.L * q.l * q.h; },
    verifier: function (q, r) { return !r ? 'vide' : Number(r) === exo.volume(q) ? 'juste' : 'faux'; },
    solution: function (q) { return String(exo.volume(q)); },
    explication: function (q) {
      const n = q.L * q.l, c = function (x) { return x + (x > 1 ? ' cubes' : ' cube'); };
      return 'Une couche contient ' + q.L + ' × ' + q.l + ' = ' + c(n) + '. Il y a ' + q.h + (q.h > 1 ? ' couches' : ' couche') + ' : ' + n + ' × ' + q.h + ' = ' + exo.volume(q) + '. Le volume est ' + exo.volume(q) + ' u.v.';
    },
    exemples: function (q) { return [[String(exo.volume(q) + 1), 'faux']]; },
    consigne: function (q, champ) { return [MEP.html('p', {}, 'Dénombre les cubes unité qui composent ce pavé droit, afin de donner son volume.'), MEP.html('p', {}, ['Volume : ', champ('reponse'), ' u.v.'])]; },
    saisie: { type: 'champs', touches: '1234567890'.split(''), max: 3, etiquette: 'Volume en unités de volume' },
    figure: function (q, zone) {
      const S = MEP.solides, svg = S.feuille(zone, 560, 400, 'Pavé droit fait de cubes unité'), hauteurs = [];
      for (let y = 0; y < q.l; y++) { hauteurs.push([]); for (let x = 0; x < q.L; x++) hauteurs[y].push(q.h); }
      S.empiler(svg, S.cadrer(S.pave(q.L, q.l, q.h), [130, 15, 415, 370], { max: 52 }), S.cubes(hauteurs));
      S.unite(svg, 20, 370, 38);
    },
    aide: function (zone) {
      const S = MEP.solides, svg = S.feuille(zone, 420, 170, 'Pavé droit de deux couches, puis une seule couche', 'schema'), v = function (x, y) { return S.vue({ e: 34, x: x, y: y }); };
      S.empiler(svg, v(20, 140), S.cubes([[2, 2, 2, 2], [2, 2, 2, 2], [2, 2, 2, 2]]));
      S.empiler(svg, v(235, 140), S.cubes([[1, 1, 1, 1], [1, 1, 1, 1], [1, 1, 1, 1]]));
      S.puces(zone, ['u.v. veut dire « unité de volume » : ici, c’est le volume d’un petit cube.', 'Compte d’abord les cubes d’une couche, même ceux qui sont cachés : ici, 3 rangées de 4 cubes, soit 4 × 3 = 12 cubes.', 'Multiplie ensuite par le nombre de couches : ici 2 couches, soit 12 × 2 = 24 cubes. Le volume est 24 u.v.']);
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
