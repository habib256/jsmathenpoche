/*
 * tests/constructions/6G1s3ex2.js — cas de test : appartenance, avec la règle aux questions 9 et 10
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
'use strict';
module.exports = {
  depart: q => q.numero > 8 ? { instruments: { regle: { visible: true, x: 215, y: 350, rotation: 0 } } } : {},
  reponse: (plan, q, { exo }) => ({ texte: plan.gestes ? exo.solution(q) : '', plan }),
  cas: (q, juste, { exo, avec }) => {
    const bon = exo.solution(q), r = texte => ({ texte, plan: avec(juste.plan, {}, []) });
    return [[r(bon), 'juste'], [r(bon === 'oui' ? 'non' : 'oui'), bon === 'oui' ? 'dedans' : 'dehors'], [r(''), 'vide']];
  }
};
