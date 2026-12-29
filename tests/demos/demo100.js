/*
 * tests/demos/demo100.js — solides : perspective, cotes, noms, liquide, assemblages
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
    id: 'demo100',
    titre: 'Solides en perspective',
    modules: ['solides'],
    questions: 12,
    remarques: { vide: 'Il faut choisir une réponse !' },
    solides: [
      ['cone', 'cone', { rayon: 3, hauteur: 5 }, { cotes: true, unite: 'cm', noms: false, points: { S: 'sommet', O: 'base', A: ['cercle', 'base', -35] }, segments: ['SO', 'OA'], droits: ['SOA'] }],
      ['cylindre', 'cylindre', { rayon: 2, hauteur: '4,5' }, { cotes: true, unite: 'cm' }],
      ['pyramide', 'pyramide', { cotes: 4, cote: 4, hauteur: 5, noms: 'ABCDS' }, { vue: 'cavaliere', points: { H: 'pied' }, segments: ['SH', 'HA'], droits: ['SHA'], angles: [['A', 'S', 'H']] }],
      ['sphere', 'sphere', { rayon: 3 }, { cotes: true, unite: 'cm', points: { O: 'centre' } }],
      ['demi', 'demi-boule', { rayon: 3, renverse: true }, { cotes: true, unite: 'cm' }],
      ['tronc', 'tronc', { rayon: 3, petit: 2, hauteur: 3 }, { cotes: true, unite: 'cm' }],
      ['prisme', 'prisme', { base: [[0, 0], [4, 0], [1, 3]], hauteur: 4, axe: 'y', noms: 'ABCDEF' }, { vue: 'cavaliere', faces: ['ABC'] }],
      ['cylindre', 'cylindre', { rayon: 2, hauteur: 5, axe: 'x' }, { cotes: true, unite: 'dm', vue: [25, 15] }],
      ['cone', 'cone', { rayon: 3, hauteur: 6, renverse: true }, { liquide: 4, transparent: true }],
      ['assemblage', 'assemblage', { parties: [{ genre: 'cylindre', rayon: 2, hauteur: 4 }, { genre: 'cone', rayon: 2, hauteur: 2 }] }, {}],
      ['assemblage', 'assemblage', { parties: [{ genre: 'cone', rayon: 2, hauteur: 3 }, { genre: 'cone', rayon: 2, hauteur: 3, renverse: true }] }, {}],
      ['pyramide', 'tetraedre', { arete: 4, noms: 'ABCD' }, { vue: [15, 20], cotes: [['A', 'B', '√2 cm']] }]
    ],
    tirer: function (numero) { return { rang: numero - 1 }; },
    verifier: function (q, r) { return !r ? 'vide' : r === exo.solides[q.rang][0] ? 'juste' : 'faux'; },
    solution: function (q) { return exo.solides[q.rang][0]; },
    explication: function () { return 'Regarde la forme des bases et les arêtes.'; },
    consigne: function () { return 'Quel est ce solide ?'; },
    saisie: { type: 'choix', colonnes: 2, choix: [['cone', 'un cône'], ['cylindre', 'un cylindre'], ['pyramide', 'une pyramide'], ['prisme', 'un prisme'], ['sphere', 'une sphère'], ['demi', 'une demi-boule'], ['tronc', 'un tronc de cône'], ['assemblage', 'un assemblage de deux solides']] },
    figure: function (q, zone) {
      const s = exo.solides[q.rang], svg = MEP.svg('svg', { viewBox: '0 0 400 320' });
      zone.append(svg);
      MEP.dessinerSolide(svg, MEP.solide(s[1], s[2]), s[3]);
    },
    aide: function (zone) { const svg = MEP.svg('svg', { viewBox: '0 0 400 320' }); zone.append(svg); MEP.dessinerSolide(svg, MEP.solide('prisme', { cotes: 6, cote: 2, hauteur: 4 })); zone.append(MEP.html('p', {}, 'Ce solide a deux bases polygonales superposables : c’est un prisme.')); }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
