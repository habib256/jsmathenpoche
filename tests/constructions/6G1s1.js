/*
 * tests/constructions/6G1s1.js — cas de test : points alignés (6G1s1ex5 et ex6)
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
'use strict';
module.exports = {
  depart: (q, { exo }) => ({ instruments: { regle: { visible: true, x: 130, y: exo.id === '6G1s1ex5' ? 330 : 345, rotation: 0 } } }),
  reponse: (plan, q, { exo }) => exo.id === '6G1s1ex5' ? { texte: plan.gestes ? exo.solution(q) : '', plan } : plan,
  cas: (q, juste, { exo, geo, avec }) => {
    if (exo.id === '6G1s1ex5') {
      const e = juste.plan.instruments.regle, r = (texte, regle) => ({ texte, plan: avec(juste.plan, { regle }) }), bon = exo.solution(q), autre = bon === 'oui' ? 'non' : 'oui';
      const loin = geo.polaire([e.x, e.y], 30, e.rotation + 90);
      return [[r(bon, { rotation: e.rotation + 1 }), 'juste'], [r(autre, {}), q.alignes ? 'contre' : 'ecart'], [r(bon, { rotation: e.rotation + 5 }), 'regle'],
        [r(bon, { x: loin[0], y: loin[1] }), 'regle'], [r(bon, { visible: false }), 'regle'], [r('', {}), 'vide']];
    }
    const point = p => [{ type: 'point', p, nom: 'A' }], A = exo.A(q), cap = geo.cap(q.B, q.C), e = juste.instruments.regle;
    return [[avec(juste, {}, point(geo.polaire(A, 5, cap))), 'juste'], [avec(juste, {}, point(geo.polaire(A, 2, cap + 90))), 'juste'], [avec(juste, {}, point(geo.polaire(A, 6, cap + 90))), 'faux'],
      [avec(juste, { regle: { visible: false } }, point(A)), 'regle'], [avec(juste, { regle: { rotation: e.rotation + 5 } }, point(A)), 'regle'],
      [avec(juste, {}, point(geo.polaire(q.B, 12, cap))), 'facile'], [avec(juste, {}, point(A).concat(point([40, 40]))), 'trop']];
  }
};
