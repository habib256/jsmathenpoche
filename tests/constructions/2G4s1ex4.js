/*
 * tests/constructions/2G4s1ex4.js — points mal placés
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
'use strict';
module.exports = {
  cas: (q, juste) => {
    if (q.numero < 6) return [];
    const n = q.nom, p = (x, y) => ({ [n]: x + ';' + y }), l = [[{ [n]: '' }, 'vide'], [p(q.x + (q.x < 8 ? 1 : -1), q.y), q.x === q.y + 1 && q.x + 1 === q.y ? 'inverse' : 'faux'], [p(q.x, q.y > -7 ? q.y - 1 : 6), 'faux']];
    if (q.x !== q.y && Math.abs(q.x) < 7) l.push([p(q.y, q.x), 'inverse']);
    return l;
  }
};
