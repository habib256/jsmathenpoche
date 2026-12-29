/*
 * tests/constructions/5G4s2ex2.js — symétrique placé, triangle tourné
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
'use strict';
module.exports = {
  depart: () => ({ instruments: {} }),
  cas: (q, correction, { MEP, geo, avec, exo }) => {
    if (q.numero === 2) { const a = exo.defini.exercice.dessin(q).objets.P[2], e = d => ({ figure: MEP.ecrireFigure(exo.defini.exercice.dessin(q), { P: Math.round(a + d > 180 ? a + d - 360 : a + d) }) }); return [[e(90), 'faux'], [e(174), 'faux'], [e(182), 'juste'], [e(-180), 'juste'], [{ figure: '' }, 'vide']]; }
    const p = x => [{ type: 'point', p: x, nom: 'B’' }], c = geo.cap(q.B, q.I);
    return [[avec(correction, {}, p([q.S[0] + 3, q.S[1] - 2])), 'juste'], [avec(correction, {}, p(geo.polaire(q.S, -30, c))), 'distance'], [avec(correction, {}, p([q.S[0], q.C[1]])), 'aligne'], [avec(correction, {}, []), 'vide']];
  }
};
