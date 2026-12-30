/*
 * tests/constructions/3G4s2ex1.js — constructions fausses, justes à l’œil ou incomplètes
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
'use strict';
module.exports = {
  cas: (q, juste, { MEP, exo }) => {
    if (q.numero > 1) return exo.exemples(q);
    const f = o => ({ figure: MEP.ecrireConstruction(o), a: '90°', b: '180°' }), bon = { C: ['sur', 'c', 250] };
    return exo.exemples(q).concat([[f({ C: ['point', 400, 120] }), 'cercle'], [f({ D: ['sur', 'c', 250] }), 'absent'], [f({ C: ['point', 360, 210 - Math.sqrt(150 * 150 + 30 * 30)] }), 'deforme'], [Object.assign(f(bon), { a: '' }), 'incomplet'], [f({ C: ['sur', 'c', 100] }), 'juste']]);
  }
};
