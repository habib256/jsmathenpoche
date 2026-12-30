/*
 * tests/constructions/4G1s1ex4.js — cas de test : cercle circonscrit
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
'use strict';
module.exports = {
  cas: (q, juste, { geo, avec }) => {
    // (AB) est horizontale : un centre décalé verticalement reste à égale distance de A et de B
    const rond = (c, r, d, b) => ({ type: 'arc', centre: c, rayon: r, depart: d || 0, balayage: b || 360 }), p = (...l) => avec(juste, {}, l), [A, B] = q.l.map(n => q.P[n]), O = q.O, R = q.R;
    return [[p(rond(O, R)), 'juste'], [p(rond(geo.polaire(O, 1.5, 40), R + 1)), 'juste'], [p(rond(O, R, 0, 200), rond(O, R, 190, 190)), 'juste'], [p(rond(O, R, 0, 300)), 'incomplet'], [p(rond(A, 80, 0, 40)), 'inacheve'],
      [p(rond(geo.polaire(O, 12, 0), R)), 'faux'],      [p(rond(geo.polaire(O, 20, 90), geo.distance(geo.polaire(O, 20, 90), A))), 'deux']];
  }
};
