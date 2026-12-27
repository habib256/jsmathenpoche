/*
 * 6N4s5ex4.js — « Dominos : simplifications de fractions »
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
    id: '6N4s5ex4',
    titre: 'Dominos : simplifications de fractions',
    questions: 5,
    essais: 2,
    modules: ['nombres', 'dominos', 'exercices/communs/6N4fractions', 'exercices/communs/6N4pieces'],
    remarques: { vide: 'Il faut placer tous les dominos sur les empreintes !', incomplet: 'Il faut placer tous les dominos sur les empreintes !' },
    messages: { faux: function (q, r) { return MEP.piecesFractions.message(q, r); } },
    tirer: function (numero, alea) { return MEP.piecesFractions.tirer('domino', numero, alea); },
    verifier: function (q, r) { return MEP.piecesFractions.verifier(q, r); },
    fautes: function (q, r) { return MEP.fautesDominos(q.jeu, r); },
    solution: function (q) { return q.jeu.solution; },
    explication: function () { return MEP.piecesFractions.explication(); },
    consigne: function () { return MEP.piecesFractions.consigne('domino'); },
    saisie: function (q) { return { type: 'dominos', jeu: q.jeu }; },
    figure: function (q, zone, champ) { zone.append(champ('plateau')); },
    aide: function (zone) { MEP.piecesFractions.aide(zone); }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
