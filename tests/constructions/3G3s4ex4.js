/*
 * tests/constructions/3G3s4ex4.js — réponses fausses de l’exercice 3G3s4ex4
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
'use strict';
module.exports = {
  cas: (q, juste) => [].concat.apply([], ['point', 'cercle', 'grand'].filter(s => s !== juste.s).map(s => ['1', juste.h].map(h => [{ s: s, h: h }, q.cas === 'zero' && s === 'cercle' ? 'precis' : 'faux'])))
    .concat([[{ s: '', h: '1' }, 'vide'], [{ s: juste.s, h: '4' }, 'juste']])
};
