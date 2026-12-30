/*
 * 4N3s5ex4.js — « Puissance de puissances »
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
    id: '4N3s5ex4',
    titre: 'Puissance de puissances',
    questions: 10,
    essais: 2,
    toujoursExpliquer: function (q) { return !q.derniere; }, // comme l'original : la solution suit aussi une réponse juste, sauf à la dernière question
    modules: ['champs', 'nombres', 'formules', 'expressions', 'exercices/communs/4N3s4regles'],
    remarques: { vide: 'Il faut compléter la case !', ecriture: 'Écriture incorrecte !', zeros: 'Supprime les zéros inutiles !' },
    messages: { faux: 'Faux !' },
    tirer: function (numero, alea) {
      const R = MEP.reglesPuissances, e = function (a, b) { return alea.entier(a, b); }, s = function (k) { return R.signe(alea, 1, k); }, n = String(e(2, 9));
      const autres = function (f) { return R.tant(f, function (p) { return Math.abs(p[0]) === Math.abs(p[1]); }); }, positif = function (x) { return x > 0; };
      const t = [
        function () { return [n, autres(function () { return [e(2, 9), e(2, 9)]; })]; },
        function () { return [R.decimale(alea), autres(function () { return [e(2, 9), e(2, 9)]; })]; },
        function () { return [String(e(10, 99)), [e(2, 4), e(7, 16)]]; },
        function () { return [R.negatif(alea), [e(2, 4), e(5, 15)]]; },
        function () { return [n, alea.melange([0, e(10, 90)])]; },
        function () { return [n, R.tant(function () { return [e(2, 9), e(2, 9)]; }, function (p) { return p[0] === p[1]; }).map(function (x, i) { return i ? x : -x; })]; },
        function () { return [alea.un(['0,1', '0,2', '0,5', '2', '5', '10', '20', '100']), autres(function () { return [e(1, 9), -e(1, 9)]; })]; },
        function () { return [alea.un(['0,1', '0,25', '0,4', '0,5', '2', '5', '10', '20', '50', '100']), [-e(1, 9), -e(1, 9)]]; },
        function () { return [alea.un(['0,1', '0,25', '0,5', '2', '5', '10', '20']), R.tant(function () { return [s(10), s(10)]; }, function (p) { return p.every(positif); })]; },
        function () { return [String(e(2, 10)), R.tant(function () { return [s(7), s(7), s(7)]; }, function (p) { return p.every(positif) || p.indexOf(1) >= 0 || Math.abs(p[0] * p[1] * p[2]) >= 70; })]; }
      ][numero - 1]();
      return Object.assign({ derniere: numero === 10 }, R.exposant('puissance', t[0], t[1]));
    },
    aide: function (zone) {
      const R = MEP.reglesPuissances;
      R.aideRegles(zone, ['puissance'], ['S’il y a trois exposants, on les multiplie tous les trois. Exemple : $((11^(4))^(−2))^(3) = 11^(4×(−2)×3) = 11^(−24)$.', 'Rappel : le produit de deux nombres de signes contraires est négatif ; le produit de deux nombres négatifs est positif.', R.ZERO_UN]);
    }
  };

  // Chaque question suit son genre : voir MEP.reglesPuissances.genres.
  ['verifier', 'fautes', 'solution', 'autresJustes', 'exemples', 'consigne', 'saisie', 'explication'].forEach(function (nom) {
    exo[nom] = function (q, x) { return MEP.reglesPuissances.genres[q.genre][nom](q, x); };
  });

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
