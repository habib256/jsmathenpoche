/*
 * 5G2s4ex4.js — « En utilisant la somme des angles »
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
      id: '5G2s4ex4',
      titre: 'En utilisant la somme des angles',
      outilsPlan: T.OUTILS,
      tirer: function (numero, alea) {
        return T.tirerConstruction(alea, function () {
          const ab = alea.entier(45, 90), a = alea.entier(20, 119), b = alea.entier(20, 119), c = 180 - a - b, l = T.cotes(ab, a, b);
          if (c < 30 || [a, b, c].indexOf(90) >= 0) return null;
          const calcul = function (x, y, r, s) { return 'La somme des angles d’un triangle est égale à 180° : 180 − (' + x + ' + ' + y + ') = ' + r + '. L’angle de sommet ' + s + ' mesure ' + r + '°. '; };
          if (numero === 1) {
            const ac = Math.round(l.AC);
            return T.ronde(l.AC) && ac < 86 ? { ab: ab, a: a, b: b, pose: { a: a, AC: ac }, methode: 'A', donnees: [['AB', ab], ['AC', ac], ['ABC', b], ['ACB', c]], conditions: [['BAC', a, 1], ['AC', ac]], dit: calcul(b, c, a, 'A') + 'On trace cet angle, puis on place C à ' + G.cm(ac, 1) + ' de A.' } : null;
          }
          if (numero === 2) {
            const bc = Math.round(l.BC);
            return T.ronde(l.BC) && bc < 86 ? { ab: ab, a: a, b: b, pose: { b: b, BC: bc }, methode: 'B', donnees: [['AB', ab], ['BC', bc], ['ACB', c], ['BAC', a]], conditions: [['ABC', b, 1], ['BC', bc]], dit: calcul(c, a, b, 'B') + 'On trace cet angle, puis on place C à ' + G.cm(bc, 1) + ' de B.' } : null;
          }
          const q = { ab: ab, a: a, b: b, pose: { a: a, b: b }, methode: 'deux' };
          return Object.assign(q, numero === 3 ? { donnees: [['AB', ab], ['BAC', a], ['ACB', c]], conditions: [['BAC', a], ['ABC', b, 1]], dit: calcul(a, c, b, 'B') + 'C est au croisement des côtés des angles de sommets A et B.' }
            : { donnees: [['AB', ab], ['ABC', b], ['ACB', c]], conditions: [['BAC', a, 1], ['ABC', b]], dit: calcul(b, c, a, 'A') + 'C est au croisement des côtés des angles de sommets A et B.' });
        });
      },
      aide: function (zone) {
        T.aideDeux(zone, ['Exemple : EF = 6 cm, ^FEG^ = 65° et ^EGF^ = 80°. Le côté [EF] est déjà tracé.', '1. On ne peut pas tracer l’angle de sommet G, car G n’est pas encore placé. Calcule donc l’angle de sommet F : 180 − (65 + 80) = 35.', '2. Trace un angle de 65° de sommet E et un angle de 35° de sommet F : G est au croisement.', 'Si une deuxième longueur est donnée, un seul angle suffit : choisis celui qui est formé par les deux côtés connus.']);
      }
    });
  };

  if (typeof module !== 'undefined') module.exports = definir();
  else COMMUNS.reduce(function (avant, f) { return avant.then(function () { return MEP.charger('exercices/communs/' + f + '.js'); }); }, Promise.resolve()).then(function () { MEP.lancer(definir()); });
})(typeof window !== 'undefined' ? window : global);
// Pour les tests : exercices/communs/6G3figures.js, exercices/communs/6G3construire.js, exercices/communs/5G2figures.js, exercices/communs/5G2construire.js
