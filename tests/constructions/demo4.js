/*
 * tests/constructions/demo4.js — cas de test : construction et réponse écrite
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
'use strict';
module.exports = {
  reponse: plan => ({ texte: '90', plan }), // la correction animée, complétée par la réponse écrite
  cas: (q, juste, { exo, geo, avec }) => {
    const A = exo.A(q), droite = (p, cap, bord) => ({ texte: '90', plan: avec(juste.plan, {}, [{ type: 'droite', a: p, b: geo.polaire(p, 100, cap), bord: bord === undefined ? 'equerre' : bord }]) });
    return [[droite(A, q.cap + 89), 'juste'], [droite(A, q.cap + 90, null), 'equerre'], [droite(A, q.cap + 84), 'droite'],
      [droite(geo.polaire(A, 8, q.cap), q.cap + 90), 'point'], [Object.assign({}, juste, { texte: '45' }), 'mesure'], [Object.assign({}, juste, { texte: '' }), 'incomplet']];
  }
};
