/*
 * tests/constructions/5N3s3ex3.js — zones fausses
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
'use strict';
module.exports = {
  cas: (q, juste) => ['1', '2', '3', '4'].filter(z => z !== juste.regions).map(z => [{ regions: z }, 'faux']).concat([[{ regions: '' }, 'vide']])
};
