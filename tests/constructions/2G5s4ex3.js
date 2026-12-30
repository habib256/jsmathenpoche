/*
 * tests/constructions/2G5s4ex3.js — mauvaises figures du pavage touchées
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
'use strict';
module.exports = {
  cas: (q, juste, { exo }) => {
    const c = exo.TUILES.map((f, i) => i).filter(i => i !== q.image && i !== q.depart && exo.TUILES[i].genre === q.forme);
    return [c[0], c[Math.floor(c.length / 2)], c[c.length - 1]].map(i => [{ zones: 't' + i }, 'faux']);
  }
};
