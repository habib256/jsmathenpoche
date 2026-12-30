/*
 * tests/constructions/2G5s4ex6.js — figure mal placée ou mal orientée
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
'use strict';
module.exports = {
  cas: (q, juste) => {
    const p = juste.fig2.split(';').map(Number), v = (x, y, t, m) => ({ fig2: [x, y, (t + 8) % 8, m].join(';') });
    return [[v(p[0] + (p[0] > 7 ? -1 : 1), p[1], p[2], p[3]), 'place'], [v(p[0], p[1], p[2] + 2, p[3]), 'sens'], [v(p[0], p[1], p[2], 1 - p[3]), 'sens'], [{ fig2: '' }, 'vide']];
  }
};
