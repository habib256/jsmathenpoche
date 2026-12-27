/*
 * 6G8s4ex4.js — « Conversion des unités de longueur »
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
    id: '6G8s4ex4',
    titre: 'Conversion des unités de longueur',
    essais: 2,
    modules: ['champs', 'nombres', 'figures', 'exercices/communs/numeration', 'exercices/communs/6N1decimaux', 'exercices/communs/6G7volumes', 'exercices/communs/6G8aires'],
    remarques: { vide: 'Il faut saisir une réponse !', ecriture: 'Ton nombre est mal écrit ! Relis les consignes.', zeros: 'Supprime les zéros inutiles !' },
    messages: { faux: 'Faux !' },
    tirer: function (numero, alea) { return MEP.aires.tirerConversion(numero, alea, false); },
    verifier: function (q, r) { return MEP.decimaux.conversion.verifier(q, r); },
    solution: function (q) { return MEP.decimaux.conversion.solution(q); },
    exemples: function (q) { return MEP.volumes.exemples(q); },
    explication: function (q) { return MEP.decimaux.conversion.explication(q); },
    consigne: function (q, champ) { return MEP.decimaux.conversion.consigne(q, champ); },
    saisie: { type: 'champs', touches: '1234567890, '.split(''), max: 24 },
    outils: ['conversion-longueurs'],
    regles: function (zone) { MEP.decimaux.regles(zone); },
    aide: function (zone) { MEP.aires.aideTableau(zone, false); }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
