/*
 * tests/constructions/6G7s1ex5.js — réponses fausses pour les pavés à compléter
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
'use strict';
module.exports = {
  cas: (q, juste) => {
    const v = juste.visibles.split(' '), c = juste.caches.split(' '), trier = l => l.slice().sort().join(' ');
    return [
      [{ visibles: '', caches: '' }, 'vide'],
      [{ visibles: juste.visibles, caches: trier(c.slice(1)) }, 'incomplet'],
      [{ visibles: trier(v.concat('0;0_1;0')), caches: juste.caches }, 'trop'],
      [{ visibles: juste.caches, caches: juste.visibles }, 'nature'],
      [{ visibles: trier(v.slice(1).concat('0;0_1;0')), caches: juste.caches }, 'erreurs'],
      [{ visibles: trier(v.slice(2).concat('0;0_1;0', '0;0_0;1')), caches: juste.caches }, 'erreurs']
    ];
  }
};
