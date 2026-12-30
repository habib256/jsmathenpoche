/*
 * tests/constructions/4G6s3ex4.js — cercles inscrit et circonscrit : mauvais centre, mauvais rayon, cercles en trop
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
'use strict';
module.exports = {
  cas: (q, juste, { MEP, exo }) => {
    const c = o => ({ figure: MEP.ecrireConstruction(o) });
    const T = MEP.tep4G6s3, n = ['c', 'i', 'c', 'i', 'deux'][q.numero - 1], O = T.construire('circonscrit', 'O'), g = MEP.figureDe(exo.depart(q), juste.figure);
    const I = { d3: ['bissectrice', 'B', 'A', 'C'], d4: ['bissectrice', 'A', 'B', 'C'], I: ['intersection', 'd3', 'd4'] };
    const inscrit = { d5: ['perpendiculaire', 'AB', 'I'], p1: ['intersection', 'd5', 'AB'], c2: ['cercle', 'I', 'p1'] }, cc = { c1: ['cercle', 'O', 'A'] };
    const m = (...l) => c(Object.assign({}, ...l)), i = { c2: ['cercle', 'I', 'A'] }, faux = { p5: ['milieu', 'A', 'B'], c1: ['cercle', 'O', 'p5'] };
    if (n === 'c') return [[c(O), 'aucun'], [m(I, i), 'circonscrit'], [m(O, faux), 'sommets'], [m(O, cc, { c3: ['cercle', 'O', 'B'] }), 'trop'], [m({ O: T.oeil(g, 'O') }, cc), 'deforme'], [m(O, { c1: ['cercle', 'O', 'C'] }), 'juste']];
    if (n === 'i') return [[c(I), 'aucun'], [m(O, cc), 'inscrit'], [m(I, i), 'tangent'], [m({ I: T.oeil(g, 'I') }, inscrit), 'deforme']];
    return [[m(I, inscrit), 'un'], [m(O, cc, I, i), 'c_centre'], [m(O, faux, I, inscrit), 'i_centre'], [m(O, faux, I, i), 'centres'], [c({ c1: ['cercle', 'A', 'B'], c2: ['cercle', 'B', 'C'] }), 'deux_centres'], [m(O, cc, { c2: ['cercle', 'A', 'B'] }), 'c_seul'], [m(I, inscrit, { c1: ['cercle', 'A', 'B'] }), 'i_seul'], [m(I, i, { c1: ['cercle', 'A', 'B'] }), 'centre_i'], [m(O, faux, { c2: ['cercle', 'A', 'B'] }), 'centre_c'], [m(I, inscrit, { O: T.oeil(g, 'O') }, cc), 'deforme']];
  }
};
