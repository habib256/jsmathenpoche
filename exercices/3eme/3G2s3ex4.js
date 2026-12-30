/*
 * 3G2s3ex4.js — « Tangente et calculatrice »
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
    id: '3G2s3ex4',
    titre: 'Tangente et calculatrice',
    fonction: 'tan',
    essais: 2,
    modules: ['nombres', 'figures', 'champs', 'formules', 'nombres-reels', 'exercices/communs/6G3figures', 'exercices/communs/6G3construire', 'exercices/communs/4G2', 'exercices/communs/4G2cosinus', 'exercices/communs/4G4s3cosinus', 'exercices/communs/3G2s1trigo'],
    outils: ['calculatrice-scientifique'],
    get remarques() { return MEP.trigo3G2.remarquesCalculette; },
    get messages() { return MEP.trigo3G2.messagesCalculette('tan'); }
  };
  // Les autres fonctions sont communes à plusieurs exercices : voir exercices/communs/3G2s1trigo.js.
  ['tirer', 'confondu', 'verifier', 'fautes', 'solution', 'autresJustes', 'exemples', 'saisie', 'consigne', 'explication', 'aide'].forEach(function (nom) {
    exo[nom] = function () { return MEP.trigo3G2.calculette[nom].apply(exo, arguments); };
  });

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
