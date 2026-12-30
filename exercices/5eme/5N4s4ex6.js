/*
 * 5N4s4ex6.js — « Équation (quotient) »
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
    id: '5N4s4ex6',
    titre: 'Équation (quotient)',
    questions: 10,
    essais: 2,
    modules: ['champs', 'nombres', 'expressions', 'nombres-reels', 'formules', 'fonctions-et-donnees', 'exercices/communs/5N4equations'],
    outils: ['calculatrice'],
    outilsPour: function (q) { return q.numero > 4 && q.numero < 9 ? ['calculatrice'] : []; }, // comme dans l’original
    remarques: { vide: 'Il faut saisir une réponse !', incomplet: 'Réponse incomplète !', operation: 'Dans la première case, il faut écrire une opération !', ecriture: 'Un nombre ou une opération est mal écrit !', zeros: 'Supprime les zéros inutiles !' },
    messages: { faux: 'Faux !' },
    tirer: function (numero, alea) { return Object.assign(exo.tirage(numero, alea), { numero: numero }); },
    tirage: function (numero, alea) {
      const jusqua = MEP.equations5N4.jusqua;
      const cent = function () { return alea.entier(2, 999); };
      if (numero < 3) return { g: 'x/a', a: alea.entier(2, 9), b: alea.entier(2, 10), r: 0 };
      if (numero < 5) return jusqua(function () { return { g: 'a/x', a: alea.entier(10, 99), b: alea.entier(2, 10), r: 0 }; }, function (q) { return q.a % q.b === 0 && q.a / q.b < 11; });
      if (numero < 7) return jusqua(function () { return { g: 'x/a', a: cent(), b: cent(), r: 2 }; }, function (q) { return q.a % 10 !== 0 && q.a !== q.b; });
      if (numero < 9) return jusqua(function () { return { g: 'a/x', a: cent(), b: cent(), r: 2 }; }, function (q) { return 10 * q.a % q.b === 0 && q.a !== q.b; });
      return jusqua(function () { return { g: 'a/x', a: alea.entier(10, 49), b: alea.entier(2, 50), r: 0, frac: true }; }, function (q) { return MEP.equations5N4.pgcd(q.a, q.b) === 1 && 100 * q.a % q.b !== 0; });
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
        ['x/12 = 5','on cherche le dividende : le diviseur est 12 et le quotient est 5. Le dividende est le produit du diviseur par le quotient.','12×5 = 60','60÷12 = 5'],
        ['x/1,6 = 4,7','le problème est le même.','1,6×4,7 = 7,52','7,52÷1,6 = 4,7'],
        ['34/x = 85','cette fois, on cherche le diviseur. Multiplié par 85, il donne 34.','34÷85 = 0,4','34÷0,4 = 85'],
        ['7/x = 11','la division 7 ÷ 11 ne s’arrête jamais (0,636363…). On écrit alors le quotient sous la forme d’une fraction.','7÷11 = 7/11','']
      ]);
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
