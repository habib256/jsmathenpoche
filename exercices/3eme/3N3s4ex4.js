/*
 * 3N3s4ex4.js — « Simplifications »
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
    id: '3N3s4ex4',
    titre: 'Simplifications',
    essais: 2,
    modules: ['nombres-reels', 'formules', 'exercices/communs/3N3s4radicaux'],
    outils: ['calculatrice-scientifique'],
    get remarques() { return R().textes(R().REMARQUES, ['vide', 'ecriture', 'zeros', 'non_simplifie']); },
    get messages() { return R().textes(R().MESSAGES, ['faux', 'signe', 'valeur_exacte']); },
    preparer: function (alea) {
      return R().triplets(alea, 10).map(function (t, i) {
        const c = i > 5 ? t.c : 0, k = c || '', a2 = t.a * t.a, n = a2 * t.b, x = k + '√(' + n + ')';
        return R().libre({ phrase: 'Simplifie l’écriture suivante :', ecrit: x, dire: 'Le plus grand carré parfait qui divise ' + n + ' est $' + a2 + '=' + t.a + '²$ :',
          correction: [[x, k + '√(' + a2 + '×' + t.b + ')'], ['', k + '√(' + a2 + ')×√(' + t.b + ')']].concat(c ? [['', c + '×' + t.a + '√(' + t.b + ')']] : [], [['', t.a * (c || 1) + '√(' + t.b + ')']]),
          essais: [[x, 'non_simplifie']].concat(t.a % 2 || t.a === 2 ? [] : [[2 * (c || 1) + '√' + n / 4, 'non_simplifie']]) });
      });
    },
    tirer: function (numero, alea, partie) { return partie.serie[numero - 1]; },
    regles: function (zone) { R().regles(zone); },
    aide: function (zone) {
      R().aide(zone, ['On décompose le nombre sous le radical en faisant apparaître le plus grand carré parfait possible.', R().CARRES,
        [['√(363)', '√(121×3)', '121 est le carré de 11'], ['', '√(121)×√(3)'], ['', '11√(3)']], 'Avec un nombre devant le radical :', [['2√(363)', '2×11√(3)'], ['', '22√(3)']]]);
    }
  };
  // Le reste est commun : voir exercices/communs/3N3s4radicaux.js.
  ['verifier', 'fautes', 'solution', 'autresJustes', 'exemples', 'consigne', 'explication', 'saisie'].forEach(function (n) { if (!exo[n]) exo[n] = function (a, b) { return R()[n](a, b); }; });

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
