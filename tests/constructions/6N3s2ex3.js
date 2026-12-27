/*
 * tests/constructions/6N3s2ex3.js — virgules mal placées
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
'use strict';
module.exports = {
  cas: q => [0, 1, 2, 3].filter(n => n !== q.da + q.db && n < q.chiffres.length).map(n => [String(n), 'virgule'])
};
