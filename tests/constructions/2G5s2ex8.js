/*
 * tests/constructions/2G5s2ex8.js — cas des images de cercles
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
'use strict';
module.exports = {
  cas: (q, juste, { MEP, exo }) => {
    const n = q.numero, k = o => ({ figure: MEP.ecrireConstruction(o) }), im = (x, s) => ['image', x, 'rotation', 'O', q.angle, s || 'direct'];
    if (n === 1) return [[Object.assign({}, juste, { a: 'droite' }), 'faux'], [Object.assign({}, juste, { a: 'depart' }), 'faux'], [Object.assign({}, juste, { figure: '' }), 'incomplet'], [{ figure: '', a: '' }, 'vide']];
    if (n === 2) { const P = ['sur', 'c', 100]; return [[k({ P, 'P’': im('C'), 'C’': im('P') }), 'faux'], [k({ P, 'P’': im('P'), 'C’': ['point', 400, 300] }), 'faux'], [k({ P: ['point', 300, 300], 'P’': im('P'), 'C’': im('C') }), 'P'], [k({ P }), 'absent'], [{ figure: '' }, 'vide']]; }
    if (n === 3) return [[k({ c1: ['cercle', 'P’', 'C’'] }), 'centre'], [k({ c1: ['cercle', 'C’', 'O'] }), 'rayon'], [k({ c1: ['cercle', 'O', 'C'] }), 'faux'], [{ figure: '' }, 'vide']];
    if (n === 4) return [[k({ c1: ['cercle', 'C', 'C’', 'P’'] }), 'juste'], [k({ c1: ['cercle', 'C', 'O'] }), 'rayon'], [k({ c1: ['cercle', 'O', 'C'] }), 'faux'], [{ figure: '' }, 'vide']];
    const g = MEP.figureDe(exo.depart(q), juste.figure), p = x => ['point', ...g.point(x).map(v => Math.round(v * 100) / 100)];
    return [[k({ 'I’': p('I’'), 'J’': p('J’') }), 'deforme'], [k({ 'I’': p('J’'), 'J’': p('I’') }), 'noms'], [k({ 'I’': ['milieu', 'E’', 'F’'], 'J’': ['milieu', 'E', 'F'] }), 'faux'], [k({ c1: ['cercle', 'E’', 'E', 'I'] }), 'absent'], [{ figure: '' }, 'vide']];
  }
};
