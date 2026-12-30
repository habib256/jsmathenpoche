/*
 * 3N3s6ex1.js — « Distributivité »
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
    id: '3N3s6ex1',
    titre: 'Distributivité',
    questions: 5,
    essais: 2,
    modules: ['nombres-reels', 'formules', 'exercices/communs/3N3s4radicaux'],
    get remarques() { return R().textes(R().REMARQUES, ['vide', 'incomplet', 'ecriture', 'zeros', 'egal']); },
    get messages() { return R().textes(R().MESSAGES, ['faux']); },
    preparer: function (alea) {
      const S = R().S, L = R().ligne, r = function (n) { return '√(' + n + ')'; }, e = function (a, b) { return alea.entier(a, b); }, vus = [];
      const simple = R().simple, egal = 'Tes égalités sont vraies, mais ce ne sont pas les nombres attendus : suis l’ordre des termes et réunis les radicaux !';
      const tirage = function () {
        const t = R().jusqua(function () { return { a: e(2, 10), b: e(2, 10), c: e(2, 9), d: e(2, 10), e: e(2, 10), f: e(2, 10) }; }, function (t) { return vus.indexOf(t.b) < 0 && simple(t.b) && simple(t.c) && simple(t.b * t.c); });
        vus.push(t.b);
        return t;
      };
      const q = function (nom, x, lignes, essai) { return R().trous({ phrase: 'Complète afin de développer :', val: x, lignes: [[nom, x]].concat(lignes.map(function (l) { return ['', l]; })), egal: egal, dire: 'On multiplie chaque terme de la première partie par chaque terme de la parenthèse :', essais: [[essai, 'egal']] }); };
      const n = String;
      let t = tirage();
      const l = [q('A', r(t.b) + '(' + t.a + '−' + r(t.c) + ')', [L('{}×' + r(t.b) + '−√({})×' + r(t.b), [t.a, t.c]), L('{}' + r(t.b) + '−√({})', [t.a, t.b * t.c])], { c1: '0', c2: '0' })];
      l[0].essais = [];
      t = tirage();
      l.push(q('B', t.a + r(t.b) + '(' + t.e + '−' + t.d + r(t.c) + ')', [L('{}×' + t.a + r(t.b) + '−' + t.a + '×{}×' + r(t.b) + '×√({})', [t.e, t.d, t.c]), L('{}' + r(t.b) + '−{}√({})', [t.a * t.e, t.a * t.d, t.b * t.c])], { c5: '1', c6: n(t.a * t.d * t.a * t.d * t.b * t.c) }));
      t = tirage();
      l.push(q('C', '(' + t.a + '+' + r(t.b) + ')(' + t.e + '−' + t.d + r(t.c) + ')', [L(t.a + '×' + t.e + '−{}×' + t.d + r(t.c) + '+{}×' + r(t.b) + '−' + t.d + '√({})×' + r(t.b), [t.a, t.e, t.c]), L(t.a * t.e + '−{}' + r(t.c) + '+{}' + r(t.b) + '−' + t.d + '√({})', [t.a * t.d, t.e, t.b * t.c])], {}));
      l[2].essais = [];
      [1, -1].forEach(function (s, i) {
        t = tirage();
        const p = s > 0 ? '+' : '−', m = s > 0 ? '−' : '+';
        l.push(q('DE'[i], '(' + t.a + r(t.b) + p + t.d + ')(' + t.e + '−' + t.f + r(t.c) + ')', [L(t.a + '×' + t.e + r(t.b) + '−' + t.a + '×' + t.f + r(t.b) + '×' + r(t.c) + p + t.d + '×' + t.e + m + t.d + '×' + t.f + r(t.c)),
          L('{}' + r(t.b) + '−' + t.a * t.f + '√({})' + p + '{}' + m + '{}√({})', [t.a * t.e, t.b * t.c, t.d * t.e, t.d * t.f, t.c])], { c4: '1', c5: n(t.d * t.f * t.d * t.f * t.c) }));
      });
      return l;
    },
    tirer: function (numero, alea, partie) { return partie.serie[numero - 1]; },
    aide: function (zone) {
      R().aide(zone, ['On utilise $k(a−b)=ka−kb$ et $(a+b)(c+d)=ac+ad+bc+bd$, avec la règle des signes.', [['X', '√(11)(4−√(13))'], ['', '4×√(11)−√(13)×√(11)'], ['', '4√(11)−√(143)']],
        [['Y', '(2√(11)+3)(5−4√(13))'], ['', '2×5√(11)−2×4√(11)×√(13)+3×5−3×4√(13)'], ['', '10√(11)−8√(143)+15−12√(13)']], 'On multiplie les nombres entre eux, et les radicaux entre eux.']);
    }
  };
  // Le reste est commun : voir exercices/communs/3N3s4radicaux.js.
  ['verifier', 'fautes', 'solution', 'autresJustes', 'exemples', 'consigne', 'explication', 'saisie'].forEach(function (n) { if (!exo[n]) exo[n] = function (a, b) { return R()[n](a, b); }; });

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
