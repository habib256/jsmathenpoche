/*
 * 5N2s6ex4.js — « Simplifications de produits »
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
    id: '5N2s6ex4',
    titre: 'Simplifications de produits',
    essais: 2,
    modules: ['zones', 'champs', 'nombres', 'exercices/communs/6N4fractions', 'exercices/communs/5N2fractions', 'exercices/communs/5N2simplifier'],
    styles: ['exercices/communs/5N2fractions'],
    gratuites: { non_simplifie: 2 },
    remarques: { vide: 'Il faut écrire une réponse !', sansNum: 'Ta réponse est incomplète !', sansDen: 'Ta réponse est incomplète !', zeros: 'Supprime les zéros inutiles !', non_simplifie: function (q, r, reste) { return MEP.simplif5.LIMITE.remarque(reste); } },
    messages: { zero: 'Faux ! Il est interdit de diviser par 0 !', non_simplifie: 'La fraction n’est pas simplifiée au maximum !' },
    // Questions 1 à 4 : deux fractions, deux simplifications ; 5 : résultat 1/n ; 6 à 10 : trois fractions, trois simplifications.
    tirer: function (numero, alea) {
      const F = MEP.fractions, un = function (a, b) { return F.pgcd(a, b) === 1; };
      const N = function () { return alea.entier(2, 30); };
      let t;
      if (numero < 6) t = F.jusqua(function () { return [N(), N(), N(), N()]; }, function (c) {
        const e = c[0], f = c[1], g = c[2], h = c[3], p = F.pgcd(e, h), k = F.pgcd(g, f), cinq = p === e && k === g;
        return e !== h && f !== g && un(e, f) && un(g, h) && p > 1 && k > 1 && e * g <= 100 * p * k && f * h <= 100 * p * k && (numero === 5 ? cinq : f * h !== p * k && !cinq);
      });
      else t = F.jusqua(function () { return [2 * alea.entier(1, 16), 5 + 10 * alea.entier(0, 5), 5 + 10 * alea.entier(0, 5), 3 + 6 * alea.entier(0, 5), 3 + 6 * alea.entier(0, 5), 2 * alea.entier(1, 16)]; }, function (c) {
        const e = c[0], f = c[1], g = c[2], h = c[3], m = c[4], n = c[5], p = F.pgcd(e, n) * F.pgcd(g, f) * F.pgcd(m, h);
        return f !== g && e !== n && m !== h && un(e, f) && un(g, h) && un(m, n) && un(e, h) && un(g, n) && un(m, f) && e * g * m <= 150 * p && f * h * n <= 150 * p && f * h * n !== p;
      });
      const l = [[t[0], t[1]], [t[2], t[3]]];
      return { lettre: MEP.fractions5.lettre(alea), l: numero < 6 ? l : l.concat([[t[4], t[5]]]) };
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
      zone.append(F.p('Avant de multiplier, cherche les numérateurs et les dénominateurs qui sont dans une même table de multiplication. Barre-les et écris ce qui reste.'),
        F.p('Exemple : 9 et 15 sont divisibles par 3 ; 14 et 35 sont divisibles par 7.'),
        MEP.html('p', {}, [S.montrer([[9, 35], [14, 15]])]), F.p([F.ensemble([F.produits(3, 2, 5, 5), ' = ', F.fr(6, 25)])]),
        F.p('Attention : vérifie toujours qu’on ne peut plus simplifier. Si un nombre est entièrement simplifié, il reste 1.'));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
