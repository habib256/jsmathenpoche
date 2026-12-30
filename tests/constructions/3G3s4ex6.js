/*
 * tests/constructions/3G3s4ex6.js — réponses fausses de l’exercice 3G3s4ex6
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
'use strict';
module.exports = {
  cas: (q, juste) => {
    const f = d => ({ sh: String((Math.round(Number(juste.sh) * 10) + d) / 10) });
    return [[{ sh: '' }, 'vide'], [f(3), 'proche'], [f(-1), 'proche'], [f(4), 'faux'], [f(-4), 'faux'], [f(7), 'faux']];
  }
};
