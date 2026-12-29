/*
 * 5G1s5ex2.js — « Figures usuelles »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const COMMUNS = ['exercices/communs/6G6axes']; // chargés avant l'exercice, qui s'en sert dès sa définition

  const definir = function () {
    const g6 = MEP.g6, h = MEP.html, INFINI = 'une infinité';
    const isocele = [[0, -80], [48, 60], [-48, 60]], penche = [[-90, 45], [-30, -45], [90, -45], [30, 45]];
    // genre : centre, axe ou deux ; axes : directions à dessiner, qui passent par le point « par » (0, 0 par défaut)
    const FIGURES = {
      parallelogramme: { nom: 'Un parallélogramme quelconque', f: [penche], genre: 'centre', dit: 'un centre de symétrie, le point d’intersection de ses diagonales, et aucun axe', axes: [] },
      rectangle: { nom: 'Un rectangle quelconque', f: [g6.rectangle(90, 50)], genre: 'deux', dit: 'un centre de symétrie et deux axes : les médiatrices de ses côtés', axes: [0, 90] },
      losange: { nom: 'Un losange quelconque', f: [g6.losange(95, 58)], genre: 'deux', dit: 'un centre de symétrie et deux axes : ses diagonales', axes: [0, 90] },
      carre: { nom: 'Un carré', f: [g6.rectangle(62, 62)], genre: 'deux', dit: 'un centre de symétrie et quatre axes : ses deux diagonales et les médiatrices de ses côtés', axes: [0, 45, 90, 135] },
      trapeze: { nom: 'Un trapèze isocèle', f: [[[-46, -42], [46, -42], [88, 42], [-88, 42]]], genre: 'axe', dit: 'un axe de symétrie, la médiatrice de ses deux côtés parallèles, et aucun centre', axes: [90] },
      isocele: { nom: 'Un triangle isocèle', f: [isocele], genre: 'axe', dit: 'un axe de symétrie, la médiatrice de sa base, et aucun centre', axes: [90] },
      equilateral: { nom: 'Un triangle équilatéral', f: [g6.regulier(3, 82)], genre: 'axe', dit: 'trois axes de symétrie, les médiatrices de ses côtés, et aucun centre', axes: [30, 90, 150] },
      cercle: { nom: 'Un cercle', genre: 'deux', dit: 'un centre de symétrie et ' + INFINI + ' d’axes : toutes les droites qui passent par son centre', axes: [0, 30, 60, 90, 120, 150] },
      segment: { nom: 'Un segment', genre: 'deux', dit: 'un centre de symétrie, son milieu, et deux axes : sa médiatrice et la droite qui le porte', axes: [0, 90] },
      droite: { nom: 'Une droite', genre: 'deux', dit: INFINI + ' de centres de symétrie, tous ses points, et ' + INFINI + ' d’axes : elle-même et toutes ses perpendiculaires', axes: [0, 90] }
    };
    const NOMS = Object.keys(FIGURES);
    const dessiner = function (g, n) {
      const f = FIGURES[n], trait = { fill: 'none', stroke: '#1f4e79', 'stroke-width': 4 };
      if (f.f) g6.dessinerFigure(g, f.f);
      if (n === 'cercle') MEP.svg('circle', Object.assign({ r: 74 }, trait), g);
      if (n === 'segment') MEP.svg('path', Object.assign({ d: 'M-90 0H90M-90 -9V9M90 -9V9' }, trait), g);
      if (n === 'droite') MEP.svg('path', Object.assign({ d: 'M-175 0H175' }, trait), g);
    };
    const exo = {
      id: '5G1s5ex2',
      titre: 'Figures usuelles',
      modules: ['figures', 'exercices/communs/6G6axes'],
      remarques: { vide: 'Il faut choisir une réponse !' },
      messages: {
        encoreaxe: 'Elle a bien un centre de symétrie, mais elle a aussi un axe de symétrie !', encorecentre: 'Elle a bien un axe de symétrie, mais elle a aussi un centre de symétrie !',
        sanscentre: 'Après un demi-tour, cette figure ne se superpose pas à elle-même !', sansaxe: 'Aucun pliage ne permet de superposer les deux moitiés de cette figure !'
      },
      preparer: function (alea) { return alea.melange(NOMS); },
      tirer: function (numero, alea, partie) { return { nom: partie.serie[numero - 1], tour: alea.entier(-20, 20) }; },
      solution: function (q) { return FIGURES[q.nom].genre; },
      verifier: function (q, r) {
        const s = FIGURES[q.nom].genre;
        return !r ? 'vide' : r === s ? 'juste' : s === 'deux' ? (r === 'centre' ? 'encoreaxe' : 'encorecentre') : s === 'axe' ? 'sanscentre' : 'sansaxe';
      },
      exemples: function (q) { return ['centre', 'axe', 'deux'].filter(function (r) { return r !== FIGURES[q.nom].genre; }).map(function (r) { return [r, exo.verifier(q, r)]; }); },
      saisie: { type: 'choix', choix: [['centre', 'un centre de symétrie, mais pas d’axe'], ['axe', 'un axe de symétrie (au moins), mais pas de centre'], ['deux', 'un centre et un axe de symétrie (au moins)']] },
      consigne: function (q) { return [h('p', {}, [h('strong', {}, FIGURES[q.nom].nom), ' possède :']), h('p', {}, 'Attention, tu n’as qu’un seul essai !')]; },
      explication: function (q) { const f = FIGURES[q.nom]; return f.nom + ' a ' + f.dit + '.'; },
      figure: function (q, zone) {
        const svg = MEP.svg('svg', { viewBox: '-180 -115 360 230', role: 'img', 'aria-label': FIGURES[q.nom].nom }, zone), g = MEP.svg('g', { transform: 'rotate(' + q.tour + ')' }, svg), f = FIGURES[q.nom];
        dessiner(g, q.nom);
        return { lire: function (s) { return s; }, corriger: function () {
          f.axes.forEach(function (a) { MEP.svg('path', { 'class': 'axe', style: 'stroke:#a81414', d: 'M-106 0H106', transform: 'rotate(' + a + ')' }, g); });
          if (q.nom === 'droite') [-60, 60].forEach(function (x) { MEP.svg('path', { 'class': 'axe', style: 'stroke:#a81414', d: 'M' + x + ' -80V80' }, g); });
          if (f.genre !== 'axe') (q.nom === 'droite' ? [-90, -30, 30, 90] : [0]).forEach(function (x) { MEP.svg('circle', { cx: x, r: 6.5, fill: '#1d6b32', stroke: '#fff', 'stroke-width': 2 }, g); });
        }, bloquer: function () {} };
      },
      aide: function (zone) {
        const svg = MEP.svg('svg', { viewBox: '0 0 440 170', 'class': 'schema', role: 'img', 'aria-label': 'Une lettre S, qui a un centre, et une flèche, qui a un axe' }, zone);
        const S = [[-60, -40], [10, -40], [10, 10], [60, 10], [60, 40], [-10, 40], [-10, -10], [-60, -10]], F = [[-70, -16], [10, -16], [10, -42], [70, 0], [10, 42], [10, 16], [-70, 16]];
        const a = MEP.svg('g', { transform: 'translate(110 75)' }, svg), b = MEP.svg('g', { transform: 'translate(330 75)' }, svg);
        g6.dessinerFigure(a, [S]); g6.dessinerFigure(b, [F]);
        MEP.svg('circle', { r: 6, fill: '#a81414' }, a);
        MEP.svg('path', { 'class': 'axe', d: 'M-90 0H90' }, b);
        MEP.svg('text', { x: 110, y: 155, 'font-size': 17, 'font-weight': 'bold' }, svg, 'Demi-tour'); MEP.svg('text', { x: 330, y: 155, 'font-size': 17, 'font-weight': 'bold' }, svg, 'Pliage');
        zone.append(h('ul', {}, ['Centre de symétrie : la figure se superpose à elle-même après un demi-tour autour de ce point.', 'Axe de symétrie : la figure se superpose à elle-même quand on la plie le long de cette droite.', 'Fais les deux essais dans ta tête, l’un après l’autre. Une figure peut réussir les deux.', '« Quelconque » veut dire que la figure n’a rien de plus : un rectangle quelconque n’est pas un carré.'].map(function (t) { return h('li', {}, t); })));
      }
    };
    return exo;
  };

  if (typeof module !== 'undefined') module.exports = definir();
  else COMMUNS.reduce(function (avant, f) { return avant.then(function () { return MEP.charger(f + '.js'); }); }, Promise.resolve()).then(function () { MEP.lancer(definir()); });
})(typeof window !== 'undefined' ? window : global);
