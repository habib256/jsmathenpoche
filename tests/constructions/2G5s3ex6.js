/*
 * tests/constructions/2G5s3ex6.js — points mal placés sur le quadrillage
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
'use strict';
module.exports = {
  cas: (q, juste, { MEP }) => {
    const e = l => l.reduce((s, p, i) => Object.assign(s, { ['p' + (i + 1)]: p ? MEP.ecrirePoints([p]) : '' }), {}), I = q.images, egal = (a, b) => a[0] === b[0] && a[1] === b[1], l = [];
    const envers = q.pts.map(p => [2 * q.O[0] - tourner(p)[0], 2 * q.O[1] - tourner(p)[1]]);
    function tourner(p) { const x = p[0] - q.O[0], y = p[1] - q.O[1]; return q.sens === 'direct' ? [q.O[0] + y, q.O[1] - x] : [q.O[0] - y, q.O[1] + x]; }
    if (envers.every(p => p[0] >= 0 && p[0] <= 13 && p[1] >= 0 && p[1] <= 11)) l.push([e(envers), 'sens']);
    l.push([e(q.pts.length === 2 ? [I[1], I[0]] : [I[1], I[0], I[2]]), 'noms']);
    const v = [[1, 0], [-1, 0], [0, 1], [0, -1]].map(d => [I[0][0] + d[0], I[0][1] + d[1]]).filter(p => p[0] >= 0 && p[0] <= 13 && p[1] >= 0 && p[1] <= 11 && !I.some(k => egal(k, p)))[0];
    l.push([e([v].concat(I.slice(1))), q.pts.length === 2 ? 'un' : 'deux'], [e([I[0], null].concat(I.slice(2))), 'incomplet']);
    return l;
  }
};
