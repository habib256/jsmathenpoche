/*
 * tests/constructions/6G5s1ex1.js — points placés librement
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
'use strict';
module.exports = {
  cas: (q, juste, { exo, geo, avec }) => {
    const en = p => avec(juste, {}, [{ type: 'point', p, nom: q.noms[1] }]), t = q.rayon || q.tolerance, axe = q.axes[q.cible], loin = geo.distance(q.A, q.S);
    const de = p => exo.verifier(q, en(p));
    const l = [[en(geo.polaire(q.S, t - 1, 30)), 'juste'], [en(geo.polaire(q.S, t - 1, 200)), 'juste'], [en(geo.polaire(q.S, t + 6, 75)), 'presque'], [avec(juste, {}, []), 'vide']];
    if (!q.axes.some(d => d !== axe && geo.distance(geo.symetrique(q.A, d.a, d.b), q.A) < 40)) l.push([en([q.A[0] + 3, q.A[1]]), 'cote']);
    if (loin > 0) l.push([en(geo.polaire(q.S, t + 45, geo.cap(q.A, q.S))), de(geo.polaire(q.S, t + 45, geo.cap(q.A, q.S)))]);
    // Même distance à l'axe que A, mais loin de la perpendiculaire.
    [1, -1].forEach(s => { const c = geo.cap(axe.a, axe.b), p = geo.polaire(q.S, s * (t + 45), c); if (p[0] > 10 && p[0] < 710 && p[1] > 10 && p[1] < 410 && !q.axes.some(d => d !== axe && geo.distance(geo.symetrique(q.A, d.a, d.b), p) < 25)) l.push([en(p), 'perp']); });
    q.axes.forEach(d => { if (d !== axe) l.push([en(geo.symetrique(q.A, d.a, d.b)), 'autreaxe']); });
    return l;
  }
};
