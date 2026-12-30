/*
 * 4N3s6ex1.js — « Donner l’écriture décimale (assisté) »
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
    id: '4N3s6ex1',
    titre: 'Donner l’écriture décimale (assisté)',
    modules: ['deroulement', 'champs', 'choix', 'nombres', 'nombres-reels', 'formules', 'formules-reponses', 'exercices/communs/6N4fractions', 'exercices/communs/5N3s5sommes', 'exercices/communs/4N2s5calculs', 'exercices/communs/4N3s1puissances', 'exercices/communs/4N3s6ecritures'],
    essais: 2,
    remarques: { vide: 'Il faut compléter les deux cases !', incomplet: function (q, r) { return r.r1 ? 'Donne aussi l’écriture décimale du calcul !' : 'Réponse incomplète !'; }, ecriture: 'Ce nombre est mal écrit !', zeros: 'Supprime les zéros inutiles !' },
    messages: { e1: 'Une erreur !', e2: 'Deux erreurs !' },
    tirer: function (numero, alea) {
      const E = MEP.ecritures4N3, x = E.decimale(numero === 6 ? 'a2' : 'a' + numero, alea), d = E.fois('1', x.n);
      return { corps: ['Écris la puissance de 10 en écriture décimale, puis donne l’écriture décimale du résultat :', '$' + E.ecrire(x.f, x.n) + ' = ' + x.f + '×{r1} = {r2}$'], t: { r1: d, r2: x.r }, plus: ',− ', max: 13,
        expl: ['$' + E.dix(x.n) + ' = ' + d + '$', E.decalage(x.n), '$' + E.ecrire(x.f, x.n) + ' = ' + x.f + '×' + d + ' = ' + x.r + '$'] };
    },
    aide: function (zone) { MEP.ecritures4N3.aideDecimale(zone); }
  };

  // Une ou deux cases : voir MEP.puissances4N3.genres.cases.
  ['verifier', 'fautes', 'solution', 'exemples', 'consigne', 'saisie', 'explication'].forEach(function (nom) {
    exo[nom] = function () { const g = MEP.puissances4N3.genres.cases; return g[nom].apply(g, arguments); };
  });

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
