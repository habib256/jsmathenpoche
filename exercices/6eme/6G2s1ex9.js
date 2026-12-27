/*
 * 6G2s1ex9.js — « Codage de perpendiculaires »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const COMMUNS = ['exercices/communs/6G2figures', 'exercices/communs/6G2codages']; // chargés avant l'exercice, qui s'en sert dès sa définition

  const definir = function () {
    const MODULES = ['figures'].concat(COMMUNS);
    const QUESTIONS = [
      { semis: [['te', 0], ['perp', 1]], classes: 2, long: 290, perp: 1 },
      { figures: ['rectangle'], perp: 1 },
      { figures: ['rectangle'], perp: 2 },
      { figures: ['cerfVolant'], perp: 2 },
      { figures: ['grandTriangle'], perp: 2 },
      { figures: ['sept2'], perp: 2 },
      { figures: ['sept2'], perp: 3 },
      { figures: ['spirale'], perp: 2 },
      { figures: ['spirale2'], perp: 3 },
      { figures: ['spirale2'], perp: 4 }
    ];
    const exo = {
      id: '6G2s1ex9',
      titre: 'Codage de perpendiculaires',
      modules: MODULES
    };
    Object.assign(exo, MEP.g2.exerciceCoder(['perp'], QUESTIONS, exo));
    return exo;
  };

  if (typeof module !== 'undefined') module.exports = definir();
  else COMMUNS.reduce(function (avant, f) { return avant.then(function () { return MEP.charger(f + '.js'); }); }, Promise.resolve()).then(function () { MEP.lancer(definir()); });
})(typeof window !== 'undefined' ? window : global);
