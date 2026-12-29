/*
 * tests/demos/demo101.js — solides : sections planes et plan de coupe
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
    id: 'demo101',
    titre: 'Sections de solides',
    modules: ['solides'],
    questions: 6,
    remarques: { vide: 'Il faut choisir une réponse !' },
    cas: [
      ['disque', ['cone', { rayon: 3, hauteur: 6 }], { section: { plan: { hauteur: 2.5 }, cadre: true } }, 'Le plan est parallèle à la base du cône : la section est un disque.'],
      ['disque', ['sphere', { rayon: 3 }], { section: { plan: { hauteur: 4.5 } }, points: { O: 'centre' } }, 'La section d’une boule par un plan est toujours un disque.'],
      ['rectangle', ['cylindre', { rayon: 2, hauteur: 5 }], { section: { plan: { point: [0.8, 0, 0], normale: [1, 0, 0] }, cadre: true }, vue: [40, 20] }, 'Le plan est parallèle à l’axe du cylindre : la section est un rectangle.'],
      ['rectangle', ['pave', { longueur: 5, largeur: 3, hauteur: 3, noms: 'ABCDEFGH' }], { section: { plan: { point: ['milieu', 'A', 'D'], parallele: 'AEB' } }, points: {} , vue: 'cavaliere' }, 'Le plan est parallèle à une face du pavé : la section est un rectangle.'],
      ['triangle', ['cube', { cote: 4, noms: 'ABCDEFGH' }], { section: { plan: { points: ['A', 'C', 'F'] } } }, 'Le plan coupe trois faces du cube : la section est un triangle.'],
      ['carre', ['pyramide', { cotes: 4, cote: 5, hauteur: 5, noms: 'ABCDS' }], { section: { plan: { hauteur: 2 }, cadre: true } }, 'Le plan est parallèle à la base carrée : la section est un carré.']
    ],
    tirer: function (numero) { return { rang: numero - 1 }; },
    verifier: function (q, r) { return !r ? 'vide' : r === exo.cas[q.rang][0] ? 'juste' : 'faux'; },
    solution: function (q) { return exo.cas[q.rang][0]; },
    explication: function (q) { return exo.cas[q.rang][3]; },
    consigne: function () { return 'Quelle est la nature de la section hachurée ?'; },
    saisie: { type: 'choix', colonnes: 2, choix: [['disque', 'un disque'], ['rectangle', 'un rectangle'], ['triangle', 'un triangle'], ['carre', 'un carré']] },
    figure: function (q, zone) { const svg = MEP.svg('svg', { viewBox: '0 0 400 320' }); zone.append(svg); const c = exo.cas[q.rang]; MEP.dessinerSolide(svg, MEP.solide(c[1][0], c[1][1]), c[2]); },
    aide: function (zone) { const svg = MEP.svg('svg', { viewBox: '0 0 400 320' }); zone.append(svg); MEP.dessinerSolide(svg, MEP.solide('cylindre', { rayon: 2, hauteur: 4 }), { section: { plan: { hauteur: 2 }, cadre: true } }); zone.append(MEP.html('p', {}, 'Regarde si le plan est parallèle à une face, à la base ou à l’axe.')); }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
