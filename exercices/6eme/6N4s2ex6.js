/*
 * 6N4s2ex6.js — « Fractions égales »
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
    id: '6N4s2ex6',
    titre: 'Fractions égales',
    essais: 2,
    modules: ['champs', 'nombres', 'exercices/communs/6N4fractions'],
    remarques: { vide: 'Il faut écrire une réponse !', ecriture: 'Ton nombre est mal écrit !', zeros: 'Supprime les zéros inutiles !' },
    tirer: function (numero, alea) {
      const t = MEP.fractions.jusqua(function () { return [alea.entier(1, 49), alea.entier(1, 49), alea.entier(2, 49)]; }, function (c) { return c[0] !== c[1] && c[0] * c[2] < 100 && c[1] * c[2] < 100; });
      return { a: t[0], b: t[1], g: t[2], trou: 'haut' };
    },
    verifier: function (q, r) { return MEP.fractions.egales.verifier(q, r); },
    solution: function (q) { return MEP.fractions.egales.solution(q); },
    explication: function (q) { return MEP.fractions.egales.explication(q); },
    consigne: function (q, champ) { return MEP.fractions.egales.consigne(q, champ); },
    exemples: function (q) { return MEP.fractions.egales.exemples(q); },
    aide: function (zone) { return MEP.fractions.egales.aide(zone); },
    saisie: { type: 'champs', touches: '1234567890'.split(''), max: 3 }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
