/*
 * tests/constructions/4G5s2ex3.js — rayon du cône à régler, relevés : cas de test
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
'use strict';
module.exports = {
  cas: (q, juste) => {
    const f = x => Object.assign({}, juste, x);
    if (q.rang === 3) {
      const l = juste.releves.split(' ; '), n = k => l.slice(0, k).join(' ; ');
      return [[f({ releves: '' }), 'vide'], [f({ releves: n(4) }), 'incomplet'], [f({ prop: '' }), 'choix'], [f({ prop: 'non' }), 'quotient'], [f({ prop: 'non', releves: l.slice().reverse().join(' ; ') }), 'quotient']];
    }
    return [[{ r: '' }, 'vide'], [{ r: '2.1' }, 'petit'], [{ r: String((Number(juste.r) * 10 + 1) / 10) }, 'grand']];
  }
};
