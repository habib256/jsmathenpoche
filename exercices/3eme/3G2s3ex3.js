/*
 * 3G2s3ex3.js — « La tangente de quel angle ? »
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
    id: '3G2s3ex3',
    titre: 'La tangente de quel angle ?',
    fonction: 'tan',
    questions: 5,
    essais: 1,
    modules: ['nombres', 'figures', 'champs', 'formules', 'exercices/communs/6G3figures', 'exercices/communs/4G1commun', 'exercices/communs/4G4s1triangles', 'exercices/communs/3G2s1trigo'],
    get remarques() { return MEP.trigo3G2.remarquesAngle; },
    get messages() { return MEP.trigo3G2.messagesAngle; },
    saisie: { type: 'champs', touches: function (q) { return q.l.slice().sort(); }, max: 3, majuscules: true, montrer: function (t) { return t.length === 3 ? MEP.chapeau(t) : t; } }
  };
  // Les autres fonctions sont communes à plusieurs exercices : voir exercices/communs/3G2s1trigo.js.
  ['tirer', 'solution', 'autresJustes', 'verifier', 'exemples', 'consigne', 'figure', 'explication', 'aide'].forEach(function (nom) {
    exo[nom] = function () { return MEP.trigo3G2.angle[nom].apply(exo, arguments); };
  });

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
