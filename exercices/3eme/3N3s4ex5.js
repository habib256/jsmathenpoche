/*
 * 3N3s4ex5.js — « Produits et simplifications »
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
    id: '3N3s4ex5',
    titre: 'Produits et simplifications',
    essais: 2,
    modules: ['nombres-reels', 'formules', 'exercices/communs/3N3s4radicaux'],
    outils: ['calculatrice-scientifique'],
    get remarques() { return R().textes(R().REMARQUES, ['vide', 'ecriture', 'zeros', 'non_simplifie']); },
    get messages() { return R().textes(R().MESSAGES, ['faux', 'signe', 'valeur_exacte']); },
    preparer: function (alea) {
      const S = R().S, s = R().signe, serie = [], vus = [];
      const par = function (n) { return n < 0 ? '(' + s(n) + ')' : String(n); }, facteur = function (k, n) { return k < 0 ? '(' + S([[k, n]]) + ')' : S([[k, n]]); };
      const ajouter = function (q, bons, rang) {
        vus.push(rang);
        const x = S([[q.a, q.b]]) + '×' + facteur(q.c, q.d), ac = q.a * q.c, l = [[x, bons[0]]].concat(bons.slice(1).map(function (b) { return ['', b]; }));
        serie.push(R().libre({ phrase: 'Simplifie l’écriture suivante :', ecrit: x, correction: l, dire: q.dire, essais: ac < 0 ? [] : [[S([[ac, q.b * q.d]]), 'non_simplifie']] }));
      };
      for (let j = 1; j <= 5; j++) {
        const q = R().jusqua(function () {
          const g = j > 3 ? function () { return alea.signe(); } : function () { return 1; };
          return { a: alea.entier(2, 10) * g(), b: alea.entier(2, 9), c: j < 3 ? 1 : alea.entier(2, 9) * g() };
        }, function (t) { return t.a !== t.b && t.b !== 4 && t.b !== 9 && vus.indexOf(t.a * t.b * t.c) < 0; });
        const rang = q.a * q.b * q.c, ac = q.a * q.c;
        const l = j === 2 ? [q.a + '×√(' + q.b + ')×√(' + q.b + ')', q.a + '×' + q.b] : j === 1 ? [q.a + '×' + q.b] : [s(q.a) + '×' + par(q.c) + '×√(' + q.b + ')×√(' + q.b + ')', s(ac) + '×' + q.b];
        // Question 2 : √b × a√b
        ajouter({ a: j === 2 ? 1 : q.a, b: q.b, c: j === 2 ? q.a : q.c, d: q.b, dire: 'On sait que $√(' + q.b + ')×√(' + q.b + ')=' + q.b + '$ :' }, l.concat(s(rang)), rang);
      }
      vus.length = 0;
      for (let j = 6; j <= 10; j++) {
        const q = R().jusqua(function () {
          const g = j > 9 ? function () { return alea.signe(); } : function () { return 1; }, nb = alea.un([2, 3, 5, 6, 7, 8, 10]);
          return { a: j === 6 ? 1 : j < 9 ? -1 : alea.entier(2, 10) * g(), c: j < 8 ? 1 : j === 8 ? -1 : alea.entier(2, 10) * g(), nb: nb, k: alea.entier(2, 10), m: alea.entier(2, 10) };
        }, function (t) { return t.nb !== t.k && t.nb !== t.m && R().extraire(t.k * t.m)[1] > 1 && vus.indexOf(t.a * t.a * t.c * t.c * t.nb * t.nb * t.k * t.m) < 0; });
        const ac = q.a * q.c, e = R().extraire(q.k * q.m), n = q.nb, devant = ac === 1 ? '' : ac === -1 ? '−' : s(ac);
        const l = [devant + '√(' + n + '×' + q.k + '×' + n + '×' + q.m + ')', S([[ac * n, q.k * q.m]])];
        if (Math.abs(ac) > 1) l.splice(1, 0, s(ac) + '×' + n + '√(' + q.k * q.m + ')');
        if (e[0] > 1) l.push(s(ac * n) + '×' + e[0] + '√(' + e[1] + ')', S([[ac * n * e[0], e[1]]]));
        ajouter({ a: q.a, b: n * q.k, c: q.c, d: n * q.m, dire: 'On fait apparaître un carré : $' + n * q.k + '=' + n + '×' + q.k + '$ et $' + n * q.m + '=' + n + '×' + q.m + '$ :' }, l, ac * ac * n * n * q.k * q.m);
      }
      return serie;
    },
    tirer: function (numero, alea, partie) { return partie.serie[numero - 1]; },
    regles: function (zone) { R().regles(zone); },
    aide: function (zone) {
      R().aide(zone, ['Pour des nombres positifs, $√(a)×√(b)=√(a×b)$ et $√(a)×√(a)=a$. On multiplie d’abord les nombres placés devant les radicaux, en faisant attention aux signes.',
        [['3√(11)×(−2√(11))', '3×(−2)×√(11)×√(11)'], ['', '−6×11'], ['', '−66']], 'Sinon, on cherche un facteur commun aux deux nombres sous les radicaux :', [['√(22)×√(33)', '√(11×2×11×3)'], ['', '√(11²×6)'], ['', '11√(6)']], 'Pense à vérifier que le dernier radical ne se simplifie plus.']);
    }
  };
  // Le reste est commun : voir exercices/communs/3N3s4radicaux.js.
  ['verifier', 'fautes', 'solution', 'autresJustes', 'exemples', 'consigne', 'explication', 'saisie'].forEach(function (n) { if (!exo[n]) exo[n] = function (a, b) { return R()[n](a, b); }; });

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
