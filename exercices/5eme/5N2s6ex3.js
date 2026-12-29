/*
 * 5N2s6ex3.js — « Dénominateurs non multiples »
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
    id: '5N2s6ex3',
    titre: 'Dénominateurs non multiples',
    questions: 5,
    essais: 2,
    modules: ['champs', 'nombres', 'exercices/communs/6N4fractions', 'exercices/communs/5N2fractions'], styles: ['exercices/communs/5N2fractions'],
    remarques: { vide: 'Il faut écrire une réponse !', incomplet: 'Ta réponse est incomplète !', zeros: 'Supprime les zéros inutiles !' },
    messages: { faux: 'Faux !', resultat: 'Le début est juste, mais pas le résultat !', zero: 'Faux ! Il est interdit de diviser par 0 !' },
    // e/f ± g/h ; bas : les dénominateurs sont aussi à compléter
    tirer: function (numero, alea) {
      const F = MEP.fractions, D = F.pgcd, t = F.jusqua(function () { return [alea.entier(2, 13), alea.entier(2, 10), alea.entier(2, 13), alea.entier(2, 10)]; }, function (c) {
        return D(c[1], c[3]) === 1 && D(c[0], c[1]) === 1 && D(c[2], c[3]) === 1 && c[0] * c[3] > c[2] * c[1];
      });
      return { lettre: MEP.fractions5.lettre(alea), e: t[0], f: t[1], g: t[2], h: t[3], plus: t[0] % 2 === 0, bas: numero > 2 };
    },
    noms: function (q) { return q.bas ? ['a', 'b', 'c', 'd', 'p', 'q', 'r', 's', 'u', 'v', 'w', 'n', 'm'] : ['a', 'b', 'p', 'q', 'u', 'v', 'n', 'm']; },
    res: function (q) { return q.e * q.h + (q.plus ? 1 : -1) * q.g * q.f; },
    examiner: function (q, r) {
      const C = MEP.fractions5, d = q.f * q.h;
      return C.examiner(r, exo.noms(q), q.bas ? ['c', 'd', 'r', 's', 'w', 'm'] : ['m'], ['n', 'm'], function (v) {
        // k : le dénominateur commun écrit par l'élève peut être un autre multiple commun, k × d.
        const juger = function (k) {
          const x = [q.e, q.f, q.h * k], y = [q.g, q.h, q.f * k]; // numérateur, dénominateur, facteur
          const deux = function (i, j) {
            return C.paire(v, 'a', 'b', i[0], i[2]).concat(q.bas ? C.paire(v, 'c', 'd', i[1], i[2]) : [], C.paire(v, 'p', 'q', j[0], j[2]), q.bas ? C.paire(v, 'r', 's', j[1], j[2]) : []);
          };
          // Dans une addition, les deux termes peuvent changer de place.
          const l = deux(x, y), m = q.plus ? deux(y, x) : l;
          return (m.length < l.length ? m : l).concat(C.paire(v, 'u', 'v', q.e * q.h * k, q.g * q.f * k, !q.plus), q.bas && v.w !== d * k ? ['w'] : [], C.fin(v, 'n', 'm', exo.res(q) * k, d * k));
        };
        const un = juger(1), autre = q.bas && v.w > d && v.w % d === 0 ? juger(v.w / d) : un;
        return { fautes: autre.length < un.length ? autre : un };
      });
    },
    verifier: function (q, r) { return exo.examiner(q, r).code; },
    fautes: function (q, r) { return exo.examiner(q, r).fautes; },
    solution: function (q) {
      const s = { a: q.e, b: q.h, c: q.f, d: q.h, p: q.g, q: q.f, r: q.h, s: q.f, u: q.e * q.h, v: q.g * q.f, w: q.f * q.h, n: exo.res(q), m: q.f * q.h }, o = {};
      exo.noms(q).forEach(function (n) { o[n] = String(s[n]); });
      return o;
    },
    explication: function (q) {
      const F = MEP.fractions, C = MEP.fractions5, s = C.signe(q.plus), d = q.f * q.h, a = q.e * q.h, b = q.g * q.f;
      return ['On prend ' + q.f + ' × ' + q.h + ' = ' + d + ' comme dénominateur commun :', C.calculs(q.lettre, [[F.produits(q.e, q.h, q.f, q.h), s, F.produits(q.g, q.f, q.h, q.f)], [MEP.fraction(a + s + b, String(d)), ' = ', F.fr(exo.res(q), d)]])];
    },
    consigne: function (q, champ) {
      const F = MEP.fractions, C = MEP.fractions5, s = C.signe(q.plus), x = ' × ', bas = function (u, v, i, j) { return q.bas ? [champ(u), x, champ(v)] : i + x + j; };
      return [F.p('Complète pour effectuer cette ' + (q.plus ? 'addition' : 'soustraction') + ' :'), C.calculs(q.lettre, [[F.fr(q.e, q.f), s, F.fr(q.g, q.h)],
        [MEP.fraction([champ('a'), x, champ('b')], bas('c', 'd', q.f, q.h)), s, MEP.fraction([champ('p'), x, champ('q')], bas('r', 's', q.h, q.f))],
        [MEP.fraction([champ('u'), s, champ('v')], q.bas ? champ('w') : String(q.f * q.h)), ' = ', MEP.fraction(champ('n'), champ('m'))]])];
    },
    saisie: function (q) {
      const u = 'Première fraction, ', v = 'Deuxième fraction, ', un = 'premier facteur du ', deux = 'deuxième facteur du ', o = {};
      const tous = { a: u + un + 'numérateur', b: u + deux + 'numérateur', c: u + un + 'dénominateur', d: u + deux + 'dénominateur', p: v + un + 'numérateur', q: v + deux + 'numérateur', r: v + un + 'dénominateur', s: v + deux + 'dénominateur',
        u: 'Premier nombre du numérateur', v: 'Deuxième nombre du numérateur', w: 'Dénominateur commun', n: 'Numérateur du résultat', m: 'Dénominateur du résultat' };
      exo.noms(q).forEach(function (n) { o[n] = tous[n]; });
      return MEP.fractions5.saisie(o, 3);
    },
    exemples: function (q) {
      const s = exo.solution(q), A = MEP.fractions5.avec, l = [[A(s, { n: String(Number(s.n) + 1) }), 'resultat'], [A(s, { a: s.b, b: s.a, p: s.q, q: s.p }), 'juste'], [A(s, { u: s.v, v: s.u }), q.plus ? 'juste' : 'faux'], [A(s, { m: '0' }), 'zero'], [A(s, { a: '' }), 'incomplet'], [A(s, { b: '0' + s.b }), 'zeros']];
      if (2 * s.n < 1000) l.push([A(s, { n: String(2 * s.n), m: String(2 * s.m) }), 'juste']);
      if (q.bas && 2 * Math.max(s.u, s.v, s.w, s.n) < 1000) { // autre dénominateur commun : le double
        const t = MEP.fractions5.ecrire({ a: q.e, b: 2 * q.h, c: q.f, d: 2 * q.h, p: q.g, q: 2 * q.f, r: q.h, s: 2 * q.f, u: 2 * s.u, v: 2 * s.v, w: 2 * s.w, n: 2 * s.n, m: 2 * s.m });
        l.push([t, 'juste'], [A(t, { b: s.b }), 'faux'], [A(t, { n: s.n }), 'resultat'], [A(t, { n: s.n, m: s.m }), 'juste']);
      }
      if (q.bas) l.push([A(s, { c: s.d, d: s.c, r: s.s, s: s.r }), 'juste'], [A(s, { w: String(2 * s.w) }), 'faux'], [A(s, { a: s.p, b: s.q, c: s.r, d: s.s, p: s.a, q: s.b, r: s.c, s: s.d }), q.plus ? 'juste' : 'faux']);
      return l;
    },
    aide: function (zone) {
      const F = MEP.fractions;
      zone.append(F.p('Il faut d’abord écrire les deux fractions avec le même dénominateur : un multiple commun des deux dénominateurs. Il suffit de les multiplier l’un par l’autre.'),
        F.p(['Exemple : ', F.ensemble([F.fr(3, 7), ' + ', F.fr(5, 8)]), '. 7 × 8 = 56 est un multiple de 7 et de 8.']),
        F.liste([['On multiplie par 8 le numérateur et le dénominateur de ', F.fr(3, 7), ' : ', F.ensemble([F.produits(3, 8, 7, 8), ' = ', F.fr(24, 56)]), '.'], ['On multiplie par 7 ceux de ', F.fr(5, 8), ' : ', F.ensemble([F.produits(5, 7, 8, 7), ' = ', F.fr(35, 56)]), '.'],
          ['On ajoute les numérateurs : ', F.ensemble([MEP.fraction('24 + 35', '56'), ' = ', F.fr(59, 56)]), '.']]));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
