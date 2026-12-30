/*
 * tests/constructions/3G4s1ex2.js — constructions fausses, justes à l’œil ou incomplètes
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
'use strict';
module.exports = {
  cas: (q, juste, { MEP, exo }) => {
    if (q.numero < 4) return exo.exemples(q);
    const c = o => ({ figure: MEP.ecrireConstruction(o) }), base = { I: ['milieu', 'A', 'B'], c1: ['cercle', 'I', 'A'] }, P = MEP.figureDe(exo.depart(q), juste.figure).point('C') || [300, 200];
    const l = [[c(Object.assign({}, base, { d1: ['perpendiculaire', 'AB', 'A'], c2: ['cercle', 'A', 'B'], C: ['intersection', 'd1', 'c2', 1] })), 'droit'], [c(base), 'absent'], [c({ C: ['point', Math.round(P[0]) + 40, Math.round(P[1]) + 40] }), 'droit']];
    l.push([c({ C: ['point', P[0], P[1]] }), 'deforme']);
    if (q.numero === 4) l.push([c(Object.assign({}, base, { C: ['sur', 'c1', 270] })), 'longueur'], [c({ I: base.I, c1: base.c1, c2: ['cercle', 'A', 'E', 'F'], C: ['intersection', 'c1', 'c2', 2] }), 'juste']);
    else l.push([c({ c1: ['cercle', 'A', 'B'], C: ['sur', 'c1', 20] }), 'droit'], [c(Object.assign({}, base, { C: ['sur', 'c1', 100] })), 'juste']);
    return l;
  }
};
