/*
 * tests/constructions/demo7.js — diagrammes faux de la démonstration
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
'use strict';
module.exports = {
  cas: (q, juste) => q.genre === 'barres'
    ? [[Object.assign({}, juste, { velo: String(q.valeurs[0] - 1) }), 'une'], [Object.assign({}, juste, { velo: juste.pied, pied: juste.velo }), 'faux'], [Object.assign({}, juste, { bus: '' }), 'incomplet']]
    : [[{ velo: '35', pied: String(q.parts[1] + 5), bus: juste.bus }, 'faux'], [{ velo: '50', pied: '25', bus: '25' }, 'faux']]
};
