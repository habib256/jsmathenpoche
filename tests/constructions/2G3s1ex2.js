/*
 * 2G3s1ex2.js — « Image d’un point » : constructions justes et fausses
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
'use strict';
module.exports = {
  cas: (q, juste, { avec, geo }) => {
    const [A, B, C, D] = q.P, n = q.l[3], arcs = juste.objets.filter(o => o.type === 'arc'), mis = (p, l) => avec(juste, {}, (l || arcs).concat({ type: 'point', p: p, nom: n }));
    const l = [[mis([D[0] + 4, D[1] + 4]), 'juste'], [mis([2 * C[0] - D[0], 2 * C[1] - D[1]]), 'sens'], [mis([D[0] + 14, D[1] + 14]), 'faux'], [avec(juste, {}, arcs), 'vide']];
    if (q.grille) return l;
    const cap = geo.cap(B, C), a = geo.cap(B, A), d = geo.cap(B, D), envers = [2 * C[0] - D[0], 2 * C[1] - D[1]];
    const code = (p, c) => [mis(p), geo.distance(p, envers) <= 8 ? 'sens' : c]; // l'autre croisement tombe parfois sur l'image dans l'autre sens
    return l.concat([[mis(D, []), 'arcs'], [mis(D, arcs.slice(1)), 'arcs'], [mis(D, [arcs[0], Object.assign({}, arcs[1], { rayon: arcs[1].rayon + 20 })]), 'arcs'], code(geo.polaire(B, geo.distance(B, D), 2 * cap - d), 'croisement'), code(geo.polaire(B, geo.distance(A, B), 2 * cap - a), 'faux')]);
  }
};
