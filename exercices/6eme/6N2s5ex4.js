/*
 * 6N2s5ex4.js — « Critère de divisibilité par 3 »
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
    id: '6N2s5ex4',
    titre: 'Critère de divisibilité par 3',
    essais: 1,
    modules: ['choix', 'nombres', 'exercices/communs/6N2divisibilite'],
    tirer: function (numero, alea) { return MEP.divisibilite.tirer(3, numero, alea); },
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
      MEP.divisibilite.aide(zone, 'Un nombre est divisible par 3 si la somme de ses chiffres est divisible par 3.', [
        '17 934 : 1 + 7 + 9 + 3 + 4 = 24. 24 est divisible par 3, donc 17 934 est divisible par 3.',
        '84 625 : 8 + 4 + 6 + 2 + 5 = 25. 25 n’est pas divisible par 3, donc 84 625 n’est pas divisible par 3.',
        'Le chiffre des unités ne suffit pas pour savoir : 13 se termine par 3, mais n’est pas divisible par 3.'
      ]);
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
