/*
 * 4N2s1ex2.js — « Simplification de fractions »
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
    id: '4N2s1ex2',
    titre: 'Simplification de fractions',
    essais: 2,
    modules: ['deroulement', 'champs', 'zones', 'nombres', 'exercices/communs/6N4fractions', 'exercices/communs/5N2fractions', 'exercices/communs/5N2simplifier'],
    styles: ['exercices/communs/5N2fractions'],
    outils: ['calculatrice'],
    remarques: { vide: 'Il faut écrire une réponse !', incomplet: 'Ta réponse est incomplète !', sansNum: 'Ta réponse est incomplète !', sansDen: 'Ta réponse est incomplète !', zeros: 'Supprime les zéros inutiles !',
      un: 'Mettre 1 en facteur ne sert à rien !', ecriture: 'Écris un produit de deux facteurs en haut et en bas, par exemple 11 × 13.', decompose: 'On te demande d’abord de décomposer la fraction : écris un produit en haut et en bas !' },
    messages: { zero: 'Faux ! Il est interdit de diviser par 0 !', sans: 'Tes produits sont justes, mais ils n’ont pas de facteur commun !', decompose: 'Tu n’as pas décomposé la fraction !', non_simplifie: 'C’est égal, mais la fraction n’est pas simplifiée !' },
    // Un seul facteur commun, premier.
    tirer: function (numero, alea) {
      const R = alea.entier, F = MEP.fractions, t = F.jusqua(function () { return [R(2, 51), R(2, 51), R(2, 21)]; }, function (c) {
        return c[0] * c[2] < 100 && c[1] * c[2] < 100 && F.pgcd(c[0], c[1]) === 1 && F.diviseurs(c[2]).length === 2;
      });
      return { e: t[0], f: t[1], p: t[2] };
    },
    consigne: function (q) { return MEP.fractions.p(['Simplifie le plus possible la fraction ', MEP.fractions.fr(q.e * q.p, q.f * q.p), '.']); },
    decomposer: function (q, r) {
      const S = MEP.simplif5;
      if (!r.haut || !r.bas) return r.haut || r.bas ? 'incomplet' : 'vide';
      if (/(^|×)0\d/.test(r.haut) || /(^|×)0\d/.test(r.bas)) return 'zeros';
      if (!/×/.test(r.haut + r.bas)) return 'decompose';
      const a = S.couper(r.haut), b = S.couper(r.bas);
      if (!a || !b) return 'ecriture';
      if (a[0] * a[1] !== q.e * q.p || b[0] * b[1] !== q.f * q.p) return 'faux';
      const c = a.filter(function (x) { return b.indexOf(x) >= 0; });
      return !c.length ? 'sans' : Math.max.apply(null, c) === 1 ? 'un' : 'juste';
    },
    temps: function () { return [
      { titre: 'Décomposer', echec: 'clore', gratuites: { decompose: 2 },
        consigne: function (q, champ) { return [MEP.fractions.p('Décompose le numérateur et le dénominateur en produits de deux facteurs, pour faire apparaître un facteur commun :'), MEP.fractions.p([MEP.fractions.fr(q.e * q.p, q.f * q.p), ' = ', MEP.fraction(champ('haut'), champ('bas'))])]; },
        saisie: { type: 'champs', touches: '1234567890×'.split(''), champs: { haut: { max: 6, etiquette: 'Produit au numérateur' }, bas: { max: 6, etiquette: 'Produit au dénominateur' } } },
        verifier: function (q, r) { return exo.decomposer(q, r); },
        fautes: function (q, r) {
          const bon = function (t, n) { const c = MEP.simplif5.couper(t); return c && c[0] * c[1] === n; }, f = (bon(r.haut, q.e * q.p) ? [] : ['haut']).concat(bon(r.bas, q.f * q.p) ? [] : ['bas']);
          return f.length ? f : ['haut', 'bas'];
        },
        solution: function (q) { return { haut: q.p + '×' + q.e, bas: q.p + '×' + q.f }; },
        autresJustes: function (q) { return [{ haut: q.e + '×' + q.p, bas: q.p + '×' + q.f }, { haut: q.e + '×' + q.p, bas: q.f + '×' + q.p }]; },
        explication: function (q) { return [q.e * q.p + ' et ' + q.f * q.p + ' sont divisibles par ' + q.p + ' : ', MEP.fractions.ensemble([MEP.fractions.fr(q.e * q.p, q.f * q.p), ' = ', MEP.fractions.produits(q.p, q.e, q.p, q.f)]), '.']; },
        exemples: function (q) {
          const n = q.e * q.p, d = q.f * q.p, x = function (a, b) { return { haut: a, bas: b }; };
          return [[x(n + '×2', d + '×2'), 'faux'], [x('1×' + n, '1×' + d), 'un'], [x(String(q.e), String(q.f)), 'decompose'], [x(q.p + '×', q.p + '×' + q.f), 'ecriture'], [x(q.p + '×' + q.e, ''), 'incomplet'], [x('0' + q.p + '×' + q.e, q.p + '×' + q.f), 'zeros']]
            .concat(n !== q.f ? [[x('1×' + n, q.p + '×' + q.f), 'sans']] : []);
        } },
      { titre: 'Simplifier', echec: 'clore',
        produit: function (r) { return '(' + r.haut + ')/(' + r.bas + ')'; },
        consigne: function (q, champ) {
          return [MEP.fractions.p('Donne maintenant le résultat simplifié. Pour t’aider, tu peux toucher les nombres afin de barrer le facteur commun : ce n’est pas noté.'),
            MEP.html('p', { 'class': 'calcul5' }, [MEP.fractions.fr(q.e * q.p, q.f * q.p), ' = ', champ('aide')]), MEP.html('p', { 'class': 'calcul5' }, [MEP.fractions.fr(q.e * q.p, q.f * q.p), ' = ', MEP.fraction(champ('num'), champ('den'))])];
        },
        saisie: function (q, reponses) { return [{ type: 'zones:barrer', nom: 'aide', produit: this.produit(reponses[0] || exo.temps()[0].solution(q)), note: false }, MEP.simplif5.saisie()]; },
        verifier: function (q, r) { return MEP.simplif5.verifier(r, [q.e * q.p, q.f * q.p]); },
        fautes: function (q, r) { return MEP.simplif5.verifier(r, [q.e * q.p, q.f * q.p]) === 'non_simplifie' ? ['num', 'den'] : MEP.simplif5.fautes(r, [q.e * q.p, q.f * q.p]); },
        solution: function (q) { return { num: String(q.e), den: String(q.f) }; },
        explication: function (q) { return ['On supprime le facteur commun ' + q.p + ' : ', MEP.fractions.ensemble([MEP.fractions.produits(q.p, q.e, q.p, q.f), ' = ', MEP.fractions.fr(q.e, q.f)]), '.']; },
        exemples: function (q) { return MEP.simplif5.exemples([q.e * q.p, q.f * q.p]); } }
    ]; },
    aide: function (zone) {
      const F = MEP.fractions;
      zone.append(F.p('Une fraction se simplifie si son numérateur et son dénominateur sont multiples d’un même nombre entier, différent de 1. Pour le trouver, on utilise les tables de multiplication ou les critères de divisibilité :'),
        F.liste(['par 2 : le nombre se termine par 0, 2, 4, 6 ou 8 ;', 'par 5 : il se termine par 0 ou 5 ;', 'par 3 : la somme de ses chiffres est un multiple de 3.']),
        F.p(['Exemple : 121 et 143 sont dans la table de 11. ', F.ensemble([F.fr(121, 143), ' = ', F.produits(11, 11, 11, 13), ' = ', F.fr(11, 13)]), '.']));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
