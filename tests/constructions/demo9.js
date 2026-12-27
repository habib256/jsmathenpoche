/*
 * tests/constructions/demo9.js — pièces mal placées de la démonstration
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
'use strict';
module.exports = {
  cas: (q, juste) => {
    const n = q.jeu.forme === 'domino' ? 2 : 3, tourne = v => v.split(':')[0] + ':' + (Number(v.split(':')[1]) + 1) % n;
    const echange = Object.assign({}, juste, { place1: juste.place2, place2: juste.place1 });
    return [[Object.assign({}, juste, { place1: tourne(juste.place1) }), 'faux'], [echange, 'faux'], [Object.assign({}, juste, { place2: '' }), 'incomplet']];
  }
};
