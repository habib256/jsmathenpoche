/*
 * tests/constructions/3N5s4ex3.js — réponses fausses
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
'use strict';
module.exports = {
  cas: (q, juste, { MEP }) => {
    if (juste.regions) return (q.genre === 'systeme' ? ['1', '2', '3', '4'] : ['1', '2', '1 2']).filter(n => n !== juste.regions).map(n => [{ regions: n }, 'faux']).concat([[{ regions: '' }, 'vide']]);
    const y = q.x.map(x => q.m * x + q.p), change = (n, k, d) => Object.assign({}, juste, { [n]: MEP.pointRepere([q.x[k], (y[k] + d) / 10]) });
    // un écart vertical de 0,1 est toujours accepté ; un écart de 0,5 est refusé (la pente ne dépasse pas 2,7)
    return [[Object.assign({}, juste, { A: '' }), 'incomplet'], [change('A', 0, y[0] > 0 ? -1 : 1), 'juste'], [change('A', 0, y[0] > 0 ? -5 : 5), 'faux'], [change('B', 1, y[1] > 0 ? -5 : 5), 'faux'], [Object.assign({}, juste, { B: juste.A }), 'confondus']];
  }
};
