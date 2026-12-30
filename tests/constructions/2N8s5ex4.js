/*
 * tests/constructions/2N8s5ex4.js — cas de test : points à placer de la troisième question
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
'use strict';
module.exports = {
  cas: (q, juste, { MEP, exo }) => {
    if (q.numero !== 3) return exo.exemples(q);
    const y = k => (k * k - q.S * k) / 2 + q.AB * q.AD, p = (i, dx, y2) => ({ ['P' + (i + 1)]: MEP.pointRepere([q.x[i] / 2 + dx, y2]) }), a = o => Object.assign({}, juste, o);
    const e = Math.round(y(q.x[0])), loin = e > 40 ? e - 20 : e + 10;
    return [[a(p(0, 0, loin)), 'nombre'], [a(p(1, q.x[1] > 1 ? -.5 : .5, Math.round(y(q.x[1])))), 'nombre'], [a(Object.assign(p(0, 0, loin), p(2, q.x[2] > 1 ? -.5 : .5, 0))), 'nombre'], [a({ P3: '' }), 'points'], [{ P1: '', P2: '', P3: '', P4: '', P5: '' }, 'points']];
  }
};
