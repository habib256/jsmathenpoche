/*
 * 6N4s2ex2.js — « Simplification assistée »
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
    id: '6N4s2ex2',
    titre: 'Simplification assistée',
    essais: 2,
    modules: ['champs', 'nombres', 'exercices/communs/6N4fractions'],
    remarques: { vide: 'Il faut compléter les quatre cases !', incomplet: 'Ta réponse est incomplète !', ecriture: 'Un nombre est mal écrit !', zeros: 'Supprime les zéros inutiles !' },
    messages: { faux: 'Faux !', resultat: 'Les produits sont justes, mais pas la fraction simplifiée !' },
    // e/f à simplifier par g, leur plus grand diviseur commun.
    tirer: function (numero, alea) {
      const F = MEP.fractions, grands = [[7, 14], [11, 9], [17, 5], [19, 5], [30, 8]][numero - 6];
      if (grands) { // g donné, quotients tirés
        const k = F.jusqua(function () { return [alea.entier(1, grands[1]), alea.entier(1, grands[1])]; }, function (c) { return c[0] !== c[1] && F.pgcd(c[0], c[1]) === 1; });
        return { e: k[0] * grands[0], f: k[1] * grands[0], g: grands[0] };
      }
      const min = numero < 4 ? 2 : 3;
      const t = F.jusqua(function () { return [alea.entier(1, 49), alea.entier(1, 49)]; }, function (c) { const g = F.pgcd(c[0], c[1]); return c[0] !== c[1] && g >= min && g <= 6; });
      return { e: t[0], f: t[1], g: F.pgcd(t[0], t[1]) };
    },
    verifier: function (q, r) { return MEP.fractions.assistee.verifier(q, r); },
    fautes: function (q, r) { return MEP.fractions.assistee.fautes(q, r); },
    solution: function (q) { return MEP.fractions.assistee.solution(q); },
    explication: function (q) { return MEP.fractions.assistee.explication(q); },
    consigne: function (q, champ) { return MEP.fractions.assistee.consigne(q, champ); },
    saisie: function () { return MEP.fractions.assistee.saisie(); },
    exemples: function (q) { return MEP.fractions.assistee.exemples(q); },
    aide: function (zone) {
      const F = MEP.fractions;
      zone.append(F.p('Simplifier une fraction, c’est diviser son numérateur et son dénominateur par un même nombre, autre que 1.'),
        F.p(['Exemple : ', F.fr(39, 65), ' = ', MEP.fraction('? × 13', '? × 13')]),
        F.liste(['On cherche 39 = ? × 13. C’est 3, car 3 × 13 = 39.', 'On cherche 65 = ? × 13. C’est 5, car 5 × 13 = 65.', [F.fr(39, 65), ' = ', F.produits(3, 13, 5, 13), ' = ', F.fr(3, 5)]]));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
