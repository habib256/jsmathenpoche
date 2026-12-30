/*
 * 4N3s5ex1.js — « Produit de puissances »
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
    id: '4N3s5ex1',
    titre: 'Produit de puissances',
    questions: 5,
    essais: 1,
    toujoursExpliquer: function (q) { return !q.derniere; }, // comme l'original : la solution suit aussi une réponse juste, sauf à la dernière question
    modules: ['champs', 'nombres', 'formules', 'expressions', 'exercices/communs/4N3s4regles'],
    remarques: { vide: 'Il faut compléter la case !', ecriture: 'Écriture incorrecte !', zeros: 'Supprime les zéros inutiles !' },
    messages: { faux: 'Faux !' },
    tirer: function (numero, alea) {
      const R = MEP.reglesPuissances, e = function (a, b) { return alea.entier(a, b); }, n = e(2, 9);
      if (numero === 1) return R.exposant('produit', String(n), R.tant(function () { return [e(2, 9), e(2, 9)]; }, function (p) { return p[0] === p[1] || p.indexOf(n) >= 0; }));
      if (numero === 2) return R.exposant('produit', String(n), alea.melange([0, e(10, 50)]));
      if (numero === 3) return R.exposant('produit', String(n), [e(1, 10), e(2, 10), e(2, 9)]);
      if (numero === 4) return R.exposant('produit', R.negatif(alea), [e(1, 10), e(2, 10)]);
      return Object.assign({ derniere: true }, R.exposant('produit', '(' + R.fraction(alea).join('/') + ')', [e(2, 9), e(2, 9)]));
    },
    aide: function (zone) {
      const R = MEP.reglesPuissances;
      R.aideRegles(zone, ['produit'], ['La règle marche pour tous les nombres différents de 0 : entiers, négatifs, fractions. Exemple : $(1/11)^(12)×(1/11)^(20) = (1/11)^(32)$.', R.ZERO_UN]);
    }
  };

  // Chaque question suit son genre : voir MEP.reglesPuissances.genres.
  ['verifier', 'fautes', 'solution', 'autresJustes', 'exemples', 'consigne', 'saisie', 'explication'].forEach(function (nom) {
    exo[nom] = function (q, x) { return MEP.reglesPuissances.genres[q.genre][nom](q, x); };
  });

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
