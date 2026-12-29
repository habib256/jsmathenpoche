/*
 * tests/constructions/5G1s1ex1.js — cas de test : deux pliages, un demi-tour
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
'use strict';
module.exports = {
  cas: (q, juste, { MEP }) => {
    if (q.n === 3) return [[{ calque: '90' }, 'faux'], [{ calque: '-45' }, 'faux'], [{ calque: '0' }, 'faux'], [{ calque: '' }, 'vide']];
    const s = MEP.lireSegments(juste.figure), ecrire = l => ({ figure: MEP.ecrireSegments(l) }), cotes = t => [[t[0], t[1]], [t[1], t[2]], [t[2], t[0]]];
    const autre = juste.figure.includes(MEP.ecrireSegments([[[0, 8], [1, 9]]])) ? [[0, 9], [1, 8]] : [[0, 8], [1, 9]];
    const l = [[{ figure: '' }, 'vide'], [ecrire(s.slice(1)), 'incomplet'], [ecrire(s.concat([autre])), 'trop'], [ecrire(s.slice(1).concat([autre])), 'faux'], [ecrire(s.map(t => [t[1], t[0]]).reverse()), 'juste'], [ecrire(cotes(q.t)), 'faux']];
    if (q.n === 5) l.push([ecrire(cotes(q.t.map(p => [2 * q.O[0] - p[0], p[1]]))), 'faux']); // un seul pliage
    return l;
  }
};
