/*
 * tests/constructions/6G8s5ex5.js — tangram : pièces mal placées, autres dispositions justes
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
'use strict';
module.exports = {
  cas: (q, juste) => {
    const avec = o => Object.assign({}, juste, o);
    return [[avec({ p1: '0.5;0.5;0;0' }), 'dehors'], [avec({ g1: juste.g2 }), 'dessus'], [avec({ carre: '' }), 'incomplet'],
      [avec({ g1: juste.g2, g2: juste.g1 }), 'juste'], [avec({ p1: juste.p2, p2: juste.p1 }), 'juste']];
  }
};
