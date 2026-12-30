/*
 * 4G5s4ex7.js — « Volume de cônes »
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
    id: '4G5s4ex7',
    titre: 'Volume de cônes',
    questions: 5,
    essais: 2,
    modules: ['champs', 'deroulement', 'nombres', 'nombres-reels', 'formules', 'figures', 'solides', 'exercices/communs/4G5s4volumes'],
    outils: ['calculatrice-scientifique'],
    calculatrice: { avec: ['π', '²', '√'] },
    remarques: { vide: 'Il faut saisir une réponse !', incomplet: 'Ta réponse est incomplète !', ecriture: 'Ce nombre est mal écrit !', zeros: 'Supprime les zéros inutiles !', denominateur_nul: 'On ne divise pas par zéro !' },
    messages: { faux: 'Faux !', pi: 'Faux ! La valeur exacte doit être exprimée en fonction de π !', non_decimal: 'La valeur exacte n’est pas un nombre décimal !', arrondi: 'Ton arrondi est incorrect !', rang: 'Regarde bien le rang demandé pour l’arrondi !', approche: 'On ne demande pas la valeur exacte !', tiers: 'As-tu bien divisé par 3 ?' },
    // 1 : volume exact décimal ; 2 : exact non décimal ; 3 : arrondi à l'unité ; 4 : deux unités ; 5 : capacité.
    tirer: function (numero, alea) { return MEP.volumes4G5.tirerCone(numero, alea); },
    verifier: function (q, r) { return MEP.volumes4G5.verifier(q, r); },
    solution: function (q) { return MEP.volumes4G5.solution(q); },
    autresJustes: function (q) { return MEP.volumes4G5.autresJustes(q); },
    exemples: function (q) { return MEP.volumes4G5.exemples(q); },
    saisie: function (q) { return MEP.volumes4G5.saisie(q); },
    explication: function (q) { const V = MEP.volumes4G5; return V.blocs(V.explicationCone(q, V.explicationAireCone(q))); },
    consigne: function (q, champ) { const V = MEP.volumes4G5; return [V.enonceCone(q), V.p(V.demande(q, 'ce cône')), V.champ(q, champ)]; },
    figure: function (q, zone) { MEP.volumes4G5.figureCone(q, zone); },
    aide: function (zone) { MEP.volumes4G5.aideVolume(zone, 'cone'); }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
