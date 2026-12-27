/*
 * tests/constructions/6N3s2ex1.js — additions mal posées
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
'use strict';
module.exports = {
  cas: (q, juste) => {
    const lignes = Object.keys(juste), avec = o => Object.assign({}, juste, o), id = l => juste[l].split(':')[0];
    const cas = [[avec({ haut: id('haut') + ':5' }), 'aligne'], [avec({ bas: id('bas') + ':3' }), 'aligne'], [avec({ bas: '' }), 'incomplet'],
      [avec({ haut: juste.bas, bas: juste.haut }), 'juste']];
    if (lignes.length === 3) cas.push([avec({ milieu: id('milieu') + ':5' }), 'aligne'], [avec({ milieu: '' }), 'incomplet']);
    return cas;
  }
};
