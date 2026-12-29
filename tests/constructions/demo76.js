/*
 * tests/constructions/demo76.js — réponses fausses de la démonstration
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
'use strict';
module.exports = {
  cas: (q, juste) => (q.genre === 'plusieurs' ? ['4', '4 6', '2 4 8'] : q.genre === 'demi-plan' ? ['1', '2'] : ['1', '2', '3', '4']).filter(id => id !== juste.regions).map(id => [{ regions: id }, 'faux'])
    .concat(q.genre === 'demi-plan' ? [[{ regions: '1 2' }, 'faux']] : [], [[{ regions: '' }, 'vide']])
};
