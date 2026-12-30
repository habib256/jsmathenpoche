/*
 * tests/constructions/3G1s5ex4.js — cas de test
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
'use strict';
module.exports = {
  cas: (q, juste, { MEP, exo }) => {
    const f = exo.fig(q);
    if (q.numero === 1) return [[{ figure: juste.figure, r: '2' }, 'faux'], [{ figure: juste.figure, r: '0' }, 'faux'], [{ figure: '', r: '1' }, 'vide'], [{ figure: juste.figure, r: '' }, 'incomplet'],
      [{ figure: MEP.ecrireFigure(f, { B: [q.P.B[0] + 24, q.P.B[1]] }), r: '1' }, 'deplacer'], [{ figure: MEP.ecrireFigure(f, { A: [q.P.A[0] + 30, q.P.A[1]], C: [q.P.C[0], q.P.C[1] + 12] }), r: '' }, 'deplacer'],
      [{ figure: MEP.ecrireFigure(f, { A: [q.P.A[0] + 30, q.P.A[1]], B: [q.P.B[0], q.P.B[1] - 12], C: [q.P.C[0] + 12, q.P.C[1]] }), r: '1' }, 'juste']];
    const c = o => ({ figure: MEP.ecrireConstruction(o) }), g = MEP.figureDe(f, juste.figure), ici = n => ['point', Math.round(g.point(n)[0] * 10) / 10, Math.round(g.point(n)[1] * 10) / 10];
    const tout = (a, b, d) => ({ d1: ['perpendiculaire', 'd', 'A'], d2: ['perpendiculaire', 'd', 'B'], d3: ['perpendiculaire', 'd', 'C'], [a]: ['intersection', 'd', 'd1'], [b]: ['intersection', 'd', 'd2'], [d]: ['intersection', 'd', 'd3'] });
    return [[c(tout("B'", "A'", "C'")), 'echange'], [c({ "A'": ici("A'"), "B'": ici("B'"), "C'": ici("C'") }), 'deforme'], [c({ d1: ['perpendiculaire', 'd', 'A'], "A'": ['intersection', 'd', 'd1'] }), 'absent'],
      [c({ "A'": ['point', 200, 300], "B'": ici("B'"), "C'": ici("C'") }), 'construction']];
  }
};
