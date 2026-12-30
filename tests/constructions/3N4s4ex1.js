/*
 * tests/constructions/3N4s4ex1.js — réponses fausses pour le point A
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
'use strict';
module.exports = {
  cas: function (q, juste) {
    if (q.numero !== 1) return [[Object.assign({}, juste, { x: '137' }), 'abscisse'], [Object.assign({}, juste, { y: '137' }), 'ordonnee']];
    const p = juste.A.split(';').map(Number), d = p[0] > 0 ? -.5 : .5;
    return [[Object.assign({}, juste, { A: (p[0] + d) + ';' + p[1] }), 'place'], [Object.assign({}, juste, { A: p[1] + ';' + p[0] }), 'place'], [Object.assign({}, juste, { x: '137' }), 'abscisse'], [Object.assign({}, juste, { y: '137' }), 'ordonnee'], [Object.assign({}, juste, { A: '' }), 'incomplet']];
  }
};
