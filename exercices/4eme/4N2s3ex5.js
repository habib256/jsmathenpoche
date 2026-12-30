/*
 * 4N2s3ex5.js — « Dénominateur commun à plusieurs fractions »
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
    id: '4N2s3ex5',
    titre: 'Dénominateur commun à plusieurs fractions',
    essais: 2,
    modules: ['deroulement', 'formules', 'nombres-reels', 'champs', 'exercices/communs/4N2s3sommes'],
    styles: ['exercices/communs/5N2fractions'],
    outils: ['calculatrice-scientifique'],
    calculatrice: { avec: ['²'] },
    // Cinq calculs : le multiple commun aux questions impaires, la transformation des mêmes fractions à la question suivante.
    preparer: function (alea) {
      const S = MEP.sommes4N2;
      const D = function (max) { return alea.entier(2, max); }, N = function () { return alea.entier(1, 29); }, g = S.pgcd, m = function (t) { return S.ppcm(t.map(function (f) { return f[1]; })); };
      const deux = function (t, bon) { return t.every(function (a, i) { return t.every(function (b, j) { return j <= i || bon(a[1], b[1]); }); }); };
      const premiers = function (a, b) { return g(a, b) === 1; };
      const tirer = function (tirage, condition) { return S.jusqua(tirage, function (t) { return m(t) < 100 && S.irreductibles(t) && condition(t); }); };
      const strict = function (t) { const x = m(t); return t.every(function (f) { return f[1] !== x; }) && deux(t, function (a, b) { return a !== b; }); };
      return [
        tirer(function () { const f = D(25), n = D(25); return [[N(), f], [N(), S.ppcm([f, n])], [N(), n]]; }, function (t) { return premiers(t[0][1], t[2][1]); }),
        tirer(function () { return [[N(), D(25)], [N(), D(25)], [N(), D(25)]]; }, function (t) { return deux(t, premiers); }),
        S.signer(alea, tirer(function () { return [[N(), D(25)], [N(), D(25)], [N(), D(25)]]; }, function (t) { return strict(t) && deux(t, function (a, b) { return g(a, b) !== 1; }); })),
        tirer(function () { const f = D(15), n = D(15), q = D(15); return [[N(), f], [N(), S.ppcm([f, n, q])], [N(), n], [N(), q]]; }, function (t) { return deux([t[0], t[2], t[3]], premiers); }),
        S.signer(alea, tirer(function () { return [[N(), D(25)], [N(), D(25)], [N(), D(25)], [N(), D(25)]]; }, strict))
      ];
    },
    tirer: function (numero, alea, partie) { return MEP.sommes4N2.paire(numero, partie, [[1, 1, 1], [1, -1, 1], [1, 1, -1], [1, -1, 1, -1], [1, 1, -1, 1]][Math.ceil(numero / 2) - 1]); },
    temps: function (q) { return q.genre === 'multiple' ? MEP.sommes4N2.tempsMultiple(q) : MEP.sommes4N2.tempsTransformer(q); },
    aide: function (zone) {
      const S = MEP.sommes4N2;
      zone.append(S.p('Regarde d’abord si le plus grand dénominateur est un multiple de tous les autres. Sinon, cherche parmi ses multiples le premier qui est aussi un multiple de chacun des autres.'),
        S.p('Exemple avec 6, 8 et 9 : les multiples de 9 sont 9, 18, 27, 36, 45, 54, 63, 72… Le premier qui est multiple de 6 et de 8 est 72 : 6 × 12 = 72, 8 × 9 = 72 et 9 × 8 = 72.'),
        S.p('Quand on multiplie le numérateur et le dénominateur d’une fraction par un même nombre non nul, on obtient une fraction égale.'));
      S.exemple(zone, 'On écrit alors :', { t: [[5, 6], [-3, 8], [2, 9]], s: [1, 1, -1] });
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
