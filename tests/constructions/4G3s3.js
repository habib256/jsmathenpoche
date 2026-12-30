/*
 * tests/constructions/4G3s3.js — cas de test : cercles inscrits et circonscrits
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
'use strict';
const cas = require('./4G3-cas.js');
module.exports = cas.tout({
  centre: (q, m, { geo }) => { const o = m.but.O; return [[{ O: geo.polaire(o, 2, 50) }, 'juste'], [{ O: geo.polaire(o, 7, 50) }, 'place'], [{ O: q.depart }, 'place']]; },
  rayon: (q, m) => [[{ r: m.but.r + 2 }, 'juste'], [{ r: m.but.r - 6 }, 'petit'], [{ r: m.but.r + 6 }, 'grand'], [{ r: q.depart }, q.depart < m.but.r ? 'petit' : 'grand']],
  deux: (q, m, { geo, MEP }) => {
    const K = q.n.K, p = m.but[K], S = q.P[q.s], c = geo.cap(S, p);
    return [[{ [K]: geo.polaire(p, -15, c) }, 'juste'], [{ [K]: geo.polaire(p, 12, c + 90) }, 'faux'], [{ [K]: q.depart }, 'faux'], [{ [K]: geo.polaire(S, -30, c) }, 'dehors']];
  },
  centreDeplace: (q, m, { geo }) => { const K = q.n.K, p = m.but[K], S = q.P.A; return [[{ [K]: geo.polaire(p, 1, 20) }, 'juste'], [{ [K]: geo.polaire(p, 20, geo.cap(S, p)) }, 'faux'], [{ [K]: geo.polaire(S, -30, geo.cap(S, p)) }, 'dehors']]; }
});
