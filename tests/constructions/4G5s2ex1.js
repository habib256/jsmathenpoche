/*
 * tests/constructions/4G5s2ex1.js — répondre oui ou non sur une figure à mesurer : cas de test
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
'use strict';
module.exports = {
  // Rien de fait : aucun choix. Sinon la correction animée, complétée par le bon choix.
  reponse: (plan, q) => ({ choix: plan.gestes ? q.dessin ? 'non' : 'oui' : '', plan }),
  cas: (q, juste, { avec }) => [[{ choix: '', plan: juste.plan }, 'vide'], [{ choix: juste.choix, plan: avec(juste.plan, { compas: { x: 101, y: 87 } }) }, 'juste'], [{ choix: q.dessin ? 'oui' : 'non', plan: juste.plan }, q.dessin ? 'oui' : 'non']]
};
