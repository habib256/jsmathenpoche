/*
 * tests/constructions/3G4s2ex8.js — constructions fausses, justes à l’œil ou incomplètes
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
'use strict';
module.exports = {
  cas: (q, juste, { MEP, exo }) => {
    if (q.numero !== 2) return exo.exemples(q);
    const f = o => ({ figure: MEP.ecrireConstruction(o) }), g = MEP.figureDe(exo.depart(q), juste.figure), E = g.point('E');
    return [[f({ E: ['milieu', 'I', 'C'], d1: ['droite', 'I', 'E'] }), 'milieu'], [f({ d1: ['droite', 'I', 'B'] }), 'absent'], [f({ E: ['milieu', 'B', 'C'] }), 'droite'], [f({ E: ['milieu', 'B', 'C'], d1: ['mediatrice', 'B', 'C'] }), 'droite'], [f({ E: ['point', E[0], E[1]], d1: ['droite', 'I', 'E'] }), 'deforme'], [f({ E: ['milieu', 'B', 'C'], s1: ['segment', 'I', 'E'] }), 'juste']];
  }
};
