/*
 * tests/constructions/2N8s5ex3.js — cas de test : relevés de la première question
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
'use strict';
module.exports = {
  cas: (q, juste) => {
    const l = juste.releves.split(' ; '), avec = (n, prop) => Object.assign({}, juste, { releves: l.slice(0, n).join(' ; '), prop });
    return [[avec(4, 'a'), 'faux'], [avec(4, 'd'), 'faux'], [avec(4, juste.prop === 'ad' ? 'da' : 'ad'), 'faux'], [avec(3, juste.prop), 'releves'], [avec(4, ''), 'incomplet'], [avec(0, ''), 'vide'], [Object.assign({}, juste, { releves: l.slice().reverse().join(' ; ') }), 'juste']];
  }
};
