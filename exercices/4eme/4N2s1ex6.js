/*
 * 4N2s1ex6.js — « Multiples de deux nombres (bis) »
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
    id: '4N2s1ex6',
    titre: 'Multiples de deux nombres (bis)',
    questions: 10,
    essais: 2,
    modules: ['champs', 'nombres', 'exercices/communs/6N4fractions', 'exercices/communs/5N2fractions', 'exercices/communs/4N2s1fractions'],
    outils: ['calculatrice'],
    get remarques() { return MEP.fractions4N2.multiples.REMARQUES; },
    get messages() { return MEP.fractions4N2.multiples.MESSAGES; },
    // q.l : les nombres dont on cherche un multiple commun.
    // Questions 1 à 3 : l'un est multiple de l'autre ; ensuite, ils ont un diviseur commun.
    tirer: function (numero, alea) {
      return { l: MEP.fractions.jusqua(function () { return [alea.entier(2, 101), alea.entier(2, 101)]; }, function (c) {
        const g = MEP.fractions.pgcd(c[0], c[1]), table = g === c[0] || g === c[1];
        return numero < 4 ? table && c[0] !== c[1] : !table && g !== 1;
      }) };
    },
    verifier: function (q, r) { return MEP.fractions4N2.multiples.verifier(q.l, r); },
    solution: function (q) { return String(MEP.fractions4N2.ppcm(q.l)); },
    autresJustes: function (q) { return MEP.fractions4N2.multiples.autres(q.l); },
    explication: function (q) { return MEP.fractions4N2.multiples.expliquer(q.l); },
    consigne: function (q, champ) { return [MEP.fractions.p(['Donne un multiple commun aux nombres ', MEP.html('strong', {}, MEP.fractions4N2.et(q.l)), ', différent de 0.']), MEP.fractions.p(['Réponse : ', champ('reponse')])]; },
    figure: function (q, zone) { return MEP.fractions4N2.multiples.figure(q, zone); },
    saisie: function () { return MEP.fractions4N2.multiples.saisie; },
    exemples: function (q) { return MEP.fractions4N2.multiples.exemples(q.l); },
    aide: function (zone) {
      MEP.fractions4N2.multiples.aide(zone);
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
