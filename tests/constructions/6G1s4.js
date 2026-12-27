/*
 * tests/constructions/6G1s4.js — cas de test : cercles (6G1s4ex3 à ex6)
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
'use strict';
const numero = exo => Number(exo.id.slice(-1));
module.exports = {
  depart: (q, { exo }) => ({ instruments: { 3: { regle: { visible: true, x: 130, y: 355, rotation: 0 } }, 5: { regle: { visible: true, x: 130, y: 355, rotation: 0 } } }[numero(exo)]
    || { compas: { visible: true, x: 110, y: 350, rotation: 0, ecart: 60 } } }),
  reponse: (plan, q, { exo }) => numero(exo) === 4 ? plan : { texte: plan.gestes ? exo.solution(q) : '', plan },
  cas: (q, juste, { exo, MEP, geo, avec }) => {
    const n = numero(exo), r = t => ({ texte: t, plan: avec(juste.plan, {}, []) });
    if (n === 3) {
      const mm = exo.mm(q), cm = v => MEP.saisi(MEP.decimal(v, 1));
      return [[r(exo.solution(q)), 'juste'], [r(cm(mm + 1)), 'juste'], [r(cm(mm - 1)), 'juste'], [r(cm(mm + 2)), 'faux'], [r(cm(q.rayon ? 2 * mm : mm / 2)), q.rayon ? 'diametre' : 'rayon'], [r(String(mm)), 'unite'], [r(','), 'ecriture'], [r(''), 'vide']];
    }
    if (n > 4) return [[r(q.noms[2]), 'juste'], [r(q.noms[4]), 'faux'], [r(q.noms[7]), 'faux'], [r(q.noms[0]), 'bleu'], [r(q.noms[1]), 'bleu'], [r(''), 'vide']];
    const A = q.points[0], R = exo.rayon(q), arc = (centre, rayon, balayage) => ({ type: 'arc', centre, rayon, depart: 20, balayage: balayage || 360 }), p = (...l) => avec(juste, {}, l);
    const l = [[p(arc(A, R)), 'juste'], [p(arc(A, R + 3)), 'juste'], [p(arc(A, R, 200), { type: 'arc', centre: A, rayon: R, depart: 200, balayage: 200 }), 'juste'],
      [p(arc(A, R, 270)), 'incomplet'], [p(arc(q.points[1], R)), 'centre'], [p(arc(A, R + 9)), 'rayon'], [p(arc(A, R), arc(q.points[1], R)), 'trop']];
    if (q.numero === 3 || q.numero === 5) l.push([p(arc(A, 2 * R)), 'double']);
    return l;
  }
};
