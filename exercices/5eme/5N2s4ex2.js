/*
 * 5N2s4ex2.js — « Multiplication »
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
    id: '5N2s4ex2',
    titre: 'Multiplication',
    essais: 2,
    modules: ['champs', 'nombres', 'exercices/communs/6N4fractions', 'exercices/communs/5N2fractions'], styles: ['exercices/communs/5N2fractions'],
    remarques: { vide: 'Il faut écrire une réponse !', incomplet: 'Ta réponse est incomplète !', zeros: 'Supprime les zéros inutiles !' },
    messages: { faux: 'Faux !', resultat: 'Le début est juste, mais pas le résultat !', zero: 'Faux ! Il est interdit de diviser par 0 !' },
    tirer: function (numero, alea) {
      const F = MEP.fractions, t = F.jusqua(function () { return [alea.entier(2, 30), alea.entier(2, 30), alea.entier(2, 20), alea.entier(2, 50)]; }, function (c) {
        const e = c[0], f = c[1], g = c[2], h = c[3];
        return e !== f && f !== g && g !== h && e !== h && e * g <= 100 && f * h <= 100 && F.pgcd(e * g, f * h) === 1;
      });
      return { lettre: MEP.fractions5.lettre(alea), e: t[0], f: t[1], g: t[2], h: t[3], pas: numero < 6 };
    },
    examiner: function (q, r) {
      const C = MEP.fractions5, haut = q.e * q.g, bas = q.f * q.h;
      return C.examiner(r, q.pas ? ['a', 'b', 'c', 'd', 'n', 'm'] : ['n', 'm'], q.pas ? ['c', 'd', 'm'] : ['m'], ['n', 'm'], function (v) {
        // Un autre produit égal au résultat est juste aussi.
        const debut = !q.pas || C.egales(v.a * v.b, v.c * v.d, haut, bas) ? [] : C.paire(v, 'a', 'b', q.e, q.g).concat(C.paire(v, 'c', 'd', q.f, q.h));
        return { fautes: debut.concat(C.fin(v, 'n', 'm', haut, bas)) };
      });
    },
    verifier: function (q, r) { return exo.examiner(q, r).code; },
    fautes: function (q, r) { return exo.examiner(q, r).fautes; },
    solution: function (q) { return MEP.fractions5.ecrire(Object.assign(q.pas ? { a: q.e, b: q.g, c: q.f, d: q.h } : {}, { n: q.e * q.g, m: q.f * q.h })); },
    calcul: function (q) { const F = MEP.fractions; return [F.fr(q.e, q.f), ' × ', F.fr(q.g, q.h)]; },
    explication: function (q) {
      const F = MEP.fractions;
      return ['On multiplie les numérateurs entre eux et les dénominateurs entre eux : ', F.ensemble([q.lettre + ' = '].concat(exo.calcul(q), ' = ', F.produits(q.e, q.g, q.f, q.h), ' = ', F.fr(q.e * q.g, q.f * q.h))), '.'];
    },
    consigne: function (q, champ) {
      const l = [exo.calcul(q)];
      if (q.pas) l.push([MEP.fraction([champ('a'), ' × ', champ('b')], [champ('c'), ' × ', champ('d')])]);
      l.push([MEP.fraction(champ('n'), champ('m'))]);
      return [MEP.fractions.p('Complète pour effectuer cette multiplication :'), MEP.fractions5.calculs(q.lettre, l)];
    },
    saisie: function (q) {
      return MEP.fractions5.saisie(Object.assign(q.pas ? { a: 'Numérateur, premier facteur', b: 'Numérateur, deuxième facteur', c: 'Dénominateur, premier facteur', d: 'Dénominateur, deuxième facteur' } : {}, { n: 'Numérateur du résultat', m: 'Dénominateur du résultat' }), 3);
    },
    exemples: function (q) {
      const s = exo.solution(q), A = MEP.fractions5.avec, l = [[A(s, { n: String(2 * s.n), m: String(2 * s.m) }), 'juste'], [A(s, { n: String(Number(s.n) + 1) }), q.pas ? 'resultat' : 'faux'], [A(s, { m: '0' }), 'zero'], [A(s, { m: '' }), 'incomplet'], [A(s, { n: '0' + s.n }), 'zeros']];
      if (q.pas) l.push([A(s, { a: s.b, b: s.a }), 'juste'], [A(s, { c: s.d, d: s.c }), 'juste'], [A(s, { b: s.c, c: s.b }), 'faux']);
      return l;
    },
    aide: function (zone) {
      const F = MEP.fractions;
      zone.append(F.p('Pour calculer le produit de deux fractions :'), F.liste(['on calcule le produit des numérateurs ;', 'on calcule le produit des dénominateurs.']),
        F.p(['Exemple : ', F.ensemble([F.fr(9, 31), ' × ', F.fr(7, 5), ' = ', F.produits(9, 7, 31, 5), ' = ', F.fr(63, 155)]), '.']));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
