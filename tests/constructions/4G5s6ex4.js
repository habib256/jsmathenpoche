/*
 * tests/constructions/4G5s6ex4.js — relevés manquants et conclusions fausses
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
'use strict';
module.exports = {
  cas: function (q, juste, outils) {
    const k = outils.exo.CAS[q.cas], autres = outils.MEP.releverFigure(outils.exo.reglage(q), [2.1, 2.7, 3.2, 3.9, 4.4].map(function (n) { const v = {}; v[k.regle] = n; return v; }));
    const l = juste.releves.split(' ; '), avec = function (o) { return Object.assign({}, juste, o); };
    return [[avec({ prop: juste.prop === 'oui' ? 'non' : 'oui' }), 'faux'], [avec({ prop: juste.prop === 'oui' ? 'non' : 'oui', releves: autres }), 'faux'], [avec({ releves: l.slice(0, 4).join(' ; ') }), 'releves'], [avec({ releves: '' }), 'releves'], [avec({ prop: '' }), 'choix']];
  }
};
