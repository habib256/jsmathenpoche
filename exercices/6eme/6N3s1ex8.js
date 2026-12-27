/*
 * 6N3s1ex8.js — « Multiplications par 10, 100, 1 000… »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const entre = function (a, b) { return function (alea) { return alea.entier(a, b); }; };
  const troue = function (alea) { return alea.entier(1, 9) * 100 + alea.entier(1, 9); }; // 304, 708…
  // Par question : le nombre n × 10^e, et l'exposant k de 10, 100… (k négatif : 0,1 ; 0,01…).
  const TIRAGES = [
    { op: '×', k: [1, 2], e: [0, 1], n: entre(1, 9), somme: 3 },
    { op: '×', k: [1, 2], e: [-1, -1], n: entre(2, 9) },
    { op: '×', k: [2, 3], e: [0, 1], n: entre(11, 19), somme: 3 },
    { op: '×', k: [2, 3], e: [-2, -1], n: entre(11, 19) },
    { op: '×', k: [2, 3], e: [-3, -1], n: entre(11, 19) },
    { op: '×', k: [2, 3], e: [-3, -1], n: entre(51, 99) },
    { op: '×', k: [1, 2], e: [-3, 0], n: entre(51, 99) },
    { op: '×', k: [2, 3], e: [-4, -2], n: troue },
    { op: '×', k: [3, 4], e: [-4, -2], n: troue },
    { op: '×', k: [3, 4], e: [-4, -3], n: troue }
  ];

  const exo = {
    id: '6N3s1ex8',
    titre: 'Multiplications par 10, 100, 1 000…',
    essais: 1,
    modules: ['champs', 'nombres', 'exercices/communs/numeration', 'exercices/communs/6N1decimaux', 'exercices/communs/6N2calcul', 'exercices/communs/6N3mental'],
    remarques: { vide: 'Il faut écrire une réponse !', ecriture: 'Ton nombre est mal écrit ! Relis les consignes.', zeros: 'Supprime les zéros inutiles !' },
    tirer: function (numero, alea) { return MEP.mental.tirerPuissance(TIRAGES[numero - 1], alea); },
    verifier: function (q, reponse) { return MEP.mental.verifier(q, reponse); },
    solution: function (q) { return MEP.mental.solution(q); },
    explication: function (q) { return MEP.mental.expliquer(q); },
    consigne: function (q) { return MEP.mental.ecrire(q) + ' = {reponse}'; },
    saisie: { type: 'champs', touches: '1234567890, '.split(''), max: 14 },
    regles: function (zone) { MEP.decimaux.regles(zone); },
    exemples: function (q) { return MEP.mental.exemples(q); },
    aide: function (zone) { MEP.mental.aidePuissances(zone, '×', false); }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
