/*
 * 3N4s1ex2.js — « Isoler une inconnue »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const S = function () { return MEP.systemes3N4; };
  const exo = {
    id: '3N4s1ex2',
    titre: 'Isoler une inconnue',
    questions: 10,
    essais: 2,
    modules: ['expressions', 'formules', 'equations', 'nombres-reels', 'choix', 'exercices/communs/3N4s1systemes'],
    get remarques() { return S().remarques([]); },
    get messages() { return S().messages(['faux', 'signe', 'non_reduite', 'division']); },
    // Questions 1 à 3 : ax + y = b, y en fonction de x ; questions 4 à 6 : x + ay = b, x en fonction de y ; ensuite, il faut aussi diviser.
    tirer: function (numero, alea) {
      const s = S(), l = s.voisines(alea), t = [2, 3, 4, 5, 6];
      let e, c, k, cible, autre, brut = '', div = 1;
      if (numero < 7) {
        const a = alea.parmi(2, t), sa = numero < 3 ? 1 : numero === 3 ? -1 : alea.signe(), sb = numero === 1 ? 1 : numero < 4 ? -1 : alea.signe();
        c = -sa * a[0]; k = sb * a[1];
        cible = l[numero < 4 ? 1 : 0]; autre = l[numero < 4 ? 0 : 1];
        e = numero < 4 ? s.eq(-c, l[0], 1, l[1], k) : s.eq(1, l[0], -c, l[1], k);
      } else {
        const m = alea.signe() * alea.un(t), u = alea.entier(2, 3), v = alea.signe() * (u + alea.entier(1, 3)), w = alea.signe() * u;
        c = -w; k = v; cible = l[1]; autre = l[0]; div = m;
        e = s.eq(w * m, l[0], m, l[1], v * m);
        brut = s.eq(0, '', m, cible, s.l([[v * m, ''], [-w * m, autre]]));
      }
      const v = s.l([[k, ''], [c, autre]]), sol = s.renverser(v);
      const pieges = [['signe', s.l([[k, ''], [-c, autre]])], ['signe', s.l([[-k, ''], [c, autre]])], ['signe', s.l([[-k, ''], [-c, autre]])]].concat(div === 1 ? [] : [['division', s.l([[k * div, ''], [c * div, autre]])], ['division', s.l([[k, ''], [c * div, autre]])], ['division', s.l([[k * div, ''], [c, autre]])]]);
      return { lettres: [autre, cible], bas: ['À partir de l’équation suivante, exprime $' + cible + '$ en fonction de $' + autre + '$.', { l: [[null, e], [null, cible + ' = {r}']] }], champs: [{ n: 'r', g: 'e', v: v, e: cible + ' en fonction de ' + autre, f: 'faux', p: pieges, max: 12 }],
        corr: [{ l: [[null, e]].concat(brut ? [[null, brut, 'on isole ' + cible]] : [], [[null, cible + ' = ' + v, brut ? 'on divise les deux membres par ' + s.n(div) : 'on isole ' + cible]]) }, 'On peut aussi écrire $' + cible + ' = ' + sol + '$.'], textes: { signe: 'Attention au signe : un terme change de signe quand il passe dans l’autre membre !', division: 'Il faut diviser tous les termes par ' + s.n(div) + ' !' } };
    },
    aide: function (zone) {
      S().aide(zone, ['Pour exprimer $n$ en fonction de $m$, on isole $n$ dans un membre de l’équation.', { l: [[null, '9m+n = 7'], [null, 'n = 7−9m', 'on soustrait 9m aux deux membres']] },
        'Si $n$ est multiplié par un nombre, on divise ensuite tous les termes par ce nombre :', { l: [[null, '14m−7n = 49'], [null, '−7n = 49−14m', 'on soustrait 14m'], [null, 'n = −7+2m', 'on divise par −7']] }]);
    }
  };
  // Les autres fonctions sont communes au chapitre : voir exercices/communs/3N4s1systemes.js.
  ['verifier', 'fautes', 'solution', 'autresJustes', 'exemples', 'consigne', 'explication', 'saisie'].forEach(function (nom) {
    if (!exo[nom]) exo[nom] = function () { return MEP.systemes3N4[nom].apply(exo, arguments); };
  });

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
