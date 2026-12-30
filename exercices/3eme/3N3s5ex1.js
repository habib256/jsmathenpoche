/*
 * 3N3s5ex1.js — « Le principe »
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
    id: '3N3s5ex1',
    titre: 'Le principe',
    essais: 2,
    modules: ['nombres-reels', 'formules', 'exercices/communs/3N3s4radicaux'],
    get remarques() { return R().textes(R().REMARQUES, ['vide', 'incomplet', 'ecriture', 'zeros', 'egal', 'non_simplifie']); },
    get messages() { return R().textes(R().MESSAGES, ['faux', 'signe', 'valeur_exacte']); },
    preparer: function (alea) {
      const S = R().S, L = R().ligne, serie = [], e = function (a, b) { return alea.entier(a, b); }, loin = function (n) { return Math.abs(n) > 1; };
      const rac = function () { return R().jusqua(function () { return e(2, 19); }, R().simple); };
      const simplifie = 'Correct ! Mais tu peux encore réduire l’expression.', regle = 'On met en facteur chaque radical commun :';
      const libre = function (termes, lignes, res, essai) { serie.push(R().libre({ phrase: 'Réduis afin de simplifier :', nom: 'ABCDEFGHIJ'[serie.length], ecrit: S(termes), simplifie: simplifie, dire: regle,
        correction: [['ABCDEFGHIJ'[serie.length], S(termes)]].concat(lignes.concat(S(res)).map(function (l) { return ['', l]; })), essais: [[essai, 'non_simplifie']] })); };
      const vus = [];
      for (let j = 1; j <= 4; j++) {
        const q = R().jusqua(function () { return { a: e(2, 10), b: rac(), c: e(2, 9) }; }, function (t) { return loin(t.a - t.c) && vus.indexOf(t.b) < 0; });
        vus.push(q.b);
        const s = j % 2 ? 1 : -1, nom = 'ABCD'[j - 1], x = S([[q.a, q.b], [s * q.c, q.b]]), op = s > 0 ? '+' : '−', fin = L('{}√({})', [q.a + s * q.c, q.b], [q.a + s * q.c, q.b]);
        const facteur = s > 0 ? L('({}+{})×√(' + q.b + ')', [q.a, q.c], [q.c, q.a]) : L('({}−{})×√(' + q.b + ')', [q.a, q.c]);
        serie.push(R().trous({ phrase: 'Réduis afin de simplifier :', val: x, lignes: [[nom, x]].concat(j < 3 ? [['', facteur]] : [], [['', fin]]), dire: '$√(' + q.b + ')$ est un facteur commun :',
          egal: j < 3 ? 'Tes égalités sont vraies, mais reprends les nombres de l’énoncé et simplifie le résultat !' : 'L’égalité est vraie, mais ton résultat peut être simplifié !',
          correction: j < 3 ? undefined : [[nom, x], ['', '(' + q.a + op + q.c + ')×√(' + q.b + ')'], ['', S([[q.a + s * q.c, q.b]])]],
          essais: j < 3 ? [[{ c1: String(q.a + 1), c2: String(q.c + s * -1) }, 'egal']] : q.a + s * q.c > 0 ? [[{ c1: '1', c2: String((q.a + s * q.c) * (q.a + s * q.c) * q.b) }, 'egal']] : [] }));
      }
      let q = R().jusqua(function () { return { a: e(2, 10), b: rac(), c: e(2, 9), d: e(2, 9) }; }, function (t) { return loin(t.a - t.c + t.d); });
      const f = function (l) { return '(' + S(l.map(function (k) { return [k]; })) + ')×√('; };
      libre([[q.a, q.b], [-q.c, q.b], [q.d, q.b]], [f([q.a, -q.c, q.d]) + q.b + ')'], [[q.a - q.c + q.d, q.b]], S([[q.a, q.b], [q.d - q.c, q.b]]));
      q = R().jusqua(function () { return { a: e(2, 10), b: rac(), c: e(2, 9), d: e(2, 9) }; }, function (t) { return loin(t.a - t.c + 1 + t.d) && t.a !== t.c && t.d !== t.c; });
      libre([[q.a, q.b], [-q.c, q.b], [1, q.b], [q.d, q.b]], [f([q.a, -q.c, 1, q.d]) + q.b + ')'], [[q.a - q.c + 1 + q.d, q.b]], S([[q.a - q.c, q.b], [1 + q.d, q.b]]));
      [0, 1].forEach(function (un) {
        q = R().jusqua(function () { return { a: e(2, 10), b: rac(), c: un ? 1 : e(2, 9), d: rac(), e: e(2, 9), f: e(2, 9) }; }, function (t) { return loin(t.a - t.f) && loin(t.e - t.c) && t.b !== t.d; });
        libre([[q.a, q.b], [-q.c, q.d], [q.e, q.d], [-q.f, q.b]], [f([q.a, -q.f]) + q.b + ')+' + f([q.e, -q.c]) + q.d + ')'], [[q.a - q.f, q.b], [q.e - q.c, q.d]], S([[q.a - q.f, q.b], [q.e, q.d], [-q.c, q.d]]));
      });
      q = R().jusqua(function () { return { a: e(2, 10), b: rac(), c: e(2, 9), e: e(2, 9), f: e(2, 9) }; }, function (t) { return t.a !== t.f && loin(t.e - t.c); });
      libre([[q.a], [-q.c, q.b], [q.e, q.b], [-q.f]], [S([[q.a], [-q.f]]) + '+' + f([q.e, -q.c]) + q.b + ')'], [[q.a - q.f], [q.e - q.c, q.b]], S([[q.a - q.f], [q.e, q.b], [-q.c, q.b]]));
      q = R().jusqua(function () { return { a: e(2, 10), b: rac(), c: e(2, 9), d: rac(), e: e(2, 9), f: e(2, 9), g: e(2, 10), h: e(2, 10) }; }, function (t) { return loin(t.a - t.f) && loin(t.e - t.c) && t.b !== t.d && loin(t.g - t.h); });
      libre([[q.a], [-q.c, q.b], [q.g, q.d], [-q.h, q.d], [-q.f], [q.e, q.b]], [S([[q.a], [-q.f]]) + '+' + f([q.e, -q.c]) + q.b + ')+' + f([q.g, -q.h]) + q.d + ')'], [[q.a - q.f], [q.e - q.c, q.b], [q.g - q.h, q.d]], S([[q.a - q.f], [q.e, q.b], [-q.c, q.b], [q.g - q.h, q.d]]));
      return serie;
    },
    tirer: function (numero, alea, partie) { return partie.serie[numero - 1]; },
    regles: function (zone) { R().regles(zone); },
    aide: function (zone) {
      R().aide(zone, ['On ne peut réunir que des termes qui contiennent le même radical. On le met en facteur, puis on calcule dans la parenthèse.',
        [['X', '8√(23)−3√(23)'], ['', '(8−3)×√(23)'], ['', '5√(23)']], 'Avec deux radicaux différents et des nombres entiers, on regroupe les termes de même sorte :',
        [['Y', '9+4√(23)−6√(29)−2−√(23)'], ['', '9−2+(4−1)×√(23)−6√(29)'], ['', '7+3√(23)−6√(29)']], 'Attention : $√(23)+√(29)$ n’est pas égal à $√(23+29)$.']);
    }
  };
  // Le reste est commun : voir exercices/communs/3N3s4radicaux.js.
  ['verifier', 'fautes', 'solution', 'autresJustes', 'exemples', 'consigne', 'explication', 'saisie'].forEach(function (n) { if (!exo[n]) exo[n] = function (a, b) { return R()[n](a, b); }; });

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
