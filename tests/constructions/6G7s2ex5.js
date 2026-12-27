/*
 * tests/constructions/6G7s2ex5.js — cases qui ne complètent pas un patron de cube
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
'use strict';
module.exports = {
  cas: (q, juste) => {
    const pris = q.carres.map(c => c.join(';')), cases = [];
    for (let x = 0; x < q.colonnes; x++) for (let y = 0; y < q.lignes; y++) cases.push([x, y]);
    const libres = cases.filter(c => !pris.includes(c.join(';')));
    const voisines = c => q.carres.filter(p => Math.abs(p[0] - c[0]) + Math.abs(p[1] - c[1]) === 1).length;
    // Quatre places justes sur les places voisines ; un carré de 2 sur 2 ne peut jamais se plier.
    const carre2 = libres.filter(c => [[1, 1], [1, -1], [-1, 1], [-1, -1]].some(d => [[c[0] + d[0], c[1]], [c[0], c[1] + d[1]], [c[0] + d[0], c[1] + d[1]]].every(p => pris.includes(p.join(';')))));
    return [[{ carre: '' }, 'vide'], [{ carre: pris[0] }, 'occupee'], [{ carre: [juste.carre, pris[0]].sort().join(' ') }, 'plusieurs']]
      .concat(carre2.map(c => [{ carre: c.join(';') }, 'faux']), libres.filter(c => !voisines(c)).map(c => [{ carre: c.join(';') }, 'detache']));
  }
};
