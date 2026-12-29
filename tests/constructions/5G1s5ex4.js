/*
 * tests/constructions/5G1s5ex4.js — le centre d’une figure
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
'use strict';
module.exports = {
  cas: (q, juste, { avec, geo }) => {
    const un = (p, plus) => avec(juste, {}, [{ type: 'point', p, nom: q.nomBut }].concat(plus || [])), i = q.paires[0], c = geo.cap(q.P[i], q.S[i]);
    const loin = [0, 45, 90, 135, 180, 225, 270, 315].map(a => geo.polaire(q.O, 28, a)).filter(p => q.P.every((a, k) => geo.distanceObjet({ type: 'segment', a, b: q.S[k] }, p) > 6))[0];
    return [[un(geo.polaire(q.O, 3, 200)), 'juste'], [un(q.O, [{ type: 'droite', a: q.P[1], b: q.S[1] }]), 'juste'], [un(geo.polaire(q.O, 7, 100)), 'precision'], [un(geo.polaire(q.O, 30, c)), 'longueur'], [un(loin), 'faux'],
      [avec(juste, {}, [{ type: 'droite', a: q.P[1], b: q.S[1] }]), 'aucun'], [un(q.O, [{ type: 'point', p: geo.polaire(q.O, 40, 10) }]), 'trop']];
  }
};
