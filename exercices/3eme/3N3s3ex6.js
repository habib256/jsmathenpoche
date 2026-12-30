/*
 * 3N3s3ex6.js — « Radicaux et produits »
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
    id: '3N3s3ex6',
    titre: 'Radicaux et produits',
    essais: 2,
    modules: ['nombres', 'nombres-reels', 'formules', 'champs', 'choix', 'deroulement', 'exercices/communs/3N3s1racines'],
    remarques: { vide: 'Il faut donner une réponse !', zeros: 'Supprime les zéros inutiles !' },
    messages: { faux: 'Faux !', oubli: 'Faux ! N’oublie pas de multiplier par le nombre écrit devant le radical !' },
    preparer: function (alea) {
      const R = MEP.racines3N3, e = alea.entier;
      return {
        carres: R.differents(3, function () { return R.jusqua(function () { return [e(2, 10), e(2, 9)]; }, function (x) { return x[0] !== x[1]; }); }, function (x) { return x[0] * x[1]; }),
        // Couples (k, n) : les nombres sous les radicaux sont k²n et n.
        couples: R.differents(6, function () { return R.jusqua(function () { return [e(2, 10), e(2, 10)]; }, function (x) { return !R.racine(x[1]) && x[0] * x[1] < 21; }); }, function (x) { return x[0] * x[1]; })
      };
    },
    tirer: function (numero, alea, partie) {
      const R = MEP.racines3N3, e = alea.entier, q = { rang: numero };
      if (numero < 4) Object.assign(q, { a: partie.serie.carres[numero - 1][0], b: partie.serie.carres[numero - 1][1], c: numero === 3 ? e(2, 10) : 1 });
      else if (numero === 7) Object.assign(q, R.jusqua(function () { return { a: e(2, 10), b: e(2, 10), c: e(2, 10) }; }, function (x) { return !R.racine(x.a * x.b) && !R.racine(x.b * x.c) && !R.racine(x.a * x.c) && x.a * x.b * x.c < 100; }));
      else {
        const x = partie.serie.couples[numero < 7 ? numero - 4 : numero - 5];
        Object.assign(q, { k: x[0], n: x[1], inverse: alea.entier(0, 1) === 1, d: numero > 7 ? e(2, 10) : 1, e: numero === 10 ? e(2, 10) : 1 });
      }
      return q;
    },
    decrire: function (q) {
      const a = q.a, b = q.b, c = q.c;
      let e, v, cor, oubli = 0;
      if (q.rang < 4) {
        e = '√(' + a * a + '×' + b * b + (c > 1 ? '×' + c * c : '') + ')'; v = a * b * c;
        cor = ['$' + e + ' = √(' + a * a + ')×√(' + b * b + ')' + (c > 1 ? '×√(' + c * c + ')' : '') + ' = ' + a + '×' + b + (c > 1 ? '×' + c : '') + ' = ' + v + '$.'];
      } else if (q.rang === 7) {
        e = '√(' + a * b + ')×√(' + b * c + ')×√(' + a * c + ')'; v = a * b * c;
        cor = ['On décompose : $' + a * b + ' = ' + a + '×' + b + '$ ; $' + b * c + ' = ' + b + '×' + c + '$ ; $' + a * c + ' = ' + a + '×' + c + '$.', '$' + e + ' = √(' + a + '²×' + b + '²×' + c + '²) = ' + a + '×' + b + '×' + c + ' = ' + v + '$.'];
      } else {
        const g = q.k * q.k * q.n, s = q.inverse ? [q.n, g] : [g, q.n], m = q.k * q.n, f = q.d * q.e, devant = (q.d > 1 ? q.d + '×' : '') + (q.e > 1 ? q.e + '×' : '');
        e = (q.d > 1 ? q.d : '') + '√(' + s[0] + ')×' + (q.e > 1 ? q.e : '') + '√(' + s[1] + ')'; v = f * m; oubli = f > 1 ? m : 0;
        cor = ['$√(' + s[0] + ')×√(' + s[1] + ') = √(' + s[0] + '×' + s[1] + ') = √(' + (q.inverse ? q.n + '×' + q.k * q.k + '×' + q.n : q.k * q.k + '×' + q.n + '×' + q.n) + ') = √(' + q.k * q.k + ')×√(' + q.n + '²) = ' + q.k + '×' + q.n + ' = ' + m + '$.'];
        if (f > 1) cor.push('Donc $' + e + ' = ' + devant + m + ' = ' + v + '$.');
      }
      return {
        enonce: ['Calcule mentalement :', '$' + e + ' = {x}$'], att: { x: { v: v, max: 5, e: 'Résultat' } },
        special: function (r) { return oubli && r.x === String(oubli) ? 'oubli' : ''; }, exemples: oubli ? [[{ x: String(oubli) }, 'oubli']] : [], cor: cor
      };
    },
    aide: function (zone) {
      MEP.racines3N3.aide(zone, ['Pour des nombres positifs : $√(a×b) = √a×√b$. On peut utiliser cette égalité dans les deux sens.', 'Exemple : $√(121×144) = √(121)×√(144) = 11×12 = 132$.', 'Si les racines carrées ne sont pas entières, regroupe les nombres sous un seul radical et fais apparaître des carrés : $√(33)×√(132) = √(33×33×4) = 33×2 = 66$.', 'Les nombres écrits devant les radicaux se multiplient entre eux.']);
    }
  };
  // consigne, saisie, verifier, solution… viennent de decrire(q) : voir exercices/communs/3N3s1racines.js.
  ['consigne', 'saisie', 'verifier', 'fautes', 'solution', 'explication', 'autresJustes', 'exemples'].forEach(function (nom) {
    exo[nom] = function (q) { return MEP.racines3N3.temps(exo.decrire(q))[nom].apply(null, arguments); };
  });

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
