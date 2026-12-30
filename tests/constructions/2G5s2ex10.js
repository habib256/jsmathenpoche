/*
 * tests/constructions/2G5s2ex10.js — cas de la rotation d’angle 60°
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
'use strict';
module.exports = {
  cas: (q, juste, { MEP, exo }) => {
    if (q.numero === 1) return [[{ figure: '-60' }, 'juste'], [{ figure: '50' }, 'faux'], [{ figure: '' }, 'vide']];
    if (q.numero !== 5) return exo.exemples(q);
    const c = o => ({ figure: MEP.ecrireConstruction(o) }), g = MEP.figureDe(exo.depart(q), juste.figure), p = g.point('B').map(x => Math.round(x * 10) / 10);
    return [[{ figure: exo.cercles(q, -q.sens) }, 'sens'], [c({ B: ['point', p[0], p[1]] }), 'deforme'], [c({ B: ['milieu', 'OA'] }), 'faux'], [c({ c1: ['cercle', 'O', 'A'] }), 'absent'], [{ figure: '' }, 'vide']];
  }
};
