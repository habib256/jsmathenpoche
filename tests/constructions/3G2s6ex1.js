/*
 * tests/constructions/3G2s6ex1 — cas de test
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
'use strict';
module.exports = {
  cas: (q, juste, { MEP, exo }) => {
    if (q.att) return [];
    const d = exo.description(q), c = Math.cos(q.a * Math.PI / 180), n = x => Math.round(600 * x) / 600, e = p => ({ figure: MEP.ecrireFigure(d, p) });
    return [[e({ A: 5 / 6, B: n(5 / 6 / c) }), 'droit'], [e({ A: 5 / 6, B: .5 }), 'angle'], [e({ A: .6, B: n(.6 * c) }), 'oa'], [{ figure: '' }, 'bouge'],
      [e({ A: 5 / 6, B: n(5 / 6 * c) + 1 / 600 }), 'juste']];
  }
};
