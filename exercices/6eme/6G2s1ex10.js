/*
 * 6G2s1ex10.js — « Codage de parallèles et de perpendiculaires »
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
      { semis: [['grille', 0], ['grille', 1]], classes: 2, long: 280, par: 1, perp: 1 },
      { figures: ['neuf'], par: 1, perp: 1 },
      { figures: ['huit'], plus: [[1, 3], [4, 7]], par: 2, perp: 2 },
      { figures: ['zigzag'], par: 2, perp: 2 },
      { figures: ['carre'], par: 2, perp: 2, haut: 470 }
    ];
    const exo = {
      id: '6G2s1ex10',
      titre: 'Codage de parallèles et de perpendiculaires',
      questions: 5,
      modules: MODULES
    };
    Object.assign(exo, MEP.g2.exerciceCoder(['par', 'perp'], QUESTIONS, exo));
    return exo;
  };

  if (typeof module !== 'undefined') module.exports = definir();
  else COMMUNS.reduce(function (avant, f) { return avant.then(function () { return MEP.charger(f + '.js'); }); }, Promise.resolve()).then(function () { MEP.lancer(definir()); });
})(typeof window !== 'undefined' ? window : global);
