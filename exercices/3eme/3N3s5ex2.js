/*
 * 3N3s5ex2.js — « Simplifier puis réduire (à trous) »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const R = function () { return MEP.radicaux3N3s4; };
  const exo = {
    id: '3N3s5ex2',
    titre: 'Simplifier puis réduire (à trous)',
    essais: 2,
    modules: ['nombres-reels', 'formules', 'exercices/communs/3N3s4radicaux'],
    outils: ['calculatrice-scientifique'],
    get remarques() { return R().textes(R().REMARQUES, ['vide', 'incomplet', 'ecriture', 'zeros', 'egal']); },
    get messages() { return R().textes(R().MESSAGES, ['faux']); },
    // d√(a²b) ± e√(c²b), avec un terme e√(b) de plus aux questions 9 et 10
    preparer: function (alea) {
      const S = R().S, L = R().ligne, serie = [], e = function (a, b) { return alea.entier(a, b); }, loin = function (n) { return Math.abs(n) > 1; };
      let vus = [];
      for (let j = 1; j <= 10; j++) {
        if (j === 7) vus = vus.slice(5);
        const s = j % 2 ? 1 : -1, seul = j === 3 || j === 4;
        const t = R().jusqua(function () {
          return { a: e(2, 10), b: alea.un([2, 3, 5, 6, 7, 10]), c: seul ? 1 : e(2, 9), d: j < 5 ? 1 : e(2, 10) * (j === 9 ? -1 : 1), e: j < 7 ? 1 : e(2, 10) };
        }, function (t) {
          if (vus.indexOf(t.b) >= 0) return false;
          if (j < 7) return loin(t.a * t.d - t.c);
          if (j < 9) return t.a * t.d - t.e * t.c < -1 && t.a !== t.c;
          const n = t.a * t.d + s * t.e - t.c; // question 9 : résultat négatif, comme à l'origine
          return (j === 9 ? n < -1 : loin(n)) && t.a !== t.c;
        });
        vus.push(t.b);
        const nom = 'ABCDEFGHIJ'[j - 1], a2 = t.a * t.a, c2 = t.c * t.c, b = t.b, rb = '√(' + b + ')', op = s > 0 ? '+' : '−', d = t.d === 1 ? '' : R().signe(t.d), f = t.e === 1 ? '' : t.e;
        const paires = function (x, y) { return j === 1 ? [[x, y], [y, x]] : [[x, y]]; }, l = function (texte, p) { return ['', L.apply(null, [texte].concat(p))]; };
        const devant = (d ? d + '×' : '') + '{}' + rb, n = j < 9 ? t.a * t.d + s * t.e * t.c : t.a * t.d + s * t.e - t.c;
        // fin : ce qui suit le premier terme, à chacune des trois lignes
        const suite = j < 9 ? function (x) { return op + f + x; } : function (x) { return op + t.e + rb + '−' + x; };
        const x = S([[t.d, a2 * b]]) + suite('√(' + c2 * b + ')');
        const lignes = seul ? [[nom, x], l('√({}×' + b + ')' + op + rb, [[a2]]), l('√({})×' + rb + op + rb, [[a2]]), l('{}' + rb + op + rb, [[t.a]]), l('{}' + rb, [[n]])]
          : [[nom, x], l(d + '√({}×' + b + ')' + suite('√({}×' + b + ')'), paires(a2, c2)), l(d + '√({})×' + rb + suite('√({})×' + rb), paires(a2, c2)), l(devant + (j === 7 || j === 8 ? op + t.e + '×' : j < 9 ? op : op + t.e + rb + '−') + '{}' + rb, paires(t.a, t.c)), l('{}' + rb, [[n]])];
        serie.push(R().trous({ carre: true, phrase: 'Complète afin de simplifier :', val: x, lignes: lignes, justes: [{ c1: t.a + '²' }], dire: 'On fait apparaître $√(' + b + ')$ dans chaque terme :',
          egal: 'Tes égalités sont vraies, mais ce ne sont pas les nombres attendus : simplifie chaque radical, sans changer l’ordre des termes !',
          essais: j < 3 ? [[{ c5: String(t.a + 1), c6: String(t.c - s) }, 'egal']] : [] }));
      }
      return serie;
    },
    tirer: function (numero, alea, partie) { return partie.serie[numero - 1]; },
    aide: function (zone) {
      R().aide(zone, ['On fait apparaître le même radical dans chaque terme, à l’aide des carrés parfaits, puis on réduit.', R().CARRES,
        [['X', '√(99)+√(44)'], ['', '√(9×11)+√(4×11)'], ['', '√(9)×√(11)+√(4)×√(11)'], ['', '3√(11)+2√(11)'], ['', '5√(11)']], 'Si un nombre multiplie déjà un radical, on n’oublie pas le signe × :', [['5√(99)', '5√(9)×√(11)'], ['', '5×3√(11)'], ['', '15√(11)']]]);
    }
  };
  // Le reste est commun : voir exercices/communs/3N3s4radicaux.js.
  ['verifier', 'fautes', 'solution', 'autresJustes', 'exemples', 'consigne', 'explication', 'saisie'].forEach(function (n) { if (!exo[n]) exo[n] = function (a, b) { return R()[n](a, b); }; });

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
