/*
 * tests/constructions/2G5s5ex3.js — images mal tracées, calque mal tourné
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
'use strict';
module.exports = {
  cas: (q, juste, { MEP, exo }) => {
    if (q.numero > 3) return exo.exemples(q);
    if (q.numero === 3) return [[{ calque: '-90' }, 'sens'], [{ calque: '45' }, 'faux'], [{ calque: '180' }, 'faux'], [{ calque: '' }, 'vide']];
    const e = l => ({ figure: MEP.ecrireSegments(l) }), I = MEP.lireSegments(juste.figure), D = MEP.lireSegments(MEP.ecrireSegments([[0, 1], [1, 2], [2, 0]].map(c => c.map(i => q.triangles[0][i])))), a = [[0, 0], [1, 0]], b = [[0, 0], [0, 1]];
    return [[e([I[1], I[2], a]), 'deux'], [e([I[0], a, b]), 'un'], [e(D), 'aucun'], [e(I.slice(0, 2)), 'nombre'], [{ figure: '' }, 'vide']];
  }
};
