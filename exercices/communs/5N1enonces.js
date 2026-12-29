/*
 * 5N1enonces.js — seize calculs et leurs énoncés en français (5N1s4ex1 et 5N1s4ex2)
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
// À charger après « nombres » et « 5N1calculs ». Une question est { n: numéro du calcul, a, b, c, d, ordre }.
(function (racine) {
  'use strict';
  const MEP = racine.MEP;

  const FORMES = [
    // [juste], [deux calculs faux], [deux énoncés faux et le calcul qu'ils décrivent]
    [['a+b×c', 'La somme de a et du produit de b par c.'], ['a×b+c', '(a+b)×c'],
      [['Le produit de c par la somme de a et de b.', 'c×(a+b)'], ['La somme du produit de a par b et de c.', 'a×b+c']]],
    [['a+b÷c', 'La somme de a et du quotient de b par c.'], ['a÷b+c', 'a÷(b+c)'],
      [['La somme de a et du quotient de c par b.', 'a+c÷b'], ['Le quotient de c par la somme de a et de b.', 'c÷(a+b)']]],
    [['a−b×c', 'La différence entre a et le produit de b par c.'], ['a×b−c', '(a−b)×c'],
      [['Le produit de la différence entre a et b par c.', '(a−b)×c'], ['La différence entre le produit de a par b et c.', 'a×b−c']]],
    [['a−(b+c)', 'La différence entre a et la somme de b et de c.'], ['a−b+c', 'a−(b−c)'],
      [['La somme de la différence entre a et b et de c.', '(a−b)+c'], ['La différence entre la somme de a et de b et c.', '(a+b)−c']]],
    [['(a+b)×c', 'Le produit de la somme de a et de b par c.'], ['a×(b+c)', 'a+b×c'],
      [['La somme de a et du produit de b par c.', 'a+b×c'], ['Le produit de a par la somme de b et de c.', 'a×(b+c)']]],
    [['(a−b)×c', 'Le produit de la différence entre a et b par c.'], ['a×(b−c)', 'a−b×c'],
      [['La différence entre a et le produit de b par c.', 'a−b×c'], ['La différence entre le produit de a par c et b.', 'a×c−b']]],
    [['a÷b−c', 'La différence entre le quotient de a par b et c.'], ['b÷a−c', 'a÷(b−c)'],
      [['La différence entre a et le quotient de b par c.', 'a−b÷c'], ['Le quotient de a par la différence entre b et c.', 'a÷(b−c)']]],
    [['a÷(b+c)', 'Le quotient de a par la somme de b et de c.'], ['a÷b+c', '(b+c)÷a'],
      [['La somme du quotient de a par b et de c.', 'a÷b+c'], ['Le quotient de la somme de b et de c par a.', '(b+c)÷a']]],
    [['(a−b)÷c', 'Le quotient de la différence entre a et b par c.'], ['a−b÷c', 'c÷(a−b)'],
      [['Le quotient de c par la différence entre a et b.', 'c÷(a−b)'], ['La différence entre a et le quotient de b par c.', 'a−b÷c']]],
    [['a×(b+c)', 'Le produit de a par la somme de b et de c.'], ['a×b+c', '(a+b)÷c'],
      [['La somme du produit de a par b et de c.', 'a×b+c'], ['Le produit de la somme de a et de b par c.', '(a+b)×c']]],
    [['a×(b−c)', 'Le produit de a par la différence entre b et c.'], ['a×b−c', '(a−b)×c'],
      [['La différence entre le produit de a par b et c.', 'a×b−c'], ['Le produit de la somme de a et de b par c.', '(a+b)×c']]],
    [['a÷(b−c)', 'Le quotient de a par la différence entre b et c.'], ['a÷b−c', '(b−c)÷a'],
      [['Le quotient de la différence entre b et c par a.', '(b−c)÷a'], ['La différence entre le quotient de a par b et c.', 'a÷b−c']]],
    [['a×b−c÷d', 'La différence entre le produit de a par b et le quotient de c par d.'], ['a−b×c÷d', 'a×c−b÷d'],
      [['Le produit de a par le quotient de d par la différence entre b et c.', 'a×(d÷(b−c))'], ['Le produit de a par la différence entre b et le quotient de c par d.', 'a×(b−c÷d)']]],
    [['(a−b)×(c+d)', 'Le produit de la différence entre a et b par la somme de c et de d.'], ['a−b×c+d', '(a−b)×c+d'],
      [['La différence entre a et le produit de b par la somme de c et de d.', 'a−b×(c+d)'], ['La somme du produit de la différence entre a et b par c et de d.', '(a−b)×c+d']]],
    [['(a+b)÷(c×d)', 'Le quotient de la somme de a et de b par le produit de c par d.'], ['a+b÷c×d', 'a+b÷(c×d)'],
      [['Le quotient du produit de c par d par la somme de a et de b.', '(c×d)÷(a+b)'], ['La somme de a et du quotient de b par le produit de c par d.', 'a+b÷(c×d)']]],
    [['a×(b+c÷d)', 'Le produit de a par la somme de b et du quotient de c par d.'], ['a×b+c÷d', 'a×(b+c)÷d'],
      [['Le produit de a par le quotient de la somme de b et de c par d.', 'a×((b+c)÷d)'], ['La somme du produit de a par b et du quotient de c par d.', 'a×b+c÷d']]]
  ];
  const NOMS = { La: { somme: ['une somme', 'l’addition'], 'différence': ['une différence', 'la soustraction'] }, Le: { produit: ['un produit', 'la multiplication'], quotient: ['un quotient', 'la division'] } };

  const E = MEP.enonces = {
    // Nombres de chaque calcul, comme dans l'original ; deuxieme : tirage de l'exercice 2.
    nombres: function (n, R, deuxieme) {
      let a = R(2, 10), b = R(2, 10), c = R(2, 10), d;
      switch (n) {
        case 2: b = deuxieme ? R(11, 19) : R(2, 20); break;
        case 3: b = R(2, 7); c = R(2, 7); a = b * c + R(2, 10); break;
        case 4: a = b + c + R(1, 9); break;
        case 6: a = b + R(2, 10); break;
        case 7: c = R(1, 10); a = b * (R(2, 6) + c); break;
        case 8: a = R(10, 20); b = R(1, 10); break;
        case 9: a = b + R(1, 20); c = R(2, 6); break;
        case 10: b = R(1, 10); break;
        case 11: c = R(1, 10); b = c + R(2, 10); break;
        case 12: a = R(10, 20); c = R(1, 10); b = c + R(2, 10); break;
        case 13: d = R(2, 5); c = 3 * R(1, 6); do { a = R(2, 10); b = R(2, 10); } while (a * b * d <= c); break;
        case 14: b = R(1, 10); a = b + R(1, 6); c = R(2, 5); d = R(1, 6); break;
        case 15: c = R(2, 5); d = R(1, 6); b = R(1, 10); do a = c * d * R(2, 5) - b; while (a < 1 && (b = R(1, 10))); break;
        case 16: d = R(2, 6); c = R(2, 19); b = R(1, 10); a = R(2, 9); break;
      }
      return { a: a, b: b, c: c, d: d };
    },
    mettre: function (t, q) { return t.replace(/(^|[^A-Za-zà-öø-ÿ’])([abcd])(?![a-zà-öø-ÿ])/g, function (m, avant, x) { return avant + q[x]; }); },
    // Les faux calculs ont une valeur, différente de la bonne : aucun n'est équivalent au calcul cherché.
    tirer: function (numero, alea, partie, deuxieme) {
      const n = partie.serie[numero - 1], f = FORMES[n - 1], faux = deuxieme ? f[2].map(function (p) { return p[1]; }) : f[1];
      let q, valeurs;
      const valeur = function (t) { return MEP.calculs.valeur(E.mettre(t, q)); };
      do {
        q = E.nombres(n, alea.entier, deuxieme);
        valeurs = [f[0][0]].concat(faux).map(valeur);
      } while (valeurs.indexOf(null) >= 0 || valeurs[1].egale(valeurs[0]) || valeurs[2].egale(valeurs[0]));
      return Object.assign(q, { n: n, ordre: alea.melange(['juste', 'faux1', 'faux2']) });
    },
    // Quatre calculs simples différents, puis un calcul à trois opérations.
    preparer: function (alea) { return alea.parmi(4, [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12]).concat(alea.entier(13, 16)); },
    juste: function (q) { return E.mettre(FORMES[q.n - 1][0][0], q); },
    phrase: function (q) { return E.mettre(FORMES[q.n - 1][0][1], q); },
    calculs: function (q) { return [FORMES[q.n - 1][0][0]].concat(FORMES[q.n - 1][1]).map(function (t) { return MEP.calculs.montrer(E.mettre(t, q)); }); },
    phrases: function (q) { return [FORMES[q.n - 1][0][1]].concat(FORMES[q.n - 1][2].map(function (p) { return p[0]; })).map(function (t) { return E.mettre(t, q); }); },
    choix: function (q, l) { return q.ordre.map(function (v) { return [v, l[['juste', 'faux1', 'faux2'].indexOf(v)]]; }); },
    nature: function (q) { const m = FORMES[q.n - 1][0][1].split(' '); return NOMS[m[0]][m[1]]; } // ['une somme', 'l’addition']
  };

  if (typeof module !== 'undefined') module.exports = MEP;
})(typeof window !== 'undefined' ? window : global);
