/*
 * 3G3s1ex1.js — « Formules (aires, volumes) »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;

  // Les neuf formules de l'original, dans l'ordre de ses codes.
  const FORMULES = ['', '"côté"³', '', 'π×r²×h', '', '(π×r²×h)/3', '4×"côté"²', '', '2×π×r×h', '(2×π×r×h)/3'];
  // phrase, solide, formule attendue, formule juste mais plus générale
  const CAS = [null, ['Le volume d’un cube.', 'cube', 1, 2], ['Le volume d’un pavé droit.', 'pave', 2], ['Le volume d’un prisme droit.', 'prisme', 2], ['Le volume d’un cylindre de révolution.', 'cylindre', 3, 2], ['Le volume d’une pyramide régulière.', 'pyramide', 4],
    ['Le volume d’un cône de révolution.', 'cone', 5, 4], ['L’aire latérale d’un cube.', 'cube', 6, 7], ['L’aire latérale d’un pavé droit.', 'pave', 7], ['L’aire latérale d’un prisme droit.', 'prisme', 7], ['L’aire latérale d’un cylindre de révolution.', 'cylindre', 8, 7]];
  const RAISONS = [null, 'Un cube est un pavé droit dont toutes les arêtes sont égales : côté × côté × côté.', 'Volume d’un pavé droit = aire de la base × hauteur.', 'Volume d’un prisme droit = aire de la base × hauteur.', 'La base est un disque de rayon r, d’aire π × r². On multiplie par la hauteur h.',
    'Le volume d’une pyramide est le tiers de celui du prisme droit de même base et de même hauteur.', 'La base est un disque d’aire π × r². On multiplie par la hauteur h et on divise par 3.', 'Les faces latérales sont quatre carrés, chacun d’aire côté².', 'Les faces latérales forment un rectangle : périmètre de la base × hauteur.', 'Les faces latérales forment un rectangle : périmètre de la base × hauteur.',
    'La surface latérale, déroulée, est un rectangle. Sa longueur est le périmètre du disque de base, 2 × π × r, et sa largeur est h.'];

  const exo = {
    id: '3G3s1ex1',
    titre: 'Formules (aires, volumes)',
    essais: 2,
    modules: ['choix', 'figures', 'formules', 'solides'],
    remarques: { vide: 'Tu dois choisir une formule !', generale: 'C’est bien, mais il y a une formule plus adaptée !' },
    messages: { faux: 'Faux !' },
    preparer: function (alea) { return alea.melange([1, 2, 3, 4, 5, 6, 7, 8, 9, 10]); },
    tirer: function (numero, alea, partie) { return { cas: partie.serie[numero - 1], ordre: alea.melange([1, 2, 3, 4, 5, 6, 7, 8, 9]) }; },
    verifier: function (q, r) { const c = CAS[q.cas]; return !r ? 'vide' : Number(r) === c[2] ? 'juste' : Number(r) === c[3] ? 'generale' : 'faux'; },
    solution: function (q) { return String(CAS[q.cas][2]); },
    exemples: function (q) { const c = CAS[q.cas]; return (c[3] ? [[String(c[3]), 'generale']] : []).concat([['9', 'faux']]); },
    explication: function (q) { return [RAISONS[q.cas] + ' La formule est : ', exo.formule(CAS[q.cas][2]), '.']; },
    // Les formules en toutes lettres passent à la ligne dans une case étroite.
    formule: function (n) {
      const t = { 2: 'aire de la base × hauteur', 7: 'périmètre de la base × hauteur' }[n];
      return t ? MEP.html('span', {}, t) : n === 4 ? MEP.html('span', {}, [MEP.fraction('1', '3'), ' × aire de la base × hauteur']) : MEP.formule(FORMULES[n]);
    },
    consigne: function (q) { return ['Choisis la formule qui donne :', MEP.html('p', {}, [MEP.html('strong', {}, CAS[q.cas][0])])]; },
    saisie: { type: 'choix', colonnes: 2, choix: function (q) { return q.ordre.map(function (n) { return [String(n), exo.formule(n)]; }); } },
    figure: function (q, zone) {
      const s = CAS[q.cas][1], svg = MEP.svg('svg', { viewBox: '0 0 400 330', 'class': 'figure', role: 'img', 'aria-label': 'Le solide en perspective' }), rond = { points: { _O: 'base', _A: ['cercle', 'base', 0], _S: s === 'cone' ? 'sommet' : 'haut' }, segments: [['_O', '_A'], ['_O', '_S']], cotes: [['_O', '_A', 'r'], ['_O', '_S', 'h']], droits: [['_A', '_O', '_S']] };
      zone.append(svg);
      const f = { cube: ['cube', { cote: 4, noms: 'ABCDEFGH' }, { noms: false, cotes: [['A', 'B', 'côté']] }], pave: ['pave', { longueur: 5, largeur: 3, hauteur: 3.4, noms: 'ABCDEFGH' }, { noms: false, cotes: [['A', 'E', 'hauteur']], faces: ['ABCD'] }],
        prisme: ['prisme', { base: [[0, 0], [4.4, 0], [1.6, 3.4]], hauteur: 4, noms: 'ABCDEF' }, { noms: false, cotes: [['A', 'D', 'hauteur']], faces: ['ABC'] }], cylindre: ['cylindre', { rayon: 2, hauteur: 4 }, rond], cone: ['cone', { rayon: 2, hauteur: 4 }, rond],
        pyramide: ['pyramide', { cotes: 4, cote: 3.6, hauteur: 4.4, noms: 'ABCDS' }, { noms: false, points: { _O: ['intersection', 'A', 'C', 'B', 'D'] }, segments: [['S', '_O']], cotes: [['S', '_O', 'hauteur']], faces: ['ABCD'] }] }[s];
      MEP.dessinerSolide(svg, MEP.solide(f[0], f[1]), f[2]);
    },
    aide: function (zone) {
      const p = function (t) { zone.append(MEP.html('p', {}, t)); };
      p('Pour tout solide qui a deux bases parallèles et superposables, avec des arêtes ou un axe perpendiculaires aux bases, le volume est le produit de l’aire de la base par la hauteur.');
      p('Quand le solide se termine en pointe, on divise ce produit par 3.');
      p('L’aire latérale est l’aire de la surface sans les bases. Imagine que tu la déroules : tu obtiens un rectangle. Sa longueur est le périmètre de la base.');
      p('Pour un disque de rayon r, le périmètre est 2 × π × r et l’aire est π × r².');
      p('Exemple : la base d’un solide droit a un périmètre de 14 cm et une aire de 12 cm². Sa hauteur est 5 cm. Son aire latérale est 14 × 5 = 70 cm² et son volume est 12 × 5 = 60 cm³.');
      p('Si une formule est écrite spécialement pour le solide demandé, choisis celle-là.');
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
