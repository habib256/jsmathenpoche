/*
 * 5N4s5ex1.js — « Substituer une fraction à une variable »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const pgcd = function (a, b) { return b ? pgcd(b, a % b) : a; };

  const exo = {
    id: '5N4s5ex1',
    titre: 'Substituer une fraction à une variable',
    questions: 5,
    essais: 2,
    modules: ['champs', 'formules'],
    outils: ['brouillon'],
    remarques: { vide: 'Il faut saisir une réponse !', incomplet: 'Réponse incomplète !', zeros: 'Supprime les zéros inutiles !', non_simplifie: 'Correct ! Mais ta réponse n’est pas simplifiée le plus possible !' },
    messages: { faux: 'Faux !', zero: 'Un dénominateur ne peut pas être égal à 0 !' },
    // Calculs : 1. ex + m   2. e − gx   3. (e/f)x − m/h   4. e/f + (g/f)x   5. e/f − x × m/n ; x vaut g/h aux questions 1, 3 et 5, m/n aux questions 2 et 4.
    tirer: function (numero, alea) {
      const base = { genre: numero, nom: alea.un('DEFGHIJKLMNPQRSTUVW'.split('')), l: alea.un(['a', 'b', 'c', 'x', 'y', 'z']) };
      for (;;) {
        const n = function () { return alea.entier(2, numero === 1 ? 20 : 10); }, e = n(), f = n(), g = n(), m = n();
        const h = numero > 3 ? f : n(), k = numero === 3 ? h : n(), v = exo.valeur(numero, e, f, g, h, m, k), d = pgcd(v[0], v[1]), q = Object.assign({}, base, { e: e, f: f, g: g, h: h, m: m, n: k });
        const simples = pgcd(e, f) === 1 && pgcd(g, h) === 1 && pgcd(m, k) === 1, garde = d > 1 && d < v[1]; // le résultat se simplifie, sans être entier
        if (numero === 1 && pgcd(e, h) === 1 && pgcd(g, h) === 1 && v[0] < 100) return q;
        if (numero === 2 && v[0] > 0 && pgcd(m, k) === 1 && pgcd(g, k) === 1) return q;
        if (numero === 3 && simples && garde && v[0] > 0 && g > m && e * g % (f * h) !== 0) return q;
        if (numero > 3 && simples && garde && v[0] > 0 && g * m % (f * k) !== 0 && (numero === 4 || e > g)) return q;
      }
    },
    // Résultat non simplifié : [numérateur, dénominateur]
    valeur: function (genre, e, f, g, h, m, n) {
      return [null, [e * g + m * h, h], [e * n - g * m, n], [e * g - m * f, f * h], [e * n + g * m, f * n], [e * n - g * m, f * n]][genre];
    },
    resultat: function (q) { const v = exo.valeur(q.genre, q.e, q.f, q.g, q.h, q.m, q.n), d = pgcd(v[0], v[1]); return { brut: v, n: v[0] / d, d: v[1] / d }; },
    lettre: function (q) { return q.genre === 2 || q.genre === 4 ? q.m + '/' + q.n : q.g + '/' + q.h; },
    // L'expression, avec la lettre ou avec sa valeur
    ecrire: function (q, x) {
      const v = x === undefined ? q.l : x, fois = x === undefined ? '' : '×', a = q.e + '/' + q.f;
      return [null, q.e + fois + v + '+' + q.m, q.e + '−' + q.g + fois + v, a + fois + v + '−' + q.m + '/' + q.h, a + '+' + q.g + '/' + q.f + fois + v, a + '−' + v + '×' + q.m + '/' + q.n][q.genre];
    },
    verifier: function (q, r) {
      if (!r.num || !r.den) return r.num || r.den ? 'incomplet' : 'vide';
      if (/^0\d/.test(r.num) || /^0\d/.test(r.den)) return 'zeros';
      const n = Number(r.num), d = Number(r.den), s = exo.resultat(q);
      return !d ? 'zero' : n * s.d !== d * s.n ? 'faux' : d === s.d ? 'juste' : 'non_simplifie';
    },
    solution: function (q) { const s = exo.resultat(q); return { num: String(s.n), den: String(s.d) }; },
    explication: function (q) {
      const s = exo.resultat(q), b = s.brut, e = q.e, f = q.f, g = q.g, h = q.h, m = q.m, n = q.n;
      const etapes = [null, [e * g + '/' + h + '+' + m * h + '/' + h], [e * n + '/' + n + '−' + g * m + '/' + n], [e * g + '/' + f * h + '−' + m * f + '/' + f * h], [e * n + '/' + f * n + '+' + g * m + '/' + f * n], [e * n + '/' + f * n + '−' + g * m + '/' + f * n]][q.genre];
      const l = [[q.nom, exo.ecrire(q, exo.lettre(q)), 'on remplace la lettre par sa valeur'], ['', etapes[0], 'même dénominateur'], ['', b[0] + '/' + b[1]]];
      return [MEP.lignesFormules(b[1] === s.d ? l : l.concat([['', s.n + '/' + s.d, 'on simplifie']]))];
    },
    exemples: function (q) {
      const s = exo.resultat(q);
      return [[{ num: String(s.n + s.d), den: String(s.d) }, 'faux'], [{ num: String(2 * s.n), den: String(2 * s.d) }, 'non_simplifie'], [{ num: String(s.n), den: '0' }, 'zero'], [{ num: '0' + s.n, den: String(s.d) }, 'zeros'], [{ num: '', den: '3' }, 'incomplet']];
    },
    consigne: function (q, champ) {
      const h = MEP.html, f = MEP.formule;
      return [h('p', {}, ['On donne ', f(q.nom + ' = ' + exo.ecrire(q)), '.']), h('p', {}, ['Calcule la valeur de ', f(q.nom), ' pour ', f(q.l + ' = ' + exo.lettre(q)), '. Donne une fraction la plus simple possible.']), h('p', {}, [f(q.nom), ' = ', MEP.fraction(champ('num'), champ('den'))])];
    },
    saisie: { type: 'champs', touches: '1234567890'.split(''), champs: { num: { max: 4, etiquette: 'Numérateur' }, den: { max: 4, etiquette: 'Dénominateur' } } },
    aide: function (zone) {
      const f = MEP.formule, p = function (c) { return MEP.html('p', {}, c); };
      zone.append(p('On remplace la lettre par sa valeur, puis on calcule en respectant les priorités : les multiplications d’abord. Le signe × n’est pas toujours écrit : 5a veut dire 5 × a.'),
        p(['Exemple 1. ', f('E = 5a−3'), ' pour ', f('a = 5/6'), ' :']), MEP.lignesFormules([['E', '5×5/6−3'], ['', '25/6−3'], ['', '25/6−18/6', 'même dénominateur'], ['', '7/6']]),
        p(['Exemple 2. ', f('G = 5/4+m×5/6'), ' pour ', f('m = 3/4'), ' :']), MEP.lignesFormules([['G', '5/4+3/4×5/6'], ['', '5/4+5/8', 'on simplifie le produit'], ['', '10/8+5/8', 'même dénominateur'], ['', '15/8']]));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
