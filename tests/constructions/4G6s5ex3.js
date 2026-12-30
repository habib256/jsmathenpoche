/*
 * tests/constructions/4G6s5ex3.js — médianes : points échangés, faux, triangle non tracé
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
'use strict';
module.exports = {
  cas: (q, juste, { MEP, exo }) => {
    const c = o => ({ figure: MEP.ecrireConstruction(o) });
    const n = q.numero, j = exo.construction;
    if (n === 3 || n === 4) return MEP.trous4G6.exemples(exo.fiche(q)).slice(0, 3);
    if (n === 1) return [[c({ M: ['symetrique', 'G', 'A'] }), 'faux'], [c({ M: ['symetrique', 'A', 'd2'] }), 'faux'], [c({ p1: ['symetrique', 'A', 'G'] }), 'absent'], [c({ M: ['point', 360 + 94.5, 210 + 81.9] }), 'deforme']];
    const d = j(q), g = MEP.figureDe(exo.depart(q), juste.figure), w = k => ['point', ...g.point(k)];
    if (n === 2) return [[c({ d4: d.d4, C: d.B, d5: d.d5, B: d.C }), 'echange'], [c({ d4: d.d4, B: d.B, d6: ['parallele', 'd2', 'A'], C: ['intersection', 'd6', 'd3'] }), 'c_faux'], [c({ d4: d.d4, B: d.B }), 'absent'], [c({ d6: ['parallele', 'd3', 'A'], B: ['intersection', 'd6', 'd2'], d5: d.d5, C: d.C }), 'b_faux'], [c({ B: w('B'), C: w('C') }), 'deforme']];
    const sans = Object.assign({}, d); delete sans.t1;
    return [[c({ d4: ['parallele', 'd2', 'A'], B: ['intersection', 'd4', 'd3'], d5: ['parallele', 'd3', 'A'], C: ['intersection', 'd5', 'd2'], t1: d.t1 }), 'faux'], [c(sans), 'triangle'], [c({ p1: d.p1, d4: d.d4, C: d.B, d5: d.d5, B: d.C, t1: d.t1 }), 'juste'], [c(Object.assign({}, sans, { s1: ['segment', 'A', 'B'], s2: ['segment', 'B', 'C'], s3: ['segment', 'A', 'C'] })), 'juste'], [c({ B: w('B'), C: w('C'), t1: d.t1 }), 'deforme']];
  }
};
