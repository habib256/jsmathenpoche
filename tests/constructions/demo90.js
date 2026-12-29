/*
 * tests/constructions/demo90.js — réponses fausses de la démonstration
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
'use strict';
module.exports = {
  cas: (q, juste, { MEP, exo }) => {
    const d = exo.saisie(q), e = p => ({ figure: MEP.ecrireFigure(d, p) }), g = MEP.figureDe(d, juste.figure);
    if (q.genre === 'droit') { const b = g.point('B'); return [[e({ B: [b[0] + 60, b[1]] }), 'faux'], [e({ B: [b[0] - 50, b[1]] }), 'faux'], [e({ B: [b[0] + 7, b[1]] }), 'proche'], [{ figure: '' }, 'vide']]; }
    if (q.genre === 'milieu') return [[e({ M: .52 }), 'faux'], [e({ M: .8 }), 'faux'], [e({ M: .502 }), 'juste']];
    if (q.genre === 'rapport') return [[e({ M: -q.k[0] / q.k[1] }), 'faux'], [e({ M: q.k[0] / q.k[1] + .05 }), 'faux']];
    if (q.genre === 'rectangle') return [[e({ A: 230 + q.e }), 'faux'], [e({ C: 330 }), 'faux'], [e({ A: 200 + q.e, C: 250 }), 'juste'], [e({ A: 285 }), 'plat']];
    const c = g.point('C');
    return [[e({ C: [c[0] + 20, c[1]] }), 'faux'], [e({ C: [c[0] - 30, c[1] + 10] }), 'faux'], [e({ C: [360, 325 - q.h / 2] }), 'plat']];
  }
};
