/*
 * 6N3s5ex4.js — « Quotient par excès, par défaut »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;

  // Entier de départ (plus petit, plus grand), facteurs utilisés pour le diviseur, multiplicateur, diviseur maximal exclu, décimales (min, max).
  const TIRAGES = [
    [40, 500, 4, 2, 20, 0, 1],
    [100, 1000, 12, 3, 50, 0, 1],
    [500, 2000, 12, 4, 50, 0, 1],
    [1000, 5000, 12, 4, 50, 0, 1],
    [5000, 10000, 20, 5, 100, 0, 2],
    [1000, 10000, 20, 5, 100, 0, 2],
    [10000, 50000, 20, 5, 100, 1, 2],
    [100000, 1000000, 8, 2, 70, 0, 3],
    [100000, 1000000, 20, 5, 100, 1, 3],
    [1000000, 10000000, 22, 8, 1000, 2, 3]
  ];

  const exo = {
    id: '6N3s5ex4',
    titre: 'Quotient par excès, par défaut',
    questions: 10,
    essais: 2,
    outils: ['calculatrice'],
    modules: ['nombres', 'champs', 'exercices/communs/6N3posees'],
    tirer: function (numero, alea) { return MEP.quotients.tirer(TIRAGES[numero - 1], numero, alea); },
    remarques: { vide: 'Il faut écrire une réponse !', ecriture: 'Ton nombre est mal écrit ! Attention aux espaces !', zeros: 'Supprime les zéros inutiles !' },
    messages: {
      sens: 'Tu confonds « défaut » et « excès » !',
      dixieme: function (q) { return 'Tu as donné le quotient par ' + (q.exces ? 'excès' : 'défaut') + ' au dixième !'; },
      faux: 'Faux !'
    },
    verifier: function (q, reponse) { return MEP.quotients.exo.verifier(q, reponse); },
    solution: function (q) { return MEP.quotients.exo.solution(q); },
    explication: function (q) { return MEP.quotients.exo.explication(q); },
    saisie: { type: 'champs', touches: '1234567890, '.split(''), max: 14 },
    exemples: function (q) { return MEP.quotients.exo.exemples(q); },
    consigne: function (q, champ) {
      const t = function (n) { return MEP.nb(n).texte(); };
      return [MEP.html('p', {}, 'Le quotient par ' + (q.exces ? 'excès' : 'défaut') + ' à l’unité de ' + t(q.dividende) + ' par ' + t(q.diviseur) + ' est égal à :'), champ('reponse')];
    },
    aide: function (zone) { MEP.quotients.aide(zone); }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
