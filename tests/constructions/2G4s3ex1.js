/*
 * tests/constructions/2G4s3ex1.js — point mal placé, relevés manquants
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
'use strict';
module.exports = {
  cas: (q, juste) => {
    if (q.numero === 1) {
      const p = juste.M.split(';').map(Number), change = (dx, dy) => Object.assign({}, juste, { M: (p[0] + dx) + ';' + (p[1] + dy) });
      return [[change(1, 0), 'place'], [change(0, -1), 'place'], [Object.assign({}, juste, { x: '9' }), 'faux'], [Object.assign({}, juste, { M: '' }), 'incomplet']];
    }
    if (q.numero === 3) {
      const l = juste.releves.split(' ; '), avec = (n, p) => Object.assign({}, juste, { releves: l.slice(0, n).join(' ; ') }, p);
      return [[avec(3, { c: 'non' }), 'faux'], [Object.assign({}, juste, { releves: l.concat('6|6|1|1').join(' ; '), c: 'non' }), 'faux'], [avec(2), 'releves'], [avec(3, { c: '' }), 'incomplet'], [avec(0, { c: '' }), 'vide']];
    }
    return [];
  }
};
