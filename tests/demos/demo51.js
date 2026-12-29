/*
 * tests/demos/demo51.js — racines carrées : a√b et a + b√c
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const montrer = function (t, place, jetons) { return MEP.montrerFormule(t, place, jetons); };
  const exo = {
    id: 'demo51',
    titre: 'Simplifier avec des racines carrées',
    questions: 8,
    essais: 2,
    modules: ['nombres-reels'],
    remarques: { vide: 'Il faut donner une réponse !', ecriture: 'Ton calcul est mal écrit !', zeros: 'Supprime les zéros inutiles !', non_simplifie: 'C’est juste, mais simplifie encore !' },
    messages: { faux: 'Faux !', signe: 'Attention au signe !', valeur_exacte: 'Donne la valeur exacte, avec une racine carrée !' },
    tirer: function (numero, alea) {
      const c = alea.un([2, 3, 5, 6, 7]), a = alea.entier(2, 9), b = alea.entier(2, 6), s = alea.signe() < 0 ? '−' : '+';
      return numero < 5 ? { calcul: '√' + a * a * c } : { calcul: '(' + a + s + '√' + c + ')×' + b, a: a, c: c };
    },
    verifier: function (q, r) { return MEP.comparerReels(r, q.calcul, { forme: 'simplifiee' }); },
    solution: function (q) { return MEP.reel(q.calcul).texte(); },
    explication: function (q) { return [MEP.formule(q.calcul + ' = ' + MEP.reel(q.calcul).texte()), '.']; },
    consigne: function (q) { return ['Écris le plus simplement possible : ', MEP.formule(q.calcul + ' = {reponse}', arguments[1])]; },
    saisie: { type: 'champs', touches: function () { return MEP.touchesReel(',√+−'); }, max: 10, curseur: true, montrer: montrer },
    exemples: function (q) {
      const v = MEP.reel(q.calcul), t = v.texte();
      return [[MEP.saisi(v.arrondi(2)), 'valeur_exacte'], [v.oppose().texte(), 'signe'], [t + '+', 'ecriture'], [t + ',0', 'zeros'], [q.a ? t + '+√2−√2' : q.calcul, 'non_simplifie'], [t + '√', 'ecriture']];
    },
    autresJustes: function (q) { return q.a ? [MEP.reel(q.calcul).texte().replace(/^(\d+)([+−])(.*)$/, function (m, a, s, b) { return (s === '−' ? s : '') + b + '+' + a; })] : []; },
    aide: function (zone) { zone.append(MEP.html('p', {}, ['Cherche le plus grand carré qui divise le nombre. Exemple : ', MEP.formule('√200 = √(100×2) = 10√2'), '.'])); }
  };
  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
