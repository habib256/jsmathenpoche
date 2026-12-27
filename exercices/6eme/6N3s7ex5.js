/*
 * 6N3s7ex5.js — « Multiplications ou divisions par 10 ; 100… ou par 0,1 ; 0,01… »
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
  // Par question : le nombre n × 10^e, et l'exposant k de 10, 100… (k négatif : 0,1 ; 0,01…).
  const TIRAGES = [
    { op: '×', k: [1, 3], e: [-3, -1], n: entre(1, 100) },
    { op: '÷', k: [1, 3], e: [-3, 1], n: entre(1, 100) },
    { op: '×', k: [-3, -1], e: [-1, 1], n: entre(1, 100) },
    { op: '÷', k: [-3, -1], e: [-3, -1], n: entre(1, 100) },
    { op: '×', k: [2, 4], e: [-4, -3], n: entre(1, 100) },
    { op: '÷', k: [2, 5], e: [-3, -1], n: entre(1, 1000) },
    { op: '×', k: [-4, -2], e: [-3, -1], n: entre(1, 100) },
    { op: '÷', k: [-4, -2], e: [-5, -2], n: entre(1, 100) },
    { op: '×', k: [3, 5], e: [-5, -2], n: entre(1, 1000) },
    { op: '÷', k: [3, 5], e: [-3, 0], n: entre(1, 1000) }
  ];

  const exo = {
    id: '6N3s7ex5',
    titre: 'Multiplications ou divisions par 10 ; 100… ou par 0,1 ; 0,01…',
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
    aide: function (zone) { MEP.mental.aideQuatre(zone); }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
