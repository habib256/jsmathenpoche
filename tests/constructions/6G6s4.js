/*
 * tests/constructions/6G6s4.js — cas de test : axes et figures sur papier pointé
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
'use strict';
module.exports = {
  cas: (q, juste, outils) => {
    const { MEP, exo } = outils;
    if (exo.id === '6G6s4ex4') return require('./6G6s1ex4.js').cas(q, juste, outils);
    const d = l => MEP.ecrireDroites(l), a = q.axes[0], pas = a[0][0] === a[1][0] ? [1, 0] : [0, 1], voisin = a.map(p => [p[0] + pas[0], p[1] + pas[1]]);
    const autre = [[[0, 0], [8, 8]], [[1, 0], [1, 8]], [[0, 1], [14, 1]], [[3, 0], [0, 3]], [[0, 2], [6, 8]]].filter(x => !q.axes.some(y => d([x]) === d([y])));
    if (exo.id === '6G6s4ex2') return [[{ axe: d([voisin]) }, 'faux'], [{ axe: '' }, 'vide']].concat(autre.map(x => [{ axe: d([x]) }, 'faux']).filter(c => c[0].axe !== d([voisin])));
    const l = [[{ axes: d(q.axes.concat([autre[0]])) }, 'trop'], [{ axes: d(q.axes.slice(1).concat([autre[1]])) }, 'faux'], [{ axes: d(q.axes.slice(1).concat([autre[2]])) }, 'faux'], [{ axes: '' }, 'vide']];
    if (q.axes.length > 1) l.push([{ axes: d(q.axes.slice(1)) }, 'manque']);
    return l;
  }
};
