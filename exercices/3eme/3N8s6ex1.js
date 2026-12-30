/*
 * 3N8s6ex1.js — « Exprimer en fonction de x »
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
    id: '3N8s6ex1',
    titre: 'Exprimer en fonction de x',
    questions: 5,
    essais: 2,
    modules: ['expressions', 'formules', 'equations', 'nombres-reels', 'choix', 'exercices/communs/3N4s1systemes', 'exercices/communs/3N8s4affines'],
    get remarques() { return A().remarques(); },
    get messages() { return A().messages(['faux']); },
    tirer: function (numero, alea) {
      const s = S(), e = function (a, b) { return alea.entier(a, b); }, fois = function (n, a, b, d) { return Math.floor((2 * n * e(a, b) + d) / (2 * d)); }; // n × (a…b) ÷ d, arrondi à l'unité
      let m, v, T, corr;
      const f = ['', 'f', 'g', 'h', 'k', 'p'][numero];
      if (numero === 1) { const l = 2 * e(2, 6), L = fois(l, 25, 45, 20); m = [L, l]; v = s.l([[-l / 2, 'x'], [L * l, '']]); T = ['ABCD est un rectangle tel que AB = ' + L + ' cm et AD = ' + l + ' cm. ADE est un triangle isocèle en E, de hauteur $x$ (en cm), avec $x$ compris entre 0 et ' + L + '.', 'Exprime, en fonction de $x$, l’aire $f(x)$ (en cm²) de la partie colorée ABCDE.'];
        corr = ['Aire de ABCD : $' + L + '×' + l + ' = ' + L * l + '$. Aire du triangle ADE : $' + l + '×x÷2 = ' + s.mono(l / 2, 'x') + '$.', { l: [['f(x)', L * l + '−' + s.mono(l / 2, 'x')], ['', v]] }]; }
      if (numero === 2) { const L = 5 * e(3, 7), l = 10 * fois(L, 10, 14, 200); m = [L, l]; v = 'x²−' + (L + l) + 'x+' + L * l; T = ['ABCD est un rectangle tel que AB = ' + L + ' m et BC = ' + l + ' m. E est un point du côté [AD] et G un point du côté [CD], avec AE = CG = $x$ (en m), $x$ compris entre 0 et ' + l + '.', 'Exprime, en fonction de $x$, l’aire $g(x)$ (en m²) du rectangle DEFG.'];
        corr = ['$DE = ' + l + '−x$ et $DG = ' + L + '−x$. L’aire de DEFG est DE × DG :', { l: [['g(x)', '(' + l + '−x)(' + L + '−x)'], ['', L * l + '−' + l + 'x−' + L + 'x+x²', 'on développe'], ['', v, 'on réduit']] }]; }
      if (numero === 3) { const b = e(10, 25), h = 2 * fois(b, 15, 25, 100); m = [b, h]; v = s.l([[-h / 2, 'x'], [b * h / 2, '']]); T = ['ABC est un triangle tel que BC = ' + b + ' cm et sa hauteur [AH] mesure ' + h + ' cm. M est un point du côté [BC] tel que CM = $x$ (en cm), avec $x$ compris entre 0 et ' + b + '.', 'Exprime, en fonction de $x$, l’aire $h(x)$ (en cm²) du triangle ABM.'];
        corr = ['$BM = ' + b + '−x$ et [AH] est aussi la hauteur du triangle ABM :', { l: [['h(x)', '(' + b + '−x)×' + h + '÷2'], ['', '(' + b + '−x)×' + h / 2], ['', v]] }]; }
      if (numero === 4) { const h = 2 * e(3, 8); m = [h]; v = h / 2 + 'x²'; T = ['ABCDEF est un prisme droit dont la base ABC est un triangle rectangle isocèle en A. Sa hauteur est BE = ' + h + ' cm et on pose AB = $x$ (en cm).', 'Exprime, en fonction de $x$, le volume $k(x)$ (en cm³) de ce prisme.'];
        corr = ['ABC est isocèle en A, donc AC = AB = $x$. Aire de ABC : $x×x÷2 = x²÷2$.', 'Volume du prisme : aire de la base × hauteur.', { l: [['k(x)', 'x²÷2×' + h], ['', v]] }]; }
      if (numero === 5) { const a = e(2, 7), o = 3 * fois(a, 30, 50, 100); m = [a, o]; v = a + o / 3 + 'x²'; T = ['Ce solide est constitué d’un pavé droit à base carrée surmonté d’une pyramide. AE = ' + a + ' cm, la hauteur de la pyramide est SO = ' + o + ' cm et on pose AB = $x$ (en cm).', 'Exprime, en fonction de $x$, le volume $p(x)$ (en cm³) de ce solide.'];
        corr = ['La base est un carré d’aire $x²$. Volume du pavé droit : $' + a + 'x²$. Volume de la pyramide : $x²×' + o + '÷3 = ' + s.mono(o / 3, 'x²') + '$.', { l: [['p(x)', a + 'x²+' + s.mono(o / 3, 'x²')], ['', v]] }]; }
      return { numero: numero, m: m, reduireGratuit: true, sans: ['×'], bas: T.map(function (t) { return t.replace(/ (?=c?m[ .,²³)])/g, '\xa0').replace(/([A-Z]{2}) = /g, '$1\xa0=\xa0'); }).concat('$' + f + '(x) =$ {r}', 'Donne la forme développée et réduite.'), champs: [{ n: 'r', g: 'e', v: v, e: f + '(x)', f: 'faux', max: 14 }], corr: corr };
    },
    figure: function (q, zone) {
      const m = q.m, cm = function (n) { return n + ' cm'; }, clair = '#cfe3d2';
      const D = {
        1: function () { return { l: 480, h: 280, titre: 'Rectangle ABCD privé du triangle ADE', aires: [[[[100, 60], [420, 60], [420, 220], [100, 220], [230, 140]], clair]], traits: [[100, 60, 100, 220], [100, 140, 230, 140, 1]], droits: [[100, 140, 13, 0, 0, -13]], noms: [[80, 56, 'A'], [440, 56, 'B'], [440, 238, 'C'], [80, 238, 'D'], [248, 148, 'E']], textes: [[162, 132, 'x']], cotes: [[104, 40, 416, 40, cm(m[0]), 260, 30], [62, 64, 62, 216, cm(m[1]), 18, 148]], g: 20 }; },
        2: function () { return { l: 520, h: 330, titre: 'Rectangle ABCD et rectangle DEFG', aires: [[[[90, 60], [420, 60], [420, 260], [90, 260]]], [[[90, 140], [340, 140], [340, 260], [90, 260]], clair]], noms: [[70, 56, 'A'], [440, 56, 'B'], [440, 278, 'C'], [70, 278, 'D'], [70, 147, 'E'], [358, 136, 'F'], [340, 284, 'G']], cotes: [[94, 40, 416, 40, m[0] + ' m', 255, 30], [440, 72, 440, 256, m[1] + ' m', 482, 170], [358, 280, 416, 280, 'x', 387, 306], [108, 64, 108, 136, 'x', 124, 106]] }; },
        3: function () { return { l: 500, h: 320, titre: 'Triangle ABC, point M du côté BC', aires: [[[[60, 230], [440, 230], [180, 50]]], [[[60, 230], [320, 230], [180, 50]], clair]], traits: [[180, 50, 180, 230, 1]], droits: [[180, 230, 15, 0, 0, -15]], noms: [[42, 246, 'B'], [458, 246, 'C'], [180, 38, 'A'], [180, 254, 'H'], [320, 254, 'M']], textes: [[220, 175, cm(m[1])]], cotes: [[64, 282, 436, 282, cm(m[0]), 250, 310], [336, 246, 436, 246, 'x', 386, 268]] }; },
        4: function () { return A().prisme('x', 'x', cm(m[0])); }, 5: function () { return A().maison('x', 'x', cm(m[0]), cm(m[1])); }
      };
      A().dessiner(zone, D[q.numero]());
    },
    aide: function (zone) {
      A().aide(zone, ['Écris la formule de l’aire ou du volume, puis remplace chaque longueur par sa valeur ou par son expression en fonction de $x$. Termine en développant et en réduisant.', 'Aires : rectangle, longueur × largeur ; triangle, base × hauteur ÷ 2. Pour une partie colorée, on peut soustraire deux aires.', 'Volumes : pavé droit et prisme droit, aire de la base × hauteur ; pyramide, aire de la base × hauteur ÷ 3.', 'Exemple : un rectangle a pour côtés $(11−x)$ cm et $(x+3)$ cm. Son aire, en cm², est :', { l: [['g(x)', '(11−x)(x+3)'], ['', '11x+33−x²−3x', 'on développe'], ['', '−x²+8x+33', 'on réduit']] }]);
    }
  };
  // Les autres fonctions sont communes aux exercices : voir exercices/communs/3N8s4affines.js.
  ['verifier', 'fautes', 'solution', 'autresJustes', 'exemples', 'consigne', 'explication', 'saisie'].forEach(function (nom) {
    if (!exo[nom]) exo[nom] = function () { return MEP.affines3N8s4[nom].apply(exo, arguments); };
  });

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
