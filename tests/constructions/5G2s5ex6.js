/*
 * tests/constructions/5G2s5ex6.js — réponses fausses des figures
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
'use strict';
module.exports = {
  cas: (q, juste, { MEP, exo }) => {
    const e = p => ({ figure: MEP.ecrireFigure(typeof exo.saisie === 'function' ? exo.saisie(q) : exo.saisie, p) }), c = o => ({ figure: MEP.ecrireConstruction(o) });
    if (q.n === 1) return [[e({ M: .3 }), 'faux'], [e({ M: .5 }), 'faux'], [e({ M: 0 }), 'faux'], [{ figure: '' }, 'vide']];
    if (q.n === 2) return [[e({ N: .5 }), 'faux'], [e({ N: .2 }), 'faux'], [e({ N: 1 }), 'faux'], [{ figure: '' }, 'vide']];
    if (q.n === 3 && juste.figure) return [[c({ d1: ['perpendiculaire', 'AC', 'O'] }), 'sommet'], [c({ d1: ['perpendiculaire', 'BC', 'B'] }), 'faux'], [c({ d1: ['perpendiculaire', 'AC', 'A'] }), 'faux'], [c({ d1: ['perpendiculaire', 'BC', 'A'] }), 'faux'],
      [c({ d1: ['perpendiculaire', 'AC', 'B'], d2: ['perpendiculaire', 'AB', 'B'] }), 'plusieurs'], [{ figure: '' }, 'vide']];
    return [];
  }
};
