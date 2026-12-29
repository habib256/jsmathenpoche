/*
 * tests/constructions/demo70.js — réponses fausses de la démonstration
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
'use strict';
module.exports = {
  cas: (q, juste, { MEP }) => {
    const n = Object.keys(juste)[0], [x, y] = q.but[n], change = p => Object.assign({}, juste, { [n]: MEP.pointRepere(p) });
    const l = [[Object.assign({}, juste, { [n]: '' }), Object.keys(juste).length > 1 ? 'incomplet' : 'vide']];
    if (q.genre === 'un') l.push([change([-x, y]), 'signe'], [change([x, y + 1]), 'faux']);
    if (q.genre === 'un' && Math.abs(x) <= 6 && x !== y) l.push([change([y, x]), 'inverse']);
    if (q.genre === 'deux') l.push([change([y, x]), 'inverse'], [change([x, y - 1]), 'faux']);
    if (q.genre === 'fin') l.push([change([x + .1, y]), 'faux'], [change([-x, y]), 'signe']);
    if (q.genre === 'tableau') l.push([change([x + .25, y]), 'faux'], [change([x, y - .25]), 'faux']);
    if (q.genre === 'mobile') l.push([change([x - 1, y]), 'faux'], [change([x, y + 1]), 'faux']);
    if (q.genre === 'unites') l.push([change([x, y + 1]), 'juste'], [change([x, y + 2]), 'faux'], [change([x + 1, y]), 'faux']);
    return l;
  }
};
