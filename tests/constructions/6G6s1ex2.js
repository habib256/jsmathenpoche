/*
 * tests/constructions/6G6s1ex2.js — cas de test : tracer l’axe
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
'use strict';
module.exports = {
  cas: (q, juste, { MEP }) => {
    const [a, b] = q.axes[0], autres = [[[7, 0], [7, 8]], [[0, 4], [14, 4]], [[0, 0], [8, 8]], [[14, 0], [6, 8]]].map(d => MEP.ecrireDroites([d])).filter(d => d !== juste.axe);
    const x = a[0] === b[0] ? 1 : 0, voisine = MEP.ecrireDroites([[[a[0] + x, a[1] + 1 - x], [b[0] + x, b[1] + 1 - x]]]); // un carreau plus loin
    return [[{ axe: voisine }, 'faux']].concat(autres.map(d => [{ axe: d }, 'faux']), [[{ axe: '' }, 'vide']]);
  }
};
