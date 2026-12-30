/*
 * 2G5s4ex1.js — « Quelle transformation ? »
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
    const R = MEP.rot2G5, T = MEP.transfo2G5, C = 80, L = 440, H = 360, D = 20;
    // Quatre triangles rectangles isocèles par case (coins hg, hd, bg, bd). Un point près d'un sommet donne une orientation : la transformation est unique.
    const COINS = [[0, 0], [1, 0], [0, 1], [1, 1]];
    const triangle = function (i, j, k, marque) { // { S : sommet de l'angle droit, M : sommet marqué, N }
      const c = COINS[k], S = [(i + c[0]) * C, (j + c[1]) * C], u = [S[0] + (c[0] ? -C / 2 : C / 2), S[1]], v = [S[0], S[1] + (c[1] ? -C / 2 : C / 2)];
      return marque ? [S, u, v] : [S, v, u];
    };
    const plus = function (p) { return [p[0] + D, p[1] + D]; };
    const casePlace = function (t) { const g = [0, 1].map(function (n) { return (t[0][n] + t[1][n] + t[2][n]) / 3; }); return [Math.floor(g[0] / C), Math.floor(g[1] / C)]; };
    const dessin = function (g, t, coul, tirets, nom) {
      MEP.svg('path', { d: 'M' + t.map(function (p) { return p.join(' '); }).join('L') + 'Z', fill: coul[0], stroke: coul[1], 'stroke-width': 3, 'stroke-dasharray': tirets ? '7 4' : 'none' }, g);
      const w = function (a, b, c) { return [0, 1].map(function (n) { return a * t[0][n] + b * t[1][n] + c * t[2][n]; }); }, m = w(0.22, 0.6, 0.18);
      MEP.svg('circle', { cx: m[0], cy: m[1], r: 4.5, fill: '#1c2733' }, g);
    };
    const exo = {
      id: '2G5s4ex1',
      titre: 'Quelle transformation ?',
      questions: 10,
      essais: 1,
      toujoursExpliquer: true,
      modules: ['nombres', 'choix', 'formules', 'transformations'].concat(T.COMMUNS),
      remarques: { vide: 'Il faut donner une réponse !', particuliere: 'C’est une rotation particulière !' },
      messages: { faux: 'Faux !' },
      preparer: function (alea) { return T.series(alea); },
      tirer: function (numero, alea, partie) {
        const genre = partie.serie[numero - 1], e = alea.entier;
        for (;;) {
          const i = e(0, 4), j = e(0, 3), k = e(0, 3), f = triangle(i, j, k, alea.un([true, false])), i2 = e(0, 4), j2 = e(0, 3);
          let t;
          if (genre === 'translation') { if (i2 === i || j2 === j) continue; t = [genre, [0, 0], [(i2 - i) * C, (j2 - j) * C]]; }
          else if (genre === 'axiale') {
            if (alea.un([true, false])) { if (Math.abs(i2 - i) < 2) continue; const x = (i + i2 + 1) * C / 2; t = [genre, [x, 0], [x, C]]; }
            else { if (Math.abs(j2 - j) < 2) continue; const y = (j + j2 + 1) * C / 2; t = [genre, [0, y], [C, y]]; }
          } else if (genre === 'centrale') { if (Math.abs(i2 - i) <= 1 && Math.abs(j2 - j) <= 1) continue; t = [genre, [(i + i2 + 1) * C / 2, (j + j2 + 1) * C / 2]]; }
          else {
            t = [genre, [e(0, 5) * C, e(0, 4) * C], 90, R.sens(alea)];
            const g = casePlace(f.map(function (p) { return MEP.image(p, t); }));
            if (g[0] < 0 || g[0] > 4 || g[1] < 0 || g[1] > 3 || g[0] === i || g[1] === j) continue;
          }
          const n = f.map(function (p) { return MEP.image(p, t); });
          return { genre: genre, t: [t[0], plus(t[1])].concat(genre === 'translation' || genre === 'axiale' ? [plus(t[2])] : t.slice(2)), pts: f.map(plus), images: n.map(plus) };
        }
      },
      verifier: function (q, r) { return !r ? 'vide' : r === q.genre ? 'juste' : q.genre === 'centrale' && r === 'rotation' ? 'particuliere' : 'faux'; },
      solution: function (q) { return q.genre; },
      explication: function (q) {
        const n = { translation: ['La transformation cherchée est la translation de ', MEP.vecteur('v'), '.'], axiale: ['La transformation cherchée est la symétrie d’axe (Δ).'], centrale: ['La transformation cherchée est la symétrie de centre O.'], rotation: ['La transformation cherchée est la rotation de centre O, d’angle 90°, dans le sens ' + q.t[3] + '.'] };
        return [T.p(T.INDICES[q.genre]), T.p(n[q.genre])];
      },
      consigne: function () { return [T.p('Les deux figures sont images l’une de l’autre par une :')]; },
      saisie: { type: 'choix', choix: [['translation', 'translation'], ['axiale', 'symétrie axiale'], ['centrale', 'symétrie centrale'], ['rotation', 'rotation']], colonnes: 2 },
      figure: function (q, zone) {
        const svg = MEP.svg('svg', { viewBox: '0 0 ' + L + ' ' + H, 'class': 'figure', style: 'width:100%;max-width:640px;display:block;margin:0 auto', role: 'img', 'aria-label': 'Pavage : deux triangles rectangles isocèles sont coloriés, chacun avec un point près d’un sommet' }, zone);
        for (let i = 0; i < 5; i++) for (let j = 0; j < 4; j++) for (let k = 0; k < 4; k++) MEP.svg('path', { d: 'M' + triangle(i, j, k, true).map(plus).map(function (p) { return p.join(' '); }).join('L') + 'Z', fill: k % 3 ? '#f1f4f7' : '#fff', stroke: '#9aa8b5', 'stroke-width': 1 }, svg);
        dessin(svg, q.pts, ['#bcd9f2', '#0b4f9e']); dessin(svg, q.images, ['#f7d9a0', '#8a4b00'], true);
        let vu = false;
        const montrer = function () {
          if (vu) return;
          vu = true;
          const g = [0, 1].map(function (n) { return (q.pts[0][n] + q.pts[1][n] + q.pts[2][n]) / 3; });
          let t = q.t;
          if (q.genre === 'translation') { const m = [t[2][0] - t[1][0], t[2][1] - t[1][1]]; t = ['translation', g, [g[0] + m[0], g[1] + m[1]]]; }
          T.dessiner(svg, t, { L: L, H: H, A: g, rayon: 28 });
          T.animer(svg, [['polygone', q.pts]], q.t);
        };
        return { corriger: montrer, bloquer: montrer };
      },
      aide: function (zone) { T.aide(zone, ['Regarde où est passé le petit point noir : il montre si la figure a tourné ou s’est retournée.']); }
    };
    return exo;
  };

  if (typeof module !== 'undefined') module.exports = definir();
  else COMMUNS.reduce(function (avant, f) { return avant.then(function () { return MEP.charger(f + '.js'); }); }, Promise.resolve()).then(function () { MEP.lancer(definir()); });
})(typeof window !== 'undefined' ? window : global);
