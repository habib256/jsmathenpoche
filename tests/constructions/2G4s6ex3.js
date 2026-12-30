/*
 * tests/constructions/2G4s6ex3.js — points mal placés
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
    const n = q.l[3];
    if (q.numero === 2) return [[change(juste, n, 1, 0), 'place'], [change(juste, n, 0, 1), 'place'], [{ [n]: '' }, 'vide']];
    if (q.numero === 1) { const a = q.P[0], u = [q.P[1][0] - a[0], q.P[1][1] - a[1]], t = v => String(v).replace('-', '−'), r = Object.assign({}, juste); // xA − x = −u est juste aussi
      if (a[0] > 0) Object.assign(r, { e: t(a[0]), f: 'x', g: t(-u[0]) }); else Object.assign(r, { e: t(-a[0]), f: 'x', g: t(u[0]) });
      return [[r, 'juste'], [Object.assign({}, juste, { a: juste.b, b: juste.a }), 'faux']]; }
    return [];
  }
};
