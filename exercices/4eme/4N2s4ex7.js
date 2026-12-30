/*
 * 4N2s4ex7.js — « Simplifications complexes »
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
    id: '4N2s4ex7',
    titre: 'Simplifications complexes',
    essais: 2,
    modules: ['deroulement', 'formules', 'nombres-reels', 'exercices/communs/4N2s3sommes', 'exercices/communs/4N2s4produits'],
    styles: ['exercices/communs/5N2fractions'],
    gratuites: { non_simplifie: 2, denominateur: 2, moins_un: 2 },
    remarques: {
      vide: 'Il faut choisir la forme de ta réponse et compléter les cases !', incomplet: 'Ta réponse est incomplète !', ecriture: 'Un nombre est mal écrit !', zeros: 'Supprime les zéros inutiles !',
      non_simplifie: function (q, r, reste) { return 'C’est égal, mais tu n’as pas simplifié au maximum !' + (reste ? '' : ' Dernière chance : il faut simplifier le plus possible !'); },
      denominateur: function (q, r, reste) { return 'C’est égal, mais le dénominateur doit être positif !' + (reste ? '' : ' Dernière chance !'); },
      moins_un: function (q, r, reste) { return 'C’est égal, mais supprime les deux signes « − » !' + (reste ? '' : ' Dernière chance !'); }
    },
    messages: {
      faux: 'Faux !', signe: 'Faux ! Le signe de ta réponse n’est pas correct !', denominateur_nul: 'Faux ! Il est interdit de diviser par 0 !',
      non_simplifie: 'La fraction n’est pas simplifiée au maximum !', denominateur: 'Le dénominateur doit être positif !', moins_un: 'Il fallait supprimer les deux signes « − » !'
    },
    // Le résultat est e/f, déjà simplifié au signe près.
    tirer: function (numero, alea) {
      const S = MEP.sommes4N2, n = function () { return alea.entier(2, 30) * alea.signe(); }, nom = S.nom(alea);
      const t = S.jusqua(function () { return { a: n(), b: n(), c: n(), e: n(), f: n() }; }, function (t) {
        if (S.pgcd(t.e, t.f) !== 1) return false;
        if (numero === 1 || numero === 2) return t.a + (numero === 1 ? 1 : -1) * t.b * t.c !== 0;
        return numero === 6 || numero > 8 || Math.abs(numero === 4 || numero === 8 ? t.a - t.b : t.a + t.b) > 1;
      });
      const l = alea.parmi(2, ['a', 'b', 'c', 'x', 'y', 'z'].filter(function (x) { return x !== nom.toLowerCase(); }));
      return Object.assign({ nom: nom, genre: numero, x: l[0], y: l[1] }, t);
    },
    // Écriture, facteur commun montré, facteurs qui se simplifient.
    formes: function (q) {
      const S = MEP.sommes4N2, E = S.e, P = S.par, a = q.a, b = q.b, c = q.c, e = q.e, f = q.f, x = q.x, y = q.y;
      const s = q.genre === 2 || q.genre === 4 || q.genre === 8 ? ' − ' : ' + ', v = s === ' + ' ? a + b : a - b, k = '(' + E(a) + s + P(b) + '×' + P(c) + ')';
      const quotient = function (h, d) { return '(' + h + ')/(' + d + ')'; };
      return [null,
        { t: quotient(k + '×' + P(e), E(f) + '×' + k), dit: 'Le même facteur entre parenthèses est au numérateur et au dénominateur. On simplifie par ce facteur, sans le calculer.' },
        { t: quotient(k + '×' + P(e), E(f) + '×' + k), dit: 'Le même facteur entre parenthèses est au numérateur et au dénominateur. On simplifie par ce facteur, sans le calculer.' },
        { t: quotient(E(a) + '×' + P(e) + s + P(b) + '×' + P(e), E(v) + '×' + P(f)), f: [quotient('(' + E(a) + s + P(b) + ')×' + P(e), E(v) + '×' + P(f)), quotient(E(v) + '×' + P(e), E(v) + '×' + P(f))], dit: 'On met ' + E(e) + ' en facteur au numérateur, puis on simplifie par ' + E(v) + '.' },
        { t: quotient(E(a) + '×' + P(e) + s + P(b) + '×' + P(e), E(v) + '×' + P(f)), f: [quotient('(' + E(a) + s + P(b) + ')×' + P(e), E(v) + '×' + P(f)), quotient(E(v) + '×' + P(e), E(v) + '×' + P(f))], dit: 'On met ' + E(e) + ' en facteur au numérateur, puis on simplifie par ' + E(v) + '.' },
        { t: quotient(E(v) + '×' + P(e), E(a) + '×' + P(f) + s + P(b) + '×' + P(f)), f: [quotient(E(v) + '×' + P(e), '(' + E(a) + s + P(b) + ')×' + P(f)), quotient(E(v) + '×' + P(e), E(v) + '×' + P(f))], dit: 'On met ' + E(f) + ' en facteur au dénominateur, puis on simplifie par ' + E(v) + '.' },
        { t: quotient(E(e) + x + '×' + P(b), E(b) + '×' + (f < 0 ? '(' + E(f) + x + ')' : E(f) + x)), dit: 'On simplifie par ' + E(b) + ' et par ' + x + '.' },
        { t: quotient('(' + E(a) + x + s + (b < 0 ? '(' + E(b) + x + ')' : E(b) + x) + ')×' + P(e), E(f) + '×' + (v < 0 ? '(' + E(v) + x + ')' : E(v) + x)), f: [quotient(E(v) + x + '×' + P(e), E(f) + '×' + (v < 0 ? '(' + E(v) + x + ')' : E(v) + x))], dit: 'On réduit la parenthèse, puis on simplifie par ' + E(v) + ' et par ' + x + '.' },
        { t: quotient(E(e) + '×(' + E(a) + x + s + (b < 0 ? '(' + E(b) + x + ')' : E(b) + x) + ')', E(v) + x + '×' + P(f)), f: [quotient(E(e) + '×' + (v < 0 ? '(' + E(v) + x + ')' : E(v) + x), E(v) + x + '×' + P(f))], dit: 'On réduit la parenthèse, puis on simplifie par ' + E(v) + ' et par ' + x + '.' },
        { t: quotient(E(b) + x + '×' + (e < 0 ? '(' + E(e) + x + ')' : E(e) + x), E(f) + x + '×' + (b < 0 ? '(' + E(b) + x + ')' : E(b) + x)), dit: 'On simplifie par ' + E(b) + ' et deux fois par ' + x + '.' },
        { t: quotient(E(b) + x + '×' + (e < 0 ? '(' + E(e) + y + ')' : E(e) + y), E(f) + x + '×' + (b < 0 ? '(' + E(b) + y + ')' : E(b) + y)), dit: 'On simplifie par ' + E(b) + ', par ' + x + ' et par ' + y + '.' }
      ][q.genre];
    },
    verifier: function (q, r) { return MEP.produits4N2.verifier(r.res, q.e, q.f); },
    solution: function (q) { return { res: MEP.produits4N2.solution(q.e, q.f) }; },
    autresJustes: function (q) { return MEP.produits4N2.dans(MEP.produits4N2.autresJustes(q.e, q.f)); },
    exemples: function (q) { return MEP.produits4N2.dans(MEP.produits4N2.exemples(q.e, q.f)); },
    saisie: function () { return MEP.produits4N2.forme; },
    consigne: function (q, champ) {
      const S = MEP.sommes4N2, lettre = MEP.formule;
      return [S.p('Calcule astucieusement ' + q.nom + ' afin de donner un résultat simplifié le plus possible.'), S.lignes(q.nom, [exo.formes(q).t])]
        .concat(q.genre === 10 ? S.p([lettre(q.x), ' et ', lettre(q.y), ' désignent des nombres quelconques, différents de 0.']) : q.genre > 5 ? S.p([lettre(q.x), ' désigne un nombre quelconque, différent de 0.']) : [], MEP.html('div', {}, [q.nom + ' = ', champ('res')]));
    },
    explication: function (q) {
      const S = MEP.sommes4N2, o = exo.formes(q), r = MEP.produits4N2.reduite(q.e, q.f), brut = S.par(q.e) + '/' + S.par(q.f), fin = r[0] < 0 ? '−' + -r[0] + '/' + r[1] : r[0] + '/' + r[1];
      return [S.p(o.dit), S.lignes(q.nom, [o.t].concat(o.f || [], brut, q.e < 0 || q.f < 0 ? fin : []))];
    },
    aide: function (zone) {
      const S = MEP.sommes4N2;
      zone.append(S.p('Cherche un facteur qui est à la fois au numérateur et au dénominateur. On peut simplifier par ce facteur sans le calculer.'), S.lignes('A', ['(31×(−9+11×2))/((−9+11×2)×40)', '31/40']),
        S.p('Si le numérateur est une somme, essaie de le factoriser :'), S.lignes('B', ['((−8)×41+19×(−8))/((−7)×60)', '((−8)×(41+19))/((−7)×60)', '(−8)/(−7)', '8/7']),
        S.p(['Une lettre différente de 0 se simplifie comme un nombre. Ici, ', MEP.formule('x'), ' et ', MEP.formule('y'), ' sont différents de 0 :']), S.lignes('C', ['(15x×42y)/(10y×77x)', '(5×3×7×2×3)/(5×2×7×11)', '9/11']));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
