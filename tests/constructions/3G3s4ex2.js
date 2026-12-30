/*
 * tests/constructions/3G3s4ex2.js — réponses fausses de l’exercice 3G3s4ex2
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
'use strict';
module.exports = {
  cas: (q, juste, { exo }) => {
    const l = juste.solide.split(' '), r = t => ({ solide: t.join(' ') });
    return [[{ solide: '' }, 'vide'], [r([l[0], l[2], l[1], l[3]]), 'croise'], [r([l[1], l[0], l[2], l[3]]), 'croise'], [r(l.slice(0, 2)), 'incomplet'], [r(l.slice().reverse()), 'juste']].concat(exo.exemples(q));
  }
};
