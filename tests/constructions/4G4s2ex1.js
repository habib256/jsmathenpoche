/*
 * tests/constructions/4G4s2ex1.js — points déplacés
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
'use strict';
module.exports = {
  cas: (q, juste, { MEP, exo }) => {
    const d = exo.figureDe(q), e = p => ({ figure: MEP.ecrireFigure(d, p) });
    if (q.numero === 1) return [[e({ B: .2 }), 'angle'], [e({ B: .95 }), 'angle'], [{ figure: '' }, 'placer']];
    if (q.numero === 3) return [[e({ E: .3 }), 'angle'], [e({ E: .7 }), 'angle'], [{ figure: '' }, 'placer']];
    if (q.numero === 5) { const f = (p, fin) => Object.assign(e(p), { fin }); return [[f({ A: [230, 170], D: .4 }, 'longueurs'), 'rapport'], [f({ A: [200, 180], D: .6 }, 'longueurs'), 'rapport'], [f({ A: [230, 170], D: .4 }, ''), 'choisir'], [f({ A: [230, 170] }, 'angle'), 'autreD'], [f({ D: .4 }, 'angle'), 'autreA'], [{ figure: '', fin: 'angle' }, 'bouger']]; }
    return [];
  }
};
