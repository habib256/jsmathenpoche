/*
 * tests/constructions/4G6s5ex1.js — droite d’Euler : autre point, triangle non réglé, phrase fausse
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
    const n = q.numero, T = MEP.tep4G6s3;
    if (n > 3) return [[Object.assign({}, juste, { mot: 'perpendiculaires' }), 'faux'], [Object.assign({}, juste, { mot: n === 5 && exo.rang === 2 ? 'alignés' : 'confondus' }), n === 5 && exo.rang === 2 ? 'plus' : 'faux'], [Object.assign({}, juste, { mot: 'parallèles' }), 'faux'], [Object.assign({}, juste, { mot: '' }), 'vide']].concat(n === 5 ? [[{ figure: '', mot: juste.mot }, 'triangle']] : []);
    const p = ['O', 'H', 'G'][n - 1], noms = ['circonscrit', 'orthocentre', 'gravite'], P = { A: [168, 48], B: [604, 346], C: [112, 358] }, w = MEP.fig4G6.centre(noms[n - 1], P.A, P.B, P.C);
    return [[c(T.construire(noms[n % 3], p)), 'faux'], [c(T.construire(noms[n - 1], 'P')), 'absent'], [c({ d1: ['mediatrice', 'A', 'B'], d2: ['droite', 'A', 'C'], [p]: ['intersection', 'd1', 'd2'] }), 'faux'], [c({ [p]: ['point', Math.round(w[0]), Math.round(w[1])] }), 'deforme']];
  }
};
