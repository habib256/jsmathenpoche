/*
 * 5G1s3ex1.js — « Papier calque »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const O = [360, 210], NOMS = ['de la demi-droite', 'du triangle', 'du rectangle', 'du carré', 'du cercle'];
  const REGLES = ['Le symétrique d’une demi-droite est une demi-droite parallèle, de sens contraire.', 'Le symétrique d’un triangle est un triangle de mêmes dimensions.', 'Le symétrique d’un rectangle est un rectangle de mêmes dimensions.', 'Le symétrique d’un carré est un carré de mêmes dimensions.', 'Le symétrique d’un cercle est un cercle de même rayon.'];
  const tourner = function (p, d) { const a = d * Math.PI / 180, x = p[0] - O[0], y = p[1] - O[1]; return [O[0] + x * Math.cos(a) - y * Math.sin(a), O[1] + x * Math.sin(a) + y * Math.cos(a)].map(function (v) { return Math.round(v * 10) / 10; }); };
  const exo = {
    id: '5G1s3ex1',
    titre: 'Papier calque',
    questions: 5,
    essais: 2,
    modules: ['figures', 'transformations'],
    remarques: { vide: 'Il faut faire tourner le calque ! Tire la poignée ronde, ou sers-toi des boutons.' },
    messages: { faux: 'Faux !' },
    // Q1 : demi-droite ; Q2 : triangle ; Q3 : rectangle ; Q4 : carré ; Q5 : cercle. Le tout est penché de 0 à 19 degrés.
    tirer: function (numero, alea) {
      const e = alea.entier, l = alea.lettres(2), q = { n: numero, nomO: l[0], nom: l[1], penche: -e(0, 19) }, p = function (x, y) { return [O[0] - x, O[1] - y]; };
      let t;
      if (numero === 1) do { t = [p(e(15, 180), e(0, 110)), p(e(15, 180), e(0, 110))]; } while (Math.hypot(t[0][0] - t[1][0], t[0][1] - t[1][1]) < 60 || Math.abs((t[0][0] - O[0]) * (t[1][1] - O[1]) - (t[0][1] - O[1]) * (t[1][0] - O[0])) < 40 * Math.hypot(t[0][0] - t[1][0], t[0][1] - t[1][1]) || Math.hypot(t[0][0] - O[0], t[0][1] - O[1]) < 50);
      else if (numero === 2) t = [p(e(130, 175), e(50, 95)), p(e(15, 25), e(50, 110)), p(e(60, 180), e(0, 25))];
      else if (numero === 3) { const x = e(45, 80), X = e(125, 175), y = e(0, 35), Y = e(70, 105); t = [p(x, Y), p(X, Y), p(X, y), p(x, y)]; }
      else if (numero === 4) { const Y = e(80, 105), c = e(55, Y), x = e(45, 178 - c); t = [p(x, Y), p(x + c, Y), p(x + c, Y - c), p(x, Y - c)]; }
      else { const Y = e(40, 60); t = [p(e(145, 170), Y)]; q.rayon = e(30, Y - 5); }
      q.points = t.map(function (s) { return tourner(s, q.penche); });
      return q;
    },
    formes: function (q) {
      const A = q.points[0], m = q.points.reduce(function (s, x) { return [s[0] + x[0] / q.points.length, s[1] + x[1] / q.points.length]; }, [0, 0]);
      const u = q.n === 5 ? [0, -20] : [A[0] - m[0], A[1] - m[1]], d = Math.hypot(u[0], u[1]), place = [Math.round(21 * u[0] / d), Math.round(21 * u[1] / d)];
      return [q.n === 1 ? ['demi-droite', A, q.points[1]] : q.n === 5 ? ['cercle', A, q.rayon] : ['polygone', q.points], ['point', A, q.nom, place]];
    },
    consigne: function (q) { return ['Fais tourner le calque autour du point ' + q.nomO + ' pour placer le symétrique ' + NOMS[q.n - 1] + ' par rapport au point ' + q.nomO + '.', MEP.html('p', {}, 'Les points ' + q.nom + ' et ' + q.nom + '’ sont symétriques par rapport au point ' + q.nomO + '.')]; },
    saisie: function (q) {
      return { type: 'transformations:calque', figure: exo.formes(q).slice(0, 1).concat([['point', q.points[0], '', [0, 0]]]), centre: O, nomCentre: q.nomO, pas: 5, fond: function (g) {
        const p = exo.formes(q)[1], i = MEP.image(p[1], ['centrale', O]);
        MEP.tracerFormes(g, [p]);
        MEP.tracerFormes(g, [['point', i, q.nom + '’', [-p[3][0], -p[3][1]]]], { classe: 'tr-cible' });
      } };
    },
    figure: function (q, zone, champ) { zone.append(champ('calque')); },
    verifier: function (q, r) { return r && r.calque && Number(r.calque) % 360 === 0 ? 'vide' : MEP.comparerCalque(r, 180); }, // calque revenu au départ : simple remarque, comme dans l'original
    solution: function () { return { calque: '180' }; },
    explication: function (q) { return 'Il faut un demi-tour, c’est-à-dire 180°. ' + REGLES[q.n - 1]; },
    exemples: function () { return [[{ calque: '90' }, 'faux'], [{ calque: '-45' }, 'faux'], [{ calque: '0' }, 'vide'], [{ calque: '175' }, 'faux']]; },
    aide: function (zone) {
      const svg = MEP.svg('svg', { viewBox: '0 0 440 210', 'class': 'schema', role: 'img', 'aria-label': 'Un triangle et son image après un demi-tour autour de M' }, zone), M = [220, 105], f = [['polygone', [[60, 60], [150, 40], [120, 100]]], ['point', [60, 60], 'E', [-18, 0]]];
      MEP.svg('path', { d: 'M60 60L380 150', fill: 'none', stroke: '#a81414', 'stroke-width': 2, 'stroke-dasharray': '7 5' }, svg);
      MEP.tracerFormes(svg, f);
      MEP.tracerFormes(svg, MEP.imageFormes(f.slice(0, 1), ['centrale', M]).concat([['point', [380, 150], 'E’', [22, 0]]]), { classe: 'tr-cible' });
      MEP.dessinerRotation(svg, M, [60, 60], 180, 'indirect', { rayon: 60, texte: 'demi-tour' });
      MEP.tracerFormes(svg, [['point', M, 'M', [0, 26]]]);
      zone.append(MEP.html('ul', {}, ['Le symétrique d’une figure par rapport à un point s’obtient en lui faisant faire un demi-tour autour de ce point.', 'E et E’ sont symétriques par rapport à M : après le demi-tour, le point E du calque arrive exactement sur E’.', 'Pour finir, tourne le calque petit à petit avec les boutons 5°.'].map(function (t) { return MEP.html('li', {}, t); })));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
