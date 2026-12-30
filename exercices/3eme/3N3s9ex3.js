/*
 * 3N3s9ex3.js — « Questions de signes »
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
    id: '3N3s9ex3',
    titre: 'Questions de signes',
    questions: 10,
    essais: 1,
    modules: ['deroulement', 'champs', 'choix', 'formules', 'figures', 'nombres', 'nombres-reels', 'expressions', 'exercices/communs/3N3s7radicaux'],
    get remarques() { return MEP.radicaux3N3s7.REMARQUES; },
    get messages() { return MEP.radicaux3N3s7.choisir(MEP.radicaux3N3s7.MESSAGES, ['faux', 'signe']); },
    preparer: function (alea) {
      const R = MEP.radicaux3N3s7, n = function (min) { return alea.entier(min, 11); }, s = {};
      const l = R.jusqua(function () { return [n(2), n(2)]; }, function (t) { return t[0] !== t[1] && R.libre(t[0]) && R.libre(t[1]); });
      s.a = l[0]; s.b = l[1];
      s.f = R.jusqua(function () { return [n(2), n(2)]; }, function (t) { return t[0] < t[1] && R.pgcd(t[0], t[1]) === 1; });
      s.g = R.jusqua(function () { return [n(2), n(2)]; }, function (t) { return t[0] > t[1] && R.pgcd(t[0], t[1]) === 1; });
      s.h = R.jusqua(function () { const b = n(2); return [Math.floor(Math.sqrt(b)), b]; }, function (t) { return t[0] > 1 && R.libre(t[1]); });
      s.i = R.jusqua(function () { return [n(2), n(2)]; }, function (t) { return R.libre(t[0]) && t[0] < t[1] * t[1]; });
      s.j = R.jusqua(function () { return [alea.entier(1, 10), alea.entier(2, 9), n(2)]; }, function (t) { return R.libre(t[2]) && t[0] * t[0] < t[1] * t[1] * t[2]; });
      return s;
    },
    tirer: function (numero, alea, partie) { return Object.assign({ numero: numero, ordre: alea.melange(['r', 's', 't']), sens: [alea.entier(0, 1), alea.entier(0, 1)] }, partie.serie); },
    temps: function (q) {
      const R = MEP.radicaux3N3s7, n = q.numero, chiffres = '1234567890'.split(''), rappel = ['Si $a$ est positif, $√(a²) = a$ et si $a$ est négatif, $√(a²) = −a$ (l’opposé de $a$).'];
      const deux = function (l, k) { return q.sens[k] ? [l[1], l[0]] : l; }, signes = function (bon, k) { return { bon: bon, choix: deux([['p', 'positif'], ['n', 'négatif']], k), etiquette: 'Signe' }; };
      const f = function (t) { return t[0] + '/' + t[1]; };
      const question = {
        1: function () {
          return { lignes: ['La propriété « si $a$ est positif, $√(a²) = a$ » ne peut pas s’appliquer directement pour simplifier l’écriture de $√((−' + q.a + ')²)$, car $−' + q.a + '$ est négatif.', 'Mais en utilisant le fait que deux nombres opposés ont le même carré, on obtient que $√((−' + q.a + ')²) = √(' + q.a + '²) = {x}$'],
            x: { x: { nombre: String(q.a), relatif: true, max: 5 } }, faux: [[{ x: '−' + q.a }, 'signe']], explication: ['$' + q.a + '$ est positif, donc $√(' + q.a + '²) = ' + q.a + '$.'] };
        },
        2: function () {
          return { lignes: ['Tu as constaté à la question précédente que $√((−' + q.a + ')²)$ n’était pas égal à $−' + q.a + '$, mais à l’opposé de $−' + q.a + '$, c’est-à-dire $' + q.a + '$.', 'Ce résultat est généralisable : si $a$ est un nombre négatif, alors son opposé $x = −a$ est positif, et deux nombres opposés ayant le même carré, on obtient que $√(a²) = √(x²)$ et, comme $x$ est positif, on a $√(x²) = x$.', 'On a donc $√(a²) = {x}$'],
            x: { x: { un: ['−a', 'x'], formule: true, touches: ['a', 'x', '−'], max: 3 } }, autres: [{ x: 'x' }], faux: [[{ x: 'a' }, 'faux'], [{ x: '−x' }, 'faux']], explication: ['$√(a²) = √(x²) = x = −a$ : quand $a$ est négatif, $√(a²)$ est l’opposé de $a$.'] };
        },
        3: function () {
          const c = { formule: true, touches: chiffres.concat('π', '−'), max: 5 };
          return { lignes: rappel.concat('En faisant attention au signe, simplifie :', '$√((−' + q.b + ')²) = {x}$', '$√((−π)²) = {y}$'), x: { x: Object.assign({ un: [String(q.b)] }, c), y: Object.assign({ un: ['π'] }, c) },
            faux: [[{ x: '−' + q.b, y: 'π' }, 'faux'], [{ x: String(q.b), y: '−π' }, 'faux']], explication: ['$−' + q.b + '$ et $−π$ sont négatifs, donc on prend leurs opposés : $√((−' + q.b + ')²) = ' + q.b + '$ et $√((−π)²) = π$.'] };
        },
        4: function () {
          const F = f(q.f), G = f(q.g), c = function (t, bon, k) { return { bon: bon, choix: deux([['p', '$1−' + t + '$'], ['n', '$' + t + '−1$']], k), etiquette: 'Forme simplifiée' }; };
          return { lignes: rappel.concat('En faisant attention au signe, simplifie :', '$A = √((1−' + F + ')²)$ donc $A =$ {x}', '$B = √((1−' + G + ')²)$ donc $B =$ {y}'), x: { x: c(F, 'p', 0), y: c(G, 'n', 1) }, toujours: true,
            explication: ['$' + F + '$ est inférieur à 1, donc $1−' + F + '$ est positif : $A = 1−' + F + '$', '$' + G + '$ est supérieur à 1, donc $1−' + G + '$ est négatif : $B = ' + G + '−1$', 'Remarque : $1−' + F + '$ et $' + F + '−1$ sont deux nombres opposés ; il en est de même de $1−' + G + '$ et $' + G + '−1$.'] };
        },
        5: function () {
          const c = function (e) { return { expr: e, touches: chiffres.concat('π', '+', '−'), max: 8 }; };
          return { lignes: rappel.concat('Complète par les bonnes propositions puis simplifie :', '$π−3$ est {s}', '$√((π−3)²) = {x}$', '$π−4$ est {t}', '$√((π−4)²) = {y}$'), x: { s: signes('p', 0), x: c('π−3'), t: signes('n', 1), y: c('4−π') },
            autres: [{ s: 'p', x: '−3+π', t: 'n', y: '−π+4' }], faux: [[{ s: 'p', x: 'π−3', t: 'n', y: 'π−4' }, 'faux'], [{ s: 'p', x: '0,14', t: 'n', y: '4−π' }, 'faux'], [{ s: 'p', x: 'π+3', t: 'n', y: '4−π' }, 'faux']].filter(function (e) { return e[0].x !== '0,14'; }),
            explication: ['$π$ est compris entre 3 et 4 : $π−3$ est positif, donc $√((π−3)²) = π−3$', '$π−4$ est négatif, donc $√((π−4)²) = −(π−4) = 4−π$'] };
        },
        6: function () {
          const a = q.h[0], b = q.h[1], u = a + '−√' + b, v = (a + 1) + '−√' + b, c = function (x, y, bon, k) { return { bon: bon, choix: deux([['p', '$' + x + '$'], ['n', '$' + y + '$']], k), etiquette: 'Forme simplifiée' }; };
          return { lignes: rappel.concat('Complète par les bonnes propositions :', '$' + u + '$ est {s}', '$C = √((' + u + ')²)$ donc $C =$ {x}', '$' + v + '$ est {t}', '$D = √((' + v + ')²)$ donc $D =$ {y}'),
            x: { s: signes('n', 0), x: c(u, '√' + b + '−' + a, 'n', 1), t: signes('p', 0), y: c(v, '√' + b + '−' + (a + 1), 'p', 1) },
            explication: ['$' + a + '² = ' + a * a + '$ et $' + (a + 1) + '² = ' + (a + 1) * (a + 1) + '$, donc $√' + b + '$ est compris entre ' + a + ' et ' + (a + 1) + '.', 'Le nombre $' + u + '$ est négatif, donc $C = −(' + u + ') = √' + b + '−' + a + '$', 'Le nombre $' + v + '$ est positif, donc $D = ' + v + '$'] };
        }
      };
      if (n < 7) { const o = question[n](); o.essais = 1; return [R.champs(o)]; }
      const o = { ordre: q.ordre, bon: 'r' }, g = function (l) { Object.keys(l).forEach(function (k) { l[k] = '$' + l[k] + '$'; }); return l; };
      let u, v, U, V, d, opp;
      if (n < 9) { u = '√' + q.i[0]; v = String(q.i[1]); U = q.i[0]; V = q.i[1] * q.i[1]; d = R.rac(2 * q.i[1], q.i[0]); } else { u = String(q.j[0]); v = R.rac(q.j[1], q.j[2]); U = q.j[0] * q.j[0]; V = q.j[1] * q.j[1] * q.j[2]; d = R.rac(2 * q.j[0] * q.j[1], q.j[2]); }
      const D = u + '−' + v, bon = (U + V) + '−' + d;
      opp = v + '−' + u;
      if (n % 2) {
        o.lignes = ['Développe et réduis $E = (' + D + ')²$ :'];
        o.choix = g({ r: 'E = ' + bon, s: 'E = ' + R.n(U - V) + '−' + d, t: 'E = ' + (U + V) });
        o.explication = ['$E = ' + (n === 7 ? '(' + u + ')²' : u + '²') + '−2×' + u + '×' + v + '+' + (n === 7 ? v + '²' : '(' + v + ')²') + ' = ' + U + '−' + d + '+' + V + ' = ' + bon + '$'];
      } else {
        o.lignes = rappel.concat('On a montré que $(' + D + ')² = ' + bon + '$.', 'En faisant attention au signe, déduis-en une écriture simplifiée de :', '$F = √(' + bon + ')$');
        o.choix = g({ r: 'F = ' + opp, s: 'F = ' + bon, t: 'F = ' + D });
        o.explication = ['$F = √((' + D + ')²)$', '$' + (n === 8 ? '(' + u + ')' : u) + '² = ' + U + '$ et $' + (n === 8 ? v : '(' + v + ')') + '² = ' + V + '$ : $' + u + '$ est plus petit que $' + v + '$, donc $' + D + '$ est négatif.', '$F = −(' + D + ') = ' + opp + '$'];
      }
      return [R.choix(o)];
    },
    aide: function (zone) {
      MEP.radicaux3N3s7.aide(zone, ['$√b$ désigne toujours un nombre positif.', '• Si $a$ est positif, $√(a²) = a$. Exemple : $√(13²) = 13$.', '• Si $a$ est négatif, $√(a²) = −a$, l’opposé de $a$. Exemple : $√((−13)²) = 13$.',
        'Pour une différence, cherche d’abord son signe. Exemple : $5−√(30)$ est négatif, car $√(30)$ est plus grand que $√(25)$, donc $√((5−√(30))²) = −(5−√(30)) = √(30)−5$.', 'Pour développer : $(a−b)² = a²−2ab+b²$.']);
    }
  };
  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
