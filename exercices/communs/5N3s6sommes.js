/*
 * 5N3s6sommes.js — sommes algébriques à regrouper (5N3s6ex5 et 5N3s6ex6)
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP = racine.MEP || {};

  // Trois termes, quatre termes, cinq termes.
  const LISTES = [
    ['-4+9-3', '4-3+9', '-14+5-2', '6+11-32', '-2-23+33', '-1,4+0,9-0,3', '5-3-7', '-4+2,2+1,3', '-2,4+1,9-3,5', '24-19+13'],
    ['2-19+13-7', '-12-9+13+7', '5-19+3+7', '-21+24+13-7', '-3-1+15-7', '-8+13+3-7', '2-1,9+1,3-0,7', '-0,5+2,9-1,3-1,7', '2+1,9+1,1-7', '-3,6+2,5-1,4+1,5'],
    ['2-19+13-7+2', '-1,2-9,8+1,3+0,7-3', '5-19+3+7+3', '-21+24+13-7+2', '-3-1+15-6-7', '-8+13-1+3-7', '2-1,9+1,3-0,7-0,4', '-0,5+2,9-1,3-1,7+0,1', '2+1,9-1,2+1,1-7', '-3,6+2,5-1,4+1,5-1,1']
  ];
  const plage = function (n) { const l = []; while (l.length < n) l.push(l.length); return l; };

  MEP.sommesAlgebriques = {
    preparer: function (alea) { return LISTES.map(function (l) { return alea.parmi(2, plage(l.length)); }); },
    // Questions 1 à 5 : deux sommes de trois termes, deux de quatre termes, une de cinq termes.
    tirer: function (numero, partie) { const g = numero < 3 ? 0 : numero < 5 ? 1 : 2; return LISTES[g][partie.serie[g][(numero - 1) % 2]]; },
    termes: function (somme) { return MEP.sommesRelatifs.decouper(somme); },
    groupes: function (somme) { // { positifs, negatifs (distances à zéro), plus, moins, total }
      const S = MEP.sommesRelatifs, n = S.decouper(somme), p = n.filter(function (x) { return x.signe() > 0; }), m = n.filter(function (x) { return x.signe() < 0; }).map(S.distance);
      return { positifs: p, negatifs: m, plus: S.total(p), moins: S.total(m), total: S.total(n) };
    },
    expliquer: function (somme) {
      const g = MEP.sommesAlgebriques.groupes(somme), h = MEP.html, l = function (t) { return h('p', {}, t); };
      const suite = function (nombres, total) { return nombres.map(function (n) { return n.texte(); }).join(' + ') + (nombres.length > 1 ? ' = ' + total.texte() : ''); };
      return [l('Nombres précédés d’un signe + ou d’aucun signe : ' + suite(g.positifs, g.plus)), l('Nombres précédés d’un signe − : ' + suite(g.negatifs, g.moins)),
        l(g.plus.texte() + ' − ' + g.moins.texte() + ' = ' + g.total.texte())];
    }
  };

  if (typeof module !== 'undefined') module.exports = MEP;
})(typeof window !== 'undefined' ? window : global);
