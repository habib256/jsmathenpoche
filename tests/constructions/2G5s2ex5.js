/*
 * tests/constructions/2G5s2ex5.js — cas du centre d’une rotation
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
'use strict';
module.exports = {
  cas: (q, juste, { avec, geo }) => {
    const p = (...l) => avec(juste, {}, l.map(x => ({ type: 'point', p: x }))), m = geo.milieu(q.A, q.I), c = geo.cap(m, q.O);
    return [[p(geo.polaire(q.O, 4, 50)), 'juste'], [p([100, 100], q.O), 'juste'], [p(geo.polaire(q.O, 30, c)), 'une'], [p(q.O, geo.polaire(q.O, 40, c + 90)), Math.abs(geo.distance(geo.polaire(q.O, 40, c + 90), q.B) - geo.distance(geo.polaire(q.O, 40, c + 90), q.J)) < 3 ? 'une' : 'faux'], [avec(juste, {}, []), 'vide']];
  }
};
