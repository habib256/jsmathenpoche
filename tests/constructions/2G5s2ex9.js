/*
 * tests/constructions/2G5s2ex9.js — cas du demi-tour et du quart de tour
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
'use strict';
module.exports = {
  cas: (q, juste, { MEP, exo }) => {
    if (q.numero === 1) return [[{ figure: '90' }, 'faux'], [{ figure: '175' }, 'faux'], [{ figure: '' }, 'vide']];
    if (q.numero === 5) return [[{ figure: '-90' }, 'juste'], [{ figure: '45' }, 'faux'], [{ figure: '180' }, 'faux'], [{ figure: '' }, 'vide']];
    if (q.numero !== 6) return exo.exemples(q);
    const c = o => ({ figure: MEP.ecrireConstruction(o) }), p = MEP.figureDe(exo.depart(q), juste.figure).point('N').map(x => Math.round(x * 100) / 100);
    return [[c({ c1: ['cercle', 'O', 'M'], N: ['intersection', 'c1', 'e'] }), 'juste'], [c({ N: ['point', p[0], p[1]] }), 'deforme'], [c({ N: ['milieu', 'OM'] }), 'faux'], [c({ d1: ['perpendiculaire', 'e', 'O'] }), 'absent'], [{ figure: '' }, 'vide']];
  }
};
