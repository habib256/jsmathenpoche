/*
 * tests/constructions/5N2s4ex1.js — coloriages justes et faux
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
'use strict';
module.exports = {
  cas: (q, juste, { exo, MEP }) => {
    const [c, l] = exo.taille(q), n = exo.nombre(q), bande = [], dehors = [];
    for (let y = 0; y < l; y++) for (let x = c - 1; x >= 0; x--) (q.grille && y >= q.g ? dehors : bande).push([x, y]);
    const colorier = cases => ({ parts: MEP.ecrireCases(cases) }), r = [[colorier(bande.slice(-n)), 'juste'], [colorier(bande.slice(0, n + 1)), 'faux'], [colorier(bande.slice(0, n - 1)), 'faux'], [{ parts: '' }, 'vide']];
    if (q.grille) r.push([colorier(bande.slice(0, n - 1).concat([dehors[0]])), 'dehors'], [colorier(dehors.slice(0, n)), 'dehors']);
    return r;
  }
};
