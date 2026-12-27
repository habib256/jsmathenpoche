/*
 * tests/constructions/demo13.js — points de la démonstration
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
'use strict';
module.exports = {
  cas: (q, juste, { exo, geo, avec }) => {
    const en = p => avec(juste, {}, [{ type: 'point', p, nom: 'N' }]), I = exo.image(q);
    return [[en(geo.polaire(I, 10, 30)), 'juste'], [en(geo.polaire(I, 15, geo.cap(q.M, I))), 'faux'], [en([q.M[0] + 6, q.M[1]]), 'cote'], [avec(juste, {}, []), 'vide']];
  }
};
