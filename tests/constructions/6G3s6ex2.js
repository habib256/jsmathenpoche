/*
 * tests/constructions/6G3s6ex2.js — cas de test : quatrième sommet
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
'use strict';
module.exports = {
  cas: (q, juste, { geo, avec }) => {
    const n = q.nom[3], X = q.P[n], un = p => avec(juste, {}, [{ type: 'point', p, nom: n }]), [P, S, R] = q.nom.split('').map(x => q.P[x]);
    return [[un(geo.polaire(X, 4, 30)), 'juste'], [avec(juste, {}, juste.objets.concat({ type: 'segment', a: X, b: P })), 'juste'], [un(geo.polaire(X, 9, 200)), 'presque'],
      [un(geo.polaire(X, 40, 10)), 'faux'], [un([P[0] + S[0] - R[0], P[1] + S[1] - R[1]]), 'faux'], [avec(juste, {}, juste.objets.filter(o => o.type !== 'point')), 'absent']];
  }
};
