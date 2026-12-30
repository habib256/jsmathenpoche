/*
 * tests/constructions/2G5s3ex1.js — images mal placées
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
'use strict';
module.exports = {
  cas: (q, juste) => {
    const avec = o => Object.assign({}, juste, o), l = Number(juste.l), autre = String(Math.round((l > 5 ? l - 1.2 : l + 1.2) * 10) / 10);
    return [[avec({ a: String(Number(juste.a) + 1) }), 'angle'], [avec({ l: autre }), 'distance'], [avec({ a: String(q.depart), l: autre }), 'faux']]
      .concat([[avec({ l: String(Math.round(l * 10 + 1) / 10) }), q.compas ? 'juste' : 'distance']])
      .concat(q.angle < 74 ? [[avec({ a: String(-Number(juste.a)) }), 'sens']] : []); // au-delà, trop d'appuis pour le test au doigt
  }
};
