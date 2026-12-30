/*
 * 3N8s5ex2.js — « Reconnaître par la formule (bis) »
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
    id: '3N8s5ex2',
    titre: 'Reconnaître par la formule (bis)',
    questions: 5,
    essais: 2,
    modules: ['expressions', 'formules', 'equations', 'nombres-reels', 'choix', 'exercices/communs/3N4s1systemes', 'exercices/communs/3N8s4affines'],
    get remarques() { return A().remarques(); },
    get messages() { return A().messages(['expression', 'non_reduite', 'non_developpee', 'plus_precis', 'pas_lineaire']); },
    preparer: function (alea) { return alea.melange([1, 2, 3]).concat(alea.melange([4, 5])); },
    tirer: function (numero, alea, partie) {
      const type = partie.serie[numero - 1], s = S(), e = function (a, b) { return alea.entier(a, b); }, g = function (a, b) { return alea.signe() * e(a, b); }, a = e(2, 9), plus = function (n) { return (n < 0 ? '−' : '+') + Math.abs(n); };
      const autre = function (f) { return A().jusqua(f, function (n) { return a + n !== 0; }); };
      let f, p = a, o = 0, dev = '';
      if (type === 1) { const b = autre(function () { return g(2, 9); }); f = a + 'x' + plus(b) + 'x'; p = a + b; }
      if (type === 2) { const c = autre(function () { return -e(2, 9); }), b = e(1, 9), d = -e(1, 9); f = a + 'x+' + b + plus(c) + 'x' + plus(d); p = a + c; o = b + d; }
      if (type === 3) { const b = g(1, 9); f = a + '(x' + plus(b) + ')'; o = a * b; }
      if (type === 4) { const b = -e(1, 9), c = alea.entier(0, 1) ? -a * b : A().jusqua(function () { return g(1, 9); }, function (n) { return a * b + n !== 0; }); f = a + '(x' + plus(b) + ')' + plus(c); o = a * b + c; dev = a + 'x' + plus(a * b) + plus(c); }
      if (type === 5) { const b = autre(function () { return g(2, 9); }), c = g(1, 9); f = a + 'x' + plus(b) + '(x' + plus(c) + ')'; p = a + b; o = b * c; dev = a + 'x' + plus(b) + 'x' + plus(b * c); }
      const v = s.l([[p, 'x'], [o, '']]), bon = o ? 'affine' : 'lineaire';
      return { f: f, sans: ['²'], bas: ['Soit $f$ la fonction définie par $f(x) = ' + f + '$.', 'Réécris l’expression de $f(x)$ sous une forme développée et réduite, puis indique de quel type de fonction il s’agit.', '$f(x) =$ {r}', 'donc $f$ est une {type}'],
        champs: [{ n: 'r', g: 'e', v: v, e: 'f(x) développée et réduite', f: 'expression', max: 12 }, { n: 'type', g: 'c', v: bon, o: [['lineaire', 'fonction linéaire'], ['affine', 'fonction affine']], e: 'Type de fonction', f: o ? 'pas_lineaire' : 'plus_precis' }],
        corr: [{ l: [['f(x)', f]].concat(dev ? [['', dev, 'on développe']] : [], [['', v, dev ? 'on réduit' : '']]) }, o ? '$f(x)$ est de la forme $ax+b$ avec $a = ' + s.n(p) + '$ et $b = ' + s.n(o) + '$ : $f$ est une fonction affine.' : '$f(x)$ est de la forme $ax$ avec $a = ' + s.n(p) + '$ : $f$ est une fonction linéaire.'] };
    },
    exemples: function (q) {
      const l = A().exemples(q);
      if (q.f.indexOf('(') >= 0) l.push([{ r: q.f, type: q.champs[1].v }, 'non_developpee']);
      return l;
    },
    aide: function (zone) {
      A().aide(zone, ['On développe si besoin, puis on regroupe les termes en $x$ et les nombres seuls. Exemple :', { l: [['g(x)', '11x−3(x−4)'], ['', '11x−3x+12', 'on développe'], ['', '8x+12', 'on réduit']] }, '$8x+12$ est de la forme $ax+b$ : $g$ est une fonction affine.', 'Si l’expression réduite est de la forme $ax$, comme $8x$, la fonction est linéaire. Une fonction linéaire est une fonction affine particulière : donne la réponse la plus précise.']);
    }
  };
  // Les autres fonctions sont communes aux exercices : voir exercices/communs/3N8s4affines.js.
  ['verifier', 'fautes', 'solution', 'autresJustes', 'exemples', 'consigne', 'explication', 'saisie'].forEach(function (nom) {
    if (!exo[nom]) exo[nom] = function () { return MEP.affines3N8s4[nom].apply(exo, arguments); };
  });

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
