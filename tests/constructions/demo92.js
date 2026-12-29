/*
 * tests/constructions/demo92.js — réponses fausses de la démonstration
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
'use strict';
module.exports = {
  cas: (q, juste) => {
    if (q.genre === 'cone') return [[Object.assign({}, juste, { releves: '2|24 ; 3|36' }), 'incomplet'], [Object.assign({}, juste, { releves: '' }), 'vide'], [Object.assign({}, juste, { h: String(q.b + .5) }), 'faux'], [Object.assign({}, juste, { h: String(q.b - 1) }), 'faux']];
    return [[{ a: String(q.a), b: String(q.b + 1) }, 'faux'], [{ a: String(q.a + 1), b: String(q.b - 1) }, 'perimetre'], [{ a: '', b: '' }, 'vide']];
  }
};
