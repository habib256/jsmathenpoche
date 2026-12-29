/*
 * tests/constructions/demo93.js — réponses fausses de la démonstration
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
'use strict';
module.exports = {
  cas: (q, juste, { MEP, exo }) => {
    const c = (o, p) => ({ figure: MEP.ecrireConstruction(o, p) }), g = MEP.figureDe(exo.depart(q), juste.figure);
    const oeil = n => { const p = g.point(n); return ['point', Math.round(p[0] * 10) / 10, Math.round(p[1] * 10) / 10]; };
    if (q.genre === 'centre') return [
      [c({ d1: ['mediatrice', 'A', 'C'], d2: ['mediatrice', 'A', 'B'], O: ['intersection', 'd2', 'd1'] }), 'juste'], [c({ O: ['milieu', 'AC'] }), 'faux'], [c({ O: oeil('O') }), 'deforme'], [c({ d1: ['mediatrice', 'AB'] }), 'absent']];
    if (q.genre === 'parallele') return [
      [c({ d1: ['perpendiculaire', 'BC', 'A'], d2: ['perpendiculaire', 'd1', 'A'] }), 'juste'], [c({ d1: ['perpendiculaire', 'BC', 'A'] }), 'faux'],
      [c({ E: ['point', 500, 80 + Math.round(200 * (g.point('C')[1] - 330) / 460 + (300 - q.xa) * (g.point('C')[1] - 330) / 460)], d1: ['droite', 'A', 'E'] }), 'deforme']];
    if (q.genre === 'reduction') return [[c({ N: ['sur', 'AC', .4] }), 'deforme'], [c({ N: ['sur', 'AC', .7] }), 'faux'], [c({ d1: ['parallele', 'BC', 'M'] }), 'absent']];
    if (q.genre === 'milieux') return [[c({ J: ['milieu', 'A', 'B'], I: ['milieu', 'A', 'C'] }), 'echange'], [c({ I: ['milieu', 'A', 'B'], J: ['milieu', 'B', 'C'] }), 'faux'], [c({ I: ['milieu', 'A', 'B'] }), 'absent']];
    return [[c({ e1: ['symetrique', 's', 'O'] }), 'faux'], [c({ e1: ['image', 's', 'rotation', 'A', 60, 'direct'] }), 'faux'], [c({}), 'vide']];
  }
};
