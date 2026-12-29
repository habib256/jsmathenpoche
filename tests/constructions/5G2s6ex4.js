/*
 * tests/constructions/5G2s6ex4.js — cas de test : centre d’un cercle ou d’un arc
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
'use strict';
module.exports = {
  cas: (q, juste, { geo, avec }) => {
    const un = (...l) => avec(juste, {}, l.map(p => ({ type: 'point', p }))), pres = (d, c) => geo.polaire(q.o, d, c);
    return [[un(q.o), 'juste'], [un(...q.pts, pres(3, 50)), 'juste'], [un(...q.pts), 'vide'], [avec(juste, {}, [{ type: 'droite', a: q.o, b: q.pts[0] }]), 'vide'], [un(q.o, pres(30, 10)), 'trop'], [un(pres(11, 200)), 'presque'], [un(...q.pts, pres(35, 120)), 'faux']];
  }
};
