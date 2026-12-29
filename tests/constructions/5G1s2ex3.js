/*
 * tests/constructions/5G1s2ex3.js — triangles mal placés sur le quadrillage
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
'use strict';
module.exports = {
  cas: (q, juste, { MEP }) => {
    const { g5, gc } = MEP, pose = l => gc.CHAMPS.reduce((s, c, i) => { s[c] = l[i] ? MEP.ecrirePoints([l[i]]) : ''; return s; }, {});
    const s = q.images, l = [[pose([s[0], s[1], null]), 'incomplet'], [pose([null, null, null]), 'vide'], [pose([s[1], s[2], s[0]]), 'inverse'], [pose([s[1], s[0], s[2]]), 'inverse']];
    const pas = p => p[0] < 8 ? [p[0] + 1, p[1]] : [p[0] - 1, p[1]];
    l.push([pose([pas(s[0]), s[1], s[2]]), 'un'], [pose([pas(s[0]), s[1], pas(s[2])]), 'deux'], [pose([0, 1].map(i => pas(s[i])).concat([[s[2][0], s[2][1] < 5 ? s[2][1] + 1 : s[2][1] - 1]])), 'faux']);
    [0, 1].forEach(k => { // un triangle qui a un axe retombe sur son symétrique : sommets inversés
      const p = q.points.map(x => gc.pliages(x, q.O)[k]);
      l.push([pose(p), s.every(x => p.some(y => g5.dist(x, y) < 0.1)) ? 'inverse' : 'pliage']);
    });
    l.push([pose(q.points), q.centre >= 0 ? 'deux' : 'faux']);
    return l;
  }
};
