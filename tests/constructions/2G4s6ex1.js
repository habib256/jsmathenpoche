/*
 * tests/constructions/2G4s6ex1.js — points mal placés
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
    const i = { 3: 3, 9: 6 }[q.numero], n = q.l[i];
    if (i) return [[change(juste, n, 1, 0), 'place'], [change(juste, n, 0, q.numero === 9 ? .5 : 1), 'place'], [{ [n]: '' }, 'vide']].concat(q.numero === 3 ? [[change(juste, n, 8, 6), 'sens']] : []);
    return [];
  }
};
