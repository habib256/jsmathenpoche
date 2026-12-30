/*
 * tests/constructions/3N7s1ex2.js — mauvaises réponses et relevés incomplets
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
'use strict';
module.exports = {
  cas: (q, juste) => {
    const l = juste.releves.split(' ; '), avec = (n, p) => Object.assign({}, juste, { releves: l.slice(0, n).join(' ; ') }, p);
    const non = { affine: juste.affine === 'oui' ? 'non' : 'oui' };
    return [[avec(4, non), 'faux'], [Object.assign({}, juste, non, { releves: l.slice().reverse().join(' ; ') }), 'faux'], [avec(3), 'incomplet'], [avec(0), 'vide'], [avec(4, { affine: '' }), 'choix']];
  }
};
