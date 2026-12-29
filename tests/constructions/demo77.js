/*
 * tests/constructions/demo77.js — réponses fausses de la démonstration
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
'use strict';
module.exports = {
  cas: (q, juste, { MEP }) => {
    const v = p => ({ vecteur: MEP.pointRepere(q.o) + ' ' + MEP.pointRepere([q.o[0] + p[0], q.o[1] + p[1]]) }), [x, y] = q.v;
    return [[v([-x, -y]), 'sens'], [v([y, x]), 'inverse'], [v([5, 3]), 'faux'], [v([0, 0]), 'nul'], [{ vecteur: '' }, 'vide']].concat(y ? [[v([x, -y]), 'signe']] : [], q.impose ? [] : [[{ vecteur: '-1;-2 ' + (x - 1) + ';' + (y - 2) }, 'juste']]);
  }
};
