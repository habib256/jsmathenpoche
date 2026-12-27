/*
 * tests/constructions/6G5s3ex1.js — triangles mal placés sur le quadrillage
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
'use strict';
module.exports = {
  cas: (q, juste, { MEP }) => {
    const g5 = MEP.g5, C = ['p1', 'p2', 'p3'], pose = l => C.reduce((s, c, i) => { s[c] = l[i] ? MEP.ecrirePoints([l[i]]) : ''; return s; }, {});
    const dedans = p => p[0] >= 0 && p[1] >= 0 && p[0] <= g5.COLONNES && p[1] <= g5.LIGNES, s = q.images;
    const l = [[pose([s[0], s[1], null]), 'incomplet'], [pose([null, null, null]), 'vide'], [pose([s[1], s[2], s[0]]), 'inverse'], [pose([s[1], s[0], s[2]]), 'inverse']];
    const pas = p => p[0] < 8 ? [p[0] + 1, p[1]] : [p[0] - 1, p[1]];
    l.push([pose([pas(s[0]), s[1], s[2]]), 'un'], [pose([pas(s[0]), s[1], pas(s[2])]), 'deux']);
    if (q.points.every(p => g5.loin(p, q.axes[q.cible]) > 0.1)) l.push([pose(q.points), 'cote']);
    const autre = q.axes.length > 1 ? q.points.map(p => g5.sym(p, q.axes[0]).map(Math.round)) : [];
    if (autre.length && autre.every(dedans) && autre.every((p, i) => g5.dist(p, s[i]) > 0.1)) l.push([pose(autre), 'autreaxe']);
    return l;
  }
};
