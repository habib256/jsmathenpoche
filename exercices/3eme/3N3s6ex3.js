/*
 * 3N3s6ex3.js — « Développements astucieux »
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
    id: '3N3s6ex3',
    titre: 'Développements astucieux',
    questions: 5,
    essais: 1,
    modules: ['nombres-reels', 'formules', 'choix', 'exercices/communs/3N3s4radicaux'],
    outils: ['calculatrice-scientifique'],
    get remarques() { return R().textes(R().REMARQUES, ['vide']); },
    get messages() { return R().textes(R().MESSAGES, ['faux']); },
    preparer: function (alea) {
      const S = R().S, r = function (n) { return '√(' + n + ')'; }, e = function () { return alea.entier(2, 9); }, simple = R().simple, serie = [];
      let vus = [];
      const tirage = function (bon) {
        const t = R().jusqua(function () { return { a: e(), b: e(), c: e(), d: e(), e: e(), f: e() }; }, function (t) { return vus.indexOf(t.b) < 0 && simple(t.b) && Math.abs(t.a - t.c) > 1 && bon(t); });
        vus.push(t.b);
        return t;
      };
      const premiers = function (t) { return R().pgcd(t.a, t.c) === 1; };
      const ajouter = function (x, lignes, res, erreur) {
        const nom = 'ABCDE'[serie.length];
        serie.push(R().choix({ phrase: 'Développe le nombre $' + nom + '$ sur ton cahier, puis choisis la bonne réponse :', nom: nom, ecrit: x, bon: 'r1', choix: [['r1', res[0]], ['r2', res[1]], ['r3', res[2]]],
          erreurs: { r2: erreur[0], r3: erreur[1] }, dire: 'On développe : certains radicaux disparaissent.', correction: [[nom, x]].concat(lignes.concat(res[0]).map(function (l) { return ['', l]; })) }, alea));
      };
      const SIGNE = 'Faux ! Attention au signe !', RACINE = 'Faux ! Regarde bien les radicaux qui disparaissent !', REUNIR = 'Faux ! On ne peut pas réunir un entier et un radical !';
      const s = R().signe;
      let t = tirage(premiers), b = r(t.b), bc = t.b * t.c;
      ajouter(b + '(' + t.a + '/(' + t.c + b + ')−' + b + ')', ['(' + t.a + b + ')/(' + t.c + b + ')−' + b + '×' + b, t.a + '/' + t.c + '−' + t.b, '(' + t.a + '−' + bc + ')/' + t.c], [s(t.a - bc) + '/' + t.c, t.a + bc + '/' + t.c, S([[t.a, t.b], [-1, t.b]])], [SIGNE, RACINE]);
      t = tirage(premiers); b = r(t.b);
      let abc = t.a * t.b * t.c;
      ajouter('−' + t.a + b + '(' + t.c + b + '−1/' + b + ')', ['−' + t.a + '×' + t.c + '×' + b + '×' + b + '+(' + t.a + b + ')/' + b, '−' + abc + '+' + t.a], [s(t.a - abc), s(-t.a - abc), S([[-t.a * t.c, t.b], [t.a]])], [SIGNE, RACINE]);
      t = tirage(premiers); b = r(t.b); abc = t.a * t.b * t.c;
      ajouter(t.a + b + '(1−' + t.c + b + '−1/(' + t.a + b + '))', [t.a + b + '−' + t.a + '×' + t.c + '×' + b + '×' + b + '−(' + t.a + b + ')/(' + t.a + b + ')', t.a + b + '−' + abc + '−1'], [S([[t.a, t.b], [-abc - 1]]), s(t.a * t.b - abc - 1), S([[t.a, t.b], [1 - abc]])], [REUNIR, SIGNE]);
      vus = [];
      const multiple = function (t) { return simple(t.c) && R().pgcd(t.a, t.d) === 1 && t.c % t.a === 0 && t.c !== t.b; };
      t = tirage(multiple); b = r(t.b);
      const p = t.c - t.a, n = t.c / t.a * t.d - t.d;
      ajouter('(' + r(t.a * t.a * t.b) + '−' + t.c + b + ')(' + t.d + '/(' + t.a + b + ')−1)', ['(' + t.a + b + '−' + t.c + b + ')(' + t.d + '/(' + t.a + b + ')−1)', t.d + '−' + t.a + b + '−(' + t.c + '×' + t.d + ')/' + t.a + '+' + t.c + b], [S([[p, t.b], [-n]]), String(n), S([[p, t.b], [n]])], [REUNIR, SIGNE]);
      t = tirage(multiple); b = r(t.b);
      const c = r(t.c), x = r(t.b * t.c), u = t.a * t.b + t.d * t.f, v = t.a * t.c + t.d * t.e;
      ajouter(t.a + x + '(' + b + '−' + c + ')−' + t.d + x + '(' + t.e + '/' + c + '−' + t.f + '/' + b + ')', [t.a + '×' + t.b + c + '−' + t.a + '×' + t.c + b + '−' + t.d + '×' + t.e + b + '+' + t.d + '×' + t.f + c],
        [S([[u, t.c], [-v, t.b]]), S([[t.a - t.d, t.b * t.c]]), S([[u, t.c], [v, t.b]])], ['Faux ! Il faut développer chaque produit !', SIGNE]);
      return serie;
    },
    tirer: function (numero, alea, partie) { return partie.serie[numero - 1]; },
    aide: function (zone) {
      R().aide(zone, ['On développe d’abord. Un radical disparaît quand on le multiplie, ou quand on le divise, par lui-même : $√(11)×√(11)=11$ et $√(11)/√(11)=1$.',
        [['X', '3√(11)(2√(11)−5/√(11))'], ['', '3×2×√(11)×√(11)−(3×5√(11))/√(11)'], ['', '66−15'], ['', '51']], 'De même, $√(143)/√(13)=√(11)$, car $143=11×13$.', 'Attention aux signes quand le premier facteur est négatif !']);
    }
  };
  // Le reste est commun : voir exercices/communs/3N3s4radicaux.js.
  ['verifier', 'fautes', 'solution', 'autresJustes', 'exemples', 'consigne', 'explication', 'saisie'].forEach(function (n) { if (!exo[n]) exo[n] = function (a, b) { return R()[n](a, b); }; });

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
