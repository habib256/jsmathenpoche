/*
 * tests/constructions/2G4s2ex1.js — points mal placés
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
'use strict';
module.exports = {
  cas: (q, juste) => {
    const change = (n, dx, dy) => { const p = juste[n].split(';').map(Number); return Object.assign({}, juste, { [n]: (p[0] + dx) + ';' + (p[1] + dy) }); };
    if (q.numero === 2) return [[change('F', 1, 0), 'place'], [change('F', 0, -1), 'place'], [Object.assign({}, juste, { x: '9' }), 'faux'], [Object.assign({}, juste, { F: '' }), 'incomplet']];
    if (q.numero === 3) return [[change('U', 1, 0), 'place'], [change('U', 0, 1), 'place'], [{ U: '' }, 'vide']];
    if (q.numero === 5) return [[change('B', 0, 1), 'juste'], [change('B', 1, 0), 'place'], [change('B', 2 * q.n, 0), 'place'], [Object.assign({}, juste, { p: 'négative', n: 'positive' }), 'faux'], [Object.assign({}, juste, { B: '' }), 'incomplet']];
    if (q.numero === 6) return [[change('B', 1, 0), 'juste'], [change('B', 0, 1), 'place'], [change('B', 0, 2 * q.n), 'place'], [Object.assign({}, juste, { p: 'négative', n: 'positive' }), 'faux'], [Object.assign({}, juste, { B: '' }), 'incomplet']];
    return [];
  }
};
