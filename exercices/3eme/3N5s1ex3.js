/*
 * 3N5s1ex3.js — « Ordre et produit par un positif »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const I = function () { return MEP.inequations3N5; };
  const exo = {
    id: '3N5s1ex3',
    titre: 'Ordre et produit par un positif',
    essais: 2,
    modules: ['champs', 'choix', 'expressions', 'formules', 'equations', 'nombres', 'nombres-reels', 'exercices/communs/3N5s1inequations'],
    outils: ['calculatrice'],
    get remarques() { return I().remarques(['incomplet', 'ecriture', 'zeros', 'calculer']); },
    get messages() { return I().messages(['faux', 'sens', 'isoler']); },
    // Questions 1 et 2 : la règle. 3 à 6 : multiplier par l'inverse. 7 à 10 : diviser. Entiers aux questions 3, 4, 7 et 8.
    tirer: function (numero, alea) {
      const i = I();
      if (numero < 3) {
        const p = numero === 1 ? ['ac', 'bc'] : ['a/c', 'b/c'];
        return { bas: ['$a$ et $b$ sont des nombres relatifs et $c$ est un nombre strictement positif.', 'Si $a$ et $b$ sont rangés dans un certain ordre, alors $' + p[0] + '$ et $' + p[1] + '$ sont rangés…'], choix: alea.melange([['meme', 'dans le même ordre.'], ['inverse', 'dans l’ordre inverse.']]), bon: 'meme',
          corr: [(numero === 1 ? 'Multiplier' : 'Diviser') + ' les deux membres d’une inégalité par un même nombre strictement positif ne change pas l’ordre.'] };
      }
      const rang = numero < 5 || numero === 7 || numero === 8 ? 0 : 1, u = rang ? 100 : 1;
      const t = i.jusqua(function () { const a = rang ? alea.entier(4, 70) : alea.entier(2, 19), v = alea.signe() * (rang ? alea.entier(4, 70) : alea.entier(2, 20)); return { a: a, v: v, b: a * v }; }, function (w) { return w.a !== (rang ? 10 : 1) && w.b !== u && w.v !== (rang ? 10 : 1); });
      const a = i.d(t.a, rang), b = i.d(t.b, 2 * rang), v = i.d(t.v, rang), s = alea.un(i.SIGNES), x = i.lettre(alea), fois = numero < 7;
      return { bas: ['Complète les inégalités suivantes pour isoler $' + x + '$ :', { l: [[null, a + x + ' ' + s + ' ' + b]] },
          fois ? '$' + a + x + ' × 1/{c1}$ {s} $' + b + ' × 1/{c2}$' : '$(' + a + x + ')/{c1}$ {s} $(' + b + ')/{c2}$', 'Avec le même signe : $' + x + '$ … {v}'],
        champs: [{ n: 'c1', g: 'n', v: a, e: 'Dénominateur de gauche', f: 'isoler', max: 4 }, i.champSigne('s', s, alea.melange(i.famille(s))), { n: 'c2', g: 'n', v: a, e: 'Dénominateur de droite', f: 'isoler', max: 4 }, { n: 'v', g: 'n', v: v, e: 'Résultat', max: 5 }],
        corr: [(fois ? 'On multiplie les deux membres par $1/' + '(' + a + ')$' : 'On divise les deux membres par $' + a + '$') + ', qui est positif : l’ordre ne change pas.', { l: [[null, fois ? a + x + '×1/(' + a + ') ' + s + ' ' + b + '×1/(' + a + ')' : '(' + a + x + ')/(' + a + ') ' + s + ' (' + b + ')/(' + a + ')'], [null, x + ' ' + s + ' ' + v]] }] };
    },
    aide: function (zone) {
      I().aide(zone, ['On ne change pas le sens d’une inégalité quand on multiplie ou quand on divise les deux membres par un même nombre strictement positif.', 'Exemple : si $25t > −50$, on divise les deux membres par 25 :', { l: [[null, '(25t)/25 > (−50)/25'], [null, 't > −2']] }, 'Diviser par 25 ou multiplier par $1/25$, c’est la même chose.']);
    }
  };
  // Les autres fonctions sont communes au chapitre : voir exercices/communs/3N5s1inequations.js.
  ['verifier', 'fautes', 'solution', 'autresJustes', 'exemples', 'consigne', 'explication', 'saisie'].forEach(function (nom) {
    if (!exo[nom]) exo[nom] = function () { return MEP.inequations3N5[nom].apply(exo, arguments); };
  });

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
