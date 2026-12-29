/*
 * 5N2s3ex3.js — « Dénominateurs multiples »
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
    id: '5N2s3ex3',
    titre: 'Dénominateurs multiples',
    essais: 2,
    modules: ['champs', 'nombres', 'exercices/communs/6N4fractions', 'exercices/communs/5N2fractions'], styles: ['exercices/communs/5N2fractions'],
    remarques: { vide: 'Il faut écrire une réponse !', incomplet: 'Ta réponse est incomplète !', zeros: 'Supprime les zéros inutiles !' },
    messages: { faux: 'Faux !', resultat: 'Le début est juste, mais pas le résultat !', zero: 'Faux ! Il est interdit de diviser par 0 !' },
    // termes : les deux nombres [numérateur, dénominateur] ; un entier a pour dénominateur 1. change : rang de celui que l'on transforme.
    tirer: function (numero, alea) {
      const F = MEP.fractions, D = F.pgcd, cas = numero < 5 ? 'avant' : numero === 5 ? 'entierAvant' : numero < 10 ? 'apres' : 'entierApres';
      const t = F.jusqua(function () {
        if (cas === 'entierAvant') return [alea.entier(2, 10), 1, alea.entier(2, 70), alea.entier(2, 10)];
        if (cas === 'entierApres') return [alea.entier(2, 80), alea.entier(2, 10), alea.entier(2, 10), 1];
        const p = [alea.entier(2, 30), alea.entier(2, 30)], g = [alea.entier(2, 20), alea.entier(2, 70)];
        return cas === 'avant' ? p.concat(g) : [alea.entier(2, 20), alea.entier(2, 70), alea.entier(2, 30), alea.entier(2, 30)];
      }, function (c) {
        const e = c[0], f = c[1], g = c[2], h = c[3], d = Math.max(f, h), p = Math.min(f, h), a = e * d / f, b = g * d / h;
        if (cas === 'avant' && h <= f || cas === 'apres' && f <= h || d % p || a <= b) return false;
        if (p === 1) return D(p === f ? g : e, d) === 1 && (p === f ? g !== h : e !== f);
        return d / p <= 10 && e !== f && g !== h && D(a + b, d) === 1 && D(a - b, d) === 1;
      });
      return { lettre: MEP.fractions5.lettre(alea), termes: [[t[0], t[1]], [t[2], t[3]]], change: numero < 6 ? 0 : 1, plus: t[0] % 2 === 0 };
    },
    nombres: function (q) {
      const T = q.termes[q.change], U = q.termes[1 - q.change], k = U[1] / T[1], n = [];
      n[q.change] = T[0] * k; n[1 - q.change] = U[0];
      return { T: T, U: U, k: k, d: U[1], a: n[0], b: n[1], res: q.plus ? n[0] + n[1] : n[0] - n[1] };
    },
    examiner: function (q, r) {
      const C = MEP.fractions5, s = exo.nombres(q);
      return C.examiner(r, ['k', 'l', 'p', 'r', 'n', 'm'], ['l', 'r', 'm'], ['n', 'm'], function (v) {
        const f = [['k', s.k], ['l', s.k], ['p', s.T[0] * s.k], ['r', s.d]].filter(function (c) { return v[c[0]] !== c[1]; }).map(function (c) { return c[0]; });
        return { fautes: f.concat(C.fin(v, 'n', 'm', s.res, s.d)) };
      });
    },
    verifier: function (q, r) { return exo.examiner(q, r).code; },
    fautes: function (q, r) { return exo.examiner(q, r).fautes; },
    solution: function (q) { const s = exo.nombres(q); return MEP.fractions5.ecrire({ k: s.k, l: s.k, p: s.T[0] * s.k, r: s.d, n: s.res, m: s.d }); },
    // Une ligne du calcul, avec x à la place du terme transformé.
    ligne: function (q, x) { const C = MEP.fractions5, u = q.termes[1 - q.change], y = C.terme(u[0], u[1]); return q.change ? [y, C.signe(q.plus), x] : [x, C.signe(q.plus), y]; },
    explication: function (q) {
      const F = MEP.fractions, C = MEP.fractions5, s = exo.nombres(q);
      return [(s.T[1] === 1 ? s.T[0] + ' s’écrit ' : 'On écrit la fraction avec le dénominateur ' + s.d + ' : '), s.T[1] === 1 ? F.fr(s.T[0], 1) : '', s.T[1] === 1 ? '. On multiplie par ' + s.k + ' : ' : s.d + ' = ' + s.T[1] + ' × ' + s.k + '. ',
        C.calculs(q.lettre, [exo.ligne(q, F.produits(s.T[0], s.k, s.T[1], s.k)), exo.ligne(q, F.fr(s.T[0] * s.k, s.d)).concat(' = ', F.fr(s.res, s.d))])];
    },
    consigne: function (q, champ) {
      const C = MEP.fractions5, s = exo.nombres(q);
      return [MEP.fractions.p('Complète pour effectuer cette ' + (q.plus ? 'addition' : 'soustraction') + ' :'), C.calculs(q.lettre, [exo.ligne(q, C.terme(s.T[0], s.T[1])),
        exo.ligne(q, MEP.fraction([s.T[0] + ' × ', champ('k')], [s.T[1] + ' × ', champ('l')])), exo.ligne(q, MEP.fraction(champ('p'), champ('r'))).concat(' = ', MEP.fraction(champ('n'), champ('m')))])];
    },
    saisie: { type: 'champs', touches: '1234567890'.split(''), champs: { k: { max: 3, etiquette: 'Facteur du numérateur' }, l: { max: 3, etiquette: 'Facteur du dénominateur' }, p: { max: 3, etiquette: 'Nouveau numérateur' }, r: { max: 3, etiquette: 'Nouveau dénominateur' }, n: { max: 3, etiquette: 'Numérateur du résultat' }, m: { max: 3, etiquette: 'Dénominateur du résultat' } } },
    exemples: function (q) {
      const s = exo.solution(q), A = MEP.fractions5.avec;
      return [[A(s, { n: String(Number(s.n) + 1) }), 'resultat'], [A(s, { k: String(Number(s.k) + 1) }), 'faux'], [A(s, { m: '0' }), 'zero'], [A(s, { p: '' }), 'incomplet'], [A(s, { r: '0' + s.r }), 'zeros']]
        .concat(2 * s.n < 1000 && 2 * s.m < 1000 ? [[A(s, { n: String(2 * s.n), m: String(2 * s.m) }), 'juste']] : []);
    },
    aide: function (zone) {
      const F = MEP.fractions;
      zone.append(F.p('Pour ajouter ou soustraire deux fractions, il faut d’abord les écrire avec le même dénominateur.'),
        F.p(['Exemple : ', F.ensemble([F.fr(3, 7), ' + ', F.fr(5, 21)])]),
        F.liste([['21 est un multiple de 7 : 21 = 7 × 3. Donc ', F.ensemble([F.fr(3, 7), ' = ', F.produits(3, 3, 7, 3), ' = ', F.fr(9, 21)]), '.'],
          ['On ajoute alors les numérateurs : ', F.ensemble([F.fr(9, 21), ' + ', F.fr(5, 21), ' = ', F.fr(14, 21)]), '.'], ['Un entier s’écrit comme une fraction de dénominateur 1 : ', F.ensemble(['5 = ', F.fr(5, 1), ' = ', F.produits(5, 4, 1, 4), ' = ', F.fr(20, 4)]), '.']]));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
