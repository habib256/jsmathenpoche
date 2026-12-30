/*
 * 3G2s2ex6.js — « Calcul d’un côté »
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
    id: '3G2s2ex6',
    titre: 'Calcul d’un côté',
    fonction: 'sin',
    questions: 5,
    essais: 2,
    modules: ['demonstration', 'nombres', 'figures', 'champs', 'formules', 'nombres-reels', 'exercices/communs/6G3figures', 'exercices/communs/6G3construire', 'exercices/communs/4G2', 'exercices/communs/4G2cosinus', 'exercices/communs/4G4s3cosinus', 'exercices/communs/3G2s1trigo'],
    styles: ['exercices/3eme/3Gcalculs'],
    outils: ['calculatrice-scientifique', 'brouillon'],
    brouillon: function (q) { return { lettres: q.t.split('').sort(), avec: ['sin(', '≈'] }; },
    get remarques() { return MEP.trigo3G2.remarquesCalcul; },
    get messages() { return MEP.trigo3G2.messagesCalcul(exo); },
    cas: function (numero) { return numero === 3 || numero === 4 ? 'hypotenuse' : 'oppose'; },
    neutre: function (q) { return q.rang === 5; } // à la dernière question, l'énoncé ne dit plus que le côté est opposé à l'angle
  };
  // Les autres fonctions sont communes à plusieurs exercices : voir exercices/communs/3G2s1trigo.js.
  ['tirer', 'modele', 'verifier', 'fautes', 'solution', 'autresJustes', 'exemples', 'consigne', 'saisie', 'explication', 'figure', 'regles', 'aide'].forEach(function (nom) {
    exo[nom] = function () { return MEP.trigo3G2.calcul[nom].apply(exo, arguments); };
  });

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
