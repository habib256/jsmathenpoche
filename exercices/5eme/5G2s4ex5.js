/*
 * 5G2s4ex5.js — « Triangles particuliers »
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
      id: '5G2s4ex5',
      titre: 'Triangles particuliers',
      outilsPlan: ['crayon', 'gomme', 'regle', 'equerre', 'rapporteur', 'compas'],
      tirer: function (numero, alea) {
        return T.tirerConstruction(alea, function () {
          const ab = alea.entier(45, 85), l = alea.entier(35, 85), a = alea.entier(25, 65);
          if (numero === 1) return { ab: ab, pose: { AC: ab, BC: ab }, methode: 'arcs', nature: 'équilatéral', donnees: [['AB', ab]], conditions: [['AC', ab, 1], ['BC', ab, 1]], dit: 'ABC est équilatéral : ses trois côtés mesurent ' + G.cm(ab, 1) + '.' };
          if (numero === 2) return Math.abs(l - ab) < 6 ? null : { ab: ab, pose: { AC: l, BC: l }, methode: 'arcs', nature: 'isocèle en C', donnees: [['AB', ab], ['AC', l]], conditions: [['AC', l], ['BC', l, 1]], dit: 'ABC est isocèle en C : BC = AC = ' + G.cm(l, 1) + '.' };
          if (numero === 3) return Math.abs(l - ab) < 6 ? null : { ab: ab, a: 90, pose: { a: 90, AC: l }, methode: 'A', nature: 'rectangle en A', donnees: [['AB', ab], ['AC', l]], conditions: [['BAC', 90, 1], ['AC', l]], dit: 'ABC est rectangle en A : on trace la perpendiculaire à (AB) passant par A, puis on place C à ' + G.cm(l, 1) + ' de A.' };
          if (numero === 4) return Math.abs(l - ab) < 6 ? null : { ab: ab, pose: { AC: ab, BC: l }, methode: 'arcs', nature: 'isocèle en A', donnees: [['AB', ab], ['BC', l]], conditions: [['AC', ab, 1], ['BC', l]], dit: 'ABC est isocèle en A : AC = AB = ' + G.cm(ab, 1) + '.' };
          return a === 45 ? null : { ab: ab, a: a, b: 90 - a, pose: { a: a, b: 90 - a }, methode: 'deux', nature: 'rectangle en C', donnees: [['AB', ab], ['BAC', a]], conditions: [['BAC', a], ['ACB', 90, 1]], dit: 'ABC est rectangle en C : 180 − (90 + ' + a + ') = ' + (90 - a) + '. L’angle de sommet B mesure ' + (90 - a) + '°, et C est au croisement des côtés des angles de sommets A et B.' };
        });
      },
      aide: function (zone) {
        const svg = G.feuille(zone, [0, 0, 620, 175], 'Triangle EFG isocèle en G et triangle RST rectangle en R', 'schema');
        G.dessiner(svg, { points: { G: [120, 32], E: [55, 140], F: [185, 140] }, polygones: ['EFG'], marques: { EG: 1, FG: 1 } });
        G.dessiner(svg, { points: { R: [350, 140], S: [350, 40], T: [520, 140] }, polygones: ['RST'], droits: ['SRT'] });
        G.liseAide(zone, 'Fais d’abord un croquis codé avec les données. Cherche ensuite ce que tu sais du troisième sommet.', ['Triangle isocèle ou équilatéral : tu connais les longueurs des trois côtés. Écarte le compas sur la règle graduée et trace deux arcs. Par exemple, si EFG est isocèle en G, alors EG = FG.', 'Triangle rectangle : trace l’angle droit avec l’équerre si son sommet est déjà placé. Sinon, calcule le troisième angle : la somme des angles est égale à 180°.'], G.PRATIQUE);
      }
    });
  };

  if (typeof module !== 'undefined') module.exports = definir();
  else COMMUNS.reduce(function (avant, f) { return avant.then(function () { return MEP.charger('exercices/communs/' + f + '.js'); }); }, Promise.resolve()).then(function () { MEP.lancer(definir()); });
})(typeof window !== 'undefined' ? window : global);
// Pour les tests : exercices/communs/6G3figures.js, exercices/communs/6G3construire.js, exercices/communs/5G2figures.js, exercices/communs/5G2construire.js
