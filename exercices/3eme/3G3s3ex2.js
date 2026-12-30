/*
 * 3G3s3ex2.js — « Découverte (volumes) »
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
    id: '3G3s3ex2',
    titre: 'Découverte (volumes)',
    questions: 5,
    essais: 2,
    modules: ['champs', 'formules', 'figures', 'solides-animations', 'exercices/communs/3G3s1echelles'],
    outils: ['calculatrice-scientifique'],
    remarques: { vide: 'Il faut répondre !', incomplet: 'Ta réponse est incomplète !', zeros: 'Supprime les zéros inutiles !' },
    messages: { faux: 'Faux !', lineaire: 'Faux ! Le volume n’est pas multiplié par le même nombre que les longueurs !' },
    tirer: function (numero) { return { numero: numero, d: 3 }; },
    verifier: function (q, r) { return MEP.echelles3G3.verifier(q, r); },
    fautes: function (q, r) { return MEP.echelles3G3.fautes(q, r); },
    solution: function (q) { return MEP.echelles3G3.solution(q); },
    autresJustes: function (q) { return MEP.echelles3G3.autresJustes(q); },
    exemples: function (q) { return MEP.echelles3G3.exemples(q); },
    consigne: function (q, champ) { return MEP.echelles3G3.consigne(q, champ); },
    saisie: function (q) { return MEP.echelles3G3.saisie(q); },
    explication: function (q) { return MEP.echelles3G3.explication(q); },
    figure: function (q, zone) { MEP.echelles3G3.figure(q, zone); },
    aide: function (zone) { MEP.echelles3G3.aide(zone, 3); }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
