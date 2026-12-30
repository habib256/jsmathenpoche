/*
 * 4N2s3ex2.js — « Un dénominateur est multiple des autres »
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
    id: '4N2s3ex2',
    titre: 'Un dénominateur est multiple des autres',
    essais: 2,
    modules: ['deroulement', 'formules', 'nombres-reels', 'champs', 'exercices/communs/4N2s3sommes'],
    styles: ['exercices/communs/5N2fractions'],
    outils: ['calculatrice-scientifique'],
    calculatrice: { avec: ['²'] },
    // Questions 1 à 3 : seul le facteur est demandé ; 4 à 6 : deux fractions ; 7 et 8 : trois termes ; 9 et 10 : quatre termes.
    tirer: function (numero, alea) {
      const S = MEP.sommes4N2, g = S.pgcd, r = function (n) { return alea.entier(0, Math.max(0, n - 1)); };
      const h5 = function () { return Math.pow(5, r(2)) * Math.pow(3, r(4)) * Math.pow(2, r(7)); };
      const reduit = function (x, d) { const p = g(x, d); return [x / p, d / p]; };
      const propre = function (x, d) { const p = g(x, d); return p !== 1 && p !== d; };
      const signer = function (t, rangs) { rangs.forEach(function (i) { t[i][0] *= alea.signe(); }); return t; };
      let t;
      if (numero < 7) {
        t = S.jusqua(function () {
          const b = r(98) + 2, a = b + 11 + r(88 - b), d = r(88) + 12, p = g(a - b, d);
          return g(a, d) === 1 && g(b, d) === 1 && p !== 1 && p < 12 && d < 13 * p ? [[(a - b) / p, d / p], [b, d]] : null;
        }, function () { return true; });
        if (numero === 2 || numero === 5) signer(t, [0, 1]);
      } else if (numero === 7) {
        t = S.jusqua(function () {
          const b = r(98) + 2, a = b + 11 + r(88 - b), x = r(a - b - 2) + 2, y = a - b - x, d = r(88) + 12;
          return y > 0 && propre(a, d) && g(b, d) === 1 && propre(x, d) && propre(y, d) ? [reduit(x, d), [b, d], reduit(y, d)] : null;
        }, function (t) { return t[0][1] < 13 && t[2][1] < 13 && t[0][1] !== t[2][1]; });
      } else if (numero === 8) {
        t = S.jusqua(function () {
          const b = r(98) + 2, a = b + 11 + r(88 - b), x = r(a - b - 2) + 2, d = r(88) + 12, m = r(Math.round(98 / d)) + 1;
          return g(a, d) === 1 && g(b, d) === 1 && propre(x, d) && x + b + m * d < 200 ? [reduit(x, d), [b, d], [m, 1]] : null;
        }, function (t) { return t[0][1] < 13; });
        signer(t, [0, 1]);
      } else if (numero === 9) {
        t = S.jusqua(function () {
          const b = r(38) + 2, a = 50 + r(50), x = r(a - b - 2) + 2, y = r(a - b - x - 2) + 2, z = a - b - x - y, d = h5();
          return z > 0 && d < 101 && propre(a, d) && g(b, d) === 1 && propre(x, d) && propre(y, d) && propre(z, d) ? [reduit(x, d), [b, d], reduit(y, d), reduit(z, d)] : null;
        }, function (t) { const f = t[0][1], n = t[2][1], q = t[3][1]; return f < 13 && n < 13 && q < 13 && f !== n && f !== q && q !== n; });
      } else {
        t = S.jusqua(function () {
          const b = r(38) + 2, a = 50 + r(50), d = h5(), x = r(a - b - 2) + 2, m = r(5) + 1, z = a - x - m * d - b;
          if (d > 100 || !z || !propre(a, d) || g(b, d) !== 1 || !propre(x, d) || !propre(z, d)) return null;
          return signer([reduit(x, d), [b, d], [m, 1], reduit(z, d)], [0, 1, 3]);
        }, function (t) { const c = { t: t, s: [1, 1, 1, 1] }, n = S.total(c), p = g(n, S.pm(c)); return n !== 0 && p !== 1 && p !== S.pm(c) && t[0][1] < 13 && t[3][1] < 13 && t[0][1] !== t[3][1]; });
      }
      return { nom: 'ABCDEFGHIJ'[numero - 1], t: t, s: t.map(function () { return 1; }), genre: numero < 4 ? 'facteurs' : 'fractions' };
    },
    temps: function (q) {
      return MEP.sommes4N2.temps(q, { genre: q.genre }, ['Calcule ' + q.nom + '. Sur la deuxième ligne, écris des fractions qui ont un dénominateur commun. Simplifie ton résultat le plus possible.']);
    },
    aide: function (zone) {
      const S = MEP.sommes4N2;
      S.aideRegle(zone);
      zone.append(S.p('Si les dénominateurs sont différents, regarde si le plus grand est un multiple des autres : on peut alors le choisir comme dénominateur commun.'));
      S.exemple(zone, 'Exemple 1 : 45 est un multiple de 9.', { t: [[-23, 45], [-10, 9]], s: [1, 1] });
      S.exemple(zone, 'Exemple 2 : 18 est un multiple de 6, de 3 et de 1.', { nom: 'B', t: [[-5, 6], [5, 3], [4, 1]], s: [1, 1, 1] }, 'Le nombre entier 4 s’écrit comme une fraction de dénominateur 1.');
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
