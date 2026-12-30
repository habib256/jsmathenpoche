/*
 * tests/constructions/2G5s2ex4.js — cas du centre d’une rotation, avec les outils
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
'use strict';
module.exports = {
  cas: (q, juste, { MEP, exo }) => {
    if (q.numero < 4) return exo.exemples(q);
    const c = o => ({ figure: MEP.ecrireConstruction(o) }), p = MEP.figureDe(exo.depart(q), juste.figure).point('O').map(x => Math.round(x * 100) / 100);
    return [[c({ I1: ['milieu', 'A', 'I'], s1: ['segment', 'A', 'I'], d1: ['perpendiculaire', 's1', 'I1'], m2: ['mediatrice', 'B', 'J'], O: ['intersection', 'd1', 'm2'] }), 'juste'], [c({ O: ['point', p[0], p[1]] }), 'deforme'], [c({ O: ['milieu', 'A', 'I'] }), 'une'], [c({ O: ['milieu', 'A', 'B'] }), 'faux'], [c({ m1: ['mediatrice', 'A', 'I'] }), 'absent'], [{ figure: '' }, 'vide']];
  }
};
