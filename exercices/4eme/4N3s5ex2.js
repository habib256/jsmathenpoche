/*
 * 4N3s5ex2.js — « Produit de puissances relatives »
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
    id: '4N3s5ex2',
    titre: 'Produit de puissances relatives',
    questions: 5,
    essais: 1,
    toujoursExpliquer: function (q) { return !q.derniere; }, // comme l'original : la solution suit aussi une réponse juste, sauf à la dernière question
    modules: ['champs', 'nombres', 'formules', 'expressions', 'exercices/communs/4N3s4regles'],
    remarques: { vide: 'Il faut compléter la case !', ecriture: 'Écriture incorrecte !', zeros: 'Supprime les zéros inutiles !' },
    messages: { faux: 'Faux !' },
    tirer: function (numero, alea) {
      const R = MEP.reglesPuissances, n = String(alea.entier(2, 9)), s = function (k) { return R.signe(alea, 1, k); }, positif = function (x) { return x > 0; };
      if (numero === 1) return R.exposant('produit', n, R.tant(function () { return [-alea.entier(2, 9), -alea.entier(2, 9)]; }, function (p) { return p[0] === p[1]; }));
      if (numero === 2) return R.exposant('produit', R.decimale(alea), R.tant(function () { return R.contraires(alea, 9); }, function (p) { return p[0] + p[1] === 0; }));
      if (numero === 3) return R.exposant('produit', n, R.tant(function () { return [s(10), s(10), s(10)]; }, function (p) { return p[0] + p[1] === 0 || p.every(positif); }));
      if (numero === 4) return R.exposant('produit', R.negatif(alea), R.tant(function () { return [s(10), s(10)]; }, function (p) { return p[0] + p[1] === 0; }));
      return Object.assign({ derniere: true }, R.exposant('produit', '(' + R.fraction(alea).join('/') + ')', R.tant(function () { return [s(9), s(9)]; }, function (p) { return p.every(positif); })));
    },
    aide: function (zone) {
      const R = MEP.reglesPuissances;
      R.aideRegles(zone, ['produit'], ['Les exposants sont des nombres relatifs : écris leur somme, puis calcule-la. Exemple : $(1/11)^(−12)×(1/11)^(20) = (1/11)^(−12+20) = (1/11)^(8)$.', R.ZERO_UN]);
    }
  };

  // Chaque question suit son genre : voir MEP.reglesPuissances.genres.
  ['verifier', 'fautes', 'solution', 'autresJustes', 'exemples', 'consigne', 'saisie', 'explication'].forEach(function (nom) {
    exo[nom] = function (q, x) { return MEP.reglesPuissances.genres[q.genre][nom](q, x); };
  });

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
