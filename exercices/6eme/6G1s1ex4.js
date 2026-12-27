/*
 * 6G1s1ex4.js — « Faire passer ... par ... »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const L = 720, H = 340;

  const exo = {
    id: '6G1s1ex4',
    titre: 'Faire passer ... par ...',
    essais: 2,
    modules: ['figures', 'exercices/communs/6G1'],
    remarques: { vide: 'Déplace le point rouge !', facile: 'Il faut placer le point plus loin des deux autres : ce serait trop facile !' },
    messages: { faux: 'Faux !', loin: 'Presque : le point n’est pas tout à fait sur la droite !' },
    tirer: function (numero, alea) {
      const g1 = MEP.g1, x = g1.ecartes(alea, 6, 50, 670, 50), y = g1.ecartes(alea, 6, 60, 290, 20);
      return { numero: numero, noms: alea.lettres(6), points: x.map(function (v, i) { return [v, y[i]]; }) };
    },
    ecart: function (q, r) { return MEP.g1.versDroite([r.x, r.y], q.points[0], q.points[1]); },
    verifier: function (q, r) {
      if (!r || typeof r.x !== 'number') return 'vide';
      const p = [r.x, r.y], g1 = MEP.g1;
      if (g1.dist(p, q.points[5]) < 0.5) return 'vide'; // le point n'a pas bougé
      if (g1.dist(p, q.points[0]) < 25 || g1.dist(p, q.points[1]) < 25) return 'facile';
      const e = exo.ecart(q, r);
      return e <= 3 ? 'juste' : e <= 10 ? 'loin' : 'faux';
    },
    // Une bonne place : sur la droite, dans la feuille, loin des deux points et du départ.
    place: function (q) {
      const g1 = MEP.g1, a = q.points[0], b = q.points[1], d = g1.dist(a, b), l = [];
      for (let t = -4; t <= 5; t += 0.05) {
        const p = g1.sur(a, b, t);
        if (p[0] > 40 && p[0] < L - 40 && p[1] > 40 && p[1] < H - 40 && Math.min(Math.abs(t), Math.abs(t - 1)) * d > 26 && g1.dist(p, q.points[5]) > 5) l.push(p);
      }
      const loin = l.filter(function (p) { return Math.min(g1.dist(p, a), g1.dist(p, b)) > 60; });
      return (loin.length ? loin : l).sort(function (u, v) { return g1.dist(u, q.points[5]) - g1.dist(v, q.points[5]); })[0].map(function (v) { return Math.round(v * 100) / 100; });
    },
    solution: function () { return {}; },
    reponseJuste: function (q) { const p = exo.place(q); return { x: p[0], y: p[1] }; },
    exemples: function (q) {
      const g1 = MEP.g1, a = q.points[0], b = q.points[1], p = exo.place(q), d = g1.dist(a, b), n = [-(b[1] - a[1]) / d, (b[0] - a[0]) / d];
      const decale = function (k) { return { x: p[0] + k * n[0], y: p[1] + k * n[1] }; }, l = [[{ x: b[0] + 12, y: b[1] }, 'facile'], [{ x: a[0], y: a[1] + 12 }, 'facile']];
      [[6, 'loin'], [16, 'faux'], [-16, 'faux']].forEach(function (e) { const r = decale(e[0]); if (g1.dist([r.x, r.y], q.points[5]) > 1) l.push([r, e[1]]); });
      return l.reverse();
    },
    explication: function (q) { return 'Les points ' + q.noms[5] + ', ' + q.noms[0] + ' et ' + q.noms[1] + ' sont alignés : ' + q.noms[5] + ' appartient à la droite (' + q.noms[0] + q.noms[1] + ').'; },
    consigne: function (q) {
      const n = q.noms;
      return 'Déplace le point ' + n[5] + ' (en rouge) pour ' + (q.numero <= 5
        ? 'que la droite (' + n[5] + n[0] + ') passe le plus précisément possible par le point ' + n[1] + '.'
        : 'qu’il appartienne à la droite (' + n[0] + n[1] + ').');
    },
    saisie: [],
    figure: function (q, zone) {
      const g1 = MEP.g1, svg = g1.feuille(zone, L, H, 'Six points ; le point ' + q.noms[5] + ' peut être déplacé', 'mobile'), scene = MEP.svg('g', {}, svg);
      const obstacles = q.points.map(function (p) { return { p: p }; });
      const correction = MEP.svg('g', {}, scene);
      q.points.slice(0, 5).forEach(function (p, i) {
        MEP.croix(p[0], p[1], scene);
        const l = g1.placer(g1.autour(p, 22), obstacles, [0, 0, L, H], 22);
        obstacles.push({ p: l });
        g1.ecrire(scene, l[0], l[1], q.noms[i]);
      });
      const repere = g1.pointeur(zone, svg, { L: L, H: H, scene: scene, depart: q.points[5], dessiner: function (g, p) {
        MEP.svg('circle', { cx: p[0], cy: p[1], r: 24, fill: g1.ROUGE, 'fill-opacity': 0.07, stroke: g1.ROUGE, 'stroke-dasharray': '4 4' }, g);
        MEP.svg('path', { d: 'M' + (p[0] - 5) + ' ' + (p[1] - 5) + 'l10 10m0-10l-10 10', fill: 'none', stroke: g1.ROUGE, 'stroke-width': 2 }, g);
        g1.ecrire(g, p[0], p[1] + (p[1] < 50 ? 38 : -38), q.noms[5], { style: 'fill:' + g1.ROUGE });
      } });
      return { lire: repere.lire, bloquer: repere.bloquer, corriger: function () {
        const c = g1.couper(q.points[0], q.points[1], [0, 0, L, H]);
        MEP.svg('line', { x1: c[0][0], y1: c[0][1], x2: c[1][0], y2: c[1][1], stroke: g1.VERT, 'stroke-width': 3 }, correction);
        repere.poser(exo.place(q));
      } };
    },
    aide: function (zone) {
      const g1 = MEP.g1, h = MEP.html, svg = g1.feuille(zone, 460, 120, 'Une droite en pointillés passe par E et F ; le point G est posé dessus', 'schema');
      MEP.svg('line', { x1: 10, y1: 100, x2: 450, y2: 25, stroke: g1.VERT, 'stroke-width': 2.5, 'stroke-dasharray': '9 6' }, svg);
      [['E', 0.2], ['F', 0.5], ['G', 0.8]].forEach(function (c) { const p = g1.sur([10, 100], [450, 25], c[1]); MEP.croix(p[0], p[1], svg); MEP.lettre(p[0], p[1] - 24, c[0], svg); });
      zone.append(h('p', {}, 'Imagine la droite (EF) : elle passe par E et par F, et continue des deux côtés.'),
        h('p', {}, 'Le point G appartient à (EF) si les trois points sont alignés. On peut le placer n’importe où sur cette droite, mais loin de E et de F.'),
        h('p', {}, 'Fais glisser le point rouge, puis ajuste-le avec les flèches. Pour viser, ferme un œil et regarde les points en rasant l’écran.'));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
