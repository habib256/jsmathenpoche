/*
 * 5N3s4ex4.js — « Entiers »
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
    id: '5N3s4ex4',
    titre: 'Entiers',
    essais: 1,
    modules: ['choix', 'nombres', 'droite-graduee', 'exercices/communs/5N3comparer'],
    remarques: { vide: 'Il faut choisir une réponse !' },
    tirer: function (numero, alea) {
      const max = numero < 4 ? 16 : numero < 7 ? 201 : numero < 10 ? 951 : 46;
      const nombre = function () { return (numero === 10 ? '' : alea.un(['+', '−'])) + alea.entier(1, max); }; // question 10 : positifs écrits sans signe
      return { n1: nombre(), n2: nombre() };
    },
    verifier: function (q, reponse) { return MEP.comparer5.verifier(q, reponse); },
    solution: function (q) { return MEP.comparer5.signe(q); },
    explication: function (q) { return MEP.comparer5.expliquer(q); },
    consigne: function (q) { return MEP.comparer5.consigne(q); },
    saisie: function () { return { type: 'choix', colonnes: 3, choix: MEP.comparer5.choix }; },
    aide: function (zone) { MEP.comparer5.aide(zone, false); }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
