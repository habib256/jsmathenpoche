/*
 * 4N4s6ex2.js — « Calcul littéral et fractions »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  // Fraction irréductible [n, d], d positif.
  const simple = function (n, d) { const g = MEP.litteral.pgcd(Math.abs(n), Math.abs(d)) * (d < 0 ? -1 : 1); return [n / g, d / g]; };
  const texte = function (f, l) { return (f[1] === 1 ? (Math.abs(f[0]) === 1 && l ? '' : Math.abs(f[0])) : Math.abs(f[0]) + '/' + f[1]) + (l || ''); };
  // Somme de termes [fraction, partie littérale], le signe devant chaque terme.
  const somme = function (l) { return l.filter(function (t) { return t[0][0]; }).map(function (t, i) { return (t[0][0] < 0 ? '−' : i ? '+' : '') + texte(t[0], t[1]); }).join(''); };
  const exo = {
    id: '4N4s6ex2',
    titre: 'Calcul littéral et fractions',
    questions: 5,
    essais: 2,
    outils: ['brouillon'],
    modules: ['expressions', 'exercices/communs/4N4litteral', 'exercices/communs/4N4s5resultat', 'formules'],
    remarques: { vide: 'Il faut compléter la dernière ligne !', ecriture: 'Ton expression est mal écrite !', parenthese: 'Il manque une parenthèse !', signes: 'Deux signes à la suite : il manque des parenthèses !', lettres: 'Tu as employé une lettre qui n’est pas dans l’énoncé !' },
    messages: { faux: 'Faux !', non_reduite: 'C’est égal, mais il faut réduire et simplifier au maximum !', non_developpee: 'Il reste des parenthèses : il faut développer le résultat !' },
    tirer: function (numero, alea) {
      const L = MEP.litteral, g = L.pgcd, n = function () { return alea.entier(2, 9); }, x = L.lettre(alea);
      const irr = function (l) { return l.every(function (p) { return g(p[0], p[1]) === 1; }); }, simp = function (l) { return l.every(function (p) { return g(Math.abs(p[0]), p[1]) > 1; }); };
      const petit = function (l) { return l.every(function (p) { const f = simple(p[0], p[1]); return f[0] !== 0 && Math.abs(f[0]) < 100 && f[1] < 100; }); };
      const t = L.jusqua(function () { const o = {}; 'abcdefghqmn'.split('').forEach(function (k) { o[k] = n(); }); return o; }, function (t) {
        const a = t.a, b = t.b, c = t.c, d = t.d, e = t.e, f = t.f, h = t.h, m = t.m, k = t.n, r = exo.coefficients(Object.assign({ numero: numero }, t));
        if (numero === 1) return b !== d && d !== t.g && irr([[a, b], [c, d], [e, d], [f, t.g]]) && simp([[a * d + b * e, b * d]]) && petit(r);
        if (numero === 2) return b !== k && d !== t.g && d !== t.q && irr([[a, b], [c, d], [e, d], [f, t.g], [h, t.q], [m, k]]) && r.some(function (p) { return simp([p]); }) && petit(r);
        if (numero === 3) return irr([[a, b], [c, d], [e, f]]) && simp(r) && petit(r);
        if (numero === 4) return irr([[a, b], [c, d], [e, f], [t.g, h]]) && r[1][0] !== 0 && simp(r) && petit(r);
        return irr([[c, d], [e, f], [m, k]]) && r[1][0] !== 0 && r[2][0] !== 0 && simp(r) && petit(r);
      });
      return Object.assign({ numero: numero, x: x, nom: L.nom(alea, [x]) }, t);
    },
    lettres: function (q) { return [q.x]; },
    // Coefficients [numérateur, dénominateur] non simplifiés, du plus haut degré au terme constant.
    coefficients: function (q) {
      const a = q.a, b = q.b, c = q.c, d = q.d, e = q.e, f = q.f, g = q.g, h = q.h, m = q.m, n = q.n;
      if (q.numero === 1) return [[a * d + b * e, b * d], [c * g - f * d, d * g]];
      if (q.numero === 2) return [[a * n + b * m, b * n], [e * g - f * d, d * g], [h * d - c * q.q, q.q * d]];
      if (q.numero === 3) return [[a * c, b * d], [a * e, b * f]];
      if (q.numero === 4) return [[a * e, b * f], [a * g * d * f - c * e * b * h, b * h * d * f], [-c * g, d * h]];
      return [[m * e, f * n], [b * f * g * n - a * e * h * g * n - m * a * f, a * g * f * n], [h * a * d - c * g, g * a * d]];
    },
    // Expression, étapes, réponse.
    calcul: function (q) {
      const x = q.x, x2 = x + '²', a = q.a, b = q.b, c = q.c, d = q.d, e = q.e, f = q.f, g = q.g, h = q.h, m = q.m, n = q.n, r = exo.coefficients(q), lit = r.length === 3 ? [x2, x, ''] : [x, ''];
      const S = function (u, v) { return simple(u, v); }, T = function (l) { return somme(l); };
      const fin = T(r.map(function (p, i) { return [simple(p[0], p[1]), lit[i]]; }));
      const fr = function (u, v) { return u + '/' + v; };
      if (q.numero === 1) return [T([[[a, b], x], [[c, d], ''], [[e, d], x], [[-f, g], '']]), '(' + fr(a, b) + '+' + fr(e, d) + ')' + x + '+' + fr(c, d) + '−' + fr(f, g),
        '(' + fr(a * d, b * d) + '+' + fr(e * b, b * d) + ')' + x + '+' + fr(c * g, d * g) + '−' + fr(f * d, d * g), fin];
      if (q.numero === 2) return [T([[[a, b], x2], [[-c, d], ''], [[e, d], x], [[-f, g], x], [[h, q.q], ''], [[m, n], x2]]),
        '(' + fr(a, b) + '+' + fr(m, n) + ')' + x2 + '+(' + fr(e, d) + '−' + fr(f, g) + ')' + x + '−' + fr(c, d) + '+' + fr(h, q.q),
        '(' + fr(a * n, b * n) + '+' + fr(m * b, b * n) + ')' + x2 + '+(' + fr(e * g, d * g) + '−' + fr(f * d, d * g) + ')' + x + '−' + fr(c * q.q, d * q.q) + '+' + fr(h * d, d * q.q), fin];
      if (q.numero === 3) return [fr(a, b) + '(' + fr(c, d) + x + '+' + fr(e, f) + ')', fr(a, b) + '×' + fr(c, d) + x + '+' + fr(a, b) + '×' + fr(e, f), fr(a * c, b * d) + x + '+' + fr(a * e, b * f), fin];
      if (q.numero === 4) return ['(' + fr(a, b) + x + '−' + fr(c, d) + ')(' + fr(e, f) + x + '+' + fr(g, h) + ')',
        fr(a * e, b * f) + x2 + '+' + fr(a * g, b * h) + x + '−' + fr(c * e, d * f) + x + '−' + fr(c * g, d * h), T([[S(a * e, b * f), x2], [S(a * g, b * h), x], [S(-c * e, d * f), x], [S(-c * g, d * h), '']]), fin];
      return [fr(1, a) + '(' + b + x + '−' + fr(c, d) + ')−((' + e + x + ')/' + f + '−' + fr(1, g) + ')(' + h + '−' + fr(m, n) + x + ')',
        fr(b, a) + x + '−' + fr(c, a * d) + '−(' + fr(e * h, f) + x + '−' + fr(e * m, f * n) + x2 + '−' + fr(h, g) + '+' + fr(m, g * n) + x + ')',
        T([[S(b, a), x], [S(-c, a * d), ''], [S(-e * h, f), x], [S(e * m, f * n), x2], [S(h, g), ''], [S(-m, g * n), x]]), fin];
    },
    attendu: function (q) { const c = exo.calcul(q); return c[c.length - 1]; },
    verifier: function (q, r) { return MEP.resultat4N4s5.juger(r.fin, exo.attendu(q), exo.lettres(q)); },
    fautes: function () { return ['fin']; },
    solution: function (q) { return { ligne: '', fin: exo.attendu(q) }; },
    explication: function (q) {
      return [q.numero < 3 ? 'On regroupe les termes semblables, on met les fractions au même dénominateur, puis on simplifie :' : 'On développe, on réduit, puis on simplifie les fractions :', MEP.resultat4N4s5.lignes(q.nom, exo.calcul(q))];
    },
    consigne: function (q, champ) {
      const R = MEP.resultat4N4s5, n = q.nom + ' = ';
      return [R.p([R.F(q.x), ' désigne un nombre quelconque. ' + (q.numero < 3 ? 'Réduis' : 'Développe et réduis') + ' l’expression ' + q.nom + ', et simplifie les fractions :']), R.lignes(q.nom, [exo.calcul(q)[0]]),
        R.p('Tu peux te servir de cette ligne de calcul, qui ne sera pas évaluée :'), R.p([n, champ('ligne')]), R.p('Donne le résultat final :'), R.p([n, champ('fin')])];
    },
    saisie: function (q) {
      const s = MEP.resultat4N4s5.saisie([q.x], ['/'], 30);
      s.champs.ligne.max = 60;
      return s;
    },
    exemples: function (q) {
      const f = function (t) { return { ligne: '', fin: t }; }, c = exo.calcul(q), fin = exo.attendu(q), r = exo.coefficients(q), p = r[0], l = r.length === 3 ? q.x + '²' : q.x;
      return [[f(2 * p[0] + '/' + 2 * p[1] + l + fin.slice(fin.indexOf(l) + l.length)), 'non_reduite'], [f('1×(' + fin + ')'), 'non_developpee'], [f(fin + '+'), 'ecriture'], [{ ligne: '3+', fin: fin }, 'juste'], [{ ligne: fin, fin: '' }, 'vide'], [f(fin.replace('/', '×')), 'faux']].slice(0, fin.indexOf('/') < 0 ? 5 : 6);
    },
    aide: function (zone) {
      const R = MEP.resultat4N4s5, F = R.F;
      zone.append(R.p('Exemple 1 : on regroupe les termes semblables, puis on met les fractions au même dénominateur.'),
        R.lignes('G', ['3/10k+1/4−1/15k', '(3/10−1/15)k+1/4', '(9/30−2/30)k+1/4', '7/30k+1/4']),
        R.p('Exemple 2 : on développe, puis on simplifie chaque fraction.'),
        R.lignes('H', ['10/11(3/20k−7/15)', '30/220k−70/165', '3/22k−14/33']),
        R.p(['Pour écrire ', F('7/30k'), ', tape 7/30 puis la lettre, ou bien 7k/30 : les deux écritures conviennent.']));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
