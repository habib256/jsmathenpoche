/*
 * 3N3s3ex3.js — « Carrés de produits »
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
    id: '3N3s3ex3',
    titre: 'Carrés de produits',
    essais: 2,
    modules: ['nombres', 'nombres-reels', 'formules', 'champs', 'choix', 'deroulement', 'exercices/communs/3N3s1racines'],
    outils: ['calculatrice-scientifique'],
    remarques: { vide: 'Il faut donner une réponse !', incomplet: 'Il faut compléter toutes les réponses !', ecriture: 'Ce nombre est mal écrit !', zeros: 'Supprime les zéros inutiles !' },
    messages: { faux: 'Faux !' },
    // a√b, avec a négatif aux questions paires.
    preparer: function (alea) {
      const R = MEP.racines3N3;
      return { l: R.differents(10, function () { return R.jusqua(function () { return [alea.entier(2, 10), alea.entier(2, 9)]; }, function (x) { return x[0] !== x[1]; }); }, function (x) { return x[0] * x[1]; }) };
    },
    tirer: function (numero, alea, partie) { const x = partie.serie.l[numero - 1]; return { trous: numero < 5, a: numero % 2 ? x[0] : -x[0], b: x[1] }; },
    decrire: function (q) {
      const a = q.a, b = q.b, m = a * a, n = MEP.racines3N3.n, s = String, N = function (v, e) { return { v: v, signe: true, max: 5, e: e }; }, e = '(' + n(a) + '√' + b + ')²', carre = a < 0 ? '(' + n(a) + ')²' : a + '²';
      const cor = ['Le carré d’un produit est le produit des carrés : $' + e + ' = ' + carre + '×(√' + b + ')² = ' + m + '×' + b + ' = ' + m * b + '$.'];
      if (!q.trous) return { enonce: ['Complète :', '$' + e + ' = {r}$'], att: { r: N(m * b, 'Résultat') }, exemples: [[{ r: '−' + m * b }, 'faux']], cor: cor };
      return {
        enonce: ['Complète :', '$' + e + ' = ' + (a < 0 ? '({c})²' : '{c}²') + '×(√{d})² = {f}×{g} = {r}$'],
        att: { c: { v: a, signe: true, max: 4, e: 'Premier nombre élevé au carré' }, d: N(b, 'Nombre sous le radical'), f: N(m, 'Premier facteur'), g: N(b, 'Deuxième facteur'), r: N(m * b, 'Résultat') },
        // Facteurs échangés ; à la place de −3, 3 a le même carré.
        accepte: function (r) { return (r.c === n(a) || a < 0 && r.c === s(-a)) && r.d === s(b) && (r.f === s(m) && r.g === s(b) || r.f === s(b) && r.g === s(m)) && r.r === s(m * b); },
        autres: [{ f: s(b), g: s(m) }].concat(a < 0 ? [{ c: s(-a) }, { c: s(-a), f: s(b), g: s(m) }] : []),
        cor: cor
      };
    },
    temps: function (q) {
      const R = MEP.racines3N3, n = R.n;
      return [R.temps(exo.decrire(q)), { si: function (x, reponses) { return q.trous && q.a < 0 && reponses[0] && reponses[0].c === String(-q.a); }, observer: true,
        consigne: function () { return R.ps(['J’attendais plutôt $' + n(q.a) + '$ dans la première case, mais c’est correct : $(' + n(q.a) + ')² = ' + -q.a + '²$.']); } }];
    },
    aide: function (zone) {
      MEP.racines3N3.aide(zone, ['Le carré d’un produit est le produit des carrés : $(a×b)² = a²×b²$. Et si $b$ est un nombre positif, $(√b)² = b$.', 'Exemple : $(12√(11))² = 12²×(√(11))² = 144×11 = 1584$.', 'Le carré d’un nombre négatif est positif : $(−12√(11))² = (−12)²×(√(11))² = 144×11 = 1584$.']);
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
