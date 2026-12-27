/*
 * tests/constructions/6G8-mesures.js — mesurer à la règle, puis écrire une ou plusieurs réponses (6G8)
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
'use strict';
// L'exercice fournit textes(q) : [[réponse écrite, code], …]. Seul le texte est noté : la règle peut être n'importe où.
const DEPART = { x: 130, y: 350, rotation: 0 };
const vide = r => typeof r === 'string' ? '' : Object.keys(r).reduce((o, n) => Object.assign(o, { [n]: '' }), {});
module.exports = {
  depart: (q, { exo }) => ({ instruments: exo.regle && !exo.regle(q) ? {} : { regle: Object.assign({ visible: true }, DEPART) } }),
  reponse: (plan, q, { exo }) => ({ texte: plan.gestes ? exo.solution(q) : vide(exo.solution(q)), plan }),
  cas: (q, juste, { exo, avec }) => [[{ texte: juste.texte, plan: juste.plan.instruments.regle ? avec(juste.plan, { regle: { x: 200, y: 300, rotation: 30 } }, []) : Object.assign({}, juste.plan, { gestes: juste.plan.gestes + 1 }) }, 'juste']]
    .concat(exo.textes(q).map(e => [{ texte: e[0], plan: juste.plan }, e[1]]))
};
