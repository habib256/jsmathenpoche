/*
 * 3N3s2ex3.js — « Radical d’un carré »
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
    id: '3N3s2ex3',
    titre: 'Radical d’un carré',
    modules: ['nombres', 'nombres-reels', 'formules', 'champs', 'choix', 'deroulement', 'exercices/communs/3N3s1racines'],
    remarques: { vide: 'Il faut donner une réponse !', incomplet: 'Il faut compléter toutes les réponses !', ecriture: 'Ce nombre est mal écrit !', zeros: 'Supprime les zéros inutiles !' },
    messages: { faux: 'Faux !' },
    preparer: function (alea) { return { a: alea.entier(2, 9) }; },
    tirer: function (numero, alea, partie) {
      const R = MEP.racines3N3, q = { rang: numero };
      if (numero < 3) q.a = partie.serie.a;
      if (numero === 3) q.a = MEP.decimal(R.jusqua(function () { return alea.entier(1001, 9998); }, function (x) { return x % 10; }), 3).texte();
      if (numero === 7) q.a = MEP.decimal(R.jusqua(function () { return alea.entier(1, 99); }, function (x) { return x % 10; }), 1).texte();
      if (numero === 8 || numero === 10) q.a = alea.entier(1, 9);
      if (numero === 9) Object.assign(q, R.jusqua(function () { return { a: alea.entier(1, 9), b: alea.entier(2, 9) }; }, function (x) { return R.pgcd(x.a, x.b) === 1; }));
      if (numero > 6) q.ordre = alea.melange(['calcul', 'autre', 'non']);
      return q;
    },
    decrire: function (q) {
      const L = function (v, e) { return { v: v, t: 't', touches: '1234567890'.split('').concat('a', '²', '−'), faux: 'a²', max: 3, e: e }; }, P = function (e) { return { v: 'π', t: 't', touches: '1234567890'.split('').concat('π', ','), faux: '3,14', max: 5, e: e }; };
      const a = q.a, N = function (v, e) { return { v: v, max: 5, dec: q.rang === 3, e: e }; };
      const definition = function (r) { return ['$√(' + r + '²)$ est, par définition, le nombre positif qui, élevé au carré, vaut $({x})²$', 'Le nombre $' + r + '$ est positif, donc $√(' + r + '²) = {y}$']; };
      const cor = function (r) { return ['$√(' + r + '²)$ est, par définition, le nombre positif dont le carré est $' + r + '²$. Comme $' + r + '$ est positif, $√(' + r + '²) = ' + r + '$.']; };
      if (q.rang === 1) return { enonce: ['Complète le calcul suivant :', '$√(' + a + '²) = √({x}) = {y}$'], att: { x: N(a * a, 'Nombre sous le radical'), y: N(a, 'Résultat') }, cor: ['$√(' + a + '²) = √(' + a * a + ') = ' + a + '$.'] };
      if (q.rang === 2) return { enonce: ['On peut aussi faire le raisonnement suivant, qui ne nécessite pas d’effectuer le calcul de $' + a + '²$.'].concat(definition(a)), att: { x: N(a, 'Nombre élevé au carré'), y: N(a, 'Résultat') }, cor: cor(a) };
      if (q.rang === 3) return { enonce: ['On peut calculer la valeur de $√(' + a + '²)$ sans connaître la valeur de $' + a + '²$, mais en utilisant juste la définition de la racine carrée d’un nombre.'].concat(definition(a)), att: { x: N(a, 'Nombre élevé au carré'), y: N(a, 'Résultat') }, cor: cor(a) };
      if (q.rang === 4) return { enonce: definition('π'), att: { x: P('Nombre élevé au carré'), y: P('Résultat') }, cor: cor('π') };
      if (q.rang === 5) return { enonce: ['Si $a$ est un nombre quelconque, $√(a²)$ est, par définition, le nombre positif qui, élevé au carré, donne $({x})²$', 'Si on sait de plus que $a$ est positif, alors le nombre positif qui, élevé au carré, donne $a²$ est {y}', 'et donc $√(a²) = {z}$'],
        att: { x: L('a', 'Nombre élevé au carré'), y: L('a', 'Nombre positif dont le carré est a²'), z: L('a', 'Résultat') }, accepte: function (r) { return (r.x === 'a' || r.x === '−a') && r.y === 'a' && r.z === 'a'; }, autres: [{ x: '−a' }], cor: cor('a').map(function (t) { return t.replace('Comme $a$ est positif', 'Si $a$ est positif'); }) };
      if (q.rang === 6) return { enonce: ['Si $a$ est un nombre positif, le nombre positif qui, élevé au carré, donne $a²$ est $a$, et donc $√(a²) = a$.', 'Autrement dit, si $a$ est un nombre positif : $√(a×a) = {x}$'], att: { x: L('a', 'Résultat') }, cor: ['$a$ est positif et $a×a = a²$, donc $√(a×a) = √(a²) = a$.'] };
      const f = '(' + a + '/' + q.b + ')', e = { 7: '√(' + a + '²)', 8: '√((−' + a + ')²)', 9: '√(' + f + '×' + f + ')', 10: '√(−' + a + '²)' }[q.rang];
      const valeur = q.rang === 9 ? { v: a + '/' + q.b, t: 'f', max: 5, e: 'Résultat' } : { v: q.rang === 8 || q.rang === 10 ? '−' + a : a, dec: q.rang === 7, signe: true, max: 4, e: 'Résultat' };
      return {
        enonce: ['Propriété : si $a$ est un nombre positif, $√(a²) = √(a×a) = a$.', 'Choisis la bonne proposition (à compléter éventuellement) :'],
        cas: { bon: q.rang === 10 ? 'non' : q.rang === 8 ? 'autre' : 'calcul', ordre: q.ordre, options: {
          calcul: { t: 'En appliquant ' + (q.rang === 8 ? 'directement ' : '') + 'la propriété, on peut calculer $' + e + '$.', phrase: '$' + e + ' = {x}$', att: { x: valeur } },
          autre: { t: q.rang === 8 ? '$' + e + '$ existe, mais la propriété ne permet pas de faire directement le calcul.' : q.rang === 10 ? '$' + e + '$ existe, mais on ne peut pas le calculer en appliquant la propriété.' : 'On ne peut pas appliquer la propriété pour calculer $' + e + '$.' },
          non: { t: '$' + e + '$ n’existe pas.' } } },
        cor: q.rang === 10 ? ['$−' + a + '² = −' + a * a + '$ : c’est un nombre négatif, il n’a pas de racine carrée. Donc $' + e + '$ n’existe pas.']
          : q.rang === 8 ? ['$(−' + a + ')² = ' + a * a + '$ : c’est un nombre positif, donc $' + e + '$ existe.', 'Mais −' + a + ' est négatif : on ne peut pas appliquer directement la propriété. Il faut d’abord écrire $(−' + a + ')² = ' + a + '²$. On trouve alors $' + e + ' = √(' + a + '²) = ' + a + '$.']
            : ['$' + (q.rang === 9 ? a + '/' + q.b : a) + '$ est un nombre positif, donc on peut appliquer la propriété : $' + e + ' = ' + (q.rang === 9 ? a + '/' + q.b : a) + '$.']
      };
    },
    aide: function (zone) {
      MEP.racines3N3.aide(zone, ['$√(12²)$ est le nombre positif dont le carré est $12²$ : c’est 12.', 'Pour un nombre positif, on a donc directement $√(12²) = 12$ et $√(1,75×1,75) = 1,75$.', 'Si le nombre est négatif, regarde bien où est le carré : $(−12)²$ est positif, mais $−12²$ est négatif.', 'Un nombre négatif n’a pas de racine carrée, et une racine carrée n’est jamais négative.']);
    }
  };
  // consigne, saisie, verifier, solution… viennent de decrire(q) : voir exercices/communs/3N3s1racines.js.
  ['consigne', 'saisie', 'verifier', 'fautes', 'solution', 'explication', 'autresJustes', 'exemples'].forEach(function (nom) {
    exo[nom] = function (q) { return MEP.racines3N3.temps(exo.decrire(q))[nom].apply(null, arguments); };
  });

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
