/*
 * tests/constructions/demo5.js — réponses fausses de la démonstration
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
'use strict';
// Seules les questions 9 (nombres à aligner) et 10 (virgule à placer) se répondent au doigt.
module.exports = {
  cas: q => q.nombres
    ? [[{ haut: 'a:2', bas: 'b:4' }, 'aligne'], [{ haut: 'b:4', bas: 'a:3' }, 'aligne'], [{ haut: 'b:4', bas: 'a:4' }, 'juste'], [{ haut: 'a:3', bas: '' }, 'incomplet']]
    : [[String(q.apres - 1), 'virgule'], [String(q.apres + 1 < q.chiffres.length ? q.apres + 1 : 0), 'virgule']]
};
