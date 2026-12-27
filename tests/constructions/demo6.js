/*
 * tests/constructions/demo6.js — points mal placés de la démonstration
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
'use strict';
module.exports = {
  cas: (q, juste) => Object.keys(juste).length === 1
    ? [[{ A: String(q.a - 1) }, 'voisine'], [{ A: String((q.a + 5) % 28) }, 'faux'], [{ A: '' }, 'vide']]
    : [[{ A: juste.B, B: juste.A }, 'faux'], [{ A: String(q.a + 1), B: juste.B }, 'voisine'], [{ A: juste.A, B: '' }, 'incomplet']]
};
