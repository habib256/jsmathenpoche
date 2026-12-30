/*
 * tests/constructions/3N7s1ex7.js — points mal placés
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
'use strict';
module.exports = {
  cas: (q, juste, { MEP, exo }) => {
    const b = exo.buts(q), p = b.P1, change = v => Object.assign({}, juste, { P1: MEP.pointRepere(v) }), l = [];
    l.push([change([p[0], p[1] + (p[1] > 0 ? -.125 : .125)]), 'faux'], [change([p[0] + .25, p[1]]), 'faux'], [Object.assign({}, juste, { P2: '' }), 'incomplet']);
    if (p[0]) l.push([change([-p[0], p[1]]), 'signe']);
    if (p[0] !== p[1] && p[0] !== -p[1]) l.push([change([p[1], p[0]]), 'inverse']);
    return l;
  }
};
