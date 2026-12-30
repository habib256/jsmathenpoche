/*
 * 3N3s2ex5.js — « Radicaux et multiplications ou divisions (conjectures) »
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
    id: '3N3s2ex5',
    titre: 'Radicaux et multiplications ou divisions (conjectures)',
    modules: ['nombres', 'nombres-reels', 'formules', 'champs', 'choix', 'deroulement', 'exercices/communs/3N3s1racines'],
    remarques: { vide: 'Il faut donner une réponse !', incomplet: 'Il faut compléter toutes les réponses !', ecriture: 'Ce nombre est mal écrit !', zeros: 'Supprime les zéros inutiles !' },
    messages: { faux: 'Faux !' },
    // Quatre couples de carrés : deux pour les produits, deux pour les quotients. Ils reviennent aux questions paires et à la question 9.
    preparer: function (alea) {
      const R = MEP.racines3N3, e = alea.entier;
      const deux = function (max, bon) { return R.jusqua(function () { return [[e(2, max), e(2, max)], [e(2, max), e(2, max)]]; }, function (l) { return l[0][0] !== l[1][0] && l.every(bon); }); };
      return { l: deux(9, function (x) { return x[0] !== x[1]; }).concat(deux(10, function (x) { return x[0] !== x[1] && x[0] % x[1] === 0; })) };
    },
    tirer: function (numero, alea, partie) {
      const l = partie.serie.l;
      if (numero > 8) return { rang: numero, l: l };
      const k = Math.floor((numero - 1) / 2);
      return { rang: numero, a: l[k][0], b: l[k][1], op: k < 2 ? '×' : '÷' };
    },
    decrire: function (q) {
      const S = function (e) { return { v: '=', t: 'c', choix: [['=', '='], ['≠', '≠']], e: e }; }, a2 = q.a * q.a, b2 = q.b * q.b, op = q.op;
      const separe = function (x, y, o) { return '√(' + x + ')' + o + '√(' + y + ')'; }, ensemble = function (x, y, o) { return '√(' + x + o + y + ')'; };
      const calcul = function (x, y, o) { return o === '+' ? x + y : o === '−' ? x - y : o === '×' ? x * y : x / y; };
      if (q.rang < 9) {
        const u = calcul(q.a, q.b, op), dedans = calcul(a2, b2, op), v = u;
        const lignes = ['$' + separe(a2, b2, op) + ' = ' + q.a + op + q.b + ' = ' + u + '$.', '$' + ensemble(a2, b2, op) + ' = √(' + dedans + ') = ' + v + '$.'];
        if (q.rang % 2) return { enonce: ['Effectue les calculs suivants :', '$' + separe(a2, b2, op) + ' = {x}$', '$' + ensemble(a2, b2, op) + ' = {y}$'], att: { x: { v: u, max: 5, e: 'Premier résultat' }, y: { v: v, max: 5, e: 'Deuxième résultat' } }, cor: lignes };
        return { enonce: ['Compare les deux nombres :', '$' + separe(a2, b2, op) + '$ {s} $' + ensemble(a2, b2, op) + '$'], att: { s: S('Signe') }, cor: lignes.concat('$' + u + ' = ' + v + '$, donc les deux nombres sont égaux.') };
      }
      if (q.rang === 9) {
        const vu = q.l.map(function (x, k) { const c = x[0] * x[0], d = x[1] * x[1], o = k < 2 ? '×' : '÷'; return '$' + separe(c, d, o) + ' = ' + ensemble(c, d, o) + '$'; });
        return {
          enonce: ['On a vu dans les questions précédentes que : ' + vu.join(' ; ') + '.', 'Ces calculs permettent de conjecturer des formules. Complète les expressions par le bon signe.',
            'Si $a$ et $b$ sont des nombres positifs quelconques :', '$√a×√b$ {s} $√(a×b)$', 'Si $a$ et $b$ sont des nombres positifs quelconques, avec $b ≠ 0$ :', '$√a÷√b$ {t} $√(a÷b)$'],
          att: { s: S('Signe de la première formule'), t: S('Signe de la deuxième formule') },
          cor: ['$√a×√b = √(a×b)$ et $√a÷√b = √(a÷b)$.']
        };
      }
      const V = function (e) { return { v: 'vrai', t: 'c', choix: [['vrai', 'Vrai'], ['faux', 'Faux']], e: e }; };
      return {
        enonce: ['Les calculs précédents permettent de conjecturer des propriétés. Vrai ou faux ?', 'La racine carrée d’un produit est égale au produit des racines carrées.', '{s}', 'La racine carrée d’un quotient est égale au quotient des racines carrées.', '{t}'],
        att: { s: V('Première phrase'), t: V('Deuxième phrase') },
        cor: ['Les deux phrases sont vraies, pour des nombres positifs (et un diviseur différent de 0) : $√(a×b) = √a×√b$ et $√(a÷b) = √a÷√b$.']
      };
    },
    aide: function (zone) {
      MEP.racines3N3.aide(zone, ['Quand le trait du radical couvre un calcul, on effectue d’abord ce calcul, puis on prend la racine carrée du résultat.', 'S’il y a deux radicaux, on calcule d’abord chaque racine carrée.',
        'Exemples : $√(144)×√4 = 12×2 = 24$, et $√(144×4) = √(576)$. On cherche le nombre positif dont le carré est 576. De même, $√(144)÷√4 = 12÷2 = 6$, et $√(144÷4) = √(36)$.', 'Compare ensuite les résultats que tu as trouvés.']);
    }
  };
  // consigne, saisie, verifier, solution… viennent de decrire(q) : voir exercices/communs/3N3s1racines.js.
  ['consigne', 'saisie', 'verifier', 'fautes', 'solution', 'explication', 'autresJustes', 'exemples'].forEach(function (nom) {
    exo[nom] = function (q) { return MEP.racines3N3.temps(exo.decrire(q))[nom].apply(null, arguments); };
  });

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
