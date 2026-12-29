/*
 * 5G1s5ex3.js — « Compléter en fonction du centre »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const COMMUNS = ['exercices/communs/6G5', 'exercices/communs/6G6quadrillage', 'exercices/communs/5G1']; // chargés avant l'exercice, qui s'en sert dès sa définition

  const definir = function () {
    const gc = MEP.gc;
    return gc.exerciceCases({
      id: '5G1s5ex3',
      titre: 'Compléter en fonction du centre',
      questions: 5,
      // Une case à la question 1, puis une de plus à chaque question.
      tirer: function (numero, alea) {
        const O = [alea.entier(4, 10), alea.entier(3, 5)];
        return { O: O, cases: gc.tirerCases(alea, numero, function (c) { return gc.imageCase(c, O); }) };
      },
      imageDe: function (q, c) { return gc.imageCase(c, q.O); },
      dessiner: function (q, g, place, pleines) { gc.dessinerCentre(g, place, q.O, 'O', gc.coinLibre(q.O, pleines)); },
      consigne: function () { return 'Colorie le minimum de cases pour que le point O soit un centre de symétrie de la figure finale.'; },
      aide: function (zone) { gc.aideCases(zone); }
    });
  };

  if (typeof module !== 'undefined') module.exports = definir();
  else COMMUNS.reduce(function (avant, f) { return avant.then(function () { return MEP.charger(f + '.js'); }); }, Promise.resolve()).then(function () { MEP.lancer(definir()); });
})(typeof window !== 'undefined' ? window : global);
