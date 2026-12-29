/*
 * tests/constructions/5N3s2ex5.js — points mal placés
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
    // Une graduation à côté, une grande graduation à côté, le même écart compté à l'envers.
    const rangs = [rang < 28 ? rang + 1 : rang - 1, rang < 18 ? rang + 10 : rang - 10, 28 - rang === rang ? 0 : 28 - rang];
    return rangs.map(n => [r(n), 'faux']).concat([[r(''), 'vide']]);
  }
};
