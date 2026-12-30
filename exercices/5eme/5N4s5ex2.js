/*
 * 5N4s5ex2.js — « Nombre relatif solution »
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
    id: '5N4s5ex2',
    titre: 'Nombre relatif solution',
    questions: 10,
    essais: 2,
    modules: ['champs', 'nombres', 'expressions', 'nombres-reels', 'formules', 'fonctions-et-donnees', 'exercices/communs/5N4equations'],
    outils: ['calculatrice'],
    outilsPour: function (q) { return q.numero > 6 ? ['calculatrice'] : []; }, // comme dans l’original
    remarques: { vide: 'Il faut saisir une réponse !', incomplet: 'Réponse incomplète !', operation: 'Dans la première case, il faut écrire une opération !', ecriture: 'Un nombre ou une opération est mal écrit !', zeros: 'Supprime les zéros inutiles !' },
    messages: { faux: 'Faux !' },
    tirer: function (numero, alea) {
      const jusqua = MEP.equations5N4.jusqua;
      const plus = alea.entier(0, 1) === 0, dec = numero > 6, a = numero < 4 || numero === 7 || numero === 8; // a : l'inconnue est le second terme
      return { numero: numero, g: a ? plus ? 'a+x' : 'a-x' : plus ? 'x+a' : 'x-a', a: dec ? alea.entier(2, 999) : alea.entier(3, 21), b: alea.signe() * (dec ? alea.entier(2, 999) : alea.entier(5, 23)), r: dec ? 2 : 0, relatif: true };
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
        ['x+40 = 12','on cherche le nombre auquel il faut ajouter 40 pour obtenir 12.','12−40 = −28','−28+40 = 12'],
        ['32,1+x = −40,03','l’ordre des termes d’une somme ne compte pas : le problème est le même.','−40,03−32,1 = −72,13','32,1+(−72,13) = −40,03'],
        ['35−x = −6','on cherche le nombre qu’il faut enlever à 35 pour obtenir −6.','35−(−6) = 35+6 = 41','35−41 = −6'],
        ['x−17,8 = −6,82','on cherche le nombre qui, diminué de 17,8, donne −6,82.','−6,82+17,8 = 10,98','10,98−17,8 = −6,82']
      ]);
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
