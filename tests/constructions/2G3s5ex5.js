/*
 * tests/constructions/2G3s5ex5.js — le point E à déplacer
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
'use strict';
module.exports = {
  cas: (q, juste, { exo, MEP }) => {
    if (q.numero !== 3) return exo.exemples(q);
    const d = exo.trois(q, 'libre'), g = MEP.figureDe(d, juste.figure), X = g.point('X'), e = p => ({ figure: MEP.ecrireFigure(d, p) }), k = X[0] > 360 ? -1 : 1, m = X[1] > 210 ? -1 : 1;
    return [[e({ E: [X[0] + 60 * k, X[1]] }), 'faux'], [e({ E: [X[0], X[1] + 45 * m] }), 'faux'], [e({ E: g.point('A') }), 'faux'], [e({ E: X }), 'juste'], [{ figure: '' }, 'vide']];
  }
};
