/*
 * tests/constructions/4G6s2ex5.js — réponses fausses de l’exercice
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
'use strict';
module.exports = {
  cas: (q, juste, { MEP, exo }) => {
    const c = o => ({ figure: MEP.ecrireConstruction(o) }), g = MEP.figureDe(exo.saisie.depart, juste.figure);
    const oeil = n => { const p = g.point(n); return ['point', Math.round(p[0] * 10) / 10, Math.round(p[1] * 10) / 10]; };
    const d = { d1: ['parallele', 'AB', 'C'], d2: ['parallele', 'BC', 'A'], d3: ['parallele', 'AC', 'B'] };
    return [
      [c(Object.assign({}, d, { 'A’': ['intersection', 'd1', 'd3'], 'B’': ['intersection', 'd1', 'd2'], 'C’': ['intersection', 'd2', 'd3'] })), 'juste'],
      [c(Object.assign({}, d, { 'A’': ['intersection', 'd1', 'd2'], 'B’': ['intersection', 'd1', 'd3'], 'C’': ['intersection', 'd2', 'd3'] })), 'noms'],
      [c({ d1: ['parallele', 'BC', 'A'], d2: ['droite', 'B', 'C'], d3: ['parallele', 'AB', 'C'], d4: ['droite', 'A', 'B'], d5: ['parallele', 'AC', 'B'], 'A’': ['intersection', 'd2', 'd3'], 'B’': ['intersection', 'd1', 'd3'], 'C’': ['intersection', 'd1', 'd5'] }), 'faux'],
      [c({ 'A’': oeil('A’'), 'B’': oeil('B’'), 'C’': oeil('C’') }), 'deforme'],
      [c({ d1: ['parallele', 'BC', 'A'], d2: ['parallele', 'AC', 'B'], 'C’': ['intersection', 'd1', 'd2'] }), 'absent']
    ];
  }
};
