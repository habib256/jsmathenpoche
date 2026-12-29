/*
 * tests/constructions/5G1s4ex2.js — la droite symétrique
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
'use strict';
module.exports = {
  cas: (q, juste, { avec, geo }) => {
    const d = q.demandes[0], c = geo.cap(d.a, d.b), trait = (p, a) => ({ type: 'droite', a: p, b: geo.polaire(p, 100, a), bord: null }), un = (...a) => avec(juste, {}, [trait(...a)]);
    const B = geo.polaire(q.M, 60, c), B2 = [2 * q.O[0] - B[0], 2 * q.O[1] - B[1]]; // symétrique d'un deuxième point de (d)
    return [[avec(juste, {}, [{ type: 'droite', a: q.S, b: B2, bord: null }]), 'juste'], [un(d.P, c + 1.5), 'juste'], [un(geo.polaire(d.P, 9, c + 90), c), 'point'], [un(q.O, c), 'point'], [un(d.P, c + 90), 'confusion'], [un(d.P, c + 12), 'faux'],
      [avec(juste, {}, []), 'aucune'], [avec(juste, {}, [trait(d.P, c), trait(q.O, c)]), 'trop']];
  }
};
