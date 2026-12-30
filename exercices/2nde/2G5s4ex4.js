/*
 * 2G5s4ex4.js — « Retrouver les éléments caractéristiques »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const COMMUNS = ['exercices/communs/2G5s3rotations', 'exercices/communs/2G5s3transformations']; // chargé avant l'exercice, qui s'en sert dès sa définition

  const definir = function () {
    const R = MEP.rot2G5, T = MEP.transfo2G5, U = 50, D = 20, X = 440;
    // Sommets de la figure de départ, en carreaux ; A, B ; réponse
    const F = {
      1: { f: [[1, 2], [4, 2], [4, 4], [3, 4], [3, 3], [2, 3], [2, 4], [1, 4]], A: [4, 4], B: [4, 2], r: { t: 'centrale', c: 'A' } },
      2: { f: [[1, 3], [2, 3], [2, 4], [4, 4], [4, 6], [3, 6], [3, 5], [1, 5]], A: [4, 4], B: [4, 6], r: { t: 'axiale', d: 'AB' } },
      3: { f: [[1, 4], [4, 4], [4, 6], [2, 6], [2, 5], [1, 5]], A: [4, 4], B: [4, 6], r: { t: 'rotation', r: 'A', a: '90', s: 'direct' } },
      4: { f: [[2, 2], [4, 2], [4, 3], [3, 3], [3, 6], [2, 6]], A: [2, 2], B: [3, 3], r: { t: 'translation', v: 'AB' } },
      5: { f: [[3, 2], [3, 1], [5, 1], [5, 2], [6, 2], [6, 4], [5, 4], [5, 3], [4, 3], [4, 2]], A: [3, 2], B: [5, 4], r: { t: 'axiale', d: 'AB' } },
      6: { f: [[2, 3], [3, 3], [3, 4], [4, 4], [4, 5], [3, 5], [3, 7], [2, 7]], A: [3, 4], B: [4, 4], r: { t: 'rotation', r: 'B', a: '90', s: 'indirect' } },
      7: { f: [[2, 3], [5, 3], [5, 4], [3, 4], [3, 6], [2, 6]], A: [5, 4], B: [2, 7], r: { t: 'axiale', d: 'AB' } },
      8: { f: [[1, 4], [3, 4], [3, 5], [5, 5], [5, 6], [2, 6], [2, 5], [1, 5]], A: [3, 5], B: [4, 5], r: { t: 'centrale', c: 'B' } }
    };
    const place = function (p) { return [D + p[0] * U, D + p[1] * U]; };
    const exo = {
      id: '2G5s4ex4',
      titre: 'Retrouver les éléments caractéristiques',
      questions: 5,
      essais: 1,
      toujoursExpliquer: true,
      FIGURES: F,
      modules: ['nombres', 'champs', 'formules', 'transformations'].concat(T.COMMUNS),
      remarques: T.REMARQUES,
      messages: T.MESSAGES,
      preparer: function (alea) { return alea.melange([alea.un([2, 5, 7]), 3, 6, 4, alea.un([1, 8])]); },
      tirer: function (numero, alea, partie) {
        const n = partie.serie[numero - 1], d = F[n], q = { figure: n, points: { A: d.A, B: d.B }, solution: T.reponse(d.r) };
        q.t = T.lue(q, q.solution);
        q.paires = d.f.map(function (p) { return [p, MEP.image(p, q.t)]; });
        return q;
      },
      verifier: T.juger,
      solution: function (q) { return q.solution; },
      exemples: T.exemples,
      autresJustes: T.autresJustes,
      explication: function (q) { return [T.p(T.INDICES[q.t[0]]), T.p(T.phrase(q))]; },
      consigne: function (q, champ) { return [T.p('La figure rouge (n° 2, en pointillés) est l’image de la figure verte (n° 1) par une :'), champ('t'), champ('zone:selon')]; },
      saisie: T.saisie,
      figure: function (q, zone) {
        const svg = MEP.svg('svg', { viewBox: '0 0 ' + X + ' ' + X, 'class': 'figure', style: 'width:100%;max-width:560px;display:block;margin:0 auto', role: 'img', 'aria-label': 'Quadrillage : figure verte n° 1, figure rouge n° 2, points A et B' }, zone);
        let d = '';
        for (let i = 0; i <= 8; i++) d += 'M' + D + ' ' + (D + i * U) + 'h' + 8 * U + 'M' + (D + i * U) + ' ' + D + 'v' + 8 * U;
        MEP.svg('path', { d: d, stroke: '#b9c7d4', 'stroke-width': 1, fill: 'none' }, svg);
        const poly = q.paires.map(function (p) { return place(p[0]); }), im = q.paires.map(function (p) { return place(p[1]); });
        [[poly, '#1d6b32', 'none', .16], [im, '#a81414', '9 5', .1]].forEach(function (f) { MEP.svg('path', { d: 'M' + f[0].map(function (p) { return p.join(' '); }).join('L') + 'Z', fill: f[1], 'fill-opacity': f[3], stroke: f[1], 'stroke-width': 3.5, 'stroke-dasharray': f[2] }, svg); });
        // Numéro dans un carreau que l'autre figure ne couvre pas
        const numero = function (f, autre, n, coul) {
          let bon = null, loin = -1; // le plus loin possible des points A et B
          for (let i = 0; i < 8; i++) for (let j = 0; j < 8; j++) { const c = [i + .5, j + .5], l = Math.min(R.dist(c, q.points.A), R.dist(c, q.points.B)); if (R.dedans(c, f) && !R.dedans(c, autre) && l > loin) { bon = c; loin = l; } }
          const p = place(bon), e = MEP.svg('text', { x: p[0], y: p[1], dy: '.35em', 'text-anchor': 'middle', 'font-size': 24, 'font-weight': 700, fill: coul, 'class': 'halo-blanc' }, svg); e.textContent = n;
        };
        numero(q.paires.map(function (p) { return p[0]; }), q.paires.map(function (p) { return p[1]; }), '1', '#14491f'); numero(q.paires.map(function (p) { return p[1]; }), q.paires.map(function (p) { return p[0]; }), '2', '#7f0a0d');
        const A = place(q.points.A), B = place(q.points.B), c = R.cap(B, A), v = R.pol([0, 0], 20, c + 25), w = R.pol([0, 0], 20, c + 205);
        MEP.tracerFormes(svg, [['point', A, 'A', v], ['point', B, 'B', w]]);
        let vu = false;
        const montrer = function () {
          if (vu) return;
          vu = true;
          const t = [q.t[0], place(q.t[1])].concat(q.t[0] === 'translation' || q.t[0] === 'axiale' ? [place(q.t[2])] : q.t.slice(2));
          T.dessiner(svg, t, { L: X, H: X, A: R.pol(t[1], 40, R.cap(t[1], poly[0]) || 0), rayon: 30, noms: false, nomO: '' });
          T.animer(svg, [['polygone', poly]], t);
        };
        return { corriger: montrer, bloquer: montrer };
      },
      aide: function (zone) { T.aide(zone, ['Pour une symétrie axiale, l’axe est la médiatrice des segments qui joignent un point et son image.', 'Pour une rotation, le centre est le seul point qui ne bouge pas. Repère un segment et son image pour trouver l’angle et le sens.']); }
    };
    return exo;
  };

  if (typeof module !== 'undefined') module.exports = definir();
  else COMMUNS.reduce(function (avant, f) { return avant.then(function () { return MEP.charger(f + '.js'); }); }, Promise.resolve()).then(function () { MEP.lancer(definir()); });
})(typeof window !== 'undefined' ? window : global);
