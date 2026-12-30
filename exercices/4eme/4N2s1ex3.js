/*
 * 4N2s1ex3.js — « Simplification de fractions (bis) »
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
    id: '4N2s1ex3',
    titre: 'Simplification de fractions (bis)',
    essais: 2,
    modules: ['champs', 'nombres', 'exercices/communs/6N4fractions', 'exercices/communs/5N2fractions', 'exercices/communs/5N2simplifier'],
    outils: ['calculatrice', 'brouillon'],
    remarques: { vide: 'Il faut écrire une réponse !', sansNum: 'Ta réponse est incomplète !', sansDen: 'Ta réponse est incomplète !', zeros: 'Supprime les zéros inutiles !' },
    messages: { faux: 'Faux !', zero: 'Faux ! Il est interdit de diviser par 0 !', non_simplifie: 'La fraction n’est pas simplifiée au maximum !' },
    // Le plus grand diviseur commun p n'est pas premier ; questions 5 et 10 : le numérateur simplifié est 1.
    tirer: function (numero, alea) {
      const R = alea.entier, F = MEP.fractions, t = F.jusqua(function () { return [numero % 5 ? R(2, 51) : 1, R(2, 51), R(2, 51)]; }, function (c) {
        return c[0] * c[2] < 150 && c[1] * c[2] < 150 && F.pgcd(c[0], c[1]) === 1 && F.diviseurs(c[2]).length > 2;
      });
      return { e: t[0], f: t[1], p: t[2] };
    },
    depart: function (q) { return [q.e * q.p, q.f * q.p]; },
    verifier: function (q, r) { return MEP.simplif5.verifier(r, exo.depart(q)); },
    fautes: function (q, r) { return exo.verifier(q, r) === 'non_simplifie' ? ['num', 'den'] : MEP.simplif5.fautes(r, exo.depart(q)); },
    solution: function (q) { return { num: String(q.e), den: String(q.f) }; },
    explication: function (q) { const F = MEP.fractions; return ['On peut diviser en haut et en bas par ' + q.p + ' : ', F.ensemble([F.fr(q.e * q.p, q.f * q.p), ' = ', F.produits(q.p, q.e, q.p, q.f), ' = ', F.fr(q.e, q.f)]), '. On peut aussi simplifier en plusieurs fois.']; },
    consigne: function (q, champ) { const F = MEP.fractions; return [F.p('Simplifie le plus possible cette fraction. Tu peux utiliser le brouillon.'), F.p([F.fr(q.e * q.p, q.f * q.p), ' = ', MEP.fraction(champ('num'), champ('den'))])]; },
    saisie: function () { return MEP.simplif5.saisie(); },
    exemples: function (q) { return MEP.simplif5.exemples(exo.depart(q)); },
    aide: function (zone) {
      const F = MEP.fractions;
      zone.append(F.p('On cherche un nombre entier, différent de 1, qui divise le numérateur et le dénominateur. On utilise les tables de multiplication ou les critères de divisibilité :'),
        F.liste(['par 2 : le nombre se termine par 0, 2, 4, 6 ou 8 ;', 'par 5 : il se termine par 0 ou 5 ; par 10 : il se termine par 0 ;', 'par 3 : la somme de ses chiffres est un multiple de 3 ;', 'par 9 : la somme de ses chiffres est un multiple de 9.']),
        F.p(['On recommence jusqu’à ce que l’on ne puisse plus simplifier. Exemple : ', F.ensemble([F.fr(210, 330), ' = ', F.produits(10, 21, 10, 33), ' = ', F.fr(21, 33)]), ', puis ', F.ensemble([F.fr(21, 33), ' = ', F.produits(3, 7, 3, 11), ' = ', F.fr(7, 11)]), '.']));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
