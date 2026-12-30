/*
 * 3N3s3ex8.js — « Synthèse (produits et quotients) »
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
    id: '3N3s3ex8',
    titre: 'Synthèse (produits et quotients)',
    essais: 2,
    modules: ['nombres', 'nombres-reels', 'formules', 'champs', 'choix', 'deroulement', 'exercices/communs/3N3s1racines'],
    outils: ['calculatrice-scientifique'],
    remarques: { vide: 'Il faut donner une réponse !', ecriture: 'Ce nombre est mal écrit !', zeros: 'Supprime les zéros inutiles !' },
    messages: { faux: 'Faux !', non_simplifie: 'Ta fraction n’est pas simplifiée au maximum !' },
    // Une expression vaut m√(h/b)/k : tous les radicaux réunis en un seul.
    tirer: function (numero, alea) {
      const R = MEP.racines3N3, e = alea.entier, P = function () { return e(2, 10); };
      const grand = function () { return R.jusqua(function () { return e(2, 100); }, function (x) { return !R.racine(x); }); };
      const forme = function (x, y) { // √(x/y) = u/v, ou rien si ce n'est pas une fraction
        const g = R.pgcd(x, y), u = R.racine(x / g), v = R.racine(y / g);
        return u && v ? [u, v] : null;
      };
      const convient = function (x, y) { const g = R.pgcd(x, y), n = x / g, d = y / g; return 100 % d === 0 || 100 % n === 0; };
      const q = { rang: numero };
      if (numero < 5) return Object.assign(q, R.jusqua(function () { return numero === 3 ? { a: grand(), b: grand(), c: grand() } : { a: numero === 2 ? grand() : e(2, 14), b: numero === 2 ? e(2, 14) : grand(), c: grand() }; }, function (t) {
        if (numero === 3) { const f = forme(t.a * t.b, t.c); return t.a !== t.b && t.b !== t.c && t.a !== t.c && !!f && convient(f[0], f[1]); }
        const f = numero === 2 ? forme(t.a, t.c) : forme(t.b, t.c);
        return !!f && (numero === 2 ? t.a : t.b) !== t.c && (numero === 2 ? convient(f[0], f[1] * t.b) : convient(t.a * f[0], f[1]));
      }));
      return Object.assign(q, R.jusqua(function () { return { a: P(), b: P(), c: P() }; }, function (t) {
        if (t.a === t.b) return false;
        if (numero === 5) return true;
        if (numero === 6) return t.c !== t.b && !R.racine(t.b);
        if (numero === 7) return !R.racine(t.a);
        return t.c !== t.b && !R.racine(t.a) && R.pgcd(t.a, t.b) === 1;
      }));
    },
    decrire: function (q) {
      const R = MEP.racines3N3, a = q.a, b = q.b, c = q.c, r = function (x) { return '√(' + x + ')'; }, f = function (x, y) { return '√(' + x + '/' + y + ')'; };
      // [écriture, facteur m, nombre h, nombre du bas, diviseur k]
      const t = {
        1: function () { return ['(' + a + r(b) + ')/(' + r(c) + ')', a, b, c, 1]; },
        2: function () { return ['(' + r(a) + ')/(' + b + r(c) + ')', 1, a, c, b]; },
        3: function () { return ['(' + r(a) + '×' + r(b) + ')/(' + r(c) + ')', 1, a * b, c, 1]; },
        4: function () { return [a + r(b) + '×1/(' + r(c) + ')', a, b, c, 1]; },
        5: function () { return [f(a * a * c, b * c) + '×1/(' + r(b) + ')', 1, a * a * c, b * c * b, 1]; },
        6: function () { return ['1/(' + r(b * c) + ')×' + f(a * a * c, b), 1, a * a * c, b * c * b, 1]; },
        7: function () { return ['(' + r(a * b * b) + '×' + r(a) + ')/' + c, 1, a * b * b * a, 1, c]; },
        8: function () { return [f(a, b * c) + '×(' + r(a * c) + ')/(' + r(b) + ')', 1, a * a * c, b * c * b, 1]; },
        9: function () { return [f(a, b * c) + '×' + f(a * c, b), 1, a * a * c, b * c * b, 1]; },
        10: function () { return ['(' + r(a) + ')/(' + r(b * c) + ')×' + f(a * c, b), 1, a * a * c, b * c * b, 1]; }
      }[q.rang]();
      const g = R.pgcd(t[2], t[3]), h = t[2] / g, d = t[3] / g, u = R.racine(h), v = R.racine(d), haut = t[1] * u, bas = v * t[4], s = R.fraction(haut, bas), k = R.pgcd(haut, bas);
      const F = function (x, y) { return y === 1 ? String(x) : x + '/' + y; }, unique = t[3] === 1 ? r(t[2]) : f(t[2], t[3]), reduit = d === 1 ? r(h) : f(h, d);
      const cor = ['On réunit les nombres sous un seul radical : $' + t[0] + ' = ' + (t[1] > 1 ? t[1] + '×' : '') + (t[4] > 1 ? '(' + unique + ')/' + t[4] : unique) + '$.',
        '$' + unique + (reduit === unique ? '' : ' = ' + reduit) + ' = ' + F(u, v) + '$ car $' + (v === 1 ? u : '(' + F(u, v) + ')') + '² = ' + F(h, d) + '$.',
        'Donc $' + t[0] + ' = ' + (t[1] > 1 ? t[1] + '×' + F(u, v) + ' = ' : t[4] > 1 ? (v === 1 ? u + '/' + t[4] : u + '/(' + v + '×' + t[4] + ')') + (v > 1 || k > 1 ? ' = ' : '') : '') + (t[1] === 1 && t[4] > 1 && v === 1 && k === 1 ? '' : (k > 1 && bas > 1 && !(t[4] > 1 && v === 1) ? haut + '/' + bas + ' = ' : '') + s) + '$.'];
      const autres = [], simple = s.split('/'), D = Number(simple[1] || 1);
      if (D > 1 && 100 % D === 0) autres.push({ x: MEP.decimal(Number(simple[0]) * 100 / D, 2).texte() });
      return {
        enonce: ['Donne l’écriture la plus simple possible du nombre suivant :', '$' + t[0] + ' = {x}$', 'Utilise un brouillon pour effectuer les calculs. Pour écrire une fraction, utilise la touche $a/b$.'],
        att: { x: { v: s, t: 'f', simple: true, dec: true, max: 9, e: 'Résultat' } }, autres: autres,
        exemples: D > 1 ? [[{ x: 2 * Number(simple[0]) + '/' + 2 * D }, 'non_simplifie']] : [], cor: cor
      };
    },
    aide: function (zone) {
      MEP.racines3N3.aide(zone, ['Pour des nombres positifs (et un diviseur différent de 0) : $√a×√b = √(a×b)$ et $(√a)/(√b) = √(a/b)$.', 'Réunis tous les nombres sous un seul radical, puis simplifie la fraction : tu dois obtenir le carré d’un nombre.', 'Exemple : $(5√(176))/(√(99)) = 5×√(176/99) = 5×√(16/9) = 5×4/3 = 20/3$.', 'Un nombre écrit devant un radical ne passe pas sous le radical : on le garde en facteur, ou au dénominateur.']);
    }
  };
  // consigne, saisie, verifier, solution… viennent de decrire(q) : voir exercices/communs/3N3s1racines.js.
  ['consigne', 'saisie', 'verifier', 'fautes', 'solution', 'explication', 'autresJustes', 'exemples'].forEach(function (nom) {
    exo[nom] = function (q) { return MEP.racines3N3.temps(exo.decrire(q))[nom].apply(null, arguments); };
  });

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
