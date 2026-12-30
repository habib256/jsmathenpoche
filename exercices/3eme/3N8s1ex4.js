/*
 * 3N8s1ex4.js — « Fonction linéaire (découverte) »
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
    id: '3N8s1ex4',
    titre: 'Fonction linéaire (découverte)',
    questions: 10,
    essais: 2,
    toujoursExpliquer: true, // comme l'original
    modules: ['champs', 'tableaux', 'repere', 'formules', 'nombres', 'nombres-reels', 'exercices/communs/3N7s1fonctions', 'exercices/communs/3N8s1droites', 'exercices/communs/3N8s1decouverte'],
    get remarques() { return D().remarques(); },
    get messages() { return D().messages('clim'); },
    preparer: function (alea) { return D().preparer('clim', alea); },
    tirer: function (numero, alea, partie) { return D().tirer('clim', numero, alea, partie); },
    verifier: function (q, r) { return D().verifier('clim', q, r); },
    solution: function (q) { return D().solution(q); },
    exemples: function (q) { return D().exemples(q); },
    explication: function (q) { return D().explication('clim', q); },
    consigne: function (q, champ) { return D().consigne('clim', q, champ); },
    saisie: function (q) { return D().saisie('clim', q); },
    figure: function (q, zone, champ) { return D().figure('clim', q, zone, champ); },
    aide: function (zone, c) { D().aide('clim', zone, c && c.question); }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
