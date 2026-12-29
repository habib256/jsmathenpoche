/*
 * 5G1s1ex2.js — « Pliage ou demi-tour »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const C = 38, O = [360, 210]; // côté d'une case, centre du dessin
  const cle = function (l) { return l.map(function (c) { return c.join(';'); }); };
  const coins = function (c) { const x = O[0] + (c[0] - 5) * C, y = O[1] + (c[1] - 4) * C; return [[x, y], [x + C, y], [x + C, y + C], [x, y + C]]; };
  // Les cases forment un seul morceau.
  const connexe = function (l) {
    const vues = [l[0]];
    for (let i = 0; i < vues.length; i++) l.forEach(function (c) { if (vues.indexOf(c) < 0 && Math.abs(c[0] - vues[i][0]) + Math.abs(c[1] - vues[i][1]) === 1) vues.push(c); });
    return vues.length === l.length;
  };
  // Cases qui diffèrent entre la figure et la même, tête en bas, au mieux en la faisant glisser : 0 si le pliage et le demi-tour donnent le même dessin.
  const ecart = function (l) {
    const t = cle(l);
    return Math.min.apply(null, [-2, -1, 0, 1, 2].map(function (d) { return 2 * l.filter(function (c) { return t.indexOf(c[0] + ';' + (8 + d - c[1])) < 0; }).length; }));
  };
  const penche = function (q, p) { const a = q.angle * Math.PI / 180, x = p[0] - O[0], y = p[1] - O[1]; return [O[0] + x * Math.cos(a) - y * Math.sin(a), O[1] + x * Math.sin(a) + y * Math.cos(a)]; };
  const forme = function (q) { return q.cases.map(function (c) { return ['polygone', coins(c).map(function (p) { return penche(q, p); })]; }); };
  const mouvement = function (q) { return q.pliage ? ['axiale', penche(q, [O[0], O[1] - 100]), penche(q, [O[0], O[1] + 100])] : ['centrale', O]; };
  const montrerRepere = function (q, g) { // la droite (d) ou le point O
    if (q.pliage) {
      const a = penche(q, [O[0], O[1] - 178]), b = penche(q, [O[0], O[1] + 178]);
      MEP.svg('path', { 'class': 'axe', style: 'stroke:#a81414', d: 'M' + a.join(' ') + 'L' + b.join(' ') }, g);
      MEP.lettre(a[0] + 26, a[1] + 4, '(d)', g);
    } else { MEP.svg('circle', { cx: O[0], cy: O[1], r: 6, fill: '#a81414', stroke: '#fff', 'stroke-width': 2 }, g); MEP.lettre(O[0] + 18, O[1] - 16, 'O', g); }
  };
  const exo = {
    id: '5G1s1ex2',
    titre: 'Pliage ou demi-tour',
    modules: ['figures', 'transformations', 'choix'],
    remarques: { vide: 'Il faut choisir une réponse !' },
    messages: { faux: 'Non !' },
    // Onze cases sur quatorze (deux colonnes, sept lignes) ; la figure tête en bas est nettement différente, pour qu'une seule réponse soit juste.
    // Q1-5 : quadrillage, avec la droite ou le point ; Q6-10 : ni l'un ni l'autre, et le dessin est penché.
    tirer: function (numero, alea) {
      const toutes = [];
      for (let y = 1; y < 8; y++) toutes.push([1, y], [2, y]);
      let l;
      do { l = alea.parmi(11, toutes); } while (!connexe(l) || ecart(l) < 4);
      return { cases: l.sort(function (a, b) { return a[1] - b[1] || a[0] - b[0]; }), pliage: alea.un([true, false]), aide: numero < 6, angle: numero < 6 ? 0 : 3 * alea.entier(0, 9) - 15 };
    },
    verifier: function (q, r) { return !r ? 'vide' : r === exo.solution(q) ? 'juste' : 'faux'; },
    solution: function (q) { return q.pliage ? 'pliage' : 'tour'; },
    phrase: function (q) { return q.pliage ? 'Ces deux figures sont symétriques par rapport à la droite (d) : on passe de l’une à l’autre par un pliage.' : 'Ces deux figures sont symétriques par rapport au point O : on passe de l’une à l’autre par un demi-tour.'; },
    explication: function () { return 'Observe le mouvement sur la figure.'; },
    consigne: function () { return 'Comment passe-t-on de la figure 1 à la figure 2 ?'; },
    saisie: { type: 'choix', choix: [['pliage', 'Par un pliage'], ['tour', 'Par un demi-tour']], colonnes: 2 },
    figure: function (q, zone) {
      const svg = MEP.svg('svg', { viewBox: '0 0 720 420', 'class': 'figure', style: 'width:100%;display:block', role: 'img', 'aria-label': 'Deux figures superposables, formées de onze cases chacune' }, zone);
      if (q.aide) {
        let d = '';
        for (let x = 0; x < 11; x++) d += 'M' + (O[0] + (x - 5) * C) + ' ' + (O[1] - 4 * C) + 'v' + 8 * C;
        for (let y = 0; y < 9; y++) d += 'M' + (O[0] - 5 * C) + ' ' + (O[1] + (y - 4) * C) + 'h' + 10 * C;
        MEP.svg('path', { d: d, fill: 'none', stroke: '#b9c6d3', 'stroke-width': 1.5 }, svg);
      }
      const f = forme(q), t = mouvement(q);
      [f, MEP.imageFormes(f, t)].forEach(function (l, i) {
        const g = MEP.svg('g', { fill: i ? '#f3d9a4' : '#bcd3ea', stroke: '#1c2733', 'stroke-width': 1.5 }, svg);
        l.forEach(function (e) { MEP.svg('path', { d: 'M' + e[1].map(function (p) { return p.map(function (v) { return v.toFixed(2); }).join(' '); }).join('L') + 'Z' }, g); });
        const n = penche(q, [O[0] + (i ? 1 : -1) * 6 * C, O[1]]);
        MEP.lettre(n[0], n[1], String(i + 1), svg);
      });
      if (q.aide) montrerRepere(q, svg);
      return { bloquer: function () { // la question est finie : le mouvement, puis la phrase
        if (!q.aide) montrerRepere(q, svg);
        MEP.animerTransformation(svg, f, t, { duree: 2500 }).lancer();
        zone.append(MEP.html('p', { style: 'text-align:center' }, exo.phrase(q)));
      } };
    },
    aide: function (zone) {
      const svg = MEP.svg('svg', { viewBox: '0 0 560 200', 'class': 'schema', role: 'img', 'aria-label': 'À gauche, un drapeau et son image par un pliage ; à droite, un drapeau et son image par un demi-tour' }, zone);
      const D = [['ligne', [[60, 150], [60, 40]]], ['polygone', [[60, 40], [105, 58], [60, 76]]]], E = MEP.imageFormes(D, ['translation', [0, 0], [290, 0]]);
      MEP.tracerFormes(svg, D); MEP.tracerFormes(svg, MEP.imageFormes(D, ['axiale', [130, 0], [130, 10]]), { classe: 'tr-cible' });
      MEP.svg('path', { 'class': 'axe', style: 'stroke:#a81414', d: 'M130 15V165' }, svg);
      MEP.tracerFormes(svg, E); MEP.tracerFormes(svg, MEP.imageFormes(E, ['centrale', [420, 95]]), { classe: 'tr-cible' });
      MEP.svg('circle', { cx: 420, cy: 95, r: 6, fill: '#a81414' }, svg);
      MEP.svg('text', { x: 130, y: 188, 'font-size': 17, 'font-weight': 'bold' }, svg, 'Pliage'); MEP.svg('text', { x: 420, y: 188, 'font-size': 17, 'font-weight': 'bold' }, svg, 'Demi-tour');
      zone.append(MEP.html('ul', {}, ['Pliage le long d’une droite : la figure est retournée, comme dans un miroir. Ici, le haut du drapeau reste en haut.', 'Demi-tour autour d’un point : la figure tourne sans se retourner. Ici, le haut du drapeau se retrouve en bas.', 'Choisis un détail de la figure 1, puis cherche où il se trouve dans la figure 2.'].map(function (t) { return MEP.html('li', {}, t); })));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
