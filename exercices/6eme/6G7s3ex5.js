/*
 * 6G7s3ex5.js — « Correspondance entre les unités de volume et les unités de capacité »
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
    id: '6G7s3ex5',
    titre: 'Correspondance entre les unités de volume et les unités de capacité',
    essais: 2,
    modules: ['champs', 'nombres', 'exercices/communs/numeration', 'exercices/communs/6N1decimaux', 'exercices/communs/6G7volumes'],
    remarques: { vide: 'Il faut écrire une réponse !', ecriture: 'Ton nombre est mal écrit ! Relis les consignes.', zeros: 'Supprime les zéros inutiles !' },
    tirer: function (numero, alea) { return MEP.volumes.tirerCapacite(numero, alea); },
    verifier: function (q, reponse) { return MEP.decimaux.conversion.verifier(q, reponse); },
    solution: function (q) { return MEP.decimaux.conversion.solution(q); },
    exemples: function (q) { return MEP.volumes.exemples(q); },
    consigne: function (q, champ) { return MEP.decimaux.conversion.consigne(q, champ); },
    saisie: { type: 'champs', touches: '1234567890, '.split(''), max: 24 },
    outils: ['conversion-volumes'],
    regles: function (zone) { MEP.decimaux.regles(zone); },
    explication: function (q) { return MEP.volumes.explicationCapacite(q); },
    aide: function (zone) { MEP.volumes.aideCapacite(zone); }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
