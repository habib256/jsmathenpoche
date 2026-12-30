/*
 * tests/constructions/4G6s5ex4.js — hauteurs : points échangés, faux, triangle non tracé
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
    const n = q.numero;
    if (n === 2 || n === 4) return MEP.trous4G6.exemples(exo.fiche(q)).slice(0, 3);
    const d = exo.construction(q), g = MEP.figureDe(exo.depart(q), juste.figure), w = function (k) { return ['point'].concat(g.point(k)); }, avec = function (o, x) { return c(Object.assign({}, o, x)); };
    if (n === 1) return [[c({ p1: d.p1, c1: d.c1, I: d.J, J: d.I }), 'echange'], [c({ c1: ['cercle', 'A', 'H'], I: ['intersection', 'd2', 'c1', 2], J: ['intersection', 'd3', 'c1', 2] }), 'faux'], [c({ p1: d.p1, c1: d.c1, I: d.I }), 'absent'], [avec(d, { I: ['intersection', 'd1', 'c1', 2] }), 'i_faux'], [avec(d, { J: ['intersection', 'd1', 'c1', 2] }), 'j_faux'], [c({ I: w('I'), J: w('J') }), 'deforme']];
    if (n === 3) return [[c({ d4: d.d4, C: d.B, d5: d.d5, B: d.C }), 'echange'], [c({ d4: ['droite', 'I', 'J'], B: ['intersection', 'd4', 'd1'], d5: d.d5, C: d.C }), 'b_faux'], [c({ d4: d.d4, B: d.B, d5: ['droite', 'I', 'J'], C: ['intersection', 'd5', 'd1'] }), 'c_faux'], [c({ d4: d.d4, B: d.B }), 'absent'], [c({ B: w('B'), C: w('C') }), 'deforme']];
    const sans = Object.assign({}, d); delete sans.t1;
    return [[c({ p1: d.p1, c1: d.c1, B: d.p2, C: d.p3, t1: d.t1 }), 'faux'], [c(sans), 'triangle'], [avec(sans, { s1: ['segment', 'A', 'B'], s2: ['segment', 'B', 'C'], s3: ['segment', 'A', 'C'] }), 'juste'], [c({ B: w('B'), C: w('C'), t1: d.t1 }), 'deforme']];
  }
};
