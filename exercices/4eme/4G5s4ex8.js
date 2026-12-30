/*
 * 4G5s4ex8.js — « Volumes de pyramides »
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
    id: '4G5s4ex8',
    titre: 'Volumes de pyramides',
    questions: 5,
    essais: 2,
    modules: ['champs', 'deroulement', 'nombres', 'nombres-reels', 'formules', 'figures', 'solides', 'exercices/communs/4G5s4volumes'],
    outils: ['calculatrice-scientifique'],
    calculatrice: { avec: ['π', '²', '√'] },
    remarques: { vide: 'Il faut saisir une réponse !', incomplet: 'Ta réponse est incomplète !', ecriture: 'Ce nombre est mal écrit !', zeros: 'Supprime les zéros inutiles !', denominateur_nul: 'On ne divise pas par zéro !' },
    messages: { faux: 'Faux !', non_decimal: 'La valeur exacte n’est pas un nombre décimal !', arrondi: 'Ton arrondi est incorrect !', rang: 'Regarde bien le rang demandé pour l’arrondi !', tiers: 'As-tu bien divisé par 3 ?' },
    preparer: function (alea) { return { cas: alea.parmi(5, [1, 2, 4, 5, 6, 8]) }; },
    // 1 : volume exact décimal ; 2 : exact non décimal ; 3 : arrondi à l'unité ; 4 : deux unités ; 5 : capacité.
    tirer: function (numero, alea, partie) { return MEP.volumes4G5.tirerPyramide(numero, alea, partie.serie.cas[numero - 1]); },
    verifier: function (q, r) { return MEP.volumes4G5.verifier(q, r); },
    solution: function (q) { return MEP.volumes4G5.solution(q); },
    autresJustes: function (q) { return MEP.volumes4G5.autresJustes(q); },
    exemples: function (q) { return MEP.volumes4G5.exemples(q); },
    saisie: function (q) { return MEP.volumes4G5.saisie(q); },
    explication: function (q) { const V = MEP.volumes4G5; return V.blocs(V.explicationPyramide(q)); },
    consigne: function (q, champ) { const V = MEP.volumes4G5; return V.enoncePyramide(q).concat([V.p(V.demande(q, 'la pyramide ' + V.PYRAMIDES[q.cas].nom)), V.champ(q, champ)]); },
    figure: function (q, zone) { const V = MEP.volumes4G5, t = V.dessinerInscrite(zone, q); return { corriger: function () { V.corrigerInscrite(t, q); } }; },
    aide: function (zone) { MEP.volumes4G5.aideVolume(zone, 'pyramide'); }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
