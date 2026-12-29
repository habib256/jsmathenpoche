/*
 * tests/constructions/5G1s6ex3.js — un point à placer dans un repère
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
'use strict';
module.exports = {
  cas: (q, juste, { exo, MEP }) => {
    if (!q.placer) return exo.exemples(q);
    const [a, b] = q.S, r = p => ({ [q.noms[1]]: MEP.pointRepere(p) }), l = [[{ [q.noms[1]]: '' }, 'vide'], [r(q.A), 'meme'], [r([a, b > 0 ? b - 5 : b + 5]), 'faux'], [r([a > 0 ? a - 7 : a + 7, b]), 'faux']];
    if (Math.abs(a) < 6) l.push([r([b, a]), 'inverse']);
    [[-1, -1], [1, -1], [-1, 1]].map(s => [q.A[0] * s[0], q.A[1] * s[1]]).filter(p => p.join() !== q.S.join()).forEach(p => l.push([r(p), 'autre']));
    return l;
  }
};
