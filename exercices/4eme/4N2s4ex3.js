/*
 * 4N2s4ex3.js — « Simplifications (sans signe) »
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
    id: '4N2s4ex3',
    titre: 'Simplifications (sans signe)',
    essais: 2,
    modules: ['zones', 'deroulement', 'formules', 'nombres-reels', 'champs', 'exercices/communs/6N4fractions', 'exercices/communs/5N2fractions', 'exercices/communs/5N2simplifier', 'exercices/communs/4N2s3sommes', 'exercices/communs/4N2s4produits'],
    styles: ['exercices/communs/5N2fractions'],
    gratuites: { non_simplifie: 2 },
    remarques: { vide: 'Il faut écrire une réponse !', sansNum: 'Ta réponse est incomplète !', sansDen: 'Ta réponse est incomplète !', zeros: 'Supprime les zéros inutiles !', non_simplifie: function (q, r, reste) { return MEP.simplif5.LIMITE.remarque(reste); } },
    messages: { zero: 'Faux ! Il est interdit de diviser par 0 !', non_simplifie: 'La fraction n’est pas simplifiée au maximum !' },
    // Une simplification aux questions 1 à 6, deux ensuite.
    tirer: function (numero, alea) { return { lettre: MEP.sommes4N2.nom(alea), l: MEP.produits4N2.deux(alea, MEP.produits4N2.genre(numero)) }; },
    verifier: function (q, r) { return MEP.simplif5.effectuer.verifier(q, r); },
    fautes: function (q, r) { return MEP.simplif5.effectuer.fautes(q, r); },
    solution: function (q) { return MEP.simplif5.effectuer.solution(q); },
    explication: function (q) { return MEP.simplif5.effectuer.explication(q); },
    consigne: function (q, champ) { return MEP.simplif5.effectuer.consigne(q, champ); },
    saisie: function (q) { return MEP.simplif5.effectuer.saisie(q); },
    exemples: function (q) { return MEP.simplif5.effectuer.exemples(q); },
    aide: function (zone) {
      const P = MEP.produits4N2, S = MEP.sommes4N2;
      zone.append(S.p('Pour multiplier deux fractions, on multiplie les numérateurs entre eux et les dénominateurs entre eux. Il est préférable de simplifier avant de multiplier.'),
        S.p('Exemple : 9 et 27 se divisent par 9 ; 10 et 25 se divisent par 5. On les barre et on écrit ce qui reste.'), MEP.html('p', {}, MEP.simplif5.montrer([[9, 25], [10, 27]])), S.p(MEP.formule('(1×2)/(5×3) = 2/15')),
        S.p(['On peut aussi décomposer : ', MEP.formule('(9×5×2)/(5×5×3×9) = 2/15'), '.']), S.p('Quand on barre un nombre en entier, il reste 1.'));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
