/*
 * 4N3s5ex8.js — « Retrouver le bon exposant »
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
    id: '4N3s5ex8',
    titre: 'Retrouver le bon exposant',
    questions: 5,
    essais: 2,
    toujoursExpliquer: true, // comme dans l'original, la solution suit aussi une réponse juste
    modules: ['champs', 'nombres', 'formules', 'expressions', 'exercices/communs/4N3s4regles'],
    remarques: { vide: 'Il faut compléter la case !', ecriture: 'Écriture incorrecte !', zeros: 'Supprime les zéros inutiles !' },
    messages: { faux: 'Faux !' },
    tirer: function (numero, alea) {
      const R = MEP.reglesPuissances, s = function (a, b) { return R.signe(alea, a, b); };
      const positif = function (x) { return x > 0; }, un = function (p) { return p.indexOf(1) >= 0; }, borne = function (p) { return p[0] + p[1] === 0 || p.every(positif); };
      const t = [
        ['produit', function () { return [s(1, 10), s(1, 10)]; }, un, [0, 1], 10],
        ['quotient', function () { return [s(1, 9), s(1, 9)]; }, un, [0, 1], 10],
        ['puissance', function () { return [s(1, 9), s(1, 3)]; }, un, [0, 1], 9],
        ['produit/', function () { return [s(2, 9), s(2, 9), s(2, 9)]; }, borne, [0, 1], 9],
        ['/produit', function () { return [s(2, 9), s(2, 9), s(2, 9)]; }, borne, [1, 2], 0]
      ][numero - 1], n = numero === 5 ? '10' : String(alea.entier(2, t[4]));
      return R.manquant(t[0], n, R.tant(t[1], function (p) { return t[2](p) || Math.abs(R.calcul(t[0], n, p).s) >= 10; }), alea.un(t[3]));
    },
    aide: function (zone) {
      const R = MEP.reglesPuissances;
      R.aideRegles(zone, ['produit', 'quotient', 'puissance'], ['Ici, on connaît le résultat et on cherche un exposant du calcul. Écris l’égalité des exposants, puis trouve le nombre qui manque.', 'Exemple : $11^(…)×11^(14) = 11^(−20)$. On cherche le nombre qui, ajouté à 14, donne −20 : c’est −20 − 14 = −34.']);
    }
  };

  // Chaque question suit son genre : voir MEP.reglesPuissances.genres.
  ['verifier', 'fautes', 'solution', 'autresJustes', 'exemples', 'consigne', 'saisie', 'explication'].forEach(function (nom) {
    exo[nom] = function (q, x) { return MEP.reglesPuissances.genres[q.genre][nom](q, x); };
  });

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
