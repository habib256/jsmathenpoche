/*
 * 6G2s1ex8.js — « Codage de parallèles »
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
    const P = 'par';
    const QUESTIONS = [
      { semis: [[P, 0], [P, 1], [P, 2]], classes: 3, long: 270, par: 1 },
      { figures: ['quatre'], par: 1 },
      { figures: ['treillis'], par: 2 },
      { figures: ['diagonale'], par: 2 },
      { figures: ['croisillons'], par: 2 },
      { figures: ['croisillons'], par: 3 },
      { figures: ['douze'], par: 3 },
      { figures: ['douze'], par: 4 },
      { figures: ['onze'], par: 3 },
      { figures: ['onze'], par: 4 }
    ];
    const exo = {
      id: '6G2s1ex8',
      titre: 'Codage de parallèles',
      modules: MODULES
    };
    Object.assign(exo, MEP.g2.exerciceCoder(['par'], QUESTIONS, exo));
    return exo;
  };

  if (typeof module !== 'undefined') module.exports = definir();
  else COMMUNS.reduce(function (avant, f) { return avant.then(function () { return MEP.charger(f + '.js'); }); }, Promise.resolve()).then(function () { MEP.lancer(definir()); });
})(typeof window !== 'undefined' ? window : global);
