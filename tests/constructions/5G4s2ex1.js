/*
 * tests/constructions/5G4s2ex1.js — hauteurs tracées, triangle déplacé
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
    if (q.numero === 3) { const e = p => ({ figure: MEP.ecrireFigure(exo.defini.exercice.dessin(q), { P: p }) }), k = 1 / (q.l + 50); return [[e(q.l * k * .5), 'faux'], [e((q.l + 12) * k), 'faux'], [e((q.l - 3) * k), 'juste'], [{ figure: '' }, 'vide']]; }
    const d = exo.defini.exercice.demande(q), t = (a, b) => ({ type: 'droite', a, b, bord: null }), v = [0, 60], plus = (p, u) => [p[0] + u[0], p[1] + u[1]];
    return [[avec(correction, {}, [t(plus(d.s, [1, 0]), plus(d.s, [1, 60]))]), 'juste'], [avec(correction, {}, [t(plus(d.s, [25, 0]), plus(d.s, [25, 60]))]), 'sommet'],
      [avec(correction, {}, [t(d.s, geo.polaire(d.s, 100, 84))]), 'perpendiculaire'], [avec(correction, {}, [t(d.s, d.p), t(d.a, d.p)]), 'plusieurs'], [avec(correction, {}, []), 'vide']];
  }
};
