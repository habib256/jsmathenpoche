/*
 * 5G2s4ex3.js — « Avec un côté et les deux angles adjacents »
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
      id: '5G2s4ex3',
      titre: 'Avec un côté et les deux angles adjacents',
      outilsPlan: ['crayon', 'gomme', 'regle', 'rapporteur'],
      tirer: function (numero, alea) {
        return T.tirerConstruction(alea, function () {
          const ab = alea.entier(45, 95), a = alea.entier(20, 119), b = alea.entier(20, 119);
          if (a + b > 150 || a === 90 || b === 90) return null;
          return { ab: ab, a: a, b: b, pose: { a: a, b: b }, methode: 'deux', donnees: [['AB', ab], ['ABC', b], ['BAC', a]], conditions: [['BAC', a], ['ABC', b]], dit: 'C est au croisement des côtés des deux angles, de sommets A et B.' };
        });
      },
      aide: function (zone) {
        T.aideDeux(zone, ['Exemple : EF = 6 cm, ^FEG^ = 65° et ^EFG^ = 35°. Le côté [EF] est déjà tracé.', '1. Pose le centre du rapporteur en E, un zéro sur [EF], et trace une demi-droite à 65°.', '2. Pose le centre du rapporteur en F, un zéro sur [FE], et trace une demi-droite à 35°.', '3. G est au croisement des deux demi-droites.']);
      }
    });
  };

  if (typeof module !== 'undefined') module.exports = definir();
  else COMMUNS.reduce(function (avant, f) { return avant.then(function () { return MEP.charger('exercices/communs/' + f + '.js'); }); }, Promise.resolve()).then(function () { MEP.lancer(definir()); });
})(typeof window !== 'undefined' ? window : global);
// Pour les tests : exercices/communs/6G3figures.js, exercices/communs/6G3construire.js, exercices/communs/5G2figures.js, exercices/communs/5G2construire.js
