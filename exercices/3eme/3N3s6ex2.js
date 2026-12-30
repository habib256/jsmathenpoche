/*
 * 3N3s6ex2.js — « Distributivité (bis) »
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
    id: '3N3s6ex2',
    titre: 'Distributivité (bis)',
    essais: 1,
    modules: ['nombres-reels', 'formules', 'choix', 'exercices/communs/3N3s4radicaux'],
    get remarques() { return R().textes(R().REMARQUES, ['vide']); },
    get messages() { return R().textes(R().MESSAGES, ['faux']); },
    preparer: function (alea) {
      const S = R().S, r = function (n) { return '√(' + n + ')'; }, e = function (a, b) { return alea.entier(a, b); }, simple = R().simple;
      const loin = function (n) { return Math.abs(n) > 1; }, serie = [];
      let vus = [];
      const tirage = function (max, bon) {
        const t = R().jusqua(function () { return { a: e(2, 10), b: e(2, 10), c: e(2, 9), d: e(2, max), e: e(2, max), f: e(2, max) }; }, function (t) { return vus.indexOf(t.b) < 0 && simple(t.b) && simple(t.c) && simple(t.b * t.c) && (!bon || bon(t)); });
        vus.push(t.b);
        return t;
      };
      // res : [bonne réponse, erreur de signe, autre erreur]
      const ajouter = function (x, lignes, res, erreur) {
        const nom = 'ABCDEFGHIJ'[serie.length];
        serie.push(R().choix({ phrase: 'Développe le nombre $' + nom + '$ sur ton cahier, puis choisis la bonne réponse :', nom: nom, ecrit: x, bon: 'r1', choix: [['r1', res[0]], ['r2', res[1]], ['r3', res[2]]],
          erreurs: { r2: erreur[0], r3: erreur[1] }, dire: 'On développe, puis on réduit :', correction: [[nom, x]].concat(lignes.concat(res[0]).map(function (l) { return ['', l]; })) }, alea));
      };
      const SIGNE = 'Faux ! Attention au signe !', REUNIR = 'Faux ! On ne peut pas réunir un entier et un radical !';
      let t = tirage(10);
      const b1 = r(t.b);
      ajouter(b1 + '(' + t.a + '−' + t.c + b1 + ')', [t.a + b1 + '−' + t.c + '×' + b1 + '×' + b1], [S([[t.a, t.b], [-t.b * t.c]]), S([[1, t.a * t.b], [-t.b * t.c]]), S([[t.a, t.b], [t.b * t.c]])], ['Faux ! Un nombre placé devant un radical ne passe pas dessous !', SIGNE]);
      t = tirage(10);
      const b2 = r(t.b), ac = t.a * t.c, abd = t.a * t.b * t.d;
      ajouter(t.a + b2 + '(' + t.c + '−' + t.d + b2 + ')', [t.a + '×' + t.c + b2 + '−' + t.a + '×' + t.d + '×' + b2 + '×' + b2], [S([[ac, t.b], [-abd]]), S([[t.a, t.b * t.c], [-abd]]), S([[ac, t.b], [abd]])], ['Faux ! Un nombre placé devant un radical ne passe pas dessous !', SIGNE]);
      // (k√b − l)(m − n√b) = (km + ln)√b − (kn b + lm)
      const double = function (k, l, m, n, b) {
        const rb = r(b), x = '(' + S([[k, b], [-l]]) + ')(' + S([[m], [-n, b]]) + ')', p = k * m + l * n, z = k * n * b + l * m, c = function (u, v) { return u === 1 ? v : v === 1 ? String(u) : u + '×' + v; };
        ajouter(x, [c(k, m) + rb + '−' + (k * n === 1 ? '' : c(k, n) + '×') + rb + '×' + rb + '−' + l + '×' + m + '+' + c(l, n) + rb], [S([[p, b], [-z]]), S([[p, b], [z]]), S([[p * b - z]])], [SIGNE, REUNIR]);
      };
      t = tirage(10); double(1, t.a, t.c, 1, t.b);
      t = tirage(10); double(1, t.a, t.c, t.d, t.b);
      t = tirage(10); double(t.a, t.c, t.d, t.e, t.b);
      vus = [];
      [0, 1].forEach(function () {
        t = tirage(10, function (t) { return loin(t.b - t.a) && loin(t.a - t.c); });
        const rb = r(t.b), rc = r(t.c), x = r(t.b * t.c), u = t.b - t.a, v = t.a - t.c;
        ajouter('(' + x + '+' + t.a + ')(' + rb + '−' + rc + ')', [x + '×' + rb + '−' + x + '×' + rc + '+' + t.a + rb + '−' + t.a + rc, S([[t.b, t.c], [-t.c, t.b], [t.a, t.b], [-t.a, t.c]])],
          [S([[u, t.c], [v, t.b]]), S([[u, t.c], [-v, t.b]]), S([[t.a], [t.b, t.c], [-t.c, t.b]])], [SIGNE, 'Faux ! Il faut multiplier ' + t.a + ' par chaque terme de la deuxième parenthèse !']);
      });
      vus = [];
      [0, 1].forEach(function () {
        t = tirage(9, function (t) { return loin(t.a * t.b * t.d - t.e) && loin(t.a * t.e - t.c * t.d); });
        const rb = r(t.b), rc = r(t.c), x = r(t.b * t.c), abd = t.a * t.b * t.d, u = abd - t.e, v = t.a * t.e - t.c * t.d;
        ajouter('(' + t.a + rb + '−' + rc + ')(' + t.d + x + '+' + t.e + ')', [t.a + '×' + t.d + '×' + rb + '×' + x + '+' + t.a + '×' + t.e + rb + '−' + t.d + '×' + rc + '×' + x + '−' + t.e + rc, S([[abd, t.c], [t.a * t.e, t.b], [-t.c * t.d, t.b], [-t.e, t.c]])],
          [S([[u, t.c], [v, t.b]]), S([[u, t.c], [-v, t.b]]), S([[t.a], [t.b, t.c], [-t.c, t.b]])], [SIGNE, 'Faux ! Il faut multiplier chaque terme de la première parenthèse par chaque terme de la deuxième !']);
      });
      vus = [];
      t = tirage(9);
      const rb = r(t.b), rc = r(t.c), y = r(t.b * t.c), abf = t.a * t.b * t.f, cde = t.c * t.d * t.e, bdf = t.b * t.d * t.f;
      ajouter('(' + t.a + rb + '−' + t.d + y + ')(' + t.e + rc + '−' + t.f + rb + ')', [t.a + '×' + t.e + '×' + rb + '×' + rc + '−' + t.a + '×' + t.f + '×' + rb + '×' + rb + '−' + t.d + '×' + t.e + '×' + y + '×' + rc + '+' + t.d + '×' + t.f + '×' + y + '×' + rb],
        [S([[t.a * t.e, t.b * t.c], [-abf], [-cde, t.b], [bdf, t.c]]), S([[t.a * t.e, t.b * t.c], [-abf], [cde, t.b], [bdf, t.c]]), S([[t.a + t.e, t.b * t.c], [-bdf, t.c]])], [SIGNE, 'Faux ! Il y a quatre produits à calculer !']);
      return serie;
    },
    tirer: function (numero, alea, partie) { return partie.serie[numero - 1]; },
    aide: function (zone) {
      R().aide(zone, ['On multiplie chaque terme de la première parenthèse par chaque terme de la deuxième, avec la règle des signes. On utilise $√(a)×√(a)=a$ et $√(a)×√(b)=√(ab)$.',
        [['X', '(√(11)−2)(5−3√(11))'], ['', '5√(11)−3×√(11)×√(11)−2×5+2×3√(11)'], ['', '5√(11)−33−10+6√(11)'], ['', '11√(11)−43']], 'On ne réunit que les termes qui ont le même radical, et les nombres entiers entre eux.']);
    }
  };
  // Le reste est commun : voir exercices/communs/3N3s4radicaux.js.
  ['verifier', 'fautes', 'solution', 'autresJustes', 'exemples', 'consigne', 'explication', 'saisie'].forEach(function (n) { if (!exo[n]) exo[n] = function (a, b) { return R()[n](a, b); }; });

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
