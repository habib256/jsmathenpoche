/*
 * 4N3s5ex6.js — « Synthèse (plusieurs règles) »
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
    id: '4N3s5ex6',
    titre: 'Synthèse (plusieurs règles)',
    questions: 10,
    essais: 2,
    toujoursExpliquer: true, // comme dans l'original, la solution suit aussi une réponse juste
    modules: ['champs', 'nombres', 'formules', 'expressions', 'exercices/communs/4N3s4regles'],
    remarques: { vide: 'Il faut compléter la case !', ecriture: 'Écriture incorrecte !', zeros: 'Supprime les zéros inutiles !' },
    messages: { faux: 'Faux !' },
    tirer: function (numero, alea) {
      const R = MEP.reglesPuissances, e = function (a, b) { return alea.entier(a, b); }, s = function (a, b) { return R.signe(alea, a, b); }, n = String(e(2, 9));
      const positif = function (x) { return x > 0; }, oppose = function (p) { return p[0] + p[1] === 0; }, un = function (p) { return p.indexOf(1) >= 0; };
      const t = [
        ['produit/', function () { return [e(2, 9), e(2, 9), e(2, 9)]; }, function (p) { return p[0] === p[2] || p[1] === p[2]; }],
        ['/produit', function () { const x = alea.signe(); return [-e(1, 9), x * e(2, 9), -x * e(2, 9)]; }, function (p) { return p[0] === p[1] || p[0] === p[2] || p[1] + p[2] === 0; }],
        ['(produit)', function () { return R.contraires(alea, 9).concat(e(2, 4)); }, oppose],
        ['()×', function () { return R.contraires(alea, 9).concat(e(2, 9)); }, function (p) { return oppose(p) || un(p); }],
        ['()×()', function () { return R.contraires(alea, 9).concat(s(2, 9), s(2, 9)); }, oppose],
        ['produit/', function () { return [s(2, 9), s(2, 9), s(2, 9)]; }, function (p) { return oppose(p) || p[1] > 0 && p[2] > 0; }],
        ['(produit)', function () { return [s(1, 9), s(1, 9), s(1, 3)]; }, function (p) { return p.every(positif) || un(p); }],
        ['()×()', function () { return [s(1, 9), s(1, 3), s(1, 9), s(1, 3)]; }, function (p) { return p.slice(0, 3).every(positif) || un(p); }],
        ['×()/', function () { return [s(2, 9), s(2, 9), e(2, 3), s(2, 9)]; }, function (p) { return p[0] + p[1] * p[2] === 0 || p.every(positif); }],
        ['nombre', function () { return [2, s(2, 9), s(2, 9)]; }, function (p) { return p.every(positif); }]
      ][numero - 1];
      return R.exposant(t[0], n, R.tant(t[1], t[2]));
    },
    aide: function (zone) {
      const R = MEP.reglesPuissances;
      R.aideRegles(zone, ['produit', 'quotient', 'puissance'], ['Quand il y a plusieurs calculs : commence par les puissances de puissances et les parenthèses, puis réduis le numérateur et le dénominateur, et termine par le quotient.', 'Un nombre peut cacher une puissance : 121 = 11 × 11, donc $121 = 11^(2)$.', R.ZERO_UN]);
    }
  };

  // Chaque question suit son genre : voir MEP.reglesPuissances.genres.
  ['verifier', 'fautes', 'solution', 'autresJustes', 'exemples', 'consigne', 'saisie', 'explication'].forEach(function (nom) {
    exo[nom] = function (q, x) { return MEP.reglesPuissances.genres[q.genre][nom](q, x); };
  });

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
