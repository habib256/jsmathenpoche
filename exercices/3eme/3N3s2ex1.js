/*
 * 3N3s2ex1.js — « Découverte, définition, notation »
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
    id: '3N3s2ex1',
    titre: 'Découverte, définition, notation',
    modules: ['nombres', 'nombres-reels', 'formules', 'champs', 'choix', 'deroulement', 'exercices/communs/3N3s1racines'],
    remarques: { vide: 'Il faut donner une réponse !', incomplet: 'Il faut compléter toutes les réponses !', ecriture: 'Ce nombre est mal écrit !', zeros: 'Supprime les zéros inutiles !' },
    messages: { faux: 'Faux !', moitie: 'Faux ! Attention, tu ne dois pas diviser par 2 pour calculer une racine carrée !' },
    // Les nombres des questions 1, 2 et 4 servent encore aux questions 5, 6 et 8.
    preparer: function (alea) { return { n: [alea.entier(2, 9), alea.entier(2, 9), 0, alea.entier(2, 9)] }; },
    tirer: function (numero, alea, partie) {
      if (numero > 8) return { rang: numero, a: alea.entier(2, 9), b: alea.entier(2, 9) };
      const n = partie.serie.n[(numero - 1) % 4], dixieme = numero % 4 === 2;
      const q = { rang: numero, n: dixieme ? '0,' + n : String(n), c: dixieme ? MEP.decimal(n * n, 2).texte() : (numero % 4 === 0 ? '−' : '') + n * n };
      q.ordre = alea.melange(numero === 7 ? ['non', 'plus'] : numero < 5 ? ['aucun', 'un', 'deux'] : ['non', 'plus', 'moins']);
      return q;
    },
    decrire: function (q) {
      const n = q.n, c = q.c, k = q.rang % 4; // k : 1 et 2, nombre positif ; 3, zéro ; 0, nombre négatif
      if (q.rang < 5) {
        const N = function (v, e) { return { v: v, max: 5, dec: true, signe: true, e: e }; }, debut = 'dont le carré vaut $' + c + '$';
        return {
          enonce: ['Choisis la bonne proposition (à compléter éventuellement) :'],
          cas: { bon: k === 3 ? 'un' : k ? 'deux' : 'aucun', ordre: q.ordre, options: {
            aucun: { t: 'Il n’existe pas de nombre ' + debut + '.' },
            un: { t: 'Il existe un seul nombre ' + debut + '.', phrase: 'C’est : {x}', att: { x: N(k === 3 ? '0' : n, 'Le nombre') } },
            deux: { t: 'Il existe deux nombres ' + debut + '.', phrase: 'Ce sont : {y} et {z}', att: { y: N('−' + n, 'Premier nombre'), z: N(n, 'Deuxième nombre') } } } },
          accepte: function (r) { return r.c === 'deux' && MEP.nb(n).signe() !== 0 && [r.y, r.z].sort().join() === [n, '−' + n].sort().join(); },
          autres: k === 1 || k === 2 ? [{ y: n, z: '−' + n }] : [],
          exemples: k === 1 || k === 2 ? [[{ y: n, z: n }, 'faux']] : [],
          cor: k === 3 ? ['Il existe un seul nombre dont le carré vaut 0, c’est 0. En effet, $0² = 0$.']
            : k ? ['Il existe deux nombres dont le carré vaut ' + c + ' : −' + n + ' et ' + n + '.', 'En effet, $(−' + n + ')² = ' + c + '$ et $' + n + '² = ' + c + '$.']
              : ['Il n’existe pas de nombre dont le carré vaut ' + c + '. En effet, un carré n’est jamais négatif !']
        };
      }
      if (q.rang < 9) {
        const r = '√(' + c + ')', non = k === 0;
        return {
          enonce: ['Définition : la racine carrée d’un nombre positif $x$ est le nombre positif qui, élevé au carré, donne $x$. Elle se note à l’aide du symbole « radical » : $√x$.', 'Choisis la bonne proposition :'],
          cas: { bon: non ? 'non' : 'plus', ordre: q.ordre, options: {
            non: { t: '$' + r + '$ n’existe pas.' },
            plus: { t: k === 3 ? '$√0 = 0$ car $0² = 0$ et $0 ≥ 0$.' : '$' + r + ' = ' + n + '$ car $' + n + '² = ' + c + '$ et $' + n + ' > 0$.' },
            moins: { t: '$' + r + ' = −' + n + '$ car $(−' + n + ')² = ' + c + '$.' } } },
          cor: non ? ['Un carré n’est jamais négatif : aucun nombre n’a pour carré ' + c + '. Donc $' + r + '$ n’existe pas.']
            : k === 3 ? ['$0² = 0$ et $0 ≥ 0$, donc $√0 = 0$.']
              : ['$' + n + '² = ' + c + '$ et $(−' + n + ')² = ' + c + '$, mais une racine carrée est un nombre positif. Donc $' + r + ' = ' + n + '$.']
        };
      }
      const a = q.a, b = q.b, d = b * b, p = a * b, N = function (v, e) { return { v: v, max: 3, e: e }; };
      return {
        enonce: ['On ne note pas le symbole de la multiplication (le signe « × ») devant une lettre ou une parenthèse. On adopte la même convention devant le symbole radical.',
          'Ainsi, $' + a + '×√(' + d + ')$ se note plus simplement $' + a + '√(' + d + ')$.', 'Complète :', '$√(' + d + ') = {r}$', 'Donc $' + a + '√(' + d + ') = {f}×{g} = {p}$'],
        att: { r: N(b, 'Racine carrée de ' + d), f: N(a, 'Premier facteur'), g: N(b, 'Deuxième facteur'), p: N(p, 'Produit') },
        accepte: function (r) { return r.r === String(b) && r.p === String(p) && r.f === String(b) && r.g === String(a); },
        special: function (r) { return b !== 2 && Number(r.r) * 2 === d ? 'moitie' : ''; },
        autres: [{ f: String(b), g: String(a) }],
        exemples: b % 2 || b === 2 ? [] : [[{ r: String(d / 2) }, 'moitie']],
        cor: ['$√(' + d + ') = ' + b + '$ car $' + b + '² = ' + d + '$.', 'Donc $' + a + '√(' + d + ') = ' + a + '×' + b + ' = ' + p + '$.']
      };
    },
    aide: function (zone) {
      MEP.racines3N3.aide(zone, ['Un nombre et son opposé ont le même carré : $12² = 144$ et $(−12)² = 144$. Un carré n’est jamais négatif.', 'La racine carrée d’un nombre positif est le nombre positif qui a pour carré ce nombre : $√(144) = 12$.',
        'Un nombre négatif n’a pas de racine carrée.', 'Exemple de calcul : $3√(144) = 3×12 = 36$.']);
    }
  };
  // consigne, saisie, verifier, solution… viennent de decrire(q) : voir exercices/communs/3N3s1racines.js.
  ['consigne', 'saisie', 'verifier', 'fautes', 'solution', 'explication', 'autresJustes', 'exemples'].forEach(function (nom) {
    exo[nom] = function (q) { return MEP.racines3N3.temps(exo.decrire(q))[nom].apply(null, arguments); };
  });

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
