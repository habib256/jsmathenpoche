/*
 * 6G1s5ex1.js — « Mesurer avec une règle cassée. »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const definir = function () { return MEP.g1.mesurer({ id: '6G1s5ex1',
    titre: 'Mesurer avec une règle cassée.',
    casse: function (alea) { return alea.entier(1, 9); }, // la règle change à chaque question
    messages: { cassee: 'Attention, la règle est cassée !', unite: 'Attention à l’unité : la réponse est demandée en centimètres !', proche: 'Presque ! Place bien une graduation entière sur une extrémité, puis lis au millimètre.', faux: 'Faux !' } }); };

  // Les modèles du chapitre sont chargés avant l'exercice, qui s'appuie sur eux.
  if (typeof module !== 'undefined') module.exports = definir();
  else ['6G1', '6G1plan'].reduce(function (avant, f) { return avant.then(function () { return MEP.charger('exercices/communs/' + f + '.js'); }); }, Promise.resolve()).then(function () { MEP.lancer(definir()); });
})(typeof window !== 'undefined' ? window : global);
// Pour les tests : exercices/communs/6G1.js, exercices/communs/6G1plan.js
