/*
 * 3N8s5ex1.js — « Reconnaître par la formule »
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
    id: '3N8s5ex1',
    titre: 'Reconnaître par la formule',
    questions: 10,
    essais: 1,
    modules: ['expressions', 'formules', 'equations', 'nombres-reels', 'choix', 'exercices/communs/3N4s1systemes', 'exercices/communs/3N8s4affines'],
    get remarques() { return A().remarques(); },
    get messages() { return A().messages(['faux']); },
    preparer: function (alea) { return alea.melange([1, 2, 3, 4]).concat(alea.melange([5, 6, 7, 8, 9, 10])); },
    tirer: function (numero, alea, partie) {
      const type = partie.serie[numero - 1], s = S(), e = function (a, b) { return alea.entier(a, b); }, g = function (a, b) { return alea.signe() * e(a, b); }, premiers = function (f) { return A().jusqua(f, function (t) { return s.pgcd(t[0], t[1]) === 1; }); };
      const plus = function (n, t) { return (n < 0 ? '−' : '+') + (t || Math.abs(n)); }, d = function (n) { return s.d(n, 1); };
      let f, a, b = '', bon = 'affine';
      if (type === 1) { a = s.n(g(2, 9)); f = a + 'x'; bon = 'lineaire'; }
      if (type === 2) { const o = g(1, 9); a = s.n(g(2, 9)); b = s.n(o); f = a + 'x' + plus(o); }
      if (type === 3) { const o = g(0, 4); f = s.n(g(2, 9)) + 'x²' + (o ? plus(o) : ''); bon = 'autre'; }
      if (type === 4) { const o = g(1, 99); a = d(o); b = d(g(1, 99)); f = b + plus(o, Math.abs(o) === 10 ? 'x' : d(Math.abs(o)) + 'x'); }
      if (type === 5) { const t = premiers(function () { return [e(1, 9), e(2, 9)]; }), o = g(1, 10); a = t.join('/'); b = s.n(o); f = a + 'x' + plus(o); }
      if (type === 6) { const o = g(2, 10); a = s.n(g(2, 10)) + plus(o) + 'π'; f = '(' + a + ')x'; bon = 'lineaire'; }
      if (type === 7) { f = '(' + s.n(g(2, 9)) + 'x' + plus(g(1, 9)) + ')²'; bon = 'autre'; }
      if (type === 8) { const o = g(2, 9); a = s.n(o) + 'π'; b = d(g(1, 99)); f = b + plus(o) + 'πx'; }
      if (type === 9) { const t = premiers(function () { return [e(2, 9), e(2, 9)]; }), o = A().jusqua(function () { return g(2, 9); }, function (n) { return s.pgcd(n, t[1]) === 1; }); a = t.join('/'); b = s.n(o) + '/' + t[1]; f = '(' + t[0] + 'x' + plus(o) + ')/' + t[1]; }
      if (type === 10) { const k = e(2, 9), t = premiers(function () { return [e(1, 9), e(2, 9)]; }), m = alea.signe(); a = '1/' + k; b = (m < 0 ? '−' : '') + t.join('/'); f = 'x/' + k + (m < 0 ? '−' : '+') + t.join('/'); }
      return { bas: ['Soit $f$ la fonction définie par $f(x) = ' + f + '$.', 'La fonction $f$ est une :'], choix: [['lineaire', 'fonction linéaire'], ['affine', 'fonction affine'], ['autre', 'fonction quelconque (ni linéaire, ni affine)']], bon: bon, diag: bon === 'lineaire' ? { affine: 'precis' } : {},
        corr: bon === 'autre' ? ['$f(x)$ n’est pas de la forme $ax+b$' + (type === 7 ? ' : en développant ce carré, on obtient un terme en $x²$.' : ' : il y a un terme en $x²$.')]
          : bon === 'lineaire' ? ['$f(x)$ est de la forme $ax$ avec $a = ' + a + '$ : $f$ est une fonction linéaire. Le nombre $' + a + '$ est le coefficient directeur de la droite qui la représente.']
            : ['$f(x)$ est de la forme $ax+b$ avec $a = ' + a + '$ et $b = ' + b + '$ : $f$ est une fonction affine.', 'Le nombre $' + a + '$ est le coefficient directeur de la droite qui la représente et le nombre $' + b + '$ est son ordonnée à l’origine.'] };
    },
    aide: function (zone) {
      A().aide(zone, ['Une fonction affine est définie par une expression de la forme $ax+b$, où $a$ et $b$ sont deux nombres donnés. Exemples : $11x−12$ ; $15−x$ ; $(x+7)/11$, qui est égal à $1/11x+7/11$.', 'Quand $b = 0$, l’expression est de la forme $ax$ : la fonction est linéaire. Exemples : $12x$ ; $11πx$. Une fonction linéaire est une fonction affine particulière : donne la réponse la plus précise.', 'Les nombres $a$ et $b$ peuvent être négatifs, décimaux, des fractions, ou s’écrire avec $π$.', 'Si $x$ est au carré ou au dénominateur, la fonction n’est en général pas affine. Exemple : $11x²+12$.']);
    }
  };
  // Les autres fonctions sont communes aux exercices : voir exercices/communs/3N8s4affines.js.
  ['verifier', 'fautes', 'solution', 'autresJustes', 'exemples', 'consigne', 'explication', 'saisie'].forEach(function (nom) {
    if (!exo[nom]) exo[nom] = function () { return MEP.affines3N8s4[nom].apply(exo, arguments); };
  });

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
