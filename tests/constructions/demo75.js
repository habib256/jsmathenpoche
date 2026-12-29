/*
 * tests/constructions/demo75.js — réponses fausses de la démonstration
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
'use strict';
module.exports = {
  cas: (q, juste) => q.fixe ? [[{ courbe: '-4;' + (q.y[0] - 1) + ' 0;' + q.y[1] + ' 4;' + q.y[2] }, 'faux'], [{ courbe: '-4;' + q.y[0] + ' 0;' + q.y[1] + ' 4;' + (q.y[2] + 1) }, 'faux'], [{ courbe: '' }, 'vide']] : [
    [{ courbe: '-6;-3 ' + q.z + ';0 ' + q.m + ';4 5;1' }, 'domaine'], [{ courbe: '-6;-3 ' + q.z + ';0 ' + (q.m + .5) + ';4 6;1' }, 'variations'], [{ courbe: '-6;-3 ' + (q.z - .5) + ';0 ' + q.m + ';4 6;1' }, 'signes'],
    [{ courbe: '-6;3 ' + q.z + ';0 ' + q.m + ';-4 6;-1' }, 'tableaux'], [{ courbe: '-6;-3 ' + q.z + ';0 ' + q.z + ';4 6;1' }, 'fonction'], [{ courbe: '' }, 'vide'], [{ courbe: '6;1 ' + q.m + ';2.5 ' + q.z + ';0 -6;-1' }, 'juste']
  ].concat(q.libre ? [[{ courbe: '-6;-3 ' + q.m + ';4 6;1' }, 'nombre']] : [])
};
