/*
 * 3N3s8ex6.js — « Équations se ramenant à x² = a »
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
    id: '3N3s8ex6',
    titre: 'Équations se ramenant à x² = a',
    questions: 5,
    essais: 1,
    modules: ['deroulement', 'champs', 'choix', 'formules', 'figures', 'nombres', 'nombres-reels', 'expressions', 'exercices/communs/3N3s7radicaux', 'exercices/communs/3N3s7equations'],
    get remarques() { return MEP.radicaux3N3s7.REMARQUES; },
    get messages() { return MEP.radicaux3N3s7.choisir(MEP.radicaux3N3s7.MESSAGES, ['faux', 'signe']); },
    tirer: function (numero, alea) {
      const R = MEP.radicaux3N3s7, e = function (n) { return alea.entier(2, n); }, carre = function (x) { return x > 0 && Math.sqrt(x) % 1 === 0; };
      const q = R.jusqua(function () { return { a: e(9), b: e(numero === 2 ? 99 : 9), c: e(numero > 3 ? 99 : 9), d: e(9) }; }, function (t) {
        if (numero === 1) return (t.c - t.b) % t.a === 0 && (t.c + t.b) % t.a === 0;
        if (numero === 2) return (t.b - t.c) % t.a === 0 && (t.b + t.c) % t.a === 0;
        if (numero === 3) return true;
        return numero === 4 ? carre((t.c - t.b * t.b) / (t.a * t.a)) : t.a * t.a !== t.d && carre((t.c - t.b * t.b) / (t.a * t.a - t.d));
      });
      return Object.assign(q, { numero: numero, ordre: alea.melange([0, 1, 2]) });
    },
    temps: function (q) {
      const R = MEP.radicaux3N3s7, E = MEP.equations3N3s7, a = q.a, b = q.b, c = q.c, n = q.numero;
      let o, equation;
      if (n < 4) {
        const s = a + 'x' + (n === 2 ? '−' : '+') + b, B = n === 2 ? -b : b;
        equation = '(' + s + ')² = ' + (n === 3 ? '−' : '') + c * c;
        o = n === 3 ? { valeurs: [], bilan: ['Un carré n’est jamais négatif : il n’y a pas de nombre $x$ tel que $' + equation + '$.'] } : {
          valeurs: [R.n((c - B) / a), R.n((-c - B) / a)],
          bilan: ['$' + s + ' = ' + c + '$ ou $' + s + ' = −' + c + '$', '$' + a + 'x = ' + R.n(c - B) + '$ ou $' + a + 'x = ' + R.n(-c - B) + '$', '$x = ' + R.n((c - B) / a) + '$ ou $x = ' + R.n((-c - B) / a) + '$'] };
      } else {
        const d = n === 5 ? q.d : 0, k = a * a - d, e = c - b * b, v = e / k, D = d ? '−' + d + 'x²' : '';
        equation = '(' + a + 'x+' + b + ')²−' + 2 * a * b + 'x−' + c + D + ' = 0';
        o = E.carre(v, String(Math.sqrt(v)));
        const lignes = ['On développe : $' + a * a + 'x²+' + 2 * a * b + 'x+' + b * b + '−' + 2 * a * b + 'x−' + c + D + ' = 0$', 'On réduit : $' + E.poly(k, 0, b * b - c) + ' = 0$, donc $' + E.poly(k, 0, 0) + ' = ' + R.n(e) + '$' + (k === 1 ? '' : ' et $x² = ' + v + '$')];
        o.bilan = lignes.concat(o.bilan);
      }
      o.enonce = ['On veut résoudre l’équation $' + equation + '$.'];
      o.ordre = q.ordre;
      return E.resoudre(o);
    },
    aide: function (zone) {
      MEP.radicaux3N3s7.aide(zone, ['Si l’équation est de la forme $A² = b$, on peut l’étudier directement :', '• si $b$ est strictement négatif, elle n’a aucune solution ;', '• si $b$ est strictement positif, elle équivaut à $A = √b$ ou $A = −√b$.',
        'Exemple : $(5x+1)² = 121$ équivaut à $5x+1 = 11$ ou $5x+1 = −11$, donc à $5x = 10$ ou $5x = −12$, et enfin à $x = 2$ ou $x = −2,4$.',
        'Sinon, on développe et on réduit pour se ramener à $x² = a$ : par exemple, $(x+3)²−6x−130 = 0$ devient $x²+6x+9−6x−130 = 0$, donc $x² = 121$.']);
    }
  };
  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
