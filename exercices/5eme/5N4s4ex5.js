/*
 * 5N4s4ex5.js — « Équation (produit) »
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
    id: '5N4s4ex5',
    titre: 'Équation (produit)',
    questions: 10,
    essais: 2,
    modules: ['champs', 'nombres', 'expressions', 'nombres-reels', 'formules', 'fonctions-et-donnees', 'exercices/communs/5N4equations'],
    outils: ['calculatrice'],
    outilsPour: function (q) { return q.numero > 4 && q.numero < 9 ? ['calculatrice'] : []; }, // comme dans l’original
    remarques: { vide: 'Il faut saisir une réponse !', incomplet: 'Réponse incomplète !', operation: 'Dans la première case, il faut écrire une opération !', ecriture: 'Un nombre ou une opération est mal écrit !', zeros: 'Supprime les zéros inutiles !' },
    messages: { faux: 'Faux !' },
    tirer: function (numero, alea, partie) { return Object.assign(exo.tirage(numero, alea, partie), { numero: numero }); },
    tirage: function (numero, alea, partie) {
      const jusqua = MEP.equations5N4.jusqua;
      const g = numero < 3 || numero === 5 || numero === 7 || numero === 9 ? 'x*a' : 'ax', cent = function () { return alea.entier(2, 999); };
      if (numero < 5) return jusqua(function () { return { g: g, a: numero < 3 ? alea.entier(2, 10) : alea.entier(3, 11), b: alea.entier(5, 99), r: 0 }; }, function (q) { return q.b % q.a === 0 && q.b !== q.a && q.b / q.a < 11 && !(numero % 2 === 0 && partie.precedentes.length && partie.precedentes[partie.precedentes.length - 1].b === q.b); }); // questions 2 et 4 : pas le même résultat que la précédente
      if (numero < 9) { // le quotient a une décimale au plus
        return jusqua(function () { return numero === 5 ? { g: g, a: alea.entier(3, 51), b: alea.entier(5, 53), r: 0 } : numero === 6 ? { g: g, a: alea.entier(3, 11), b: alea.entier(5, 13), r: 0 } : { g: g, a: cent(), b: cent(), r: 2 }; }, function (q) { return 10 * q.b % q.a === 0 && q.b !== q.a; });
      }
      return jusqua(function () { return { g: g, a: alea.entier(3, 51), b: alea.entier(5, 53), r: 0, frac: true }; }, function (q) { return MEP.equations5N4.pgcd(q.a, q.b) === 1 && 10000 * q.b % q.a !== 0; });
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
        ['x×12 = 108','on cherche le nombre qui, multiplié par 12, donne 108.','108÷12 = 9','9×12 = 108'],
        ['3,5x = 21,7','3,5x veut dire 3,5 × x. L’ordre des facteurs ne compte pas : le problème est le même.','21,7÷3,5 = 6,2','3,5×6,2 = 21,7'],
        ['11x = 60','la division 60 ÷ 11 ne s’arrête jamais (5,454545…). On écrit alors le quotient sous la forme d’une fraction.','60÷11 = 60/11','11×60/11 = 60']
      ]);
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
