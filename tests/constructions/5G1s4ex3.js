/*
 * tests/constructions/5G1s4ex3.js — un point à l’intersection de deux droites
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
'use strict';
module.exports = {
  cas: (q, juste, { avec, geo }) => {
    const c = geo.cap(q.A, q.S), d = geo.distance(q.A, q.O), un = (p, plus) => avec(juste, {}, [{ type: 'point', p, nom: q.nomBut }].concat(plus || [])), sur = k => geo.polaire(q.S, k, geo.cap(q.d[0], q.d[1]));    return [[un(geo.polaire(q.S, 3, 200)), 'juste'], [un(q.S, [{ type: 'droite', a: q.A, b: q.O }]), 'juste'], [un(geo.polaire(q.S, 7, 100)), 'precision'], [un(sur(30)), 'droite'], [un(sur(-45)), 'droite'],
      [un(geo.polaire(q.S, 25, c)), 'distance'], [un(geo.milieu(q.A, q.O)), 'milieu'], [un(q.A), 'cote'], [un(geo.polaire(q.A, d, c + 180)), 'ordre'], [avec(juste, {}, [{ type: 'droite', a: q.A, b: q.O }]), 'aucun'], [un(q.S, [{ type: 'point', p: geo.polaire(q.S, 40, 10) }]), 'trop'],
      [un(geo.polaire(q.O, d, c + 90)), Math.abs(geo.distanceDroite(geo.polaire(q.O, d, c + 90), q.d2[0], q.d2[1])) <= 5 ? 'droite' : 'aligne'], [un(geo.polaire(q.O, d / 2, c + 90)), geo.distanceDroite(geo.polaire(q.O, d / 2, c + 90), q.d2[0], q.d2[1]) <= 5 ? 'droite' : 'faux']];
  }
};
