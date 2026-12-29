/*
 * tests/constructions/demo95.js — réponses fausses de la démonstration
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
'use strict';
module.exports = {
  cas: (q, juste, { MEP }) => {
    const c = o => ({ figure: MEP.ecrireConstruction(o) });
    if (q.genre === 'compas') return [
      [c({ c1: ['cercle', 'C', 'A', 'B'], c2: ['cercle', 'A', 'B', 'C'], D: ['intersection', 'c1', 'c2', 1] }), 'juste'], [c({ c1: ['cercle', 'A', 'B', 'C'], c2: ['cercle', 'C', 'A', 'B'], D: ['intersection', 'c1', 'c2', 1] }), 'faux'], [c({ c1: ['cercle', 'A', 'A', 'C'], c2: ['cercle', 'C', 'C', 'A'], D: ['intersection', 'c1', 'c2', 2] }), 'faux'], [c({ D: ['point', q.xa + 220, 90 + q.dy] }), 'deforme'], [c({ s1: ['segment', 'A', 'B'] }), 'absent']];
    if (q.genre === 'inscrit') { // [AB], [BC] : bissectrices, puis un cercle qui passe par un sommet
      const d = { d1: ['bissectrice', 'A', 'B', 'C'], d2: ['bissectrice', 'B', 'A', 'C'], I: ['intersection', 'd1', 'd2'] };
      return [[c(Object.assign({}, d, { d3: ['perpendiculaire', 'AB', 'I'], H: ['intersection', 'd3', 'AB'], c1: ['cercle', 'I', 'H'] })), 'juste'], [c(d), 'cercle'], [c(Object.assign({}, d, { c1: ['cercle', 'I', 'A'] })), 'cercle'], [c({ d1: d.d1 }), 'absent']];
    }
    if (q.genre === 'vecteur') return [[c({ 'A’': ['image', 'A', 'translation', 'B', 'C'], t1: ['polygone', 'A’', 'B', 'C'] }), 'faux'], [c({ v1: ['vecteur', 'B', 'C'] }), 'faux'], [c({ 'A’': ['image', 'A', 'translation', 'B', 'C'], 'C’': ['image', 'C', 'translation', 'B', 'C'], t1: ['polygone', 'C’', 'C', 'A’'] }), 'juste']];
    return [[c({ d1: ['droite', 'A', 'B'], e1: ['symetrique', 't', 'd1'] }), 'faux'], [c({ e1: ['symetrique', 't', 'A'] }), 'faux'], [c({ d1: ['droite', 'A', 'C'] }), 'faux']];
  }
};
