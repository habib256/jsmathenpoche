/*
 * tests/constructions/4N6s1ex8.js — tracer la droite d’une situation de proportionnalité
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
'use strict';
module.exports = {
  cas: (q, juste, { MEP }) => {
    const p = [q.i, q.j], o = [0, 0], autre = q.j < 8 ? [q.i, q.j + 1] : [q.i, q.j - 1], d = (a, b) => ({ figure: MEP.ecrireDroite(a, b) });
    return [[d(o, autre), 'point'], [d(p, [0, q.j]), 'origine'], [d(p, [q.i, 0]), 'origine'], [d([0, 1], [10, 1 + (q.j === 1 ? 1 : 0)]), 'faux'], [{ figure: '' }, 'vide']];
  }
};
