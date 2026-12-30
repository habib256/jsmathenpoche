/*
 * tests/constructions/2G4s5ex3.js — points mal placés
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
    if (q.numero === 1) { const n = q.l[3], u = [q.P[1][0] - q.P[0][0], q.P[1][1] - q.P[0][1]]; return [[change(juste, n, 1, 0), 'place'], [change(juste, n, 0, 1), 'place'], [change(juste, n, -2 * u[0], -2 * u[1]), 'sens'], [{ [n]: '' }, 'vide']]; }
    return [];
  }
};
