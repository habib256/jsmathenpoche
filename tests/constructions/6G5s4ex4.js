/*
 * tests/constructions/6G5s4ex4.js — images de droites tracées autrement ou de travers
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
'use strict';
module.exports = {
  cas: (q, juste, { avec, geo }) => {
    const d = q.demandes[0], c = geo.cap(q.image.a, q.image.b), trait = (p, a) => ({ type: 'droite', a: p, b: geo.polaire(p, 100, a), bord: null }), un = (...a) => avec(juste, {}, [trait(...a)]);
    return [[avec(juste, {}, [{ type: 'droite', a: q.image.a, b: q.image.b, bord: null }]), 'juste'], // par deux points, sans parallèle
      [un(d.P, c + 1.5), 'juste'], [un(geo.polaire(d.P, 9, c + 90), c), 'point'], [un(d.P, c + 90), 'confusion'], [un(d.P, c + 12), 'faux'],
      [avec(juste, {}, []), 'aucune'], [avec(juste, {}, [trait(d.P, c), trait(d.P, c + [40, 52, 27].filter(a => !q.lignes.some(l => l.every(p => geo.passePar(trait(d.P, c + a), p))))[0])]), 'trop']];
  }
};
