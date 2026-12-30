/*
 * tests/constructions/4G5s4ex2.js — dimensions mal réglées
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
'use strict';
module.exports = {
  cas: function (q, juste) {
    const f = function (o) { return Object.assign({}, juste, o); }, vide = {};
    Object.keys(juste).forEach(function (n) { vide[n] = ''; });
    return [[f({ c2: '6' }), 'base'], [f({ h2: '6' }), 'haut'], [f({ c1: '6' }), 'faux'], [vide, 'vide']];
  }
};
