/*
 * 6G8s4ex5.js — « La bonne unité »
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
    id: '6G8s4ex5',
    titre: 'La bonne unité',
    essais: 2,
    modules: ['choix', 'champs', 'nombres', 'figures', 'exercices/communs/numeration', 'exercices/communs/6N1decimaux', 'exercices/communs/6G7volumes', 'exercices/communs/6G8aires'],
    remarques: { vide: 'Il faut choisir une réponse !' },
    messages: { faux: 'Faux !' },
    tirer: function (numero, alea) { return MEP.aires.tirerConversion(numero, alea, false); },
    verifier: function (q, r) { return MEP.aires.bonneUnite.verifier(q, r); },
    solution: function (q) { return q.vers[0]; },
    exemples: function (q) { return MEP.aires.bonneUnite.exemples(q); },
    explication: function (q) { return MEP.decimaux.conversion.explication(q); },
    consigne: function (q, champ) { return MEP.aires.bonneUnite.consigne(q, champ); },
    saisie: function () { return MEP.aires.bonneUnite.saisie(false); },
    outils: ['conversion-longueurs'],
    aide: function (zone) { MEP.aires.bonneUnite.aide(zone, false); }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
