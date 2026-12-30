/*
 * tests/constructions/3N7s2ex2.js — points mal placés
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
'use strict';
module.exports = {
  cas: (q, juste, { MEP, exo }) => {
    const [x, y] = exo.but(q), pt = (a, b) => ({ M: MEP.pointRepere([a, b]) }), l = [[{ M: '' }, 'vide']], dx = x > 0 ? -.1 : .1, dy = y > 0 ? -.1 : .1;
    const n = v => Math.round(10 * v) / 10;
    l.push([pt(n(x + dx), y), null], [pt(x, n(y + dy)), null], [pt(-x, y), null]);
    if (Math.abs(y) <= 3 && y !== x) l.push([pt(y, x), 'inverse']);
    return l.map(c => [c[0], c[1] || exo.verifier(q, c[0])]).filter(c => c[1] !== 'juste');
  }
};
