/*
 * 4G5s4ex1.js — « Expérimentation pour le cône »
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
    id: '4G5s4ex1',
    titre: 'Expérimentation pour le cône',
    questions: 5,
    essais: 2,
    modules: ['deroulement', 'nombres', 'nombres-reels', 'champs', 'formules', 'figures', 'solides', 'solides-animations', 'figure-dynamique', 'exercices/communs/4G5s4volumes', 'exercices/communs/4G5s4remplir'],
    outils: ['calculatrice-scientifique'],
    calculatrice: { avec: ['π', '²', '√'] },
    // 1 : régler les dimensions ; 2 et 3 : observer le remplissage, puis comparer les volumes ; 4 et 5 : calculer.
    preparer: function (alea) { return MEP.remplir4G5.preparer(alea); },
    tirer: function (numero, alea, partie) { return MEP.remplir4G5.tirer('cone', numero, alea, partie); },
    temps: function (q) { return MEP.remplir4G5.temps('cone', q); },
    aide: function (zone) { MEP.remplir4G5.aide('cone', zone); }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
