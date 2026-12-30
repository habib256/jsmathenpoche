/*
 * tests/constructions/4G6s5ex2.js — symétrique : autre centre, nom absent, point à l’œil
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
'use strict';
module.exports = {
  cas: (q, juste, { MEP, exo }) => {
    const c = o => ({ figure: MEP.ecrireConstruction(o) });
    if (q.numero > 1) return MEP.trous4G6.exemples(exo.fiche(q)).slice(0, 3);
    const l = q.l, s = l[5], w = MEP.figureDe(exo.depart(q), juste.figure).point(s);
    return [[c({ [s]: ['symetrique', l[0], l[1]] }), 'faux'], [c({ [s]: ['symetrique', l[3], l[4]] }), 'faux'], [c({ p1: ['symetrique', l[3], l[1]] }), 'absent'], [c({ [s]: ['point', w[0], w[1]] }), 'deforme']];
  }
};
