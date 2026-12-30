/*
 * tests/constructions/2G5s1ex3.js — cas de la demi-droite
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
'use strict';
module.exports = {
  cas: (q, juste, { avec, geo, exo }) => {
    const c = geo.cap(q.O, q.X), d = (a, o) => avec(juste, {}, [{ type: 'demi-droite', a: o || q.O, b: geo.polaire(o || q.O, 90, a) }]), b = exo.but(q);
    return [[d(b + 2.5), 'juste'], [d(b - 2.5), 'juste'], [d(b + 6), 'faux'], [d(c + q.sens * q.angle), 'sens'], [d(c - q.sens * (180 - q.angle)), 'ligne'], [d(b, geo.polaire(q.O, 12, 20)), 'origine'], [avec(juste, {}, []), 'vide']];
  }
};
