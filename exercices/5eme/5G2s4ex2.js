/*
 * 5G2s4ex2.js — « Avec deux côtés et l’angle formé »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const COMMUNS = ['6G3figures', '6G3construire', '5G2figures', '5G2construire']; // chargés avant l'exercice, qui s'en sert dès sa définition

  const definir = function () {
    const G = MEP.g3, T = MEP.t5;
    return T.construction({
      id: '5G2s4ex2',
      titre: 'Avec deux côtés et l’angle formé',
      outilsPlan: T.OUTILS,
      tirer: function (numero, alea) {
        return T.tirerConstruction(alea, function () {
          const ab = alea.entier(40, 85), l = alea.entier(35, 85), x = alea.entier(25, 130), enA = alea.un([true, false]);
          if (x === 90) return null;
          const angle = enA ? 'BAC' : 'ABC', cote = enA ? 'AC' : 'BC';
          return { ab: ab, a: enA ? x : 0, b: enA ? 0 : x, pose: enA ? { a: x, AC: l } : { b: x, BC: l }, methode: enA ? 'A' : 'B', donnees: [['AB', ab], [cote, l], [angle, x]], conditions: [[angle, x], [cote, l]],
            dit: 'On trace d’abord l’angle de ' + x + '° de sommet ' + angle[1] + '. Sur son côté, on place C à ' + G.cm(l, 1) + ' de ' + angle[1] + '.' };
        });
      },
      aide: function (zone) {
        T.triangle(zone, { noms: ['G', 'F', 'E'], angles: [80, 35, 65], textes: { 2: '65°' } }, 'Triangle EFG : 65 degrés en E', 'schema');
        T.phrases(zone, ['Exemple : EF = 6 cm, EG = 3,5 cm et ^FEG^ = 65°. Le côté [EF] est déjà tracé.', '1. L’angle connu a pour sommet E : pose le centre du rapporteur en E, un zéro sur [EF], et trace une demi-droite à 65°.', '2. G est sur cette demi-droite, à 3,5 cm de E : place-le avec la règle graduée ou avec le compas.', T.PRATIQUE]);
      }
    });
  };

  if (typeof module !== 'undefined') module.exports = definir();
  else COMMUNS.reduce(function (avant, f) { return avant.then(function () { return MEP.charger('exercices/communs/' + f + '.js'); }); }, Promise.resolve()).then(function () { MEP.lancer(definir()); });
})(typeof window !== 'undefined' ? window : global);
// Pour les tests : exercices/communs/6G3figures.js, exercices/communs/6G3construire.js, exercices/communs/5G2figures.js, exercices/communs/5G2construire.js
