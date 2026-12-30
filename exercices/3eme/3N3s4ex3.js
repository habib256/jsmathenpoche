/*
 * 3N3s4ex3.js — « Simplifications (à trous) »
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
    id: '3N3s4ex3',
    titre: 'Simplifications (à trous)',
    essais: 2,
    modules: ['nombres-reels', 'formules', 'exercices/communs/3N3s4radicaux'],
    outils: ['calculatrice-scientifique'],
    get remarques() { return R().textes(R().REMARQUES, ['vide', 'incomplet', 'ecriture', 'zeros', 'egal']); },
    get messages() { return R().textes(R().MESSAGES, ['faux']); },
    preparer: function (alea) {
      const premiers = [2, 3, 5, 7];
      return R().triplets(alea, 10, function (a, j) { return j > 7 || premiers.indexOf(a) >= 0 === j < 5; }).map(function (t, i) {
        const c = i > 6 ? t.c : 0, k = c || '', a2 = t.a * t.a, n = a2 * t.b, d = c || 1;
        return R().trous({ carre: true, phrase: 'Complète afin de simplifier l’écriture :', val: k + '√(' + n + ')', lignes: [[k + '√(' + n + ')', R().ligne(k + '√({}×{})', [a2, t.b], [t.b, a2])], ['', R().ligne('{}√({})', [t.a * d, t.b])]],
          egal: 'Correct ! Mais le calcul n’est pas terminé, car tu n’as pas utilisé le plus grand carré parfait ! Recommence !', justes: [{ c1: t.a + '²' }],
          dire: 'Le plus grand carré parfait qui divise ' + n + ' est $' + a2 + '=' + t.a + '²$ :', correction: [[k + '√(' + n + ')', k + '√(' + a2 + '×' + t.b + ')'], ['', k + '√(' + a2 + ')×√(' + t.b + ')']].concat(c ? [['', c + '×' + t.a + '√(' + t.b + ')']] : [], [['', t.a * d + '√(' + t.b + ')']]),
          essais: [[{ c1: '1', c2: String(n), c3: String(d), c4: String(n) }, 'egal']].concat(t.a % 2 || t.a === 2 ? [] : [[{ c1: '4', c2: String(n / 4), c3: String(2 * d), c4: String(n / 4) }, 'egal']]) });
      });
    },
    tirer: function (numero, alea, partie) { return partie.serie[numero - 1]; },
    aide: function (zone) {
      R().aide(zone, ['On décompose le nombre sous le radical en faisant apparaître le plus grand carré parfait possible, puis on calcule la racine carrée de ce carré.', R().CARRES,
        [['√(363)', '√(121×3)', '121 est le carré de 11'], ['', '√(121)×√(3)'], ['', '11√(3)']], 'Avec un nombre devant le radical :', [['2√(363)', '2√(121×3)'], ['', '2×11√(3)'], ['', '22√(3)']]]);
    }
  };
  // Le reste est commun : voir exercices/communs/3N3s4radicaux.js.
  ['verifier', 'fautes', 'solution', 'autresJustes', 'exemples', 'consigne', 'explication', 'saisie'].forEach(function (n) { if (!exo[n]) exo[n] = function (a, b) { return R()[n](a, b); }; });

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
