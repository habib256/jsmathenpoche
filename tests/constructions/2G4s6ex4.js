/*
 * tests/constructions/2G4s6ex4.js — points mal placés
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
'use strict';
const change = (r, n, dx, dy) => { const p = r[n].split(';').map(Number); return Object.assign({}, r, { [n]: (p[0] + dx) + ';' + (p[1] + dy) }); };
module.exports = {
  cas: (q, juste) => {
    if (q.numero === 1) { const [, b, , d, e] = q.l; return [[change(juste, b, 1, 0), 'place1'], [change(juste, d, 0, 1), 'place2'], [change(juste, e, -1, 0), 'place3'], [Object.assign({}, juste, { [b]: '' }), 'incomplet']]; }
    return [];
  }
};
