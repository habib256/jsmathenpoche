/*
 * 6G1s4ex2.js — « Retrouver le centre du cercle »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const L = 720, H = 320;

  const exo = {
    id: '6G1s4ex2',
    titre: 'Retrouver le centre du cercle',
    essais: 2,
    modules: ['figures', 'exercices/communs/6G1'],
    remarques: { vide: 'Touche un point de la figure !', aucun: 'Touche un des points marqués d’une croix !' },
    messages: { centre: 'Faux ! C’est le centre d’un autre cercle.', faux: 'Faux ! Ce point n’est pas à égale distance de tous les points du cercle.' },
    // Un cercle de plus toutes les deux questions ; trois points pièges près du centre cherché.
    tirer: function (numero, alea) {
      const g1 = MEP.g1, n = Math.ceil(numero / 2);
      for (;;) {
        const cercles = [];
        for (let e = 0; cercles.length < n && e < 300; e++) {
          const r = alea.entier(60, 119), c = [alea.entier(20 + r, 700 - r), alea.entier(14 + r, 306 - r)];
          if (cercles.every(function (k) { return g1.dist(k.c, c) >= 45 && !(g1.dist(k.c, c) < 60 && Math.abs(k.r - r) < 8); })) cercles.push({ c: c, r: r });
        }
        if (cercles.length < n) continue;
        const but = cercles[n - 1], pieges = [];
        for (let e = 0; pieges.length < 3 && e < 300; e++) {
          const p = MEP.polaire(but.c[0], but.c[1], alea.entier(26, Math.max(32, Math.round(but.r * 0.7))), alea.entier(0, 359)).map(Math.round);
          if (pieges.concat(cercles.map(function (k) { return k.c; })).every(function (o) { return g1.dist(o, p) >= 26; })) pieges.push(p);
        }
        if (pieges.length === 3) return { cercles: cercles, pieges: pieges, noms: alea.lettres(n + 3) };
      }
    },
    croix: function (q) { return q.cercles.map(function (k) { return k.c; }).concat(q.pieges); },
    rang: function (q) { return q.cercles.length - 1; },
    verifier: function (q, r) {
      if (!r || typeof r.x !== 'number') return 'vide';
      const g1 = MEP.g1, k = exo.croix(q).map(function (p) { return g1.dist(p, [r.x, r.y]); }), i = k.indexOf(Math.min.apply(null, k));
      return k[i] > 12 ? 'aucun' : i === exo.rang(q) ? 'juste' : i < q.cercles.length ? 'centre' : 'faux';
    },
    solution: function () { return {}; },
    reponseJuste: function (q) { const p = q.cercles[exo.rang(q)].c; return { x: p[0], y: p[1] }; },
    exemples: function (q) {
      const l = q.pieges.map(function (p) { return [{ x: p[0], y: p[1] }, 'faux']; });
      if (q.cercles.length > 1) l.push([{ x: q.cercles[0].c[0], y: q.cercles[0].c[1] }, 'centre']);
      if (exo.croix(q).every(function (p) { return p[0] > 40 || p[1] > 40; })) l.push([{ x: 12, y: 12 }, 'aucun']);
      return l;
    },
    explication: function (q) { const n = exo.rang(q); return MEP.g1.riche('Le centre de (C' + (n + 1) + ') est ' + q.noms[n] + ' : tous les points du cercle sont à la même distance de ' + q.noms[n] + '.'); },
    consigne: function (q) { return MEP.g1.riche('Le centre du cercle (C' + q.cercles.length + ') est marqué sur la figure : touche-le, puis valide.'); },
    saisie: [],
    figure: function (q, zone) {
      const g1 = MEP.g1, svg = g1.feuille(zone, L, H, 'Des cercles et des points marqués d’une croix', 'mobile'), scene = MEP.svg('g', {}, svg), n = exo.rang(q);
      const obstacles = q.cercles.map(function (k) { return { c: k.c, r: k.r }; }), croix = exo.croix(q);
      croix.forEach(function (p) { obstacles.push({ p: p }); });
      q.cercles.forEach(function (k, i) { g1.cercle(scene, k.c, k.r, { style: 'stroke:' + g1.TEINTES[i] }); });
      croix.forEach(function (p, i) {
        const l = g1.placer(g1.autour(p, 19), obstacles.filter(function (o) { return o.p !== p; }), [0, 0, L, H], 18);
        obstacles.push({ p: l });
        MEP.croix(p[0], p[1], scene);
        g1.ecrire(scene, l[0], l[1], q.noms[i], { style: 'font-size:19px' });
      });
      q.cercles.forEach(function (k, i) {
        const l = [];
        [[22, 0], [-20, 0]].forEach(function (d) { for (let a = 0; a < 360; a += 10) l.push(MEP.polaire(k.c[0], k.c[1], k.r + d[0], a - 45)); });
        const p = g1.placer(l, obstacles, [6, 0, L - 6, H], 21);
        obstacles.push({ p: p }, { a: [p[0] - 14, p[1]], b: [p[0] + 14, p[1]] });
        g1.ecrire(scene, p[0], p[1], '(C' + (i + 1) + ')', { style: 'font-size:18px;fill:' + g1.TEINTES[i] });
      });
      const repere = g1.pointeur(zone, svg, { L: L, H: H, scene: scene, aimants: croix });
      return { lire: repere.lire, bloquer: repere.bloquer, corriger: function () {
        g1.cercle(scene, q.cercles[n].c, q.cercles[n].r, { style: 'stroke:' + g1.VERT + ';stroke-width:4' });
        g1.entourer(scene, q.cercles[n].c);
      } };
    },
    aide: function (zone) {
      const g1 = MEP.g1, h = MEP.html, svg = g1.feuille(zone, 460, 170, 'Cercle et deux points : E est à égale distance de tous les points du cercle, F ne l’est pas', 'schema');
      g1.cercle(svg, [130, 85], 68); g1.cercle(svg, [330, 85], 68);
      [[130, 85, 'E', 130, 85], [355, 85, 'F', 330, 85]].forEach(function (p) {
        [-150, -90, -30, 30, 90, 150].forEach(function (a) { const b = MEP.polaire(p[3], p[4], 68, a); MEP.svg('line', { x1: p[0], y1: p[1], x2: b[0], y2: b[1], stroke: '#8a4b00', 'stroke-dasharray': '4 4' }, svg); });
        MEP.croix(p[0], p[1], svg); MEP.lettre(p[0] + 20, p[1] + 2, p[2], svg);
      });
      zone.append(h('p', {}, 'Repère d’abord le cercle demandé : son nom est écrit à côté du trait. Suis-le du doigt.'),
        h('p', {}, 'Le centre est à l’intérieur du cercle, à la même distance de tous les points du cercle. À gauche, E est le centre. À droite, F est trop près d’un côté : ce n’est pas le centre.'));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
