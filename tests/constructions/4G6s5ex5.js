/*
 * tests/constructions/4G6s5ex5.js — médiatrices : points échangés, faux, triangle incomplet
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
    if (exo.fiche(q)) return MEP.trous4G6.exemples(exo.fiche(q)).slice(0, 3);
    const d = exo.construction(q), g = MEP.figureDe(exo.depart(q), juste.figure), oeil = {};
    exo.nomsDe(q).forEach(function (k) { oeil[k] = ['point'].concat(g.point(k)); });
    if (n === 1) return [[c({ B: d.C, C: d.B }), 'echange'], [c({ B: d.B, C: ['symetrique', 'A', 'O'] }), 'c_faux'], [c({ B: ['symetrique', 'A', 'O'], C: d.C }), 'b_faux'], [c({ B: d.B }), 'absent'], [c(oeil), 'deforme']];
    if (n === 3) return [[c({ d4: d.d4, J: d.I, d5: d.d5, I: d.J }), 'echange'], [c({ d4: ['perpendiculaire', 'd2', 'K'], I: ['intersection', 'd4', 'd3'], d5: d.d5, J: d.J }), 'i_faux'], [c({ d4: d.d4, I: d.I, d5: ['perpendiculaire', 'd2', 'K'], J: ['intersection', 'd5', 'd1'] }), 'j_faux'], [c({ d4: d.d4, I: d.I }), 'absent'], [c(oeil), 'deforme']];
    return [[c({ d4: d.d4, d5: d.d5, B: d.B, A: ['intersection', 'd4', 'd1'], C: ['intersection', 'd5', 'd3'] }), 'faux'], [c({ d4: d.d4, d5: d.d5, d6: d.d6, A: d.A, B: d.B }), 'absent'], [c({ d4: d.d4, d5: d.d5, d6: d.d6, B: d.A, C: d.B, A: d.C }), 'juste'], [c(oeil), 'deforme']];
  }
};
