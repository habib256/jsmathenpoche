/*
 * tests/constructions/5N3s3ex6.js — points mal placés
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
'use strict';
const place = u => ({
  cas: (q, juste, { MEP }) => {
    const p = (x, y) => ({ [q.nom]: MEP.pointRepere([u * x, u * y].map(n => String(Math.round(n * 10) / 10))) }), l = [[{ [q.nom]: '' }, 'vide']];
    [[q.x + 1, q.y], [q.x, q.y > 0 ? q.y - 1 : q.y + 1], [-q.x, q.y], [q.y, q.x]].forEach(([x, y]) => {
      if (x < -10 || x > 9 || y < -7 || y > 5 || x === q.x && y === q.y) return;
      l.push([p(x, y), x === q.y && y === q.x ? 'inverse' : 'faux']);
    });
    return l;
  }
});
module.exports = place(1);
module.exports.place = place;
