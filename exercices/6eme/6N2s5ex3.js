/*
 * 6N2s5ex3.js — « Critère de divisibilité par 5 »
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
    id: '6N2s5ex3',
    titre: 'Critère de divisibilité par 5',
    essais: 1,
    modules: ['choix', 'nombres', 'exercices/communs/6N2divisibilite'],
    tirer: function (numero, alea) { return MEP.divisibilite.tirer(5, numero, alea); },
    remarques: { vide: function (q) { return MEP.divisibilite.vide(q); } },
    messages: {
      justification: 'Ta justification est fausse !',
      compte: function (q, reponse) { return MEP.divisibilite.compte(q, reponse); },
      faux: 'Faux !'
    },
    verifier: function (q, reponse) { return MEP.divisibilite.verifier(q, reponse); },
    solution: function (q) { return MEP.divisibilite.solution(q); },
    explication: function (q) { return MEP.divisibilite.explication(q); },
    consigne: function (q) { return MEP.divisibilite.consigne(q); },
    saisie: function (q) { return MEP.divisibilite.saisie(q); },
    exemples: function (q) { return MEP.divisibilite.exemples(q); },
    aide: function (zone) {
      MEP.divisibilite.aide(zone, 'Un nombre est divisible par 5 si son chiffre des unités est 0 ou 5.', [
        '84 625 se termine par 5 : il est divisible par 5.',
        '17 934 se termine par 4 : il n’est pas divisible par 5.',
        'Les autres chiffres ne comptent pas.'
      ]);
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
