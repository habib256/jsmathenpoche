/*
 * tests/constructions/5G4s3ex7.js — réponses de contrôle : médiane, observation, hauteur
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
    if (q.numero === 1) {
      const m = [(q.B[0] + q.C[0]) / 2, (q.B[1] + q.C[1]) / 2];
      return [[c({ I: ['milieu', 'B', 'C'], s1: ['segment', 'A', 'I'] }), 'juste'], [c({ I: ['milieu', 'B', 'C'] }), 'trait'], [c({ I: ['milieu', 'A', 'C'], d1: ['droite', 'B', 'I'] }), 'milieu'], [c({ I: ['point', m[0], m[1]], d1: ['droite', 'A', 'I'] }), 'deforme'], [c({}), 'construire']];
    }
    if (q.numero === 2) return [[Object.assign({}, juste, { reponse: 'non' }), 'observer'], [Object.assign({}, juste, { reponse: '' }), 'vide'], [{ figure: '', reponse: 'oui' }, 'bouger'], [{ figure: MEP.ecrireFigure(exo.observer(q), { C: [q.C[0] - 30, q.C[1] - 30] }), reponse: 'non' }, 'observer']];
    if (q.numero === 3) return [[c({ d1: ['perpendiculaire', 'BC', 'A'] }), 'pied'], [c({ d1: ['perpendiculaire', 'AC', 'B'], H: ['intersection', 'd1', 'AC'] }), 'hauteur'], [c({ d1: ['perpendiculaire', 'BC', 'A'], G: ['intersection', 'd1', 'BC'] }), 'pied'], [c({}), 'construire']];
    return [];
  }
};
