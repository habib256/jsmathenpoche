/*
 * 5N3s4ex1.js — « Entiers (activité) »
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
    id: '5N3s4ex1',
    titre: 'Entiers (activité)',
    questions: 5,
    essais: 1,
    modules: ['choix', 'nombres', 'zones', 'exercices/communs/5N3comparer', 'exercices/communs/5N3echelle'],
    remarques: { vide: 'Il faut choisir une réponse !' },
    preparer: function (alea) { return MEP.echelles5.preparerDeux(alea, -19, 21); },
    tirer: function (numero, alea, partie) { return MEP.echelles5.tirerDeux(numero, partie, 0); },
    verifier: function (q, reponse) { return MEP.comparer5.verifier(q, reponse); },
    solution: function (q) { return MEP.comparer5.signe(q); },
    explication: function (q) { return MEP.echelles5.expliquerDeux(q); },
    consigne: function (q) { return MEP.comparer5.consigne(q); },
    saisie: function () { return { type: 'choix', colonnes: 3, choix: MEP.comparer5.choix }; },
    figure: function (q, zone) { MEP.echelles5.deux(zone, q, { min: -20, max: 22 }); },
    aide: function (zone) { MEP.echelles5.aideDeux(zone, { v1: '-14', v2: '6', n1: '−14', n2: '+6' }, { min: -20, max: 22 }); }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
