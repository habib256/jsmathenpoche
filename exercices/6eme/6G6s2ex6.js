/*
 * 6G6s2ex6.js — « Constructions de médiatrices au compas »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const COMMUNS = ['exercices/communs/6G6construire']; // chargés avant l'exercice, qui s'en sert dès sa définition

  const definir = function () {
    const exo = {
      id: '6G6s2ex6',
      titre: 'Constructions de médiatrices au compas',
      compas: true,
      aide: function (zone) { MEP.g6.aideCompas(zone); }
    };
    return Object.assign(exo, MEP.g6.exerciceMediatrice(exo));
  };

  if (typeof module !== 'undefined') module.exports = definir();
  else COMMUNS.reduce(function (avant, f) { return avant.then(function () { return MEP.charger(f + '.js'); }); }, Promise.resolve()).then(function () { MEP.lancer(definir()); });
})(typeof window !== 'undefined' ? window : global);
