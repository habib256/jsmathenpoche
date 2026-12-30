/*
 * exercices/communs/4G3schemas.js — dessins des aides du chapitre 4G3
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP = racine.MEP || {};
  const Q = MEP.q3 = MEP.q3 || {};
  const G = MEP.g3 = MEP.g3 || {};
  const feuille = function (l, ht, nom) { return MEP.svg('svg', { viewBox: '0 0 ' + l + ' ' + ht, 'class': 'schema', role: 'img', 'aria-label': nom }); };
  const cercle = function (s, c, r, classe) { MEP.svg('circle', { 'class': classe || 'arc', cx: c[0], cy: c[1], r: r, fill: 'none' }, s); };
  const trait = function (s, a, b, classe) { MEP.svg('path', { 'class': classe || 'trait', d: 'M' + a.join(' ') + 'L' + b.join(' ') }, s); };
  const ecrire = function (s, p, t) { G.ecrire(p, t, s); };
  const croix = function (s, p, nom, d) { MEP.croix(p[0], p[1], s); if (nom) MEP.lettre(p[0] + d[0], p[1] + d[1], nom, s); };
  Q.schemas = {
    bissectrice: function () {
      const s = feuille(420, 170, 'Un angle de sommet S partagé en deux angles égaux par une droite, avec les arcs du compas'), S = [60, 85], a = 30, p = function (r, d) { return MEP.polaire(S[0], S[1], r, d); };
      trait(s, S, p(300, a)); trait(s, S, p(300, -a));
      const arc = function (c, r, u, v) { MEP.svg('path', { 'class': 'arc', d: 'M' + MEP.polaire(c[0], c[1], r, u).join(' ') + 'A' + r + ' ' + r + ' 0 0 1 ' + MEP.polaire(c[0], c[1], r, v).join(' ') }, s); };
      const I = p(110, a), J = p(110, -a), k = 110 * Math.cos(a * Math.PI / 180) + Math.sqrt(90 * 90 - 55 * 55), K = [S[0] + k, S[1]];
      arc(S, 110, -a - 8, a + 8);
      arc(I, 90, MEP.direction(I, K) - 14, MEP.direction(I, K) + 14); arc(J, 90, MEP.direction(J, K) - 14, MEP.direction(J, K) + 14);
      trait(s, [15, 85], [405, 85], 'axe');
      croix(s, S, 'S', [-4, 22]); croix(s, I, 'I', [4, 22]); croix(s, J, 'J', [4, -20]);
      return s;
    },
    mediatrice: function () {
      const s = feuille(420, 180, 'La médiatrice du segment [EF] coupe ce segment en son milieu, à angle droit'), E = [110, 90], F = [310, 90];
      trait(s, E, F); trait(s, [210, 8], [210, 172], 'axe');
      G.dessiner(s, { points: { E: E, F: F, M: [210, 90], K: [210, 20] }, droits: ['EMK'], marques: { EM: 2, MF: 2 }, lettres: { E: [-18, 0], F: [18, 0], M: null, K: null } });
      return s;
    },
    inscrit: function () {
      const s = feuille(420, 220, 'Le cercle inscrit dans un triangle, centré au point commun des bissectrices, touche les trois côtés'), P = { E: [60, 195], F: [370, 195], G: [160, 20] }, k = Q.inscrit({ A: P.E, B: P.F, C: P.G }), H = [k.c[0], 195];
      P.I = k.c; P.H = H;
      ['E', 'F', 'G'].forEach(function (n) { trait(s, P[n], [P[n][0] + (k.c[0] - P[n][0]) * 1.25, P[n][1] + (k.c[1] - P[n][1]) * 1.25], 'axe'); });
      G.dessiner(s, { points: P, polygones: ['EFG'], segments: ['IH'], droits: ['IHF'], centre: k.c, lettres: { I: [18, 28], H: [0, 16], E: [-14, 6], F: [14, 6], G: [-14, -4] } });
      cercle(s, k.c, k.r);
      return s;
    },
    circonscrit: function () {
      const s = feuille(420, 256, 'Le cercle circonscrit au triangle EFG, centré au point commun des médiatrices, passe par les trois sommets'), c = [210, 115], r = 100, p = function (d) { return MEP.polaire(c[0], c[1], r, d); }, P = { E: p(200), F: p(-20), G: p(80) };
      G.dessiner(s, { points: P, polygones: ['EFG'], centre: c });
      cercle(s, c, r);
      [['E', 'F'], ['F', 'G']].forEach(function (n) { const m = G.milieu(P[n[0]], P[n[1]]), d = MEP.direction(P[n[0]], P[n[1]]) + 90; trait(s, MEP.polaire(m[0], m[1], 95, d), MEP.polaire(m[0], m[1], -95, d), 'axe'); });
      croix(s, c, 'O', [-16, 14]);
      return s;
    },
    tangente: function () {
      const s = feuille(420, 180, 'La tangente au cercle en T est perpendiculaire au rayon [OT]'), O = [150, 92], T = [230, 92];
      cercle(s, O, 80);
      trait(s, [230, 6], [230, 176]);
      G.dessiner(s, { points: { O: O, T: T, K: [230, 30] }, segments: ['OT'], droits: ['OTK'], lettres: { O: [-16, 0], T: [18, 14], K: null } });
      MEP.croix(O[0], O[1], s);
      ecrire(s, [300, 40], 'tangente en T');
      return s;
    },
    distance: function () {
      const s = feuille(420, 170, 'La perpendiculaire à la droite (d) passant par M coupe (d) en H'), P = { M: [170, 25], H: [170, 135], K: [250, 135], N: [320, 135] };
      trait(s, [20, 135], [400, 135]);
      G.dessiner(s, { points: P, segments: ['MH'], tirets: ['MN'], droits: ['MHK'], lettres: { M: [-16, 0], H: [0, 20], K: null, N: [0, 20] } });
      ecrire(s, [385, 116], '(d)');
      return s;
    },
    paralleles: function () {
      const s = feuille(420, 190, 'Deux droites parallèles à (d), une de chaque côté, à la même distance de (d)');
      trait(s, [20, 95], [400, 95]); trait(s, [20, 30], [400, 30], 'axe'); trait(s, [20, 160], [400, 160], 'axe');
      G.dessiner(s, { points: { A: [150, 30], B: [150, 95], C: [150, 160], K: [200, 95] }, tirets: ['AB', 'BC'], droits: ['ABK'], lettres: { A: null, B: null, C: null, K: null } });
      ecrire(s, [182, 62], '5 cm'); ecrire(s, [182, 128], '5 cm'); ecrire(s, [385, 78], '(d)'); ecrire(s, [385, 14], '(p)'); ecrire(s, [378, 176], '(p’)');
      return s;
    }
  };

  if (typeof module !== 'undefined') module.exports = MEP;
})(typeof window !== 'undefined' ? window : global);
