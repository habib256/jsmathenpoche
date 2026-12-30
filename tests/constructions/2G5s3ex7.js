/*
 * tests/constructions/2G5s3ex7.js — mauvais côté ou mauvais angle touché
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
'use strict';
module.exports = { cas: (q, juste) => ['z1', 'z2', 'z3', 'z4'].filter(z => z !== juste.zones).map(z => [{ zones: z }, 'faux']) };
