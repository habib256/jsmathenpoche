/*
 * tests/demos/demo108.js — solides : tracer des arêtes en trait plein ou en pointillé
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
    id: 'demo108',
    titre: 'Perspective à tracer',
    modules: ['solides'],
    questions: 5,
    essais: 2,
    remarques: { vide: 'Il faut tracer les arêtes !', incomplet: 'Il manque des traits !' },
    messages: { style: 'Les traits sont bien placés, mais regarde ceux qui sont cachés !', trop: 'Il y a un trait de trop !', faux: 'Faux !' },
    tirer: function (numero, alea) { return { solide: ['pave', { longueur: alea.entier(4, 6), largeur: 2, hauteur: alea.entier(3, 4) }], donnes: alea.parmi(numero === 1 ? 9 : 6, [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11]).sort(function (a, b) { return a - b; }) }; },
    traits: function (q) { return MEP.traitsSolide(q.solide, { origine: [3, 7], fuyante: [1, -1] }); },
    donnes: function (q) { return MEP.ecrireTraits(exo.traits(q).filter(function (t, i) { return q.donnes.indexOf(i) >= 0; })); },
    bon: function (q) { return MEP.ecrireTraits(exo.traits(q).filter(function (t, i) { return q.donnes.indexOf(i) < 0; })); },
    verifier: function (q, r) { return MEP.comparerTraits(r.traits, exo.bon(q)).code; },
    exemples: function (q) { const l = MEP.lireTraits(exo.bon(q)); return [[{ traits: MEP.ecrireTraits(l.slice(1)) }, 'incomplet'], [{ traits: MEP.ecrireTraits(l.concat([['p', [0, 0], [1, 1]]])) }, 'trop'], [{ traits: MEP.ecrireTraits(l.map(function (t, i) { return i ? t : [t[0] === 'p' ? 'c' : 'p', t[1], t[2]]; })) }, 'style']]; },
    solution: function (q) { return { traits: exo.bon(q) }; },
    explication: function () { return 'Les trois arêtes cachées partent du sommet du fond, en bas à gauche : elles sont en pointillé.'; },
    consigne: function (q) { return 'Termine ce pavé droit en perspective cavalière : trace les ' + (12 - q.donnes.length) + ' arêtes manquantes.'; },
    saisie: function (q) { return { type: 'solides:perspective', colonnes: 13, lignes: 8, donnes: exo.donnes(q), nombre: 12 - q.donnes.length }; },
    figure: function (q, zone, champ) { zone.append(champ('traits')); },
    aide: function (zone) { const svg = MEP.svg('svg', { viewBox: '0 0 400 320' }); zone.append(svg); MEP.dessinerSolide(svg, MEP.solide('cube', { cote: 3 }), { vue: 'cavaliere' }); zone.append(MEP.html('p', {}, 'Des arêtes parallèles sur le solide restent parallèles sur le dessin. Les arêtes cachées sont en pointillé.')); }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
