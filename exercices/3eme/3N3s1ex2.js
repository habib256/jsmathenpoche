/*
 * 3N3s1ex2.js — « Carrés et relatifs »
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
    id: '3N3s1ex2',
    titre: 'Carrés et relatifs',
    modules: ['nombres', 'nombres-reels', 'formules', 'champs', 'choix', 'deroulement', 'exercices/communs/3N3s1racines'],
    remarques: { vide: 'Il faut donner une réponse !', ecriture: 'Ce nombre est mal écrit !', zeros: 'Supprime les zéros inutiles !' },
    messages: { faux: 'Faux !', cases: 'Il y a trois bonnes réponses ! Faux !' },
    preparer: function (alea) { const n = alea.entier(1, 12), l = []; for (let i = 1; i < 11; i++) l.push((n + i) % 12 + 1); return { l: alea.melange(l) }; },
    tirer: function (numero, alea, partie) {
      const q = { n: partie.serie.l[numero - 1], genre: ['cases', 'parentheses', 'trouver', 'oppose'][numero % 4] };
      if (q.genre === 'cases') q.ordre = alea.melange(['a', 'b', 'c', 'd', 'e']);
      return q;
    },
    egalites: function (q) { const n = q.n, c = n * n; return { a: '(−' + n + ')² = ' + c, b: '−' + n + '² = ' + c, c: n + '² = ' + c, d: '(−' + n + ')² = −' + c, e: '−' + n + '² = −' + c }; },
    // Égalité entière dont l'élève écrit un membre : sa réponse est lue telle qu'elle est écrite, « −(−7) » et « (−49) » compris.
    verifier: function (q, r) {
      if (q.genre === 'cases') return !r.length ? 'vide' : r.slice().sort().join('') === 'ace' ? 'juste' : 'cases';
      if (!r) return 'vide';
      if (!/^[−+]?(\d+|\([−+]?\d+\))$/.test(r)) return 'ecriture';
      if (/(^|\D)0\d/.test(r)) return 'zeros';
      const n = q.n, lu = r.replace(/\+/g, ''), v = MEP.reel(q.genre === 'trouver' ? lu + '²' : lu);
      return v.egale(q.genre === 'parentheses' ? n * n : -n * n) ? 'juste' : 'faux';
    },
    solution: function (q) { const n = q.n; return q.genre === 'cases' ? ['a', 'c', 'e'] : q.genre === 'parentheses' ? String(n * n) : '−' + (q.genre === 'trouver' ? n : n * n); },
    autresJustes: function (q) {
      const n = q.n, c = n * n;
      return q.genre === 'cases' ? [] : q.genre === 'parentheses' ? ['+' + c, '(+' + c + ')', '(' + c + ')'] : q.genre === 'trouver' ? ['−(−' + n + ')', '−(+' + n + ')', '−(' + n + ')'] : ['(−' + c + ')', '−(+' + c + ')', '−(' + c + ')'];
    },
    exemples: function (q) {
      const n = q.n, c = n * n;
      return q.genre === 'cases' ? [[['a', 'b', 'c'], 'cases'], [['a', 'c'], 'cases'], [['a', 'b', 'c', 'd', 'e'], 'cases']]
        : [[q.genre === 'parentheses' ? '−' + c : q.genre === 'trouver' ? '(−' + n + ')' : String(c), 'faux'], ['−(', 'ecriture'], ['5−2', 'ecriture'], ['−0' + n, 'zeros']];
    },
    consigne: function (q, champ) {
      const n = q.n;
      if (q.genre === 'cases') return 'Sélectionne la ou les égalités correctes :';
      return MEP.racines3N3.ps(['Complète l’égalité :', q.genre === 'parentheses' ? '$(−' + n + ')² = $ {reponse}' : q.genre === 'trouver' ? '${reponse}² = −' + n * n + '$' : '$−' + n + '² = $ {reponse}'], champ);
    },
    saisie: function (q) {
      if (q.genre !== 'cases') return { type: 'champs', touches: '1234567890'.split('').concat('−', '+', '(', ')'), max: 7, curseur: true };
      const e = exo.egalites(q);
      return { type: 'cases', choix: q.ordre.map(function (c) { return [c, MEP.formule(e[c])]; }) };
    },
    explication: function (q) {
      const n = q.n, c = n * n, avec = '$(−' + n + ')² = (−' + n + ')×(−' + n + ') = ' + c + '$', sans = '$−' + n + '² = −' + n + '×' + n + ' = −' + c + '$';
      return MEP.racines3N3.ps(q.genre === 'cases' ? ['$' + n + '² = ' + n + '×' + n + ' = ' + c + '$.', avec + ' : le nombre élevé au carré est −' + n + '.', sans + ' : le nombre élevé au carré est ' + n + '.']
        : q.genre === 'parentheses' ? [avec + '.'] : q.genre === 'trouver' ? ['$−' + c + ' = −' + n + '×' + n + '$ donc $−' + n + '² = −' + c + '$.', 'Attention : ' + avec + '.'] : [sans + '.', 'Sans parenthèses, le carré ne porte que sur ' + n + '.']);
    },
    aide: function (zone) {
      MEP.racines3N3.aide(zone, ['Le carré ne porte que sur le nombre écrit juste devant lui, sauf s’il y a des parenthèses.', 'Avec des parenthèses, on multiplie le nombre négatif par lui-même : $(−15)² = (−15)×(−15) = 225$.',
        'Sans parenthèses, on calcule le carré, puis on prend l’opposé : $−15² = −15×15 = −225$.', 'Un carré n’est jamais négatif, mais l’opposé d’un carré peut l’être.']);
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
