/*
 * tests/constructions/5G3s8ex3.js — points décalés ou échangés
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
'use strict';
module.exports = {
  cas: (q, juste, { geo, avec }) => {
    const l = q.noms.slice(3), points = f => avec(juste, {}, l.map(n => ({ type: 'point', p: (f || {})[n] || q.P[n], nom: n }))), loin = n => ({ [n]: geo.polaire(q.P[n], 8, 40) });
    for (const n of q.noms) if (q.P[n][0] < 55 || q.P[n][0] > 665 || q.P[n][1] < 55 || q.P[n][1] > 365) throw new Error(n + ' trop près du bord : ' + q.P[n]);
    for (const nom of q.quads) { const [a, b, c, d] = nom.split('').map(n => q.P[n]); if (geo.distance(geo.milieu(a, c), geo.milieu(b, d)) > 1e-6) throw new Error(nom + ' n’est pas un parallélogramme'); }
    return [[points({ [l[0]]: geo.polaire(q.P[l[0]], 6, 100) }), 'juste'], [points(loin(l[0])), 'deux'], [points(Object.assign(loin(l[0]), loin(l[1]))), 'un'], [points(Object.assign(loin(l[0]), loin(l[1]), loin(l[2]))), 'faux'],
      [points({ [l[0]]: q.P[l[1]], [l[1]]: q.P[l[0]] }), 'un'], [avec(juste, {}, [{ type: 'point', p: q.P[l[0]], nom: l[0] }]), 'absent']];
  }
};
