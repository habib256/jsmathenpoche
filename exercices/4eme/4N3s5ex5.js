/*
 * 4N3s5ex5.js — « Synthèse (une règle) »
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
    id: '4N3s5ex5',
    titre: 'Synthèse (une règle)',
    questions: 10,
    essais: 1,
    toujoursExpliquer: true, // comme dans l'original, la solution suit aussi une réponse juste
    modules: ['champs', 'nombres', 'formules', 'expressions', 'exercices/communs/4N3s4regles'],
    remarques: { vide: 'Il faut compléter la case !', ecriture: 'Écriture incorrecte !', zeros: 'Supprime les zéros inutiles !' },
    messages: { faux: 'Faux !' },
    // Les questions 5 et 6 ont, dans un ordre au hasard, une base décimale et une base négative.
    preparer: function (alea) { return { cinq: alea.un(['decimale', 'negatif']) }; },
    tirer: function (numero, alea, partie) {
      const R = MEP.reglesPuissances, e = function (a, b) { return alea.entier(a, b); }, s = function (k) { return R.signe(alea, 1, k); }, n = String(e(2, 9));
      const autres = function (min, max) { return R.tant(function () { return [e(min, max), e(min, max)]; }, function (p) { return p[0] === p[1]; }); }, positif = function (x) { return x > 0; };
      const oppose = function (p) { return p[0] + p[1] === 0; }, cinq = partie.serie.cinq;
      const t = [
        function () { return ['produit', n, R.tant(function () { return autres(2, 9); }, function (p) { return p.indexOf(Number(n)) >= 0; })]; },
        function () { return ['produit', n, R.tant(function () { return [s(10), s(10)]; }, oppose)]; },
        function () { return ['quotient', n, autres(2, 9)]; },
        function () { return ['puissance', alea.un([n, String(e(10, 99)), R.decimale(alea), R.negatif(alea)]), autres(2, 9)]; },
        function () { return ['produit', R[cinq](alea), R.tant(function () { return R.contraires(alea, 9); }, oppose)]; },
        function () { return ['produit', R[cinq === 'decimale' ? 'negatif' : 'decimale'](alea), [-e(1, 9), -e(1, 9)]]; },
        function () { return alea.un([['quotient', R.decimale(alea), autres(1, 10)], ['quotient', '(−' + R.decimale(alea) + ')', [e(10, 20), e(10, 20)]], ['quotient', n, [-e(2, 9), e(2, 9)]]]); },
        function () { return ['puissance', alea.un(['0,1', '0,25', '0,4', '0,5', '2', '5', '10', '20', '50', '100']), R.tant(function () { return [s(10), s(10)]; }, function (p) { return p.every(positif); })]; },
        function () { return ['produit', n, R.tant(function () { return [s(10), s(10), s(10)]; }, function (p) { return oppose(p) || p.every(positif); })]; },
        function () { return alea.un([['quotient', n, [e(2, 9), -e(2, 9)]], ['quotient', String(e(10, 50)), [-e(2, 9), -e(2, 9)]], ['quotient', R.negatif(alea), R.contraires(alea, 9)]]); }
      ][numero - 1]();
      return R.exposant(t[0], t[1], t[2]);
    },
    aide: function (zone) {
      const R = MEP.reglesPuissances;
      R.aideRegles(zone, ['produit', 'quotient', 'puissance'], [R.ZERO_UN]);
    }
  };

  // Chaque question suit son genre : voir MEP.reglesPuissances.genres.
  ['verifier', 'fautes', 'solution', 'autresJustes', 'exemples', 'consigne', 'saisie', 'explication'].forEach(function (nom) {
    exo[nom] = function (q, x) { return MEP.reglesPuissances.genres[q.genre][nom](q, x); };
  });

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
