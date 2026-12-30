/*
 * tests/constructions/4G6s3ex3.js — points remarquables : autre point, point à l’œil, nom absent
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
    const p = ['O', 'G', 'H', 'I', 'H'][q.numero - 1], T = MEP.tep4G6s3, g = MEP.figureDe(exo.depart(q), juste.figure);
    const autre = q.numero === 2 ? 'orthocentre' : 'gravite', sansNom = T.construire(['circonscrit', 'gravite', 'orthocentre', 'inscrit', 'orthocentre'][q.numero - 1], 'P');
    return [[c(T.construire(autre, p)), 'faux'], [c({ [p]: T.oeil(g, p) }), 'deforme'], [c(sansNom), 'absent'], [c({}), 'vide']];
  }
};
