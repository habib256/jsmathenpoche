/*
 * 6N3s4ex3.js — « Quotient par excès, par défaut »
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
    [100, 999, 4, 2, 20, 0, 1],
    [100, 999, 12, 3, 50, 0, 1],
    [500, 1500, 12, 3, 50, 0, 1],
    [500, 5000, 10, 4, 50, 0, 1],
    [1000, 10000, 20, 5, 100, 0, 1],
    [1000, 10000, 20, 5, 100, 0, 1],
    [10000, 50000, 20, 5, 100, 1, 2],
    [7000, 20000, 8, 2, 70, 1, 2],
    [10000, 100000, 20, 5, 100, 0, 2],
    [100000, 999000, 22, 8, 100, 2, 3]
  ];

  const exo = {
    id: '6N3s4ex3',
    titre: 'Quotient par excès, par défaut',
    questions: 10,
    essais: 2,
    large: true,
    modules: ['nombres', 'champs', 'operations-posees', 'exercices/communs/6N2posees', 'exercices/communs/6N3posees'],
    tirer: function (numero, alea) { return MEP.quotients.tirer(TIRAGES[numero - 1], numero, alea); },
    remarques: { vide: 'Il faut écrire une réponse !', ecriture: 'Ton nombre est mal écrit ! Attention aux espaces !', zeros: 'Supprime les zéros inutiles !' },
    messages: {
      sens: 'Tu confonds « défaut » et « excès » !',
      dixieme: function (q) { return 'Tu as donné la valeur approchée par ' + (q.exces ? 'excès' : 'défaut') + ' au dixième !'; },
      faux: 'Faux !'
    },
    verifier: function (q, reponse) { return MEP.quotients.exo.verifier(q, reponse); },
    solution: function (q) { return MEP.quotients.exo.solution(q); },
    explication: function (q) { return MEP.quotients.exo.explication(q); },
    saisie: { type: 'champs', touches: '1234567890, '.split(''), max: 14 },
    exemples: function (q) { return MEP.quotients.exo.exemples(q); },
    consigne: function (q, champ) {
      const t = MEP.posees.texte;
      return [MEP.posees.p('Voici la division de ' + t(q.dividende) + ' par ' + t(q.diviseur) + '. Donne la valeur approchée par ' + (q.exces ? 'excès' : 'défaut') + ' à l’unité du quotient.'), champ('reponse')];
    },
    figure: function (q, zone) { // division déjà faite, avec au moins un chiffre après la virgule au quotient
      const entiers = q.dividende.split(',')[0].length;
      zone.append(MEP.posees.fixe(MEP.divisionPosee(q.dividende, String(q.diviseur), { decimales: Math.max(1, 6 - entiers), virgule: 'imprimee' })));
    },
    aide: function (zone) { MEP.quotients.aide(zone); }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
