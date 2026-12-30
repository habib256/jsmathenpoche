/*
 * 3N3s2ex2.js — « Carré d’un radical »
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
    id: '3N3s2ex2',
    titre: 'Carré d’un radical',
    modules: ['nombres', 'nombres-reels', 'formules', 'champs', 'choix', 'deroulement', 'exercices/communs/3N3s1racines'],
    outils: ['calculatrice-scientifique'],
    calculatrice: { avec: ['√', '²'] },
    remarques: { vide: 'Il faut donner une réponse !', incomplet: 'Il faut compléter toutes les réponses !', ecriture: 'Ce nombre est mal écrit !', zeros: 'Supprime les zéros inutiles !' },
    messages: { faux: 'Faux !' },
    preparer: function (alea) { return { a: alea.entier(2, 9) }; },
    tirer: function (numero, alea, partie) {
      const R = MEP.racines3N3, sansRacine = function (max) { return R.jusqua(function () { return alea.entier(2, max); }, function (x) { return !R.racine(x); }); }, q = { rang: numero };
      if (numero < 3) q.a = partie.serie.a;
      if (numero === 3) q.a = sansRacine(99);
      if (numero === 7) q.a = sansRacine(25);
      if (numero === 8) q.a = MEP.decimal(R.jusqua(function () { return alea.entier(2, 99); }, function (x) { return x % 10; }), 1).texte();
      if (numero === 9) Object.assign(q, R.jusqua(function () { return { a: alea.entier(1, 9), b: alea.entier(2, 9) }; }, function (x) { return R.pgcd(x.a, x.b) === 1; }));
      if (numero === 10) { const n = alea.entier(1, 9); q.a = n * n; }
      if (numero > 6) q.ordre = alea.melange(['calcul', 'autre', 'non']);
      return q;
    },
    decrire: function (q) {
      const L = function (v, e) { return { v: v, t: 't', touches: '1234567890'.split('').concat('a', '²', '−'), faux: 'a²', max: 3, e: e }; }, P = function (e) { return { v: 'π', t: 't', touches: '1234567890'.split('').concat('π', ','), faux: '3,14', max: 5, e: e }; };
      const a = q.a, N = function (v, e) { return { v: v, max: 4, e: e }; }, definition = function (r) { return '$√(' + r + ')$ est, par définition, le nombre positif qui, élevé au carré, vaut {x}, donc $(√(' + r + '))² = {y}$'; };
      const cor = function (r) { return ['$√(' + r + ')$ est, par définition, le nombre positif dont le carré est $' + r + '$, donc $(√(' + r + '))² = ' + r + '$.']; };
      const propriete = 'si $a$ est un nombre positif, $(√a)² = √a×√a = a$.';
      if (q.rang === 1) return { enonce: ['Complète le calcul suivant :', '$(√(' + a * a + '))² = ({x})² = {y}$'], att: { x: N(a, 'Racine carrée de ' + a * a), y: N(a * a, 'Résultat') }, cor: ['$(√(' + a * a + '))² = (' + a + ')² = ' + a * a + '$.'] };
      if (q.rang === 2) return { enonce: ['On peut aussi faire le raisonnement suivant, qui ne nécessite pas d’effectuer le calcul de $√(' + a * a + ')$.', definition(a * a)], att: { x: N(a * a, 'Carré de la racine'), y: N(a * a, 'Résultat') }, cor: cor(a * a) };
      if (q.rang === 3) return { enonce: ['On peut vérifier, à l’aide d’une calculatrice, que le nombre $√(' + a + ')$ ne semble pas décimal. On peut néanmoins calculer la valeur de $(√(' + a + '))²$ sans connaître la valeur de $√(' + a + ')$, mais en utilisant juste sa définition.', definition(a)], att: { x: N(a, 'Carré de la racine'), y: N(a, 'Résultat') }, cor: cor(a) };
      if (q.rang === 4) return { enonce: [definition('π')], att: { x: P('Carré de la racine'), y: P('Résultat') }, cor: cor('π') };
      if (q.rang === 5) return { enonce: ['Si $a$ est un nombre positif, $(√a)² = {x}$', 'car $√a$ est, par définition, le nombre positif qui, élevé au carré, donne {y}'], att: { x: L('a', 'Résultat'), y: L('a', 'Carré de la racine') }, cor: cor('a') };
      if (q.rang === 6) return { enonce: ['Si $a$ est un nombre positif, $(√a)² = a$, car $√a$ est, par définition, le nombre positif qui, élevé au carré, donne $a$.', 'Autrement dit, si $a$ est un nombre positif : $√a×√a = {x}$'], att: { x: L('a', 'Résultat') }, cor: ['$√a×√a = (√a)² = a$.'] };
      const n = q.rang === 9 ? '(' + a + '/' + q.b + ')' : q.rang === 10 ? '(−' + a + ')' : '(' + a + ')', e = q.rang === 8 ? '√' + n + '×√' + n : '(√' + n + ')²';
      const valeur = q.rang === 9 ? { v: a + '/' + q.b, t: 'f', max: 5, e: 'Résultat' } : q.rang === 8 ? { v: a, dec: true, max: 4, e: 'Résultat' } : { v: q.rang === 10 ? '−' + a : a, signe: true, max: 4, e: 'Résultat' };
      return {
        enonce: ['Propriété : ' + propriete, 'Choisis la bonne proposition (à compléter éventuellement) :'],
        cas: { bon: q.rang === 10 ? 'non' : 'calcul', ordre: q.ordre, options: {
          calcul: { t: 'En appliquant la propriété, on peut calculer $' + e + '$.', phrase: '$' + e + ' = {x}$', att: { x: valeur } },
          autre: { t: q.rang === 10 ? '$' + e + '$ existe, mais il faut utiliser une autre propriété pour le calculer.' : 'On ne peut pas appliquer la propriété pour calculer $' + e + '$.' },
          non: { t: '$' + e + '$ n’existe pas.' } } },
        cor: q.rang === 10 ? ['−' + a + ' est un nombre négatif : il n’a pas de racine carrée. Donc $' + e + '$ n’existe pas.'] : ['$' + n + '$ est un nombre positif, donc on peut appliquer la propriété : $' + e + ' = ' + n + '$.']
      };
    },
    aide: function (zone) {
      MEP.racines3N3.aide(zone, ['La racine carrée d’un nombre positif est le nombre positif qui a ce nombre pour carré. Donc, si on élève une racine carrée au carré, on retrouve le nombre de départ.', 'Exemples : $(√(121))² = 11² = 121$ ; $(√(101))² = 101$ ; $√(3,14)×√(3,14) = 3,14$.', 'Cette propriété n’est vraie que pour les nombres positifs : un nombre négatif n’a pas de racine carrée.']);
    }
  };
  // consigne, saisie, verifier, solution… viennent de decrire(q) : voir exercices/communs/3N3s1racines.js.
  ['consigne', 'saisie', 'verifier', 'fautes', 'solution', 'explication', 'autresJustes', 'exemples'].forEach(function (nom) {
    exo[nom] = function (q) { return MEP.racines3N3.temps(exo.decrire(q))[nom].apply(null, arguments); };
  });

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
