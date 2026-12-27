/*
 * 6G2s5ex1.js — « Cache-cache avec des parallèles »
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
    const P = '//';
    // autres : les autres réponses justes, lettre par lettre (numéros des points d'origine).
    const FIGURES = [
      { points: { 1: [75, 60], 2: [200, 60], 3: [300, 200], 4: [40, 200] }, droites: [[1, 2], [4, 3], [1, 4], [2, 3]], familles: [[0, 1]], conditions: [[P, 1, 2, 3, 4]], autres: ['1243', '2134', '2143', '3412', '3421', '4312', '4321'] },
      { points: { 1: [25, 100], 2: [300, 20], 3: [315, 140], 4: [40, 220] }, droites: [[1, 2], [4, 3], [1, 4], [2, 3]], familles: [[0, 1], [2, 3]], conditions: [[P, 1, 2, 4, 3], [P, 4, 1, 2, 3]], autres: ['1432', '2143', '2341', '3214', '3412', '4123', '4321'] },
      { points: { 1: [220, 40], 2: [260, 100], 3: [340, 220], 4: [140, 220], 5: [40, 220], 6: [160, 100] }, droites: [[1, 6, 5], [2, 4], [2, 6], [5, 4, 3], [1, 2, 3], [4, 6]], familles: [[0, 1], [2, 3]], conditions: [[P, 1, 5, 2, 4], [P, 2, 6, 5, 3]], autres: ['321654', '456123', '654321'] },
      { points: { 1: [40, 550 / 3], 2: [140, 130], 3: [290, 50], 4: [290, 290], 5: [140, 290], 6: [40, 290] }, droites: [[1, 6], [2, 5], [3, 4], [2, 6], [3, 5], [1, 2, 3], [6, 5, 4]], familles: [[0, 1, 2], [3, 4]], conditions: [[P, 2, 6, 3, 5], [P, 1, 6, 2, 5], [P, 2, 5, 4, 3]], autres: ['321654', '456123', '654321'] },
      { points: { 1: [40, 20], 2: [210, 20], 3: [210, 80], 4: [210, 240], 5: [125, 270], 6: [40, 240] }, droites: [[1, 3], [6, 5], [1, 6], [2, 3, 4], [1, 2], [6, 4], [5, 2], [2, 6]], familles: [[0, 1], [2, 3], [4, 5]], conditions: [[P, 1, 2, 6, 4], [P, 1, 6, 4, 2], [P, 1, 3, 6, 5]], autres: ['645231'] }
    ];
    const exo = {
      id: '6G2s5ex1',
      titre: 'Cache-cache avec des parallèles',
      questions: 5,
      modules: MODULES.concat('etiquettes', 'champs'),
      note: 'Sur la figure, les droites qui ont la même couleur et le même numéro sont parallèles.',
      rappel: '(EF) // (GH) veut dire : la droite (EF) est parallèle à la droite (GH). Sur la figure, ces deux droites ont la même couleur et le même numéro.'
    };
    Object.assign(exo, MEP.g2.exerciceCacheCache(FIGURES, exo));
    return exo;
  };

  if (typeof module !== 'undefined') module.exports = definir();
  else COMMUNS.reduce(function (avant, f) { return avant.then(function () { return MEP.charger(f + '.js'); }); }, Promise.resolve()).then(function () { MEP.lancer(definir()); });
})(typeof window !== 'undefined' ? window : global);
