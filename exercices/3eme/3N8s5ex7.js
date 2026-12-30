/*
 * 3N8s5ex7.js — « Éléments caractéristiques »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const A = function () { return MEP.affines3N8s4; };
  const S = function () { return MEP.systemes3N4; };
  const exo = {
    id: '3N8s5ex7',
    titre: 'Éléments caractéristiques',
    questions: 10,
    essais: 2,
    modules: ['expressions', 'formules', 'equations', 'nombres-reels', 'choix', 'exercices/communs/3N4s1systemes', 'exercices/communs/3N8s4affines'],
    get remarques() { return A().remarques(); },
    get messages() { return A().messages(['faux', 'signe', 'arrondi']); },
    // Questions 1 à 5 : coefficient directeur ; questions 6 à 10 : ordonnée à l'origine
    tirer: function (numero, alea) {
      const s = S(), g = function (a, b) { return alea.signe() * alea.entier(a, b); }, e = function (a, b) { return alea.entier(a, b); };
      if (numero < 6) {
        const t = A().jusqua(function () { return { xA: g(0, 7), yA: g(0, 7), xB: g(0, 7), yB: g(0, 7) }; }, function (u) {
          const dx = u.xB - u.xA, dy = u.yB - u.yA;
          return dx && dy && (numero !== 1 && numero !== 4 || dy > 0) && (numero === 3 || numero === 5 || dx > 0) && (numero < 3 ? dy % dx === 0 : numero === 3 ? 2 * dy % dx === 0 : 100 * dy % dx !== 0);
        });
        const dx = t.xB - t.xA, dy = t.yB - t.yA, points = numero === 2, sol = s.ecrit(dy, dx, numero > 3), P = function (x, y) { return '(' + s.n(x) + '\xa0;\xa0' + s.n(y) + ')'; };
        return { nombres: true, avec: [',', '/'], champs: [{ n: 'r', g: 'q', v: [dy, dx], e: 'Coefficient directeur a', f: 'faux', max: 7 }],
          bas: [points ? 'La fonction affine $f$ est représentée par la droite (AB), avec A' + P(t.xA, t.yA) + ' et B' + P(t.xB, t.yB) + '.' : '$f$ est une fonction affine telle que $f(' + s.n(t.xA) + ') = ' + s.n(t.yA) + '$ et $f(' + s.n(t.xB) + ') = ' + s.n(t.yB) + '$.', 'Calcule le coefficient directeur $a$ de la droite ' + (points ? '(AB).' : 'représentative de $f$.'), '$a =$ {r}', 'Donne un nombre entier, un nombre décimal ou une fraction simplifiée.'],
          corr: ['On divise la différence des ' + (points ? 'ordonnées' : 'images') + ' par la différence des ' + (points ? 'abscisses' : 'nombres') + ', dans le même ordre :', { l: [['a', '(' + s.n(t.yB) + '−' + s.par(t.yA) + ')/(' + s.n(t.xB) + '−' + s.par(t.xA) + ')'], ['', '(' + s.n(dy) + ')/(' + s.n(dx) + ')']].concat(sol === s.n(dy) + '/' + s.n(dx) ? [] : [['', sol]]) }] };
      }
      // Coefficient, ordonnée à l'origine et images en demis
      const p = numero === 6 ? 2 * e(2, 9) : numero === 7 ? 2 * e(1, 8) : numero === 9 ? g(1, 8) : 2 * g(1, 8), o = numero === 6 ? 2 * e(1, 8) : numero === 10 ? g(1, 8) : 2 * g(1, 8), x = numero === 9 ? 2 * g(0, 5) : g(0, numero === 10 ? 8 : 7);
      const d = function (n) { return s.d(5 * n, 1); }, a = d(p), y = d(p * x + o), X = s.n(x);
      return { nombres: true, avec: [',', '/'], champs: [{ n: 'r', g: 'q', v: [o, 2], e: 'Ordonnée à l’origine b', f: 'faux', max: 7 }],
        bas: ['$f$ est une fonction affine. La droite qui la représente a pour coefficient directeur ' + a + ', et $f(' + X + ') = ' + y + '$.', 'Calcule l’ordonnée à l’origine $b$ de cette droite.', '$b =$ {r}'],
        corr: ['On peut écrire $f(x) = ' + s.mono(a, 'x') + '+b$. Or $f(' + X + ') = ' + y + '$, donc :', { l: [[null, a + '×' + s.par(x) + '+b = ' + y], [null, 'b = ' + y + '−' + s.par(a) + '×' + s.par(x)], [null, 'b = ' + d(o)]] }] };
    },
    aide: function (zone) {
      A().aide(zone, ['La droite qui représente la fonction affine définie par $f(x) = ax+b$ a pour coefficient directeur $a$ et pour ordonnée à l’origine $b$.', 'Pour calculer $a$ avec deux nombres et leurs images : on divise la différence des images par la différence des nombres, dans le même ordre. Avec deux points, on divise la différence des ordonnées par celle des abscisses.', 'Exemple : $g(−2) = 11$ et $g(3) = −9$.', { l: [['a', '(−9−11)/(3−(−2))'], ['', '(−20)/5'], ['', '−4']] }, 'Pour calculer $b$, on remplace $a$ et $x$ par leurs valeurs. Ici $g(x) = −4x+b$ et $g(3) = −9$ :', { l: [[null, '−4×3+b = −9'], [null, 'b = −9−(−4)×3'], [null, 'b = 3']] }]);
    }
  };
  // Les autres fonctions sont communes aux exercices : voir exercices/communs/3N8s4affines.js.
  ['verifier', 'fautes', 'solution', 'autresJustes', 'exemples', 'consigne', 'explication', 'saisie'].forEach(function (nom) {
    if (!exo[nom]) exo[nom] = function () { return MEP.affines3N8s4[nom].apply(exo, arguments); };
  });

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
