/*
 * tests/constructions/4G1s2ex4.js — cas de test : triangles rectangles construits au compas
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
'use strict';
module.exports = {
  cas: (q, juste, { geo, avec }) => {
    const seg = (a, b) => ({ type: 'segment', a, b }), M = [360, 200], h = 3 * q.mm;
    const tri = (l, cap, d) => { const A = [360 - l, 200], B = [360 + l, 200], C = geo.polaire(M, d || l, cap); return avec(juste, {}, [['A', A], ['B', B], ['C', C]].map(x => ({ type: 'point', p: x[1], nom: x[0] })).concat(seg(A, B), seg(B, C), seg(C, A))); };
    const sans = tri(h, -70); sans.objets = sans.objets.slice(0, 4);
    const deux = tri(h, -70); deux.objets = deux.objets.slice(1);
    return [[tri(h, -100), 'juste'], [tri(h, 40), 'juste'], [tri(h + 2, -50), 'juste'], [tri(h - 6, -80), 'hypotenuse'], [tri(h, -80, h - 10), 'droit'], [tri(h - 20, -80, h - 60), 'deux'], [tri(h, -2), 'confondus'], [sans, 'cotes'], [deux, 'absent']];
  }
};
