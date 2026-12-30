/*
 * tests/constructions/4G5s7ex2.js — cocottes mal placées ou mal tournées
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
'use strict';
module.exports = {
  cas: function (q, juste) {
    const p = juste.cocotte.split(';').map(Number), l = [[{ cocotte: [p[0] + (p[0] > 10 ? -1 : 1), p[1], p[2], p[3]].join(';') }, 'place'], [{ cocotte: [p[0], p[1] + (p[1] > 4 ? -1 : 1), p[2], p[3]].join(';') }, 'place']];
    return q.genre === 3 ? l : l.concat([[{ cocotte: [p[0], p[1], (p[2] + 4) % 8, 0].join(';') }, 'sens'], [{ cocotte: [p[0], p[1], p[2], 1].join(';') }, 'sens']]);
  }
};
