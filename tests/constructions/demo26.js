/*
 * tests/constructions/demo26.js — cas de la démonstration 26
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
'use strict';
const point = p => [{ type: 'point', p, nom: 'I' }];
module.exports = {
  depart: () => ({ instruments: {} }),
  cas: (q, correction, { geo, avec }) => {
    const m = geo.milieu(q.A, q.B);
    return [[avec(correction, {}, point([m[0] + 2, m[1]])), 'juste'], [avec(correction, {}, point([m[0] + 12, m[1]])), 'faux'], [avec(correction, {}, point([m[0], m[1] + 15])), 'droite']];
  }
};
