/*
 * tests/constructions/2G5s4ex7.js — images mal tracées
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
'use strict';
module.exports = {
  cas: (q, juste, { MEP }) => {
    const e = l => ({ figure: MEP.ecrireSegments(l) }), I = q.images, libre = [[0, 0], [13, 12], [0, 12], [13, 0]].filter(p => !I.some(l => l.some(a => Math.hypot(a[0] - p[0], a[1] - p[1]) < 3)))[0], a = [libre, [libre[0] ? 12 : 1, libre[1]]], b = [libre, [libre[0], libre[1] ? 11 : 1]]; // deux petits traits dans un coin
    return [[e([I[1], I[2], a]), 'deux'], [e([I[0], a, b]), 'un'], [e(q.depart), 'aucun'], [e(I.slice(0, 2)), 'nombre'], [{ figure: '' }, 'vide']];
  }
};
