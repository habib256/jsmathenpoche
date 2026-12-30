/*
 * tests/constructions/4G3s1.js — cas de test : bissectrices
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
'use strict';
const commun = require('./4G3-cas.js');
module.exports = {
  reponse: commun.reponse,
  cas: (q, juste, outils) => {
    const { geo, avec } = outils, l = commun.cas(q, juste, outils);
    if (q.genre === 'angle') l.push([avec(juste, {}, [{ type: 'droite', a: q.s, b: geo.polaire(q.s, 100, q.cap + 90) }]), 'autre'], [avec(juste, {}, [{ type: 'droite', a: geo.polaire(q.s, 20, q.cap + 90), b: geo.polaire(q.s, 150, q.cap + 60) }]), 'sommet']);
    return l;
  }
};
