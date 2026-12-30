/*
 * 4N3s5ex7.js — « Puissances de 10 »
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
    id: '4N3s5ex7',
    titre: 'Puissances de 10',
    questions: 10,
    essais: 2,
    toujoursExpliquer: true, // comme dans l'original, la solution suit aussi une réponse juste
    modules: ['champs', 'nombres', 'formules', 'expressions', 'exercices/communs/4N3s4regles'],
    remarques: { vide: 'Il faut compléter les deux cases !', incomplet: 'Réponse incomplète !', decimale: 'Donne aussi l’écriture décimale !', ecriture: 'Ce nombre est mal écrit !', zeros: 'Supprime les zéros inutiles !' },
    messages: { e1: 'Une erreur !', e2: 'Deux erreurs !' },
    tirer: function (numero, alea) {
      const R = MEP.reglesPuissances, e = function (a, b) { return alea.entier(a, b); }, s = function (a, b) { return R.signe(alea, a, b); };
      const positif = function (x) { return x > 0; }, un = function (p) { return p.indexOf(1) >= 0; }, petit = function () { return alea.un([-1, 2]); };
      const t = [
        ['produit', function () { return [s(1, 10), s(1, 10)]; }, un],
        ['quotient', function () { return [s(1, 9), s(1, 9)]; }, un],
        ['puissance', function () { return [s(1, 9), s(1, 3)]; }, un],
        ['produit', function () { return [s(1, 10), s(1, 10), s(1, 10)]; }, function (p) { return un(p) || p.every(positif); }],
        ['produit/', function () { return [s(2, 9), s(2, 9), s(2, 9)]; }, function (p) { return p[0] + p[1] === 0 || p.every(positif); }],
        ['/produit', function () { return [s(2, 9), s(2, 9), s(2, 9)]; }, function (p) { return p[0] + p[1] === 0 || p.every(positif); }],
        ['(produit)', function () { return [s(1, 9), s(1, 9), s(1, 3)]; }, function (p) { return un(p) || p.every(positif); }],
        ['()×', function () { return [s(1, 9), petit(), s(2, 9)]; }, function (p) { return un(p) || p.every(positif); }],
        ['×()/', function () { return [s(2, 9), s(2, 9), petit(), s(2, 9)]; }, function (p) { return p[0] > 0 && p[1] > 0 && p[3] > 0; }],
        ['nombre', function () { return [e(2, 3), s(2, 9), s(2, 9)]; }, function (p) { return p.every(positif); }]
      ][numero - 1];
      return R.dix(t[0], R.tant(t[1], function (p) { return t[2](p) || Math.abs(R.calcul(t[0], '10', p).s) >= 10; }));
    },
    aide: function (zone) {
      const R = MEP.reglesPuissances;
      R.aideRegles(zone, ['produit', 'quotient', 'puissance'], ['Écriture décimale : $10^(12)$ s’écrit 1 suivi de 12 zéros. $10^(−12) = 1/(10^(12))$ s’écrit avec 12 zéros, en comptant celui qui est avant la virgule, puis 1. Exemples plus courts : 100 = $10^(2)$ et 0,01 = $10^(−2)$.', R.ZERO_UN]);
    }
  };

  // Chaque question suit son genre : voir MEP.reglesPuissances.genres.
  ['verifier', 'fautes', 'solution', 'autresJustes', 'exemples', 'consigne', 'saisie', 'explication'].forEach(function (nom) {
    exo[nom] = function (q, x) { return MEP.reglesPuissances.genres[q.genre][nom](q, x); };
  });

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
