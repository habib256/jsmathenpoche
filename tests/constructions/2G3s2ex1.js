/*
 * 2G3s2ex1.js — réponses au doigt de « Découverte, définition »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
'use strict';
module.exports = {
  cas: (q, juste, { exo, MEP }) => {
    const d = [].concat(exo.saisie(q))[0], e = p => ({ figure: MEP.ecrireFigure(d, p) }), g = MEP.figureDe(d, juste.figure);
    if (q.numero === 2) { const k = g.point('K'); return [[e({ K: [k[0] + 90, k[1]] }), 'faux'], [e({ K: [k[0], k[1] - 75] }), 'faux'], [e({ K: [k[0] + 45, k[1] - 120] }), 'faux'], [e({ K: [k[0] + 2, k[1] + 2] }), 'juste']]; }
    return [[e({ M: .5 }), 'faux'], [e({ M: .75 }), 'faux'], [e({ M: .02 }), 'faux']];
  }
};
