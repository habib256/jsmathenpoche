/*
 * 6G2s5ex2.js — « Cache-cache avec des perpendiculaires »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const COMMUNS = ['exercices/communs/6G2figures', 'exercices/communs/6G2cachecache']; // chargés avant l'exercice, qui s'en sert dès sa définition

  const definir = function () {
    const MODULES = ['figures'].concat(COMMUNS);
    const T = '⟂';
    const pied = function (P, p, a, b) { return MEP.g2.pied(P[p], P[a], P[b]); };
    const croix = function (P, a, b, c, d) { return MEP.g2.croisement({ a: P[a], b: P[b] }, { a: P[c], b: P[d] }); };
    // droits : angles droits codés sur la figure (rangs des droites) ; autres : les autres réponses justes.
    const FIGURES = [
      { points: { 1: [0, 0], 2: [330, 185], 3: [0, 185] }, droites: [[1, 3], [3, 2], [1, 2]], droits: [[0, 1]], conditions: [[T, 1, 3, 3, 2]], autres: ['213'] },
      { points: { 1: [0, 0], 2: [270, 0], 3: [330, 185], 4: [0, 185] }, droites: [[1, 2], [2, 3], [4, 3], [1, 4]], droits: [[0, 3], [2, 3]], conditions: [[T, 1, 2, 1, 4], [T, 4, 1, 4, 3]], autres: ['4321'] },
      { points: { 1: [100, 0], 2: [325, 150], 3: [100, 150], 4: [0, 150] }, droites: [[1, 3], [4, 3, 2], [1, 4], [1, 2]], droits: [[0, 1], [2, 3]], conditions: [[T, 1, 3, 3, 4], [T, 4, 1, 1, 2]], autres: ['1432'] },
      { points: { 1: [240, 0], 2: [240, 260], 3: [120, 180], 4: [460 / 3, 130], 5: [120, 80] }, droites: [[1, 4, 3], [2, 4, 5], [2, 3], [1, 5]], droits: [[0, 2], [1, 3]], conditions: [[T, 1, 3, 3, 2], [T, 1, 5, 2, 4]], autres: ['12453', '21354', '21543'] },
      { points: { 1: [300, 0], 2: [300, 200], 3: [300, 292.5], 4: [165, 90], 5: [0, 200] }, droites: [[1, 2, 3], [5, 2], [5, 4, 1], [4, 3]], droits: [[0, 1], [2, 3]], conditions: [[T, 1, 3, 5, 2], [T, 4, 1, 3, 4]], autres: ['14253', '14523', '15342', '32145', '34251', '34521', '35142'] },
      { points: { 1: [250, 125], 2: [50, 25], 3: [0, 0], 4: [0, 125], 5: [75, -25] }, droites: [[3, 4], [4, 1], [3, 2, 1], [4, 2, 5], [3, 5], [5, 1]], droits: [[0, 1], [2, 3]], conditions: [[T, 1, 4, 3, 4], [T, 2, 4, 1, 3]], autres: ['15342', '32145', '35142'] },
      { points: { 1: [0, 0], 3: [225, 150], 4: [0, 150] }, construits: ['2', '5'], calculer: function (P) { P[2] = pied(P, 4, 1, 3); P[5] = pied(P, 2, 1, 4); }, droites: [[1, 5, 4], [4, 3], [1, 2, 3], [4, 2], [5, 2]], droits: [[0, 1], [2, 3], [0, 4]], conditions: [[T, 1, 5, 5, 2], [T, 1, 4, 4, 3], [T, 1, 2, 2, 4]] },
      { points: { 1: [180, 0], 3: [300, 180], 4: [190, 180], 5: [45, 180] }, construits: ['2', '6'], calculer: function (P) { P[2] = pied(P, 4, 1, 3); P[6] = pied(P, 4, 1, 5); }, droites: [[1, 2, 3], [4, 2], [1, 6, 5], [4, 6], [5, 4, 3]], droits: [[0, 1], [2, 3]], conditions: [[T, 1, 3, 2, 4], [T, 1, 5, 6, 4]], autres: ['165432', '432165', '456123'] },
      { points: { 1: [125, 0], 3: [310, 250], 5: [0, 250] }, construits: ['2', '4', '6'], calculer: function (P) { P[2] = pied(P, 5, 1, 3); P[4] = pied(P, 1, 3, 5); P[6] = pied(P, 3, 1, 5); }, droites: [[1, 4], [5, 4, 3], [5, 2], [1, 2, 3], [3, 6], [1, 6, 5]], droits: [[0, 1], [2, 3], [4, 5]], conditions: [[T, 1, 4, 4, 5], [T, 5, 2, 1, 3], [T, 6, 5, 3, 6]], autres: ['165432', '321654', '345612', '543216', '561234'] },
      { points: { 1: [0, 0], 2: [210, 0], 5: [0, 270] }, construits: ['3', '4', '6'], calculer: function (P) { const c = [105, 135], r = MEP.g2.dist(c, P[2]), a = 95 * Math.PI / 180; P[4] = [c[0] + r * Math.cos(a), c[1] + r * Math.sin(a)]; P[6] = pied(P, 1, 2, 5); P[3] = croix(P, 1, 6, 2, 4); }, droites: [[1, 6, 3], [2, 6, 5], [1, 2], [1, 5], [2, 3, 4], [4, 5]], droits: [[0, 1], [2, 3], [4, 5]], conditions: [[T, 1, 6, 6, 2], [T, 1, 2, 1, 5], [T, 2, 4, 4, 5]], autres: ['153426'] }
    ];
    const exo = {
      id: '6G2s5ex2',
      titre: 'Cache-cache avec des perpendiculaires',
      modules: MODULES.concat('etiquettes', 'champs'),
      rappel: '(EF) ⟂ (GH) veut dire : la droite (EF) est perpendiculaire à la droite (GH). Sur la figure, un petit carré marque chaque angle droit.'
    };
    Object.assign(exo, MEP.g2.exerciceCacheCache(FIGURES, exo));
    return exo;
  };

  if (typeof module !== 'undefined') module.exports = definir();
  else COMMUNS.reduce(function (avant, f) { return avant.then(function () { return MEP.charger(f + '.js'); }); }, Promise.resolve()).then(function () { MEP.lancer(definir()); });
})(typeof window !== 'undefined' ? window : global);
