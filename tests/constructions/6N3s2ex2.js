/*
 * tests/constructions/6N3s2ex2.js — soustractions mal posées
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
'use strict';
module.exports = {
  cas: q => [[{ haut: q.petit + ':4', bas: q.grand + ':4' }, 'ordre'], [{ haut: q.grand + ':3', bas: q.petit + ':4' }, 'aligne'],
    [{ haut: q.petit + ':4', bas: q.grand + ':3' }, 'deux'], [{ haut: q.grand + ':4', bas: '' }, 'incomplet']]
};
