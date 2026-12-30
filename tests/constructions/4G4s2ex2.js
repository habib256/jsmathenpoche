/*
 * tests/constructions/4G4s2ex2.js — points déplacés
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
'use strict';
module.exports = {
  cas: (q, juste, { MEP, exo }) => {
    const d = exo.figureDe(q), e = p => ({ figure: MEP.ecrireFigure(d, p) }), angle = c => 360 - Math.acos(c) * 180 / Math.PI;
    if (q.numero === 1) return [[e({ S: .5, T: .505 }), 'juste'], [e({ S: .5, T: .53 }), 'faux'], [e({ S: .8 }), 'faux'], [{ figure: '' }, 'vide']];
    if (q.numero === 5) return [[e({ D: angle(q.d / 100) }), 'bouger'], [e({ D: angle(q.d / 100), N: .4, T: .66 }), 'bouger'], [e({ N: .4, T: .66, C: .93 }), 'valeur'], [e({ D: angle(q.d / 100 + .02), N: .4, T: .66, C: .93 }), 'valeur'], [{ figure: '' }, 'bouger']];
    return [];
  }
};
