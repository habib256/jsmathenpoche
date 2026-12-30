/*
 * 3N3s3ex5.js — « Radicaux complexes »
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
    id: '3N3s3ex5',
    titre: 'Radicaux complexes',
    modules: ['nombres', 'nombres-reels', 'formules', 'champs', 'choix', 'deroulement', 'exercices/communs/3N3s1racines'],
    remarques: { vide: 'Il faut donner une réponse !' },
    messages: { faux: 'Faux !' },
    tirer: function (numero, alea) {
      const e = alea.entier, R = MEP.racines3N3, q = { rang: numero, ordre: alea.melange(['juste', 'x', 'y', 'z']) };
      const sans4 = function () { return R.jusqua(function () { return e(2, 8); }, function (x) { return x !== 4; }); };
      if (numero === 1) q.a = e(2, 4);
      if (numero === 2) Object.assign(q, { a: e(1, 9), b: sans4() });
      if (numero === 3) Object.assign(q, { a: e(1, 9), b: e(2, 8), c: sans4() });
      if (numero === 4) q.a = e(1, 3);
      if (numero === 5) q.a = e(4, 9);
      if (numero === 6 || numero === 7) Object.assign(q, R.jusqua(function () { return { a: e(10, 99), b: e(2, 8) }; }, function (x) { return !R.racine(x.a) && x.a - x.b > 10 && x.a > x.b * x.b === (numero === 6); }));
      if (numero === 8 || numero === 9) Object.assign(q, R.jusqua(function () { return { a: e(2, 8), b: e(2, 99) }; }, function (x) { return !R.racine(x.b) && x.a * x.a > x.b === (numero === 8); }));
      if (numero === 10) { // les deux racines intérieures sont entières, le résultat aussi
        const l = [];
        for (let c = 1; c < 10; c++) for (let m = c === 1 ? 2 : 1; m < 15; m++) for (let n = 1; n < 15; n++) { const b = m * m - c, a = n * n - m; if (a > 0 && a < 100 && b > 0 && b < 100) l.push([a, b, c * c]); }
        const x = alea.un(l);
        Object.assign(q, { a: x[0], b: x[1], c: x[2] });
      }
      return q;
    },
    decrire: function (q) {
      const a = q.a, b = q.b, c = q.c, k = q.rang, non = 'n’existe pas !', E = function (t) { return 'est égal à $' + t + '$'; }, carre = function (t) { return ['$' + t + '$ est positif, donc sa racine carrée existe et le carré de cette racine est $' + t + '$.']; };
      const approche = function (t) { return MEP.arrondiReel(t, 2).texte(); };
      let e, l, cor;
      if (k === 1) { e = '√(√(' + a * a * a * a + '))'; l = [E(a), E('√(' + a * a * a * a + ')'), E(a * a), non]; cor = ['$√(' + a * a * a * a + ') = ' + a * a + '$ donc $' + e + ' = √(' + a * a + ') = ' + a + '$.']; }
      if (k === 2) { const t = a + '+√' + b; e = '(√(' + t + '))²'; l = [E(t), E('√(' + a + '+' + b + ')'), E(a + b), non]; cor = carre(t); }
      if (k === 3) { const t = a + '+' + b + '√' + c; e = '(√(' + t + '))²'; l = [E(t), E(a + b + '√' + c), E(a + '+' + b + '×' + c + ' = ' + (a + b * c)), non]; cor = carre(t); }
      if (k === 4) { e = '(√(π−' + a + '))²'; l = [E('π−' + a), E(MEP.nb('3,14').moins(a).texte()), E('π²−' + a * a), non]; cor = ['$π ≈ 3,14$, donc $π−' + a + '$ est positif : la racine existe et son carré est $π−' + a + '$. La valeur 3,14 n’est qu’une valeur approchée de $π$.']; }
      if (k === 5) { e = '(√(π−' + a + '))²'; l = [non, E(MEP.nb(a).moins('3,14').texte()), E('π²−' + a * a), E('π−' + a)]; cor = ['$π ≈ 3,14$, donc $π−' + a + '$ est négatif : il n’a pas de racine carrée.']; }
      if (k === 6 || k === 7) {
        const t = '√(' + a + ')−' + b, d = a - b; e = '(√(' + t + '))²';
        l = [k === 6 ? E(t) : non, E('√(' + a + '−' + b + ') = √(' + d + ')'), E(a + '−' + b + ' = ' + d), k === 6 ? non : E(t)];
        cor = ['$√(' + a + ') ≈ ' + approche('√' + a) + '$, donc $' + t + '$ est ' + (k === 6 ? 'positif : la racine existe et son carré est $' + t + '$.' : 'négatif : il n’a pas de racine carrée.')];
      }
      if (k === 8 || k === 9) {
        const t = a + '−√(' + b + ')'; e = '(√(' + t + '))²';
        l = [k === 8 ? E(t) : non, E('√(' + a + '−' + b + ')'), E(b + '−' + a + ' = ' + MEP.racines3N3.n(b - a)), k === 8 ? non : E(t)];
        cor = ['$√(' + b + ') ≈ ' + approche('√' + b) + '$, donc $' + t + '$ est ' + (k === 8 ? 'positif : la racine existe et son carré est $' + t + '$.' : 'négatif : il n’a pas de racine carrée.')];
      }
      if (k === 10) {
        const R = MEP.racines3N3, u = R.racine(c), v = R.racine(b + u), r = R.racine(a + v), s = a + b + c, w = R.racine(s);
        e = '√(' + a + '+√(' + b + '+√(' + c + ')))';
        l = [E(r), E('√(' + a + '+' + b + '+' + c + ')') + (w ? ' $= ' : ' $≈ ') + (w || approche('√' + s)) + '$', E(a + '+' + b + '+' + c + ' = ' + s), non];
        cor = ['On calcule en partant de la racine la plus à l’intérieur.', '$√(' + c + ') = ' + u + '$ ; $√(' + b + '+' + u + ') = √(' + (b + u) + ') = ' + v + '$ ; $√(' + a + '+' + v + ') = √(' + (a + v) + ') = ' + r + '$.'];
      }
      return { enonce: ['Sélectionne la bonne réponse :', 'Le nombre $' + e + '$ :'], cas: { bon: 'juste', ordre: q.ordre, options: { juste: { t: l[0] }, x: { t: l[1] }, y: { t: l[2] }, z: { t: l[3] } } }, cor: cor };
    },
    aide: function (zone) {
      MEP.racines3N3.aide(zone, ['Si $a$ est un nombre positif, $(√a)² = a$, même si $a$ est un calcul.', 'Vérifie d’abord que le nombre écrit sous le radical est positif. Tu peux utiliser une valeur approchée : $√(120)$ est compris entre 10 et 11, car $10² = 100$ et $11² = 121$.', 'Donc $√(120)−10$ est positif, mais $√(120)−11$ est négatif et n’a pas de racine carrée.', 'Quand il y a plusieurs radicaux les uns dans les autres, commence par celui qui est le plus à l’intérieur.']);
    }
  };
  // consigne, saisie, verifier, solution… viennent de decrire(q) : voir exercices/communs/3N3s1racines.js.
  ['consigne', 'saisie', 'verifier', 'fautes', 'solution', 'explication', 'autresJustes', 'exemples'].forEach(function (nom) {
    exo[nom] = function (q) { return MEP.racines3N3.temps(exo.decrire(q))[nom].apply(null, arguments); };
  });

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
