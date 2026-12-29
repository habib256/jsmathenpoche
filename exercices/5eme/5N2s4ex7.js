/*
 * 5N2s4ex7.js — « Simplifier la multiplication (bis) »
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
    id: '5N2s4ex7',
    titre: 'Simplifier la multiplication (bis)',
    essais: 2,
    modules: ['zones', 'champs', 'nombres', 'exercices/communs/6N4fractions', 'exercices/communs/5N2fractions', 'exercices/communs/5N2simplifier'],
    styles: ['exercices/communs/5N2fractions'],
    gratuites: { non_simplifie: 2 },
    remarques: { vide: 'Il faut écrire une réponse !', sansNum: 'Ta réponse est incomplète !', sansDen: 'Ta réponse est incomplète !', zeros: 'Supprime les zéros inutiles !', non_simplifie: function (q, r, reste) { return MEP.simplif5.LIMITE.remarque(reste); } },
    messages: { zero: 'Faux ! Il est interdit de diviser par 0 !', non_simplifie: 'La fraction n’est pas simplifiée au maximum !' },
    // Une seule simplification croisée ; questions 1 à 5 : par l'un des deux nombres, ensuite par un diviseur plus petit que les deux.
    tirer: function (numero, alea) {
      const F = MEP.fractions;
      const N = function () { return alea.entier(2, 30); };
      const t = F.jusqua(function () { return [N(), N(), N(), N()]; }, function (c) {
        const e = c[0], f = c[1], g = c[2], h = c[3], p = F.pgcd(e, h), k = F.pgcd(g, f), entier = p === e || p === h || k === g || k === f;
        return e !== h && f !== g && F.pgcd(e, f) === 1 && F.pgcd(g, h) === 1 && (p === 1) !== (k === 1) && entier === (numero < 6) && f * h !== p * k
          && e * g <= 100 * p * k && f * h <= 100 * p * k;
      });
      return { lettre: MEP.fractions5.lettre(alea), l: [[t[0], t[1]], [t[2], t[3]]] };
    },
    verifier: function (q, r) { return MEP.simplif5.effectuer.verifier(q, r); },
    fautes: function (q, r) { return MEP.simplif5.effectuer.fautes(q, r); },
    solution: function (q) { return MEP.simplif5.effectuer.solution(q); },
    explication: function (q) { return MEP.simplif5.effectuer.explication(q); },
    consigne: function (q, champ) { return MEP.simplif5.effectuer.consigne(q, champ); },
    saisie: function (q) { return MEP.simplif5.effectuer.saisie(q); },
    exemples: function (q) { return MEP.simplif5.effectuer.exemples(q); },
    aide: function (zone) {
      const F = MEP.fractions, S = MEP.simplif5;
      zone.append(F.p('Avant de multiplier, cherche un numérateur et un dénominateur qui sont dans une même table de multiplication.'),
        F.p('Exemple : 10 et 15 sont divisibles par 5. On les barre et on écrit ce qui reste : 10 ÷ 5 = 2 et 15 ÷ 5 = 3.'),
        MEP.html('p', {}, [S.montrer([[10, 7], [4, 15]])]), F.p([F.ensemble([F.produits(2, 4, 7, 3), ' = ', F.fr(8, 21)])]));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
