/*
 * exercices/communs/6G5codage.js — quatre paires de points et un axe, avec leur codage
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP = racine.MEP || {};
  const g5 = MEP.g5;

  const L = 760, H = 500;
  // q.paires : quatre segments perpendiculaires à l'axe et coupés par lui en leur milieu : { p: [A, B], pied, noms }
  g5.tirerPaires = function (alea, mini) {
    const penche = alea.signe() * alea.entier(5, 12), axe = { a: [L / 2, H / 2], b: g5.arrondi(MEP.polaire(L / 2, H / 2, 200, 90 + penche)), nom: alea.un(g5.AXES) };
    const l = alea.lettres(8), q = { axes: [axe], cible: 0 };
    q.paires = [-165, -55, 55, 165].map(function (t, i) {
      const pied = g5.arrondi(MEP.polaire(L / 2, H / 2, t, 90 + penche)), d = alea.entier(mini, 235), a = g5.arrondi(MEP.polaire(pied[0], pied[1], d, penche + 180));
      return { pied: pied, p: [a, g5.arrondi(g5.sym(a, axe))], noms: [l[2 * i], l[2 * i + 1]] };
    });
    return q;
  };
  g5.moitie = function (paire, i) { return g5.arrondi([(paire.p[i][0] + paire.pied[0]) / 2, (paire.p[i][1] + paire.pied[1]) / 2]); };
  g5.dessinerPaires = function (zone, q) {
    const svg = g5.feuille(zone, L, H, 'Quatre segments, coupés par la droite ' + q.axes[0].nom + ' : ' + q.paires.map(function (p) { return '[' + p.noms.join('') + ']'; }).join(', '));
    const points = [], reserves = [];
    q.paires.forEach(function (p) {
      p.p.forEach(function (x, i) { points.push({ p: x, nom: p.noms[i] }); });
      reserves.push(p.pied, g5.moitie(p, 0), g5.moitie(p, 1));
    });
    g5.dessinerFeuille(svg, L, H, q.axes, points, q.paires.map(function (p) { return p.p; }), { reserves: reserves });
    return svg;
  };
  // Cinq façons de dire la même chose : questions 1-2, 3-4, 5-6, 7-8, 9-10. {a}, {b} : les points ; {d} : l'axe
  g5.PHRASES = ['Le point {a} est le symétrique du point {b} par rapport à la droite {d}.', 'Les points {a} et {b} sont symétriques par rapport à la droite {d}.', 'Le point {a} est l’image du point {b} dans la symétrie d’axe {d}.',
    'Dans la symétrie d’axe {d}, le point {a} est l’image du point {b}.', 'La symétrie d’axe {d} transforme {a} en {b}.'];
  g5.aideCodage = function (zone, textes) {
    const axe = { a: [220, 0], b: [220, 100], nom: '(m)' }, l = [{ p: [100, 60], nom: 'R' }, { p: [340, 60], nom: 'S' }, { p: [130, 170], nom: 'T' }, { p: [310, 170], nom: 'U' }];
    const svg = MEP.svg('svg', { viewBox: '0 0 440 220', 'class': 'schema', role: 'img', 'aria-label': 'R et S sont codés symétriques par rapport à (m) ; T et U ne le sont pas' }, zone);
    g5.dessinerFeuille(svg, 440, 220, [axe], l, [[l[0].p, l[1].p], [l[2].p, l[3].p]]);
    g5.coderSym(svg, l[0].p, l[1].p, axe, 2);
    g5.angleDroit(svg, [220, 170], 0);
    g5.puces(zone, textes);
  };

  if (typeof module !== 'undefined') module.exports = MEP;
})(typeof window !== 'undefined' ? window : global);
