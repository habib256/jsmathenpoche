/*
 * 3G2s3ex2.js — « Écrire la relation »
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
    id: '3G2s3ex2',
    titre: 'Écrire la relation',
    fonction: 'tan',
    essais: 2,
    modules: ['nombres', 'figures', 'champs', 'formules', 'exercices/communs/6G3figures', 'exercices/communs/4G1commun', 'exercices/communs/4G4s1triangles', 'exercices/communs/3G2s1trigo'],
    get remarques() { return MEP.trigo3G2.remarquesRelation; },
    get messages() { return MEP.trigo3G2.messagesRelation; }
  };
  // Les autres fonctions sont communes à plusieurs exercices : voir exercices/communs/3G2s1trigo.js.
  ['tirer', 'solution', 'verifier', 'autresJustes', 'exemples', 'consigne', 'saisie', 'figure', 'explication', 'aide'].forEach(function (nom) {
    exo[nom] = function () { return MEP.trigo3G2.relation[nom].apply(exo, arguments); };
  });

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
