/*
 * 3G2s2ex1.js — « Découverte »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;

  const commun = function () { return MEP.decouverte3G2('sin', exo); }; // voir exercices/communs/3G2s2decouverte.js
  const exo = {
    id: '3G2s2ex1',
    titre: 'Découverte',
    fonction: 'sin',
    essais: 2,
    modules: ['nombres', 'figures', 'champs', 'formules', 'figure-dynamique', 'exercices/communs/6G3figures', 'exercices/communs/4G1commun', 'exercices/communs/4G4s1triangles', 'exercices/communs/3G2s1trigo', 'exercices/communs/3G2s2decouverte'],
    get remarques() { return commun().remarques; },
    get messages() { return commun().messages; }
  };
  ['preparer', 'tirer', 'figureDe', 'angleBut', 'solution', 'verifier', 'autresJustes', 'exemples', 'consigne', 'saisie', 'figure', 'explication', 'aide'].forEach(function (nom) {
    exo[nom] = function () { return commun()[nom].apply(exo, arguments); };
  });

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
