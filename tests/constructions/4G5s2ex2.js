/*
 * tests/constructions/4G5s2ex2.js — points du patron à placer : cas de test
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
'use strict';
module.exports = {
  cas: (q, juste, { MEP, exo }) => {
    const f = exo.feuille(q), t = exo.patron(q).trous, n = t.length, N = ['M', 'N', 'P'], e = p => ({ figure: MEP.ecrireFigure(f, p) }), tous = (dx, dy) => { const p = {}; t.forEach((x, i) => { p[N[i]] = [x.x[0] + dx, x.x[1] + dy]; }); return p; };
    const l = [[{ figure: '' }, 'vide'], [e(tous(8, 0)), 'faux'], [e(tous(0, -8)), 'faux'], [e(tous(5, -5)), 'juste']];
    if (n > 1) l.push([e({ M: t[0].x }), 'tous'], [e(Object.assign(tous(0, 0), { M: [t[0].x[0], t[0].x[1] + 12] })), 'un']);
    return l;
  }
};
