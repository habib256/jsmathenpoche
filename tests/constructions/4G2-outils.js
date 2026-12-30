/*
 * tests/constructions/4G2-outils.js — fabrique de réponses
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
'use strict';
const point = (p, nom) => ({ type: 'point', p, nom });
const vers = (p, dx, dy) => [p[0] + dx, p[1] + dy];
// Réponse d'une question à champs ou à point mobile.
const reponse = (plan, q, { exo }) => {
  if (!q.genre || q.genre === 'plan') return Object.assign({}, plan, { texte: {} });
  return { gestes: plan.gestes, objets: [], etat: q.genre === 'mobile' ? exo.mobile(q).but : undefined, texte: plan.gestes ? exo.solution(q) : {} };
};
module.exports = { point, vers, reponse };
