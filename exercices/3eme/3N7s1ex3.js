/*
 * 3N7s1ex3.js — « Quantité en fonction d’une autre (bis) »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const F = function () { return MEP.fonctions3N7; };
  const exo = {
    id: '3N7s1ex3',
    titre: 'Quantité en fonction d’une autre (bis)',
    questions: 5,
    essais: 1,
    toujoursExpliquer: true, // comme l'original : le commentaire suit aussi une réponse juste
    modules: ['figure-dynamique', 'choix', 'repere', 'nombres', 'nombres-reels', 'formules', 'exercices/communs/3N7s1fonctions'],
    remarques: { vide: 'Il faut faire des relevés, puis choisir une réponse !', incomplet: 'Il faut relever quatre valeurs différentes !', choix: 'Il faut cocher une case !' },
    messages: { faux: 'Non !' },
    preparer: function (alea) { return alea.melange([9, 12].concat(alea.parmi(3, [3, 4, 8, 11]))); },
    tirer: function (numero, alea, partie) { return { s: partie.serie[numero - 1] }; },
    verifier: function (q, r) { return F().releves.verifier(q, r); },
    solution: function (q) { return F().releves.solution(q); },
    explication: function (q) { return F().releves.explication(q); },
    consigne: function (q) { return F().releves.consigne(q); },
    saisie: function (q) { return F().releves.saisie(q); },
    figure: function (q, zone, champ) { return F().releves.figure(q, zone, champ); },
    aide: function (zone) { F().releves.aide(zone); }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
