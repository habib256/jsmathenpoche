/*
 * tests/constructions/demo8.js — tracés faux de la démonstration
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
'use strict';
module.exports = {
  cas: (q, juste, { MEP }) => ({
    point: () => [[{ A: juste.B, B: juste.A }, 'faux'], [{ A: MEP.ecrirePoints([q.points[0]]), B: juste.B }, 'faux'], [{ A: juste.A, B: '' }, 'incomplet']],
    segments: () => [[{ figure: MEP.ecrireSegments([[[6, 0], [6, 2]], [[6, 2], [8, 2]]]) }, 'faux'], [{ figure: '6;0_6;2' }, 'nombre']],
    cases: () => [[{ figure: '6;7 7;7 8;7' }, 'faux'], [{ figure: juste.figure + ' 6;0' }, 'nombre']],
    droite: () => [[{ axe: MEP.ecrireDroite([0, 4], [10, 4]) }, 'faux'], [{ axe: MEP.ecrireDroite([q.rectangle[0], q.rectangle[1]], [q.rectangle[2], q.rectangle[3]]) }, 'faux']],
    droites: () => [[{ axes: juste.axes.split(' ')[0] }, 'nombre'], [{ axes: MEP.ecrireDroites([[[q.rectangle[0], q.rectangle[1]], [q.rectangle[2], q.rectangle[3]]], [[0, 0], [8, 8]]]) }, 'faux']],
    choix: () => [[{ axes: 'd1 d3' }, 'faux'], [{ axes: 'd1 d2 d3' }, 'nombre'], [{ axes: 'd2' }, 'nombre']],
    points: () => [[{ points: MEP.ecrirePoints([1, 2, 3, 4, 5].map(i => [i, i * q.k + (i > 3 ? 1 : 0)])) }, 'faux'], [{ points: juste.points.split(' ').slice(1).join(' ') }, 'nombre']]
  })[q.genre]()
};
