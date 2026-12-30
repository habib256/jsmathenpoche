/*
 * tests/constructions/2G5s4ex2.js — mauvaises figures touchées
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
'use strict';
module.exports = {
  cas: (q, juste) => {
    const n = l => l.sort((a, b) => a.slice(1) - b.slice(1)).join(' '), autres = q.figures.map((f, i) => 'f' + (i + 1)).slice(1).filter(f => q.bonnes.indexOf(f) < 0);
    if (q.seule) return autres.slice(0, 3).map(f => [{ zones: f }, 'faux']);
    return (q.bonnes.length > 1 ? [[{ zones: q.bonnes[1] }, 'manque']] : [[{ zones: autres[0] }, 'faux']]).concat([[{ zones: n(q.bonnes.concat(autres[1])) }, 'trop'], [{ zones: autres[1] }, 'faux']]);
  }
};
