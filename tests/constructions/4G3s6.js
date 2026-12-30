/*
 * tests/constructions/4G3s6.js — cas de test : cercles exinscrits
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
'use strict';
const tout = require('./4G3-cas.js').tout();
module.exports = {
  reponse: tout.reponse,
  cas: (q, juste, outils) => {
    const l = tout.cas(q, juste, outils), { MEP, avec } = outils, c = k => avec(juste, {}, [{ type: 'arc', centre: k.c, rayon: k.r, depart: 0, balayage: 360 }]);
    if (q.genre === 'autre') l.push([c(MEP.q3.inscrit(q.P)), 'inscrit']);
    if (q.second) l.push([c(MEP.q3.exinscrit(q.P, 'A')), 'meme']);
    return l;
  }
};
