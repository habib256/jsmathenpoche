/*
 * 3N3s3ex2.js — « Calculs liés à la définition »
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
    id: '3N3s3ex2',
    titre: 'Calculs liés à la définition',
    modules: ['nombres', 'nombres-reels', 'formules', 'champs', 'choix', 'deroulement', 'exercices/communs/3N3s1racines'],
    remarques: { vide: 'Il faut donner une réponse !', incomplet: 'Il faut compléter toutes les réponses !', ecriture: 'Ce nombre est mal écrit !', zeros: 'Supprime les zéros inutiles !' },
    messages: { faux: 'Faux !' },
    tirer: function (numero, alea) { return { genre: numero % 5, a: alea.entier(10, 39), ordre: alea.melange(['sens', 'non']) }; },
    decrire: function (q) {
      const a = q.a, k = q.genre, e = { 1: '√(' + a + '²)', 2: '−√(' + a + '²)', 3: '−(√(' + a + '))²', 4: '√(−' + a + '²)', 0: '√((−' + a + ')²)' }[k], v = k === 2 || k === 3 || k === 4 ? '−' + a : String(a);
      return {
        enonce: ['Choisis la bonne proposition :'],
        cas: { bon: k === 4 ? 'non' : 'sens', ordre: q.ordre, options: {
          sens: { t: 'Le nombre $' + e + '$ existe.', phrase: '$' + e + ' = {x}$', att: { x: { v: v, signe: true, max: 5, e: 'Valeur' } } },
          non: { t: 'L’écriture $' + e + '$ n’a pas de sens.' } } },
        exemples: k === 4 ? [] : [[{ x: v[0] === '−' ? v.slice(1) : '−' + v }, 'faux']],
        cor: { 1: [a + ' est positif, donc $' + e + ' = ' + a + '$.'], 2: [a + ' est positif, donc $√(' + a + '²) = ' + a + '$ et $' + e + ' = −' + a + '$.'], 3: [a + ' est positif, donc $(√(' + a + '))² = ' + a + '$ et $' + e + ' = −' + a + '$.'],
          4: ['Un nombre négatif n’a pas de racine carrée ! Or $−' + a + '² = −' + a * a + '$.'], 0: ['$(−' + a + ')² = ' + a + '²$ donc $' + e + ' = √(' + a + '²) = ' + a + '$. Une racine carrée n’est jamais négative.'] }[k]
      };
    },
    aide: function (zone) {
      MEP.racines3N3.aide(zone, ['Si $a$ est un nombre positif : $√(a²) = a$ et $(√a)² = a$.', 'Regarde d’abord le nombre écrit sous le radical. S’il est négatif, l’écriture n’a pas de sens.', '$(−7)² = 49$ est positif, mais $−7² = −49$ est négatif.', 'Un signe « − » écrit devant le radical donne l’opposé de la racine carrée : $−√(49) = −7$.']);
    }
  };
  // consigne, saisie, verifier, solution… viennent de decrire(q) : voir exercices/communs/3N3s1racines.js.
  ['consigne', 'saisie', 'verifier', 'fautes', 'solution', 'explication', 'autresJustes', 'exemples'].forEach(function (nom) {
    exo[nom] = function (q) { return MEP.racines3N3.temps(exo.decrire(q))[nom].apply(null, arguments); };
  });

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
