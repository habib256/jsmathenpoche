/*
 * 5G2s4ex6.js — « Triangles particuliers (bis) »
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
      id: '5G2s4ex6',
      titre: 'Triangles particuliers (bis)',
      outilsPlan: ['crayon', 'gomme', 'regle', 'equerre', 'rapporteur', 'compas'],
      tirer: function (numero, alea) {
        return T.tirerConstruction(alea, function () {
          const ab = alea.entier(45, 85), b = alea.entier(30, 73), a = 180 - 2 * b;
          const iso = { ab: ab, a: a, b: b, pose: { a: a, AC: ab }, methode: 'A', nature: 'isocèle en A' }, fin = 'L’angle de sommet A mesure 180 − 2 × ' + b + ' = ' + a + ' degrés, et AC = AB = ' + G.cm(ab, 1) + '.';
          if (numero < 3 && [45, 60].indexOf(b) >= 0) return null;
          if (numero === 1) return Object.assign(iso, { donnees: [['AB', ab], ['ABC', b]], conditions: [['ABC', b], ['AC', ab, 1]], dit: 'ABC est isocèle en A : les angles de sommets B et C mesurent ' + b + '°. ' + fin });
          if (numero === 2) return Object.assign(iso, { donnees: [['AB', ab], ['ACB', b]], conditions: [['ABC', b, 1], ['AC', ab, 1]], dit: 'ABC est isocèle en A : les angles de sommets B et C mesurent ' + b + '°. ' + fin });
          if (numero === 5) {
            const l = T.cotes(ab, 45, 45).BC, bc = Math.round(l);
            return T.ronde(l) ? { ab: ab, a: 45, b: 45, pose: { a: 45, b: 45 }, methode: 'deux', nature: 'rectangle et isocèle en C', donnees: [['AB', ab], ['CB', bc]], conditions: [['BAC', 45, 1], ['ABC', 45, 1]], dit: 'ABC est rectangle et isocèle en C : ses deux autres angles ont la même mesure, 90 ÷ 2 = 45 degrés. On peut aussi tracer deux arcs, car CA = CB = ' + G.cm(bc, 1) + '.' } : null;
          }
          const x = alea.entier(25, 65);
          if (x === 45) return null;
          if (numero === 3) return { ab: ab, a: 90, b: 90 - x, pose: { a: 90, b: 90 - x }, methode: 'deux', nature: 'rectangle en A', donnees: [['AB', ab], ['ACB', x]], conditions: [['BAC', 90, 1], ['ABC', 90 - x, 1]], dit: '180 − (90 + ' + x + ') = ' + (90 - x) + ' : l’angle de sommet B mesure ' + (90 - x) + '°. On trace l’angle droit de sommet A et cet angle : C est au croisement.' };
          return { ab: ab, a: x, b: 90 - x, pose: { a: x, b: 90 - x }, methode: 'deux', nature: 'rectangle en C', donnees: [['AB', ab], ['BAC', x]], conditions: [['BAC', x], ['ACB', 90, 1]], dit: '180 − (90 + ' + x + ') = ' + (90 - x) + ' : l’angle de sommet B mesure ' + (90 - x) + '°. C est au croisement des côtés des angles de sommets A et B.' };
        });
      },
      aide: function (zone) {
        T.triangle(zone, { noms: ['G', 'F', 'E'], angles: [100, 40, 40], textes: { 1: '40°', 2: '40°' }, marques: { '01': 1, '02': 1 } }, 'Triangle EFG isocèle en G', 'schema');
        G.liseAide(zone, 'Fais d’abord un croquis codé, puis calcule les angles qui manquent : la somme des trois angles est égale à 180°.', ['Triangle isocèle : ses deux angles à la base ont la même mesure, et ses deux côtés égaux partent du sommet principal. Ici, l’angle de sommet G mesure 180 − 2 × 40 = 100 degrés.', 'Triangle rectangle : les deux angles qui ne sont pas droits mesurent ensemble 90°.', 'Pour tracer, il te faut les angles dont les sommets sont déjà placés, ou bien un angle et une longueur.'], T.PRATIQUE);
      }
    });
  };

  if (typeof module !== 'undefined') module.exports = definir();
  else COMMUNS.reduce(function (avant, f) { return avant.then(function () { return MEP.charger('exercices/communs/' + f + '.js'); }); }, Promise.resolve()).then(function () { MEP.lancer(definir()); });
})(typeof window !== 'undefined' ? window : global);
// Pour les tests : exercices/communs/6G3figures.js, exercices/communs/6G3construire.js, exercices/communs/5G2figures.js, exercices/communs/5G2construire.js
