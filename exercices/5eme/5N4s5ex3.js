/*
 * 5N4s5ex3.js — « Fraction solution »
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
    id: '5N4s5ex3',
    titre: 'Fraction solution',
    questions: 5,
    essais: 2,
    modules: ['champs', 'nombres', 'expressions', 'nombres-reels', 'formules', 'fonctions-et-donnees', 'exercices/communs/5N4equations'],
    gratuites: { non_simplifie: 2 },
    remarques: { vide: 'Il faut saisir une réponse !', incomplet: 'Réponse incomplète !', operation: 'Dans la première case, il faut écrire une opération !', ecriture: 'Un nombre ou une opération est mal écrit !', zeros: 'Supprime les zéros inutiles !', non_simplifie: 'Correct, mais tu dois simplifier la fraction au maximum !' },
    messages: { faux: 'Faux !', non_simplifie: 'La fraction n’est pas simplifiée au maximum !' },
    tirer: function (numero, alea) {
      const jusqua = MEP.equations5N4.jusqua;
      return jusqua(function () { return { g: numero % 2 ? 'x*a' : 'ax', a: alea.entier(2, 96), b: alea.entier(5, 99), r: 0, frac: true, simple: true }; },
        function (q) { return numero < 3 ? MEP.equations5N4.pgcd(q.a, q.b) === 1 : MEP.equations5N4.pgcd(q.a, q.b) > 1 && q.b % q.a !== 0; }); // à partir de la question 3, la fraction se simplifie
    },
    verifier: function (q, r) { return MEP.equations5N4.juger(q, r); },
    solution: function (q) { return MEP.equations5N4.solution(q); },
    explication: function (q) { return MEP.equations5N4.explication(q); },
    consigne: function (q, champ) { return MEP.equations5N4.consigne(q, champ); },
    saisie: function (q) { return MEP.equations5N4.saisie(q); },
    exemples: function (q) { return MEP.equations5N4.exemples(q); },
    autresJustes: function (q) { return MEP.equations5N4.autresJustes(q); },
    aide: function (zone) {
      MEP.equations5N4.aide(zone, [
        ['x×7 = 42','on cherche le nombre qui, multiplié par 7, donne 42.','42÷7 = 6','6×7 = 42'],
        ['11x = 3','11x veut dire 11 × x. La division 3 ÷ 11 ne s’arrête jamais : on écrit le quotient sous la forme d’une fraction.','3÷11 = 3/11','11×3/11 = 3'],
        ['x×105 = 90','la méthode est la même, puis on simplifie la fraction : 90 et 105 sont des multiples de 15.','90÷105 = 90/105 = (6×15)/(7×15) = 6/7','6/7×105 = 90']
      ]);
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
