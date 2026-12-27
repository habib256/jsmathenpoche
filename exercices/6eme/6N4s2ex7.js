/*
 * 6N4s2ex7.js — « Simplification d’une fraction (tables) »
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
    id: '6N4s2ex7',
    titre: 'Simplification d’une fraction (tables)',
    essais: 2,
    modules: ['champs', 'nombres', 'exercices/communs/6N4fractions'],
    remarques: {
      vide: 'Il faut écrire une réponse !', incomplet: 'Ta réponse est incomplète !', un: 'Correct, mais simplifier par 1 ne présente pas d’intérêt ! Cherche une autre décomposition !',
      sansFacteur: 'Ces produits sont justes, mais ils n’ont pas de facteur commun : tu ne vas pas pouvoir poursuivre ! Cherche une autre décomposition !',
      autre: 'Ces deux fractions sont égales, mais les produits ne donnent pas le numérateur et le dénominateur demandés ! Cherche une autre décomposition !',
      inutile: 'C’est correct, mais inutile ! Tu dois simplifier la fraction !', poursuis: 'Bien ! Tu peux poursuivre la simplification sur la deuxième ligne !',
      encore: 'C’est juste, mais la dernière fraction peut encore être simplifiée ! Cherche un diviseur commun plus grand !', deja: 'Ta première ligne suffit : la fraction est déjà simplifiée ! Efface la deuxième ligne.'
    },
    messages: { faux: 'Faux ! Un des produits n’est pas juste.', resultat: 'Les produits sont justes, mais pas la fraction simplifiée !' },
    // g : plus grand diviseur commun. À partir de la question 3, les quotients ne dépassent pas 10.
    tirer: function (numero, alea) {
      const F = MEP.fractions, max = numero < 3 ? 19 : numero < 6 ? 99 : 149, permis = numero < 3 ? [2] : numero < 6 ? [3, 5, 7, 10] : [4, 6, 9];
      const t = F.jusqua(function () { return [alea.entier(1, max), alea.entier(1, max)]; }, function (c) {
        const g = F.pgcd(c[0], c[1]);
        return c[0] !== c[1] && permis.indexOf(g) >= 0 && c[0] <= 10 * g && c[1] <= 10 * g;
      });
      return { e: t[0], f: t[1], g: F.pgcd(t[0], t[1]) };
    },
    verifier: function (q, r) { return MEP.fractions.simplifier.verifier(q, r); },
    fautes: function (q, r) { return MEP.fractions.simplifier.fautes(q, r); },
    solution: function (q) { return MEP.fractions.simplifier.solution(q); },
    explication: function (q) { return MEP.fractions.simplifier.explication(q); },
    consigne: function (q, champ) { return MEP.fractions.simplifier.consigne(q, champ); },
    saisie: function () { return MEP.fractions.simplifier.saisie(); },
    exemples: function (q) { return MEP.fractions.simplifier.exemples(q); },
    aide: function (zone) { return MEP.fractions.simplifier.aide(zone); }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
