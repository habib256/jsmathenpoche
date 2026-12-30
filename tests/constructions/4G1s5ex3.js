/*
 * tests/constructions/4G1s5ex3.js — cas de test : racines carrées
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
'use strict';
module.exports = {
  cas: (q, juste, { avec }) => {
    const O = [430, 300], s = (l, y) => ({ type: 'segment', a: [100, y || 200], b: [100 + l, y || 200] }), p = (...l) => avec(juste, {}, l), L = 90 * Math.sqrt(q.n + 1);
    const l = [[p(s(L)), 'juste'], [p(s(L + 2), s(90, 100)), 'juste'], [p(s(L), s(90, 100), s(90, 60)), 'trop'], [p(s(90)), 'unite'], [p(s(40)), 'faux'], [p(s(L + 9)), 'faux']];
    if (q.n > 1) l.push([p({ type: 'segment', a: O, b: [430 + 90 * Math.sqrt(q.n), 300] }), 'deja']);
    return l;
  }
};
