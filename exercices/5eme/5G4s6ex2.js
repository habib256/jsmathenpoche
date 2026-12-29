/*
 * 5G4s6ex2.js — « Longueur d’un arc de cercle »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;

  // Tableau, figures et vérification : exercices/communs/5G4arcs.js.
  let partage = null;
  const X = function () { return partage || (partage = MEP.arcs5(false)); };

  const exo = {
    id: '5G4s6ex2',
    titre: 'Longueur d’un arc de cercle',
    questions: 5,
    essais: 2,
    note: 'dernier',
    modules: ['champs', 'nombres', 'surface', 'figures', 'tableaux', 'exercices/communs/numeration', 'exercices/communs/6N1decimaux', 'exercices/communs/6G7volumes', 'exercices/communs/6G8aires', 'exercices/communs/5G4arcs'],
    remarques: { vide: 'Il faut saisir une réponse !', ecriture: 'Ton nombre est mal écrit !', zeros: 'Supprime les zéros inutiles !' },
    messages: { faux: 'Faux !' },
    tirer: function (numero, alea) { return X().tirer(numero, alea); },
    consigne: function (q) { return X().consigne(q); },
    temps: function () { return X().temps(); },
    outils: ['calculatrice'],
    aide: function (zone) { X().aide(zone); }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
