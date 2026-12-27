/*
 * tests/constructions/6N2s6ex1.js — triominos mal placés
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
'use strict';
module.exports = {
  cas: (q, juste) => {
    const tourne = v => v.split(':')[0] + ':' + (Number(v.split(':')[1]) + 1) % 3;
    return [[Object.assign({}, juste, { place1: tourne(juste.place1) }), 'faux'],
      [Object.assign({}, juste, { place1: juste.place2, place2: juste.place1 }), 'faux'],
      [Object.assign({}, juste, { place2: '' }), 'incomplet']];
  }
};
