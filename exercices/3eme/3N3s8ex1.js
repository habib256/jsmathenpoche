/*
 * 3N3s8ex1.js — « Substituer par un radical »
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
    id: '3N3s8ex1',
    titre: 'Substituer par un radical',
    questions: 10,
    essais: 2,
    modules: ['deroulement', 'champs', 'choix', 'formules', 'figures', 'nombres', 'nombres-reels', 'expressions', 'exercices/communs/3N3s7radicaux', 'exercices/communs/3N3s7equations'],
    outils: ['calculatrice-scientifique'],
    calculatrice: { avec: ['√', '²'] },
    get remarques() { return MEP.radicaux3N3s7.REMARQUES; },
    get messages() { return MEP.radicaux3N3s7.choisir(MEP.radicaux3N3s7.MESSAGES, ['faux', 'valeur_exacte']); },
    tirer: function (numero, alea) {
      const R = MEP.radicaux3N3s7;
      return R.jusqua(function () {
        const a = alea.entier(2, 10), b = alea.entier(2, 10), c = alea.entier(1, 9), n = [3, 4, 7, 8].indexOf(numero) >= 0 ? alea.entier(2, 10) : 1;
        return { numero: numero, a: a, b: numero === 3 ? 0 : numero > 4 ? -b : b, c: numero > 8 ? -c : c, u: 0, v: numero === 3 || numero % 2 === 1 ? n : -n, m: alea.entier(2, 10) };
      }, function (q) { return R.libre(q.m) && q.a * q.m + q.c !== 0; });
    },
    temps: function (q) { return [MEP.equations3N3s7.substituer(q)]; },
    aide: function (zone) {
      MEP.radicaux3N3s7.aide(zone, ['On remplace $x$ par sa valeur, avec des parenthèses si elle est négative ou écrite avec un produit.',
        'Exemple : $M = 2x²−x+4$ pour $x = −3√(11)$.', '$x² = (−3√(11))² = 9×11 = 99$, donc $M = 2×99−(−3√(11))+4 = 198+3√(11)+4 = 202+3√(11)$.',
        'Une somme comme $202+3√(11)$ ne peut pas se réduire davantage.']);
    }
  };
  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
