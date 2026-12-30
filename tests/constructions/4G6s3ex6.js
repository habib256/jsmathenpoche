/*
 * tests/constructions/4G6s3ex6.js — triangles tronqués : autre droite, droite à l’œil, droite sans nom
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
'use strict';
const T = (g, n) => { const p = g.point(n); return ['point', Math.round(p[0] * 10) / 10, Math.round(p[1] * 10) / 10]; };
module.exports = {
  cas: (q, juste, { MEP, exo }) => {
    const c = o => ({ figure: MEP.ecrireConstruction(o) });
    const n = q.numero, g = MEP.figureDe(exo.depart(q), juste.figure);
    const fausse = n === 4 ? { d: ['droite', 'A', 'J'] } : n === 5 ? { d: ['parallele', 'bc', 'K'] } : { d: ['perpendiculaire', 'bc', 'A'] };
    const oeil = n < 4 ? { p8: T(g, 'p1'), d: ['perpendiculaire', n === 1 ? 'ac' : 'ab', 'p8'] } : { p8: T(g, n === 4 ? 'p1' : 'p3'), p9: ['milieu', 'A', 'B'], d: ['droite', 'p8', 'p9'] };
    return [[c(fausse), 'faux'], [c(oeil), 'deforme'], [c({ d9: Object.values(fausse)[0] }), 'absent'], [c({}), 'vide']];
  }
};
