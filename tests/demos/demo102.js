/*
 * tests/demos/demo102.js — solides : toucher des sommets, des arêtes ou des faces d’un solide que l’on tourne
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
    id: 'demo102',
    titre: 'Solide à tourner : choisir des éléments',
    modules: ['solides'],
    questions: 6,
    essais: 2,
    remarques: { vide: 'Il faut toucher le solide !', manque: 'C’est bien, mais il en manque !' },
    messages: { trop: 'Il y en a trop !', faux: 'Faux !' },
    tirer: function (numero, alea) {
      const g = ['aretes', 'faces', 'sommets'][(numero - 1) % 3], pyramide = numero > 3;
      return { choisir: g, solide: pyramide ? ['pyramide', { cotes: 4, cote: 4, hauteur: 4, noms: 'ABCDS' }] : ['pave', { longueur: 4, largeur: 3, hauteur: 3, noms: 'ABCDEFGH' }], rang: alea.entier(0, 2) };
    },
    bon: function (q) {
      if (q.solide[0] === 'pyramide') return { aretes: 'AS BS CS DS', faces: 'ABCD', sommets: 'S' }[q.choisir];
      return { aretes: ['AE BF CG DH', 'AB CD EF GH', 'AD BC EH FG'][q.rang], faces: ['ABCD EFGH', 'ABFE CDHG', 'BCGF DAEH'][q.rang], sommets: ['A B C D', 'A B E F', 'B C F G'][q.rang] }[q.choisir];
    },
    verifier: function (q, r) { return MEP.comparerElements(r.solide, exo.bon(q)); },
    solution: function (q) { return { solide: exo.bon(q).split(' ').sort().join(' ') }; },
    exemples: function (q) { return q.solide[0] === 'pyramide' && q.choisir === 'sommets' ? [[{ solide: 'A S' }, 'trop']] : []; },
    explication: function (q) { return 'Il fallait choisir : ' + exo.bon(q).split(' ').join(', ') + '.'; },
    consigne: function (q) {
      if (q.solide[0] === 'pyramide') return { aretes: 'Touche toutes les arêtes latérales de la pyramide SABCD.', faces: 'Touche la base de la pyramide SABCD.', sommets: 'Touche le sommet principal de la pyramide SABCD.' }[q.choisir];
      return { aretes: 'Touche toutes les arêtes parallèles à (' + ['AE', 'AB', 'AD'][q.rang] + '), y compris [' + ['AE', 'AB', 'AD'][q.rang] + '].', faces: 'Touche les deux faces perpendiculaires à l’arête [' + ['AE', 'AD', 'AB'][q.rang] + '].', sommets: 'Touche les sommets de la face ' + ['ABCD', 'ABFE', 'BCGF'][q.rang] + '.' }[q.choisir];
    },
    saisie: function (q) { return { type: 'solides:tourner', solide: q.solide, vue: 'cavaliere', choisir: q.choisir }; },
    figure: function (q, zone, champ) { zone.append(champ('solide')); },
    aide: function (zone) { zone.append(MEP.html('p', {}, 'Glisse le doigt sur le solide pour le tourner et voir les faces cachées. Des arêtes parallèles ne se rencontrent jamais.')); }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
