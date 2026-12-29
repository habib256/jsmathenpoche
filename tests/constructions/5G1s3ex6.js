/*
 * tests/constructions/5G1s3ex6.js — les sept points choisis par l’élève
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
'use strict';
module.exports = {
  cas: (q, juste, { avec, geo }) => {
    const sym = (p, o) => [2 * o[0] - p[0], 2 * o[1] - p[1]], P = [[120, 90], [230, 130], [140, 300]], C = [350, 215];
    const feuille = (pts, O, f) => avec(juste, {}, pts.map((p, i) => ({ type: 'point', p, nom: q.noms[i] })).concat({ type: 'point', p: O, nom: q.nomO }, pts.map((p, i) => ({ type: 'point', p: f(sym(p, O), i), nom: q.nomsImages[i] })).filter(o => o.p)));
    const id = p => p, im = P.map(p => sym(p, C));
    return [[feuille(P, C, id), 'juste'], [feuille(P, C, p => geo.polaire(p, 3, 70)), 'juste'], [feuille([[120, 90], [230, 130], [325, 245]], C, id), 'juste'], [feuille([[120, 90], [230, 130], [340, 230]], C, id), 'pres'], [avec(juste, {}, []), 'vide'], [feuille(P, C, (p, i) => i ? p : null), 'incomplet'],
      [feuille([[120, 90], [150, 110], [140, 300]], C, id), 'pres'], [feuille([[120, 90], [180, 91], [280, 90]], C, id), 'aplati'], [feuille([[430, 60], [600, 100], [500, 200]], [200, 215], id), 'hors'],
      [feuille(P, C, p => geo.polaire(p, 7, 20)), 'precision'], [feuille(P, C, (p, i) => im[(i + 1) % 3]), 'inverse'], [feuille(P, C, (p, i) => i ? p : geo.polaire(p, 30, 20)), 'un'],
      [feuille(P, C, (p, i) => i === 1 ? p : geo.polaire(p, 30, 20)), 'deux'], [feuille(P, C, p => geo.polaire(p, 30, 20)), 'faux'], [feuille(P, C, (p, i) => [P[i][0], p[1]]), 'pliage']];
  }
};
