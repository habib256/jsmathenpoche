/*
 * 3N2s4ex9.js — « Factoriser en deux temps »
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
    id: '3N2s4ex9',
    titre: 'Factoriser en deux temps',
    questions: 5,
    essais: 2,
    modules: ['expressions', 'formules', 'exercices/communs/4N4s2lignes', 'exercices/communs/3N2s1calculs', 'exercices/communs/3N2s4factoriser'],
    get remarques() { return MEP.factoriser3N2.remarques(['un', 'zero', 'reduire']); },
    get messages() { return MEP.factoriser3N2.messages(['faux', 'autre', 'partiel', 'identite', 'carres', 'moins']); },

    // Les questions 1 et 2 portent sur la même expression A, les questions 3 et 4 sur la même expression B.
    preparer: function (alea) {
      const F = MEP.factoriser3N2, a = F.paire(alea, 2, 5, 2, 6), v = F.paire(alea, 2, 9, 1, 9, function (t) { return t[0] !== a[0]; }), w = MEP.identites3N2.jusqua(function () { return [alea.entier(2, 9)].concat(F.paire(alea, 2, 9, 1, 9)); }, function (t) { return t[0] !== t[2]; });
      return { a: a, v: v, b: w };
    },
    tirer: function (numero, alea, partie) {
      const F = MEP.factoriser3N2, M = MEP.lignesLitterales, p = F.p, s = F.s, d = partie.serie, carres = function (a, b) { return M.S([[a * a, 'x²'], [-b * b, '']]); };
      if (numero === 1 || numero === 2) {
        const a = d.a[0], b = d.a[1], debut = carres(a, b), plus = p(a, b), moins = p(a, -b), V = p(d.v[0], -d.v[1]), A = debut + '+' + plus + V;
        if (numero === 1) return F.difference(a, b, 'On veut factoriser l’expression $A=' + A + '$.', 'Commence par factoriser $' + debut + '$ : tu pourras, à la question suivante, en déduire une factorisation de $A$.');
        const net = p(a + d.v[0], -b - d.v[1]);
        return F.direct('A', A, plus + net, [moins + plus + '+' + plus + V, plus + '[' + moins + '+' + V + ']', plus + net], {
          phrase: 'Tu sais maintenant que $' + debut + '=' + plus + moins + '$. On peut donc écrire $A=' + plus + moins + '+' + plus + V + '$. Factorise $A$.' + F.BROUILLON, dire: '$' + plus + '$ est un facteur commun :', justes: [{ r: net + plus }], essais: [[{ r: plus + '[' + s(a, -b) + '+' + s(d.v[0], -d.v[1]) + ']' }, 'reduire']] });
      }
      if (numero === 3 || numero === 4) {
        const c = d.b[0], k = d.b[1], n = d.b[2], debut = M.S([[1, 'x²'], [-2 * c, 'x'], [c * c, '']]), C = p(1, -c), V = p(k, -n), B = debut + '−' + C + V;
        if (numero === 3) return F.seul(debut, C + '²', 'x²−2×x×' + c + '+' + c + '²', {
          phrase: 'On veut factoriser l’expression $B=' + B + '$.', note: 'Commence par factoriser $' + debut + '$ : tu pourras, à la question suivante, en déduire une factorisation de $B$.',
          ligne: { pieges: [['identite', C + p(1, c)]] },
          textes: { identite: 'Attention ! a²−2ab+b² = (a−b)²' }, dire: 'On reconnaît $a²−2ab+b²=(a−b)²$ avec $a=x$ et $b=' + c + '$ :', justes: [{ r: C + C }, { r: p(-1, c) + '²' }], essais: [[{ r: 'x²−2×x×' + c + '+' + c + '²' }, 'autre'], [{ r: '(' + s(1, -c) + '+0)²' }, 'reduire']] });
        const net = p(1 - k, n - c);
        return F.direct('B', B, C + net, [C + '²−' + C + V, C + '[' + C + '−' + V + ']', C + '[' + s(1, -c) + '−' + k + 'x+' + n + ']', C + net], {
          phrase: 'Tu sais maintenant que $' + debut + '=' + C + '²$. On peut donc écrire $B=' + C + '²−' + C + V + '$. Factorise $B$.' + F.BROUILLON, dire: '$' + C + '$ est un facteur commun :', ligne: { pieges: [['moins', C + p(1 - k, -c - n)]] }, justes: [{ r: net + C }], essais: [[{ r: C + '[' + s(1, -c) + '−' + k + 'x+' + n + ']' }, 'reduire']] });
      }
      const t = F.paire(alea, 2, 9, 2, 9), a = t[0], b = t[1], n = F.autre(alea, 1, 9, [b]), C = p(a, -b), D = p(a, b), U = p(1, n), debut = carres(a, b), depart = C + U + '−(' + debut + ')', net = p(1 - a, n - b);
      return F.direct('C', depart, C + net, [C + U + '−' + C + D, C + '[' + U + '−' + D + ']', C + '[' + s(1, n) + '−' + a + 'x−' + b + ']', C + net], {
        phrase: 'Factorise l’expression $C=' + depart + '$.', note: 'Commence par factoriser $' + debut + '$, puis déduis-en une factorisation de $C$. Un brouillon est utile pour cette factorisation en deux étapes.', dire: '$' + debut + '=' + C + D + '$, donc $' + C + '$ est un facteur commun :',
        ligne: { pieges: [['moins', C + p(1 - a, n + b)]] }, justes: [{ r: net + C }], essais: [[{ r: C + '[' + s(1, n) + '−' + a + 'x−' + b + ']' }, 'reduire']] });
    },
    aide: function (zone) {
      MEP.identites3N2.aide(zone, ['Une partie de l’expression peut cacher le facteur commun. On la factorise d’abord avec une identité remarquable.',
        [['G', '(49y²−100)+(7y+10)(y−12)'], ['', '(7y−10)(7y+10)+(7y+10)(y−12)', 'car 49y²−100 = (7y)²−10²'], ['', '(7y+10)[(7y−10)+(y−12)]', '(7y+10) est le facteur commun'], ['', '(7y+10)(8y−22)', 'on réduit']],
        'Rappels : $a²−b²=(a−b)(a+b)$ ; $a²+2ab+b²=(a+b)²$ ; $a²−2ab+b²=(a−b)²$.', 'Après un signe −, on change le signe de chaque terme de la parenthèse supprimée.']);
    }
  };
  // Le reste est commun : voir exercices/communs/3N2s4factoriser.js.
  ['verifier', 'fautes', 'solution', 'autresJustes', 'exemples'].forEach(function (nom) { if (!exo[nom]) exo[nom] = function (q, r) { return MEP.factoriser3N2[nom](q, r); }; });
  ['consigne', 'explication', 'saisie'].forEach(function (nom) { if (!exo[nom]) exo[nom] = function (q, champ) { return MEP.identites3N2[nom](q, champ); }; });

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
