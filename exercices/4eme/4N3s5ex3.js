/*
 * 4N3s5ex3.js — « Quotient de puissances »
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
    id: '4N3s5ex3',
    titre: 'Quotient de puissances',
    questions: 10,
    essais: 2,
    toujoursExpliquer: true, // comme dans l'original, la solution suit aussi une réponse juste
    modules: ['champs', 'nombres', 'formules', 'expressions', 'exercices/communs/4N3s4regles'],
    remarques: { vide: 'Il faut compléter la case !', ecriture: 'Écriture incorrecte !', zeros: 'Supprime les zéros inutiles !' },
    messages: { faux: 'Faux !' },
    tirer: function (numero, alea) {
      const R = MEP.reglesPuissances, e = function (a, b) { return alea.entier(a, b); }, n = String(e(2, 9));
      const range = function (a, b, c, d, sens) { return R.tant(function () { return [e(a, b), e(c, d)]; }, function (p) { return (p[0] - p[1]) * sens <= 0; }); };
      const t = [
        function () { return [n, range(2, 9, 2, 9, 1)]; },
        function () { return [n, range(10, 30, 10, 30, 1)]; },
        function () { return [n, range(1, 9, 2, 9, -1)]; },
        function () { return [R.negatif(alea), range(1, 10, 1, 10, -1)]; },
        function () { return [R.decimale(alea), range(1, 10, 1, 10, -1)]; },
        function () { return ['(−' + R.decimale(alea) + ')', [e(10, 20), e(10, 20)]]; },
        function () { return [n, [-e(2, 9), e(2, 9)]]; },
        function () { return [n, [e(2, 9), -e(2, 9)]]; },
        function () { return [String(e(10, 50)), [-e(2, 9), -e(2, 9)]]; },
        function () { return [R.negatif(alea), R.contraires(alea, 9)]; }
      ][numero - 1]();
      return R.exposant('quotient', t[0], t[1]);
    },
    aide: function (zone) {
      const R = MEP.reglesPuissances;
      R.aideRegles(zone, ['quotient'], ['Attention à l’ordre : exposant du numérateur moins exposant du dénominateur. Soustraire un nombre relatif, c’est ajouter son opposé.', R.ZERO_UN]);
    }
  };

  // Chaque question suit son genre : voir MEP.reglesPuissances.genres.
  ['verifier', 'fautes', 'solution', 'autresJustes', 'exemples', 'consigne', 'saisie', 'explication'].forEach(function (nom) {
    exo[nom] = function (q, x) { return MEP.reglesPuissances.genres[q.genre][nom](q, x); };
  });

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
