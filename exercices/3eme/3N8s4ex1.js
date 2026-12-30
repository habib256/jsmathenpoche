/*
 * 3N8s4ex1.js — « Problèmes générateurs (tarifs) »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const A = function () { return MEP.affines3N8s4; };
  const S = function () { return MEP.systemes3N4; };
  const exo = {
    id: '3N8s4ex1',
    titre: 'Problèmes générateurs (tarifs)',
    questions: 10,
    essais: 2,
    modules: ['expressions', 'formules', 'equations', 'nombres-reels', 'choix', 'exercices/communs/3N4s1systemes', 'exercices/communs/3N8s4affines'],
    get remarques() { return A().remarques(); },
    get messages() { return A().messages(['faux']); },
    outils: ['calculatrice'],
    // Cinq situations : un prix à calculer (questions 1 à 5), puis le prix en fonction de x (questions 6 à 10)
    preparer: function (alea) { return A().preparerTarifs(alea, false); },
    tirer: function (numero, alea, partie) { return A().tirerTarif(numero, alea, partie.serie); },
    aide: function (zone) {
      A().aide(zone, ['Quand un prix est proportionnel à une quantité, on multiplie le prix d’une unité par la quantité.', 'Exemple : une place de cinéma coûte 8 €.', '5 places coûtent $8×5 = 40$ euros. De même, $x$ places coûtent $8×x$ euros, c’est-à-dire $8x$ euros.', 'La fonction qui à $x$ associe $8x$ est une fonction linéaire.', 'Prendre 60 % d’un nombre, c’est le multiplier par $60÷100 = 0,6$ : 60 % de $x$ s’écrit $0,6x$.']);
    }
  };
  // Les autres fonctions sont communes aux exercices : voir exercices/communs/3N8s4affines.js.
  ['verifier', 'fautes', 'solution', 'autresJustes', 'exemples', 'consigne', 'explication', 'saisie'].forEach(function (nom) {
    if (!exo[nom]) exo[nom] = function () { return MEP.affines3N8s4[nom].apply(exo, arguments); };
  });

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
