/*
 * 3N3s3ex1.js — « Calcul mental »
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
    id: '3N3s3ex1',
    titre: 'Calcul mental',
    modules: ['nombres', 'nombres-reels', 'formules', 'champs', 'choix', 'deroulement', 'exercices/communs/3N3s1racines'],
    remarques: { vide: 'Il faut donner une réponse !', ecriture: 'Ce nombre est mal écrit !', zeros: 'Supprime les zéros inutiles !' },
    messages: { faux: 'Faux !', signe: 'Faux ! Vérifie le signe !' },
    tirer: function (numero, alea) {
      const e = alea.entier, facteur = numero === 5 || numero > 7; // a multiplie la racine : il vaut au moins 2
      return { rang: numero, a: facteur ? e(2, 11) : e(1, 10), b: e(2, 15), c: e(2, 10) };
    },
    decrire: function (q) {
      const a = q.a, b = q.b, c = q.c, r = '√(' + b * b + ')', n = MEP.racines3N3.n;
      // [énoncé, calcul sans radical, calcul intermédiaire, résultat]
      const t = { 1: [a + '+' + r, a + '+' + b, '', a + b], 2: [a + '−' + r, a + '−' + b, '', a - b], 3: [r + '+' + a, b + '+' + a, '', a + b], 4: [r + '−' + a, b + '−' + a, '', b - a], 5: [a + r, a + '×' + b, '', a * b],
        6: [a + '+' + c + r, a + '+' + c + '×' + b, a + '+' + c * b, a + c * b], 7: [a + '−' + c + r, a + '−' + c + '×' + b, a + '−' + c * b, a - c * b],
        8: [a + r + '+' + c, a + '×' + b + '+' + c, a * b + '+' + c, a * b + c] }[q.rang] || [a + r + '−' + c, a + '×' + b + '−' + c, a * b + '−' + c, a * b - c];
      return {
        enonce: ['Détermine mentalement la valeur exacte du nombre suivant :', '$' + t[0] + ' = {x}$'],
        att: { x: { v: t[3], signe: true, max: 5, e: 'Résultat' } },
        special: function (x) { return t[3] && x.x === n(-t[3]) ? 'signe' : ''; }, exemples: t[3] ? [[{ x: n(-t[3]) }, 'signe']] : [],
        cor: ['$' + r + ' = ' + b + '$ donc $' + t[0] + ' = ' + t[1] + (t[2] ? ' = ' + t[2] : '') + ' = ' + n(t[3]) + '$.']
      };
    },
    aide: function (zone) {
      MEP.racines3N3.aide(zone, ['Commence par calculer la racine carrée : cherche le nombre positif dont le carré est le nombre écrit sous le radical.', 'Un nombre écrit juste devant un radical le multiplie. La multiplication se fait avant l’addition et la soustraction.', 'Exemple : $30−2√(400) = 30−2×20 = 30−40 = −10$.']);
    }
  };
  // consigne, saisie, verifier, solution… viennent de decrire(q) : voir exercices/communs/3N3s1racines.js.
  ['consigne', 'saisie', 'verifier', 'fautes', 'solution', 'explication', 'autresJustes', 'exemples'].forEach(function (nom) {
    exo[nom] = function (q) { return MEP.racines3N3.temps(exo.decrire(q))[nom].apply(null, arguments); };
  });

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
