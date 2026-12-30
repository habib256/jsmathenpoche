/*
 * tests/constructions/4G6s3ex5.js — triangles particuliers : figure fausse, phrase fausse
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
    const n = q.numero, r = (o, mot) => Object.assign(c(o), { mot });
    if (n === 1) return [[{ a: '(AC)', b: '(BC)' }, 'faux'], [{ a: '(BC)', b: '(AB)' }, 'faux'], [{ a: 'AB', b: 'BC' }, 'droite']];
    if (n === 2) return [[{ p: 'A' }, 'faux'], [{ p: 'C' }, 'faux'], [{ p: 'AB' }, 'point']];
    if (n === 5) return [[{ figure: '', mot: 'confondus' }, 'equilateral'], [Object.assign({}, juste, { mot: '' }), 'phrase'], [Object.assign({}, juste, { mot: 'alignés' }), 'plus'], [Object.assign({}, juste, { mot: 'perpendiculaires' }), 'mot'], [Object.assign({}, juste, { mot: 'égaux' }), 'mot']];
    const bon = n === 3 ? { O: ['milieu', 'A', 'C'] } : { d1: ['mediatrice', 'A', 'C'] }, faux = n === 3 ? { O: ['milieu', 'A', 'B'] } : { d1: ['mediatrice', 'A', 'B'] }, deux = n === 3 ? { O: bon.O, P: ['milieu', 'B', 'C'] } : { d1: bon.d1, d2: ['mediatrice', 'B', 'C'] }, m = juste.mot;
    const oeil = n === 3 ? { O: ['point', 360, 315] } : { p1: ['point', 365, 313.4], d1: ['droite', 'B', 'p1'] };
    return [[r(faux, m), 'figure'], [r(oeil, m), 'figure'], [r(bon, 'rectangle'), 'mot'], [r(faux, 'rectangle'), 'deux'], [r(bon, ''), 'phrase'], [r(deux, m), 'trop'], [r({}, m), 'absent'], [r({}, ''), 'rien']];
  }
};
