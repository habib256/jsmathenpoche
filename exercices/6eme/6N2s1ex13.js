/*
 * 6N2s1ex13.js — « Opérations de tête avec chronomètre »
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
    id: '6N2s1ex13',
    titre: 'Opérations de tête avec chronomètre',
    essais: 1,
    modules: ['nombres', 'exercices/communs/6N2calcul'],
    duree: 12, // secondes
    presentation: function (zone) { MEP.calcul.presentation(zone, 'Dix opérations contre la montre', 'Tu as 12 secondes par opération : addition, soustraction, multiplication ou division.', '7 + 15 + 3 = 25'); },
    preparer: function (alea) { return MEP.calcul.melange(alea); },
    tirer: function (numero, alea, partie) { return partie.serie[numero - 1]; },
    remarques: { vide: 'Il faut écrire une réponse !', zeros: 'Supprime les zéros inutiles !' },
    attendu: function (q) { return q.resultat; },
    verifier: function (q, reponse) { return MEP.calcul.verifier(reponse, exo.attendu(q)); },
    solution: function (q) { return String(exo.attendu(q)); },
    explication: function (q) { return MEP.calcul.expliquerMelange(q); },
    consigne: function (q) { return q.termes.join(' ' + q.op + ' ') + ' = {reponse}'; },
    saisie: { type: 'champs', touches: '1234567890'.split(''), max: 4 },
    exemples: function (q) { return MEP.calcul.exemples(exo.attendu(q)); },
    aide: function (zone) { MEP.calcul.aideMelange(zone); }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
