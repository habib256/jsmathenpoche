/*
 * tests/constructions/6G6s3.js — cas de test : bissectrices
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
'use strict';
module.exports = {
  cas: (q, juste, { geo, MEP, avec }) => {
    const t = juste.objets[juste.objets.length - 1], reste = juste.objets.filter(o => o.type === 'arc'), oeil = q.moyen === 'oeil', P = MEP.g6.pointsBissectrice(q);
    const droite = (p, cap) => Object.assign({}, t, { a: p, b: geo.polaire(p, 100, cap) }), un = (...a) => avec(juste, {}, reste.concat(droite(...a)));
    const l = [[un(geo.polaire(q.s, -60, q.cap), q.cap), 'juste'], [un(q.s, q.cap + (oeil ? 4 : 1.5)), 'juste'], [un(q.s, q.cap + (oeil ? 6 : 3)), 'faux'], [un(q.s, q.cap + 90), 'faux'], [un(q.s, q.cap + q.demi), 'faux'],
      [un(geo.polaire(q.s, 12, q.cap + 90), q.cap), 'sommet'], [avec(juste, {}, reste), 'aucune'], [avec(juste, {}, reste.concat(t, droite(q.s, q.cap + 20))), 'trop']];
    if (oeil || q.moyen === 'rapporteur') return l;
    const sans = (arcs, poses) => avec(juste, {}, arcs.concat(Object.assign(droite(q.s, q.cap), poses ? { poses } : {})));
    const cercle = (p, r) => ({ type: 'arc', centre: p, rayon: r, depart: 0, balayage: 360 });
    l.push([sans([cercle(P.I, 115), cercle(P.J, 115)]), 'juste'], [sans([], {}), 'compas'], [sans([cercle(q.s, 100)], {}), 'compas'], [sans([cercle(P.I, 115), cercle(P.J, 90)], {}), 'compas']);
    if (q.moyen === 'choix') l.push([sans([], { rapporteur: { x: q.s[0], y: q.s[1], rotation: q.cap + q.demi } }), 'juste']);
    return l;
  }
};
