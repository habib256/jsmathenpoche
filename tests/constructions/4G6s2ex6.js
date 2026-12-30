/*
 * tests/constructions/4G6s2ex6.js — réponses fausses de l’exercice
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
    if (q.rang === 1) return [
      [c({ d1: ['droite', 'C', 'I'], d2: ['droite', 'J', 'B'], G: ['intersection', 'd1', 'd2'] }), 'juste'],
      [c({ d1: ['droite', 'B', 'J'], d2: ['droite', 'I', 'J'], G: ['intersection', 'd1', 'd2'] }), 'faux'],
      [c({ d1: ['droite', 'B', 'J'], d2: ['droite', 'C', 'I'], G: ['point', 400, 300] }), 'faux'],
      [c({ G: oeil('G') }), 'deforme'], [c({ d1: ['droite', 'B', 'J'], d2: ['droite', 'C', 'I'] }), 'absent']];
    return [
      [c({ d3: ['droite', 'A', 'G'], 'A’': ['symetrique', 'A', 'G'] }), 'juste'],
      [c({ 'A’': ['symetrique', 'G', 'A'] }), 'faux'], [c({ 'A’': ['symetrique', 'A', 'I'] }), 'faux'],
      [c({ 'A’': oeil('A’') }), 'deforme'], [c({ d3: ['droite', 'A', 'G'] }), 'absent']];
  }
};
