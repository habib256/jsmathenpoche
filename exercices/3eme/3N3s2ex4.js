/*
 * 3N3s2ex4.js — « Radicaux et additions ou soustractions (conjectures) »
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
    id: '3N3s2ex4',
    titre: 'Radicaux et additions ou soustractions (conjectures)',
    modules: ['nombres', 'nombres-reels', 'formules', 'champs', 'choix', 'deroulement', 'exercices/communs/3N3s1racines'],
    remarques: { vide: 'Il faut donner une réponse !', incomplet: 'Il faut compléter toutes les réponses !', ecriture: 'Ce nombre est mal écrit !', zeros: 'Supprime les zéros inutiles !' },
    messages: { faux: 'Faux !' },
    // Quatre couples de carrés : deux pour les sommes, deux pour les différences. Ils reviennent aux questions paires et à la question 9.
    preparer: function (alea) {
      const S = [[4, 3], [3, 4], [8, 6], [6, 8]], D = [[5, 3], [5, 4], [10, 6], [10, 8]], k = alea.entier(0, 3);
      return { l: [S[k], S[(k < 2 ? 2 : 0) + alea.entier(0, 1)]].concat(alea.parmi(2, D)) };
    },
    tirer: function (numero, alea, partie) {
      const l = partie.serie.l;
      if (numero > 8) return { rang: numero, l: l };
      const k = Math.floor((numero - 1) / 2);
      return { rang: numero, a: l[k][0], b: l[k][1], op: k < 2 ? '+' : '−' };
    },
    decrire: function (q) {
      const S = function (e) { return { v: '≠', t: 'c', choix: [['=', '='], ['≠', '≠']], e: e }; }, a2 = q.a * q.a, b2 = q.b * q.b, op = q.op;
      const separe = function (x, y, o) { return '√(' + x + ')' + o + '√(' + y + ')'; }, ensemble = function (x, y, o) { return '√(' + x + o + y + ')'; };
      const calcul = function (x, y, o) { return o === '+' ? x + y : o === '−' ? x - y : o === '×' ? x * y : x / y; };
      if (q.rang < 9) {
        const u = calcul(q.a, q.b, op), dedans = calcul(a2, b2, op), v = Math.sqrt(dedans);
        const lignes = ['$' + separe(a2, b2, op) + ' = ' + q.a + op + q.b + ' = ' + u + '$.', '$' + ensemble(a2, b2, op) + ' = √(' + dedans + ') = ' + v + '$.'];
        if (q.rang % 2) return { enonce: ['Effectue les calculs suivants :', '$' + separe(a2, b2, op) + ' = {x}$', '$' + ensemble(a2, b2, op) + ' = {y}$'], att: { x: { v: u, max: 5, e: 'Premier résultat' }, y: { v: v, max: 5, e: 'Deuxième résultat' } }, cor: lignes };
        return { enonce: ['Compare les deux nombres :', '$' + separe(a2, b2, op) + '$ {s} $' + ensemble(a2, b2, op) + '$'], att: { s: S('Signe') }, cor: lignes.concat('$' + u + ' ≠ ' + v + '$, donc les deux nombres sont différents.') };
      }
      if (q.rang === 9) {
        const vu = q.l.map(function (x, k) { const c = x[0] * x[0], d = x[1] * x[1], o = k < 2 ? '+' : '−'; return '$' + separe(c, d, o) + ' ≠ ' + ensemble(c, d, o) + '$'; });
        return {
          enonce: ['On a vu dans les questions précédentes que : ' + vu.join(' ; ') + '.', 'Ces calculs permettent de conjecturer des formules. Complète les expressions par le bon signe.',
            'Si $a$ et $b$ sont des nombres strictement positifs quelconques :', '$√a+√b$ {s} $√(a+b)$', 'Si $a$ et $b$ sont des nombres quelconques tels que $a > b > 0$ :', '$√a−√b$ {t} $√(a−b)$'],
          att: { s: S('Signe de la première formule'), t: S('Signe de la deuxième formule') },
          cor: ['$√a+√b ≠ √(a+b)$ et $√a−√b ≠ √(a−b)$.', 'Un seul exemple où les deux nombres sont différents suffit pour montrer que l’égalité n’est pas toujours vraie.']
        };
      }
      const V = function (e) { return { v: 'faux', t: 'c', choix: [['vrai', 'Cette phrase est toujours vraie.'], ['faux', 'Cette phrase est en général fausse.']], e: e }; };
      return {
        enonce: ['Les calculs précédents permettent de conjecturer des propriétés. Choisis les bonnes réponses.', 'La racine carrée d’une somme est égale à la somme des racines carrées.', '{s}', 'La racine carrée d’une différence est égale à la différence des racines carrées.', '{t}'],
        att: { s: V('Première phrase'), t: V('Deuxième phrase') },
        cor: ['Les deux phrases sont en général fausses. Par exemple, $√9+√(16) = 3+4 = 7$, mais $√(9+16) = √(25) = 5$.']
      };
    },
    aide: function (zone) {
      MEP.racines3N3.aide(zone, ['Quand le trait du radical couvre un calcul, on effectue d’abord ce calcul, puis on prend la racine carrée du résultat.', 'S’il y a deux radicaux, on calcule d’abord chaque racine carrée.',
        'Exemples : $√(144)+√(25) = 12+5$, et $√(144+25) = √(169)$. $√(169)−√(25) = 13−5$, et $√(169−25) = √(144)$.', 'Compare ensuite les résultats que tu as trouvés : le signe ≠ signifie « est différent de ».']);
    }
  };
  // consigne, saisie, verifier, solution… viennent de decrire(q) : voir exercices/communs/3N3s1racines.js.
  ['consigne', 'saisie', 'verifier', 'fautes', 'solution', 'explication', 'autresJustes', 'exemples'].forEach(function (nom) {
    exo[nom] = function (q) { return MEP.racines3N3.temps(exo.decrire(q))[nom].apply(null, arguments); };
  });

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
