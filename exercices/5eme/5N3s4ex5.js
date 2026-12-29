/*
 * 5N3s4ex5.js — « Décimaux »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;

  const exo = {
    id: '5N3s4ex5',
    titre: 'Décimaux',
    essais: 1,
    modules: ['choix', 'nombres', 'droite-graduee', 'exercices/communs/5N3comparer'],
    remarques: { vide: 'Il faut choisir une réponse !' },
    tirer: function (numero, alea) {
      // Même partie entière, même nombre de chiffres après la virgule : 1, puis 2, puis 3.
      const e = alea.entier(0, 9), rang = numero < 4 ? 0 : numero < 7 ? 1 : 2, signe = function () { return alea.un(['+', '−']); };
      const nombre = function (s) { return s + e + ',' + alea.entier([1, 10, 100][rang], [9, 99, 999][rang]); };
      return { n1: nombre(rang === 2 ? '−' : signe()), n2: nombre(rang === 0 ? '−' : signe()) };
    },
    verifier: function (q, reponse) { return MEP.comparer5.verifier(q, reponse); },
    solution: function (q) { return MEP.comparer5.signe(q); },
    explication: function (q) { return MEP.comparer5.expliquer(q); },
    consigne: function (q) { return MEP.comparer5.consigne(q); },
    saisie: function () { return { type: 'choix', colonnes: 3, choix: MEP.comparer5.choix }; },
    aide: function (zone) { MEP.comparer5.aide(zone, true); }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
