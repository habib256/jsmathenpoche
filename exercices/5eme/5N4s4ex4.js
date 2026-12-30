/*
 * 5N4s4ex4.js — « Équation (somme ou différence) »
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
    id: '5N4s4ex4',
    titre: 'Équation (somme ou différence)',
    questions: 10,
    essais: 2,
    modules: ['champs', 'nombres', 'expressions', 'nombres-reels', 'formules', 'fonctions-et-donnees', 'exercices/communs/5N4equations'],
    outils: ['calculatrice'],
    outilsPour: function (q) { return q.numero > 6 ? ['calculatrice'] : []; }, // comme dans l’original
    remarques: { vide: 'Il faut saisir une réponse !', incomplet: 'Réponse incomplète !', operation: 'Dans la première case, il faut écrire une opération !', ecriture: 'Un nombre ou une opération est mal écrit !', zeros: 'Supprime les zéros inutiles !' },
    messages: { faux: 'Faux !' },
    tirer: function (numero, alea) { return Object.assign(exo.tirage(numero, alea), { numero: numero }); },
    tirage: function (numero, alea) {
      const jusqua = MEP.equations5N4.jusqua;
      const plus = alea.entier(0, 1) === 0, dec = numero > 6, x = numero < 4 || numero === 7 || numero === 8; // x : l'inconnue est le premier terme
      return jusqua(function () {
        return { g: x ? plus ? 'x+a' : 'x-a' : plus ? 'a+x' : 'a-x', a: dec ? alea.entier(2, 999) : alea.entier(3, 22), b: dec ? alea.entier(2, 999) : alea.entier(5, 24), r: dec ? 2 : 0 };
      }, function (q) { return plus ? q.a < q.b : x || q.a > q.b; });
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
        ['x+19 = 37','on cherche le nombre auquel il faut ajouter 19 pour obtenir 37.','37−19 = 18','18+19 = 37'],
        ['32,1+x = 40,03','l’ordre des termes d’une somme ne compte pas : le problème est le même.','40,03−32,1 = 7,93','32,1+7,93 = 40,03'],
        ['45−x = 17','on cherche le nombre qu’il faut enlever à 45 pour obtenir 17, c’est-à-dire l’écart entre 45 et 17.','45−17 = 28','45−28 = 17'],
        ['x−46 = 31','on cherche le nombre qui, diminué de 46, donne 31. Il est plus grand que 31.','31+46 = 77','77−46 = 31']
      ]);
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
