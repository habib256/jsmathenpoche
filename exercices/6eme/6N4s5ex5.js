/*
 * 6N4s5ex5.js — « Triominos : simplifications de fractions »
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
    id: '6N4s5ex5',
    titre: 'Triominos : simplifications de fractions',
    questions: 5,
    essais: 2,
    modules: ['nombres', 'dominos', 'exercices/communs/6N4fractions', 'exercices/communs/6N4pieces'],
    remarques: { vide: 'Il faut placer tous les triominos sur les empreintes !', incomplet: 'Il faut placer tous les triominos sur les empreintes !' },
    messages: { faux: function (q, r) { return MEP.piecesFractions.message(q, r); } },
    tirer: function (numero, alea) { return MEP.piecesFractions.tirer('triomino', numero, alea); },
    verifier: function (q, r) { return MEP.piecesFractions.verifier(q, r); },
    fautes: function (q, r) { return MEP.fautesDominos(q.jeu, r); },
    solution: function (q) { return q.jeu.solution; },
    explication: function () { return MEP.piecesFractions.explication(); },
    consigne: function () { return MEP.piecesFractions.consigne('triomino'); },
    // Fractions un peu réduites : elles ne touchent pas le bord du triangle.
    dessiner: function (place, contenu) { MEP.texteSvg(MEP.svg('g', { transform: 'scale(' + (Array.isArray(contenu) ? .68 : .85) + ')' }, place), 0, 0, contenu, 'legende'); },
    saisie: function (q) { return { type: 'dominos', jeu: q.jeu, dessiner: exo.dessiner }; },
    figure: function (q, zone, champ) { zone.append(champ('plateau')); },
    aide: function (zone) { MEP.piecesFractions.aide(zone); }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
