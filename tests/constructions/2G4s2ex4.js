/*
 * tests/constructions/2G4s2ex4.js — points mal placés
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
'use strict';
module.exports = {
  cas: (q, juste) => {
    const p = juste.B.split(';').map(Number), v = q.v, B = (x, y) => Object.assign({}, juste, { B: x + ';' + y }), l = [[B(p[0] + (p[0] < 12 ? 1 : -1), p[1]), 'faux'], [B(p[0], p[1] - 1), 'faux']];
    if (q.a) return l.concat([[{ B: '' }, 'vide'], [B(q.a[0] - v[0], q.a[1] - v[1]), 'faux']]);
    const autre = { A: '-3;2', B: (v[0] - 3) + ';' + (v[1] + 2) };
    l.push([{ A: '', B: '' }, 'vide'], [autre, 'juste'], [{ A: autre.B, B: autre.A }, 'faux']);
    if (v[1] < 3 && v[0] > -3) l.push([{ A: '', B: (v[0] - 11) + ';' + (v[1] + 10) }, 'juste']); // A resté à sa place de départ
    return l;
  }
};
