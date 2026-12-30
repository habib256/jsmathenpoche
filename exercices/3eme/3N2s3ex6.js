/*
 * 3N2s3ex6.js — « Avec des fractions »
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
    id: '3N2s3ex6',
    titre: 'Avec des fractions',
    questions: 5,
    essais: 1,
    modules: ['choix', 'formules', 'exercices/communs/4N4s2lignes', 'exercices/communs/3N2s1calculs'],
    remarques: { vide: 'Il faut choisir une réponse !' },
    messages: {
      double: 'Faux ! Il manque le double produit 2ab.', moitie: 'Faux ! Le double produit est égal à 2ab, et non à ab.', carre: 'Faux ! Il faut mettre au carré chaque terme, avec son numérateur et son dénominateur.',
      signe: 'Faux ! (a − b)(a + b) = a² − b² : c’est une différence.', autre: 'Faux ! Cette expression est le développement de (a − b)².'
    },
    // q : signe s, a = [num, den] coefficient de x, b = [num, den] nombre ; propositions : [identifiant, formule]
    tirer: function (numero, alea) {
      const I = MEP.identites3N2, e = function (a, b) { return alea.entier(a, b); }, P = function (a, b) { return I.pgcd(a, b) === 1; }, nom = 'ABCDE'[numero - 1], conj = numero === 3 || numero === 5, s = conj ? '−' : alea.un(['+', '−']);
      const f = function (n, d, x) { const g = I.pgcd(n, d); n /= g; d /= g; return (d > 1 ? '(' + n + ')/(' + d + ')' : n === 1 && x ? '' : String(n)) + (x || ''); };
      let a, b;
      if (numero === 1) { a = [1, 1]; b = [1, alea.un([3, 5, 7, 9])]; }
      else if (numero < 4) { const t = I.jusqua(function () { return [e(2, 5), alea.un([3, 5, 7]), numero === 2 ? e(3, 5) : e(1, 5)]; }, function (t) { return P(t[0], t[1]) && P(t[0], t[2]); }); a = [t[0], t[1]]; b = [t[2], 1]; }
      else if (numero === 4) { const t = I.jusqua(function () { const u = e(2, 5), v = alea.un([3, 5, 7]); return [u, v, v * e(1, 3), u * e(1, 3)]; }, function (t) { return t[2] < 11 && t[3] < 11 && P(t[0], t[1]) && P(t[2], t[3]) && [1, 2, 3].indexOf(2 * t[0] * t[2] / (t[1] * t[3])) >= 0; }); a = [t[0], t[1]]; b = [t[2], t[3]]; }
      else { const t = I.jusqua(function () { const v = alea.un([3, 5, 7]); return [e(2, 5), v, v, e(2, 7)]; }, function (t) { return P(t[0], t[1]) && P(t[2], t[3]); }); a = [t[0], t[1]]; b = [t[2], t[3]]; }
      const x2 = f(a[0] * a[0], a[1] * a[1], 'x²'), c = f(b[0] * b[0], b[1] * b[1]), d = f(2 * a[0] * b[0], a[1] * b[1], 'x'), demi = f(a[0] * b[0], a[1] * b[1], 'x'), u = f(a[0], a[1], 'x'), v = f(b[0], b[1]), u2 = f(a[0], a[1], 'x²');
      const juste = conj ? x2 + '−' + c : x2 + s + d + '+' + c, p = [['juste', juste]];
      if (conj) p.push(['signe', x2 + '+' + c], ['carre', u2 + '−' + (numero === 5 ? v : c)], ['autre', x2 + '−' + d + '+' + c]);
      else if (numero === 4) p.push(['moitie', x2 + s + demi + '+' + c], ['carre', u2 + s + d + '+' + v], ['double', x2 + s + c]);
      else p.push(['double', x2 + s + c], numero === 1 ? ['moitie', x2 + s + demi + '+' + c] : ['carre2', u2 + s + d + '+' + c], ['carre', x2 + s + d + '+' + f(numero === 1 ? 1 : 2 * b[0], numero === 1 ? 2 * b[1] : 1)]);
      const cu = numero === 1 ? 'x²' : '(' + u + ')²', cv = b[1] > 1 ? '(' + v + ')²' : v + '²';
      return { nom: nom, conj: conj, depart: conj ? '(' + u + '−' + v + ')(' + u + '+' + v + ')' : '(' + u + s + v + ')²', a: u, b: v, detail: conj ? cu + '−' + cv : cu + s + '2×' + u + '×' + v + '+' + cv, juste: juste, identite: conj ? '(a−b)(a+b) = a²−b²' : s === '+' ? '(a+b)² = a²+2ab+b²' : '(a−b)² = a²−2ab+b²', propositions: alea.melange(p) };
    },
    verifier: function (q, r) { return !r ? 'vide' : r === 'carre2' ? 'carre' : r; },
    solution: function () { return 'juste'; },
    consigne: function (q) { const I = MEP.identites3N2; return [I.p('Parmi les expressions ci-dessous, trouve le développement de :'), MEP.lignesFormules([[q.nom, q.depart]]), I.p(I.quelconque(['x']))]; },
    saisie: function (q) { return { type: 'choix', choix: q.propositions.map(function (p) { return [p[0], MEP.formule(p[1])]; }) }; },
    exemples: function (q) { return q.propositions.map(function (p) { return [p[0], p[0] === 'carre2' ? 'carre' : p[0]]; }); },
    explication: function (q) { const I = MEP.identites3N2; return [I.p('On utilise l’identité $' + q.identite + '$ avec $a=' + q.a + '$ et $b=' + q.b + '$ :'), MEP.lignesFormules([[q.nom, q.depart], ['', q.detail], ['', q.juste]])]; },
    aide: function (zone) {
      MEP.identites3N2.aide(zone, ['Les identités remarquables restent vraies avec des fractions :', [[null, '(a+b)² = a²+2ab+b²'], [null, '(a−b)² = a²−2ab+b²'], [null, '(a−b)(a+b) = a²−b²']], 'Le carré d’une fraction : on met au carré le numérateur et le dénominateur.', [[null, '((8)/(11)x)² = (64)/(121)x²']], 'Exemple :', [['M', '(n+(1)/(8))²'], ['', 'n²+2×n×(1)/(8)+((1)/(8))²'], ['', 'n²+(1)/(4)n+(1)/(64)']]]);
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
