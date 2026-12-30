/*
 * 4N3s6ex2.js — « Donner l’écriture décimale »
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
    id: '4N3s6ex2',
    titre: 'Donner l’écriture décimale',
    modules: ['deroulement', 'champs', 'choix', 'nombres', 'nombres-reels', 'formules', 'formules-reponses', 'exercices/communs/6N4fractions', 'exercices/communs/5N3s5sommes', 'exercices/communs/4N2s5calculs', 'exercices/communs/4N3s1puissances', 'exercices/communs/4N3s6ecritures'],
    essais: 2,
    remarques: { vide: 'Donne l’écriture décimale du calcul !', ecriture: 'Ce nombre est mal écrit !', zeros: 'Supprime les zéros inutiles !' },
    messages: { faux: 'Faux !' },
    // Les questions 6 et 7, puis 9 et 10, ont l'une l'exposant 0, l'autre l'exposant 1 (ou −1 à la question 10).
    preparer: function (alea) { return { a: alea.entier(0, 1), b: alea.entier(0, 1), signe: alea.signe() }; },
    tirer: function (numero, alea, partie) {
      const E = MEP.ecritures4N3, s = partie.serie, de = function (a, b, genre, n, signe) { return E.produit(E.chiffres(genre, alea) * (signe || 1), alea.entier(a, b), n); };
      const x = numero === 6 ? de(-2, -1, 'd', s.a) : numero === 7 ? de(-2, -1, 'd', 1 - s.a) : numero === 9 ? de(-5, -2, 'T', s.b) : numero === 10 ? de(-4, -1, 'T', s.b ? 0 : s.signe, -1) : E.decimale(numero === 5 || numero === 8 ? 'b' + numero : 'a' + numero, alea);
      const d = E.fois('1', x.n), c = E.ecrire(x.f, x.n);
      return { corps: ['Donne l’écriture décimale :', '$' + c + ' = {reponse}$'], t: { reponse: x.r }, plus: ',− ', max: 13, expl: [E.decalage(x.n), '$' + c + ' = ' + x.f + '×' + d + ' = ' + x.r + '$'] };
    },
    aide: function (zone) { MEP.ecritures4N3.aideDecimale(zone); }
  };

  // Une ou deux cases : voir MEP.puissances4N3.genres.cases.
  ['verifier', 'fautes', 'solution', 'exemples', 'consigne', 'saisie', 'explication'].forEach(function (nom) {
    exo[nom] = function () { const g = MEP.puissances4N3.genres.cases; return g[nom].apply(g, arguments); };
  });

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
