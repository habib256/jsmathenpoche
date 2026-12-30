/*
 * 3N8s1ex5.js — « Fonction affine (découverte) »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const D = function () { return MEP.decouverte3N8; };

  const exo = {
    id: '3N8s1ex5',
    titre: 'Fonction affine (découverte)',
    questions: 10,
    essais: 2,
    toujoursExpliquer: true, // comme l'original
    modules: ['champs', 'tableaux', 'repere', 'formules', 'nombres', 'nombres-reels', 'exercices/communs/3N7s1fonctions', 'exercices/communs/3N8s1droites', 'exercices/communs/3N8s1decouverte'],
    get remarques() { return D().remarques(); },
    get messages() { return D().messages('fruits'); },
    preparer: function (alea) { return D().preparer('fruits', alea); },
    tirer: function (numero, alea, partie) { return D().tirer('fruits', numero, alea, partie); },
    verifier: function (q, r) { return D().verifier('fruits', q, r); },
    solution: function (q) { return D().solution(q); },
    exemples: function (q) { return D().exemples(q); },
    explication: function (q) { return D().explication('fruits', q); },
    consigne: function (q, champ) { return D().consigne('fruits', q, champ); },
    saisie: function (q) { return D().saisie('fruits', q); },
    figure: function (q, zone, champ) { return D().figure('fruits', q, zone, champ); },
    aide: function (zone, c) { D().aide('fruits', zone, c && c.question); }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
