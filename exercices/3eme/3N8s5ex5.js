/*
 * 3N8s5ex5.js — « Problèmes générateurs (géométrie) »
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
    id: '3N8s5ex5',
    titre: 'Problèmes générateurs (géométrie)',
    questions: 10,
    essais: 2,
    modules: ['expressions', 'formules', 'equations', 'nombres-reels', 'choix', 'exercices/communs/3N4s1systemes', 'exercices/communs/3N8s4affines'],
    get remarques() { return A().remarques(); },
    get messages() { return A().messages(['faux']); },
    tirer: function (numero, alea) {
      const s = S(), J = A().jusqua, e = function (a, b) { return alea.entier(a, b); }, fois = function (n, a, b, d) { return Math.floor((2 * n * e(a, b) + d) / (2 * d)); }; // n × (a…b) ÷ d, arrondi à l'unité
      let m, p, o = 0, T, corr, pi = '';
      if (numero === 1) { m = [e(5, 15)]; p = 2; o = 2 * m[0]; T = ['Un rectangle ABCD a pour longueur AB = ' + m[0] + ' cm et pour largeur AD = $x$ cm, avec $x$ compris entre 0 et ' + m[0] + '.', 'Exprime, en fonction de $x$, son périmètre $y$ (en cm).']; corr = ['Périmètre de ABCD : 2 × AD + 2 × AB', { l: [['y', '2×x+2×' + m[0]], ['', '2x+' + o]] }]; }
      if (numero === 2) { const L = 10 * e(2, 5), l = 10 * fois(L, 10, 14, 200), c = 5 * fois(l, 15, 19, 100); m = [L, l, c]; p = c - L; o = l * (L - c); T = ['Sur un terrain rectangulaire ABCD de longueur AB = ' + L + ' m et de largeur BC = ' + l + ' m, on veut créer un potager rectangulaire DEFG avec CG = ' + c + ' m.', 'On pose AE = $x$ (en m), avec $x$ compris entre 0 et ' + l + '. Exprime, en fonction de $x$, l’aire $y$ (en m²) du rectangle DEFG.']; corr = ['$DG = ' + L + '−' + c + ' = ' + (L - c) + '$ et $DE = ' + l + '−x$. L’aire de DEFG est DG × DE :', { l: [['y', (L - c) + '(' + l + '−x)'], ['', s.l([[p, 'x'], [o, '']])]] }]; }
      if (numero === 3) { m = [2 * e(3, 10)]; p = m[0] / 2; T = ['Un triangle ABC a pour base BC = ' + m[0] + ' cm et pour hauteur variable AH = $x$ cm.', 'Exprime, en fonction de $x$, l’aire $y$ (en cm²) de ce triangle.']; corr = ['Aire de ABC : BC × AH ÷ 2', { l: [['y', m[0] + '×x÷2'], ['', p + 'x']] }]; }
      if (numero === 4) { const b = e(10, 20), h = 2 * fois(b, 7, 9, 20); m = [b, h]; p = h / 2; o = b * h / 2; T = ['ABCD est un trapèze rectangle de grande base CD = ' + b + ' cm et de hauteur AD = ' + h + ' cm.', 'On pose AB = $x$ (en cm), avec $x$ compris entre 0 et ' + b + '. Exprime, en fonction de $x$, l’aire $y$ (en cm²) de ce trapèze.']; corr = ['Aire du trapèze ABCD : (CD + AB) × AD ÷ 2', { l: [['y', '(' + b + '+x)×' + h + '÷2'], ['', '(' + b + '+x)×' + p], ['', s.l([[p, 'x'], [o, '']])]] }]; }
      if (numero === 5) { m = J(function () { const g = e(10, 20); return [g, fois(g, 15, 19, 20)]; }, function (t) { return (t[0] + t[1]) % 2 === 0 && t[1] < t[0]; }); p = (m[0] + m[1]) / 2; T = ['ABCD est un trapèze rectangle de grande base CD = ' + m[0] + ' cm et de petite base AB = ' + m[1] + ' cm.', 'On pose AD = $x$ (en cm). Exprime, en fonction de la hauteur $x$, l’aire $y$ (en cm²) de ce trapèze.']; corr = ['Aire du trapèze ABCD : (CD + AB) × AD ÷ 2', { l: [['y', '(' + m[0] + '+' + m[1] + ')×x÷2'], ['', (m[0] + m[1]) + 'x÷2'], ['', p + 'x']] }]; }
      if (numero === 6) { m = J(function () { const b = e(5, 10); return [b, fois(b, 13, 19, 20)]; }, function (t) { return t[0] * t[1] % 2 === 0; }); p = m[0] * m[1] / 2; T = ['ABCDEF est un prisme droit dont une base est le triangle ABC, rectangle en A. AB = ' + m[0] + ' cm et AC = ' + m[1] + ' cm.', 'Exprime, en fonction de sa hauteur $x$ (en cm), le volume $y$ (en cm³) de ce prisme droit.']; corr = ['Aire du triangle ABC : $' + m[0] + '×' + m[1] + '÷2 = ' + p + '$, soit ' + p + ' cm².', 'Volume du prisme : aire de la base × hauteur, donc $y = ' + p + 'x$.']; }
      if (numero === 7) { m = J(function () { const b = e(10, 20); return [b, fois(b, 12, 18, 20)]; }, function (t) { return t[0] * t[1] % 3 === 0; }); p = m[0] * m[1] / 3; T = ['ABCDE est une pyramide de sommet E dont la base est le rectangle ABCD. AB = ' + m[0] + ' cm et BC = ' + m[1] + ' cm.', 'Exprime, en fonction de sa hauteur $x$ (en cm), le volume $y$ (en cm³) de cette pyramide.']; corr = ['Aire du rectangle ABCD : $' + m[0] + '×' + m[1] + ' = ' + 3 * p + '$, soit ' + 3 * p + ' cm².', 'Volume de la pyramide : aire de la base × hauteur ÷ 3, donc $y = ' + 3 * p + '×x÷3 = ' + p + 'x$.']; }
      if (numero === 8) { m = J(function () { const b = e(1, 6); return [b, fois(b, 12, 18, 20), fois(b, 10, 16, 20)]; }, function (t) { return t[0] * t[1] % 3 === 0; }); p = m[0] * m[1] / 3; o = 3 * p * m[2]; T = ['Ce solide est constitué d’un pavé droit surmonté d’une pyramide à base rectangulaire. AB = ' + m[0] + ' cm, BC = ' + m[1] + ' cm et AE = ' + m[2] + ' cm.', 'Exprime, en fonction de la hauteur SO = $x$ (en cm) de la pyramide, le volume total $y$ (en cm³) de ce solide.']; corr = ['Volume du pavé droit : $' + m.join('×') + ' = ' + o + '$, soit ' + o + ' cm³.', 'Volume de la pyramide : $' + m[0] + '×' + m[1] + '×x÷3 = ' + s.mono(p, 'x') + '$.', 'Volume total : $y = ' + s.l([[p, 'x'], [o, '']]) + '$.']; }
      if (numero === 9) { m = [e(3, 10)]; pi = 'π'; p = m[0] * m[0]; T = ['Le disque de base de ce cylindre a pour rayon ' + m[0] + ' cm.', 'Exprime, en fonction de sa hauteur $x$ (en cm), le volume exact $y$ (en cm³) de ce cylindre.']; corr = ['Aire du disque de base : $π×' + m[0] + '² = ' + p + 'π$ (en cm²).', 'Volume du cylindre : aire de la base × hauteur, donc $y = ' + p + 'πx$.']; }
      if (numero === 10) { const r = 3 * e(1, 2), h = fois(r, 5, 8, 5); m = [r, h]; pi = 'π'; p = -r * r / 3; o = r * r * h; T = ['Ce solide est un cylindre de rayon ' + r + ' cm et de hauteur ' + h + ' cm, auquel on a retiré un cône de même disque de base.', 'Exprime, en fonction de la hauteur $x$ (en cm) du cône, comprise entre 0 et ' + h + ', le volume exact $y$ (en cm³) du solide obtenu.']; corr = ['Volume du cylindre : $π×' + r + '²×' + h + ' = ' + o + 'π$.', 'Volume du cône : $π×' + r + '²×x÷3 = ' + -p + 'πx$.', 'Volume restant : $y = ' + o + 'π−' + -p + 'πx$.']; }
      return { numero: numero, m: m, reduireGratuit: true, avec: pi ? [',', 'π'] : [','], bas: T.map(function (t) { return t.replace(/ (?=c?m[ .,²³)])/g, '\xa0').replace(/([A-Z]{2}) = /g, '$1\xa0=\xa0'); }).concat('$y =$ {r}', 'Donne la forme développée et réduite.'), champs: [{ n: 'r', g: 'e', v: pi ? s.n(p) + 'πx' + (o ? '+' + o + 'π' : '') : s.l([[p, 'x'], [o, '']]), e: 'y en fonction de x', f: 'faux', max: 14 }], corr: corr };
    },
    figure: function (q, zone) {
      const m = q.m, cm = function (n) { return n + ' cm'; }, trapeze = function (ab, ad) { return { l: 460, h: 300, titre: 'Trapèze ABCD rectangle en A et en D', aires: [[[[100, 60], [270, 60], [410, 220], [100, 220]]]], droits: [[100, 60, 16, 0, 0, 16], [100, 220, 16, 0, 0, -16]], noms: [[80, 56, 'A'], [290, 56, 'B'], [430, 236, 'C'], [80, 236, 'D']], cotes: [[104, 40, 266, 40, ab, 185, 30], [104, 246, 406, 246, cm(m[0]), 255, 274], [60, 64, 60, 216, ad, ad === 'x' ? 40 : 18, 148]], g: 20 }; };
      const D = {
        1: function () { return { l: 480, h: 270, titre: 'Rectangle ABCD', aires: [[[[100, 60], [420, 60], [420, 220], [100, 220]]]], noms: [[80, 56, 'A'], [440, 56, 'B'], [440, 236, 'C'], [80, 236, 'D']], cotes: [[104, 40, 416, 40, cm(m[0]), 260, 30], [60, 64, 60, 216, 'x', 42, 148]] }; },
        2: function () { return { l: 520, h: 330, titre: 'Terrain ABCD et potager DEFG', aires: [[[[90, 60], [420, 60], [420, 260], [90, 260]]], [[[90, 140], [310, 140], [310, 260], [90, 260]], '#cfe3d2']], noms: [[70, 56, 'A'], [440, 56, 'B'], [440, 278, 'C'], [70, 278, 'D'], [70, 147, 'E'], [328, 136, 'F'], [310, 284, 'G']], cotes: [[94, 40, 416, 40, m[0] + ' m', 255, 30], [440, 72, 440, 256, m[1] + ' m', 482, 170], [330, 280, 416, 280, m[2] + ' m', 373, 308], [108, 64, 108, 136, 'x', 124, 106]] }; },
        3: function () { return { l: 500, h: 310, titre: 'Triangle ABC de hauteur AH', aires: [[[[60, 230], [440, 230], [180, 50]]]], traits: [[180, 50, 180, 230, 1]], droits: [[180, 230, 15, 0, 0, -15]], noms: [[42, 246, 'B'], [458, 246, 'C'], [180, 38, 'A'], [180, 254, 'H']], textes: [[198, 155, 'x']], cotes: [[64, 268, 436, 268, cm(m[0]), 250, 296]] }; },
        4: function () { return trapeze('x', cm(m[1])); }, 5: function () { return trapeze(cm(m[1]), 'x'); }, 6: function () { return A().prisme(cm(m[0]), cm(m[1]), 'x', 'gauche'); },
        7: function () { return { l: 480, h: 310, titre: 'Pyramide ABCDE de sommet E', aires: [[[[80, 240], [300, 240], [240, 45]]], [[[300, 240], [400, 180], [240, 45]]]], traits: [[80, 240, 180, 180, 1], [180, 180, 400, 180, 1], [240, 45, 180, 180, 1], [240, 45, 240, 210, 1]], noms: [[62, 252, 'A'], [310, 262, 'B'], [418, 186, 'C'], [166, 176, 'D'], [240, 34, 'E']], textes: [[254, 140, 'x'], [388, 232, cm(m[1])]], cotes: [[84, 262, 296, 262, cm(m[0]), 190, 290]] }; },
        8: function () { return A().maison(cm(m[0]), cm(m[1]), cm(m[2]), 'x'); }, 9: function () { return A().cylindre(cm(m[0]), 'x', false); }, 10: function () { return A().cylindre(cm(m[0]), cm(m[1]), true); }
      };
      A().dessiner(zone, D[q.numero]());
    },
    aide: function (zone) {
      A().aide(zone, ['Écris d’abord la formule du périmètre, de l’aire ou du volume, puis remplace chaque longueur par sa valeur ou par son expression en fonction de $x$. Termine en développant et en réduisant.', 'Aires : triangle, base × hauteur ÷ 2 ; trapèze, (grande base + petite base) × hauteur ÷ 2 ; disque, $π×R²$.', 'Volumes : prisme droit et cylindre, aire de la base × hauteur ; pyramide et cône, aire de la base × hauteur ÷ 3.', 'Exemple : un rectangle a pour côtés 11 cm et $(x+3)$ cm. Son aire, en cm², est $y = 11(x+3) = 11x+33$.', 'Le nombre $π$ se garde dans l’expression. Exemple : $π×11²×x = 121πx$.']);
    }
  };
  // Les autres fonctions sont communes aux exercices : voir exercices/communs/3N8s4affines.js.
  ['verifier', 'fautes', 'solution', 'autresJustes', 'exemples', 'consigne', 'explication', 'saisie'].forEach(function (nom) {
    if (!exo[nom]) exo[nom] = function () { return MEP.affines3N8s4[nom].apply(exo, arguments); };
  });

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
