/*
 * 2G3s3ex9.js — cocottes à placer
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
'use strict';
module.exports = {
  cas: (q, juste) => {
    const p = juste.cocotte.split(';').map(Number), mis = (dx, dy, tour, miroir) => ({ cocotte: [p[0] + dx, p[1] + dy, tour, miroir].join(';') });
    return [[mis(p[0] > 11 ? -1 : 1, 0, p[2], 0), 'place'], [mis(0, p[1] > 4 ? -1 : 1, p[2], 0), 'place'], [mis(0, 0, 4 - p[2], 0), 'tournee'], [mis(0, 0, p[2], 1), 'tournee']];
  }
};
