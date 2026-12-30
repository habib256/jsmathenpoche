/*
 * 3N4s2ex6.js — « Systèmes complexes »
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
    id: '3N4s2ex6',
    titre: 'Systèmes complexes',
    questions: 5,
    essais: 2,
    modules: ['expressions', 'formules', 'equations', 'nombres-reels', 'choix', 'exercices/communs/3N4s1systemes'],
    get remarques() { return S().remarques(['incomplet', 'zeros', 'calculer']); },
    get messages() { return S().messages(['faux', 'inverse', 'une_fausse']); },
    // Les équations sont à réécrire d'abord sous la forme ax + by = c.
    tirer: function (numero, alea) {
      const s = S(), l = s.lettres(alea), x = l[0], y = l[1], un = numero === 1 || numero === 3, t = un ? s.substitution(alea) : s.combinaison(alea), e = function (a, b) { return alea.entier(a, b); };
      const k = function (a, u, d) { return s.n(a) + '(' + s.l([[1, u], [d, '']]) + ')'; }, plus = function (u, v) { return u + (v[0] === '−' ? '' : '+') + v; }, d1 = e(2, 4), d2 = e(2, 4), f1 = e(1, 2), f2 = e(1, 2);
      const equations = numero === 1 ? [s.l([[1, y], [t.a1, x], [-t.c1, '']]) + ' = 0', s.l([[t.a2, x], [t.b2, y], [-t.c2, '']]) + ' = 0']
        : numero === 2 ? [s.l([[t.b1, y], [t.a1, x], [-t.c1, '']]) + ' = 0', s.l([[t.a2, x], [t.b2, y], [-t.c2, '']]) + ' = 0']
        : numero < 5 ? [plus(k(t.a1, x, d1), s.mono(t.b1, y)) + ' = ' + s.n(t.c1 + t.a1 * d1), plus(s.mono(t.a2, x), k(t.b2, y, d2)) + ' = ' + s.n(t.c2 + t.b2 * d2)]
        : [plus(k(t.a1, x, d1), k(t.b1, y, f1)) + ' = ' + s.n(t.c1 + t.a1 * d1 + t.b1 * f1), plus(k(t.a2, x, d2), k(t.b2, y, f2)) + ' = ' + s.n(t.c2 + t.a2 * d2 + t.b2 * f2)];
      return s.questionSysteme(x, y, t.x, t.y, equations, un ? { methode: 'substitution' } : { elimine: y });
    },
    aide: function (zone) {
      S().aide(zone, ['On développe, on réduit et on range chaque équation sous la forme $am+bn = c$. On résout ensuite le système par substitution ou par combinaison.', 'Exemple :', { s: ['7(m+1)+2n = 18', '3m−5n+7 = 0'] }, { e: [['7(m+1)+2n = 18', '3m−5n+7 = 0'], { elimine: 'n' }] }, 'Vérifie ton couple dans les deux équations de départ.']);
    }
  };
  // Les autres fonctions sont communes au chapitre : voir exercices/communs/3N4s1systemes.js.
  ['verifier', 'fautes', 'solution', 'autresJustes', 'exemples', 'consigne', 'explication', 'saisie'].forEach(function (nom) {
    if (!exo[nom]) exo[nom] = function () { return MEP.systemes3N4[nom].apply(exo, arguments); };
  });

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
