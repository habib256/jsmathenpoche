/*
 * 5G2s5ex2.js — « Bissectrices »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const COMMUNS = ['6G3figures', '6G3construire', '6G6construire', '5G2figures', '5G2droites']; // chargés avant l'exercice, qui s'en sert dès sa définition

  const definir = function () {
    const G = MEP.g3, T = MEP.t5;
    return T.exerciceDroites({
      id: '5G2s5ex2',
      titre: 'Bissectrices',
      nature: 'bissectrice',
      outilsPlan: ['crayon', 'gomme', 'compas'],
      tirer: function (numero, alea) { return T.tirerDroites(alea, [['bissectrice', (numero - 1) % 3]]); },
      consigne: function (q) { return 'Trace la bissectrice issue du sommet ' + q.noms[q.demandes[0][1]] + '.'; },
      aide: function (zone) {
        MEP.g6.aideBissectrice(zone, ['Pointe sur le sommet et trace un arc qui coupe les deux côtés de l’angle.', 'Pointe sur chacun de ces deux points et trace deux arcs de même écartement, qui se croisent.', 'Trace la droite qui passe par le sommet et par le croisement.'], true);
      }
    });
  };

  if (typeof module !== 'undefined') module.exports = definir();
  else COMMUNS.reduce(function (avant, f) { return avant.then(function () { return MEP.charger('exercices/communs/' + f + '.js'); }); }, Promise.resolve()).then(function () { MEP.lancer(definir()); });
})(typeof window !== 'undefined' ? window : global);
// Pour les tests : exercices/communs/6G3figures.js, exercices/communs/6G3construire.js, exercices/communs/6G6construire.js, exercices/communs/5G2figures.js, exercices/communs/5G2droites.js
