/*
 * 3N3s4ex1.js — « Extraction d’un carré d’un radical »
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
    id: '3N3s4ex1',
    titre: 'Extraction d’un carré d’un radical',
    essais: 2,
    modules: ['nombres-reels', 'formules', 'exercices/communs/3N3s4radicaux'],
    get remarques() { return R().textes(R().REMARQUES, ['vide', 'incomplet', 'ecriture', 'zeros', 'egal']); },
    get messages() { return R().textes(R().MESSAGES, ['faux']); },
    preparer: function (alea) {
      return R().triplets(alea, 10).map(function (t, i) {
        const c = i > 4 ? t.c : 0, k = c || '', diviseur = t.a % 2 ? 0 : t.a / 2;
        return R().trous({ phrase: 'Complète :', val: k + '√(' + t.a * t.a * t.b + ')', lignes: R().decomposer(t, c, t.a * t.a + '×' + t.b),
          egal: 'Tes égalités sont vraies, mais utilise le carré parfait donné : tout doit être simplifié !', dire: 'Le carré parfait est $' + t.a * t.a + '=' + t.a + '²$ :',
          essais: diviseur ? [[{ c2: R().signe(diviseur), c3: String(4 * t.b) }, 'egal']] : [] });
      });
    },
    tirer: function (numero, alea, partie) { return partie.serie[numero - 1]; },
    aide: function (zone) {
      R().aide(zone, ['On repère le carré parfait, puis on utilise deux propriétés, vraies pour des nombres positifs : $√(a×b)=√(a)×√(b)$ et $√(a²)=a$.', R().CARRES,
        [['√(121×3)', '√(11²×3)', '121 est le carré de 11'], ['', '√(11²)×√(3)'], ['', '11√(3)']], 'Quand un nombre multiplie déjà le radical, on remet le signe × :', [['5√(121×3)', '5×11√(3)'], ['', '55√(3)']]]);
    }
  };
  // Le reste est commun : voir exercices/communs/3N3s4radicaux.js.
  ['verifier', 'fautes', 'solution', 'autresJustes', 'exemples', 'consigne', 'explication', 'saisie'].forEach(function (n) { if (!exo[n]) exo[n] = function (a, b) { return R()[n](a, b); }; });

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
