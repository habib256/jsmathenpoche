/*
 * tests/constructions/6N4s1ex7.js — points mal placés
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
'use strict';
module.exports = {
  cas: (q, juste) => {
    const rang = Number(juste[q.nom]), r = n => ({ [q.nom]: String(n) });
    // Une graduation à côté, d'un côté ou de l'autre ; une unité à côté.
    const l = [[r(rang < q.nombre ? rang + 1 : rang - 2), 'faux'], [r(rang > 0 ? rang - 1 : rang + 2), 'faux'], [r(''), 'vide']];
    if (rang + q.den <= q.nombre) l.push([r(rang + q.den), 'faux']);
    return l;
  }
};
