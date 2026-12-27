/*
 * tests/constructions/6N4s1ex5.js — coloriages justes et faux
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
'use strict';
module.exports = {
  cas: (q, juste, { exo, MEP }) => {
    const [c, l] = exo.grille(q), toutes = [];
    for (let i = c * l - 1; i >= 0; i--) toutes.push([i % c, Math.floor(i / c)]);
    const colorier = n => ({ parts: MEP.ecrireCases(toutes.slice(0, n)) }), code = n => n === q.num ? 'juste' : n === q.haut ? 'numerateur' : 'faux';
    return [q.num, q.num + 1, q.num - 1, q.haut, q.den].filter(n => n > 0).map(n => [colorier(n), code(n)]).concat([[{ parts: '' }, 'vide']]);
  }
};
