/*
 * tests/constructions/6G4s3.js — cas de test : nature d’un angle avec l’équerre
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
'use strict';
const assert = require('assert');
const AUTRE = { aigu: 'droit', droit: 'obtus', obtus: 'aigu' };
module.exports = {
  depart: (q, { exo }) => ({ instruments: { equerre: Object.assign({ visible: true }, exo.id === '6G4s3ex5' ? { x: 20, y: 380, rotation: 0 } : { x: 70, y: 340, rotation: 0 }) } }),
  reponse: (plan, q, { exo }) => {
    if (exo.id === '6G4s3ex3') return { texte: plan.gestes ? exo.solution(q) : '', plan };
    const s = exo.solution(q);
    Object.keys(s).forEach(n => { if (!plan.gestes) s[n] = ''; });
    return Object.assign({ plan }, s);
  },
  cas: (q, juste, { exo, MEP, geo, avec }) => {
    if (exo.id !== '6G4s3ex3') { // l'équerre est facultative
      const loin = Object.assign({}, juste, { plan: avec(juste.plan, { equerre: { x: 100, y: 300, rotation: 20 } }) });
      return [[loin, 'juste']].concat(exo.exemples(q));
    }
    const e = juste.plan.instruments.equerre, bon = exo.solution(q), r = (texte, equerre) => ({ texte, plan: avec(juste.plan, { equerre }) });
    const l = MEP.angleEquerre.rotations(q), dehors = l[0] > l[1] ? 1 : -1; // au-delà des deux poses limites
    assert(Math.abs(Math.abs(l[0] - l[1]) - Math.abs(90 - q.mesure)) < 1e-9);
    return [[r(bon, { rotation: l[1] - dehors * .5 }), 'juste'], [r(bon, { rotation: (l[0] + l[1]) / 2 }), 'juste'], [r(AUTRE[bon], {}), 'faux'], [r(AUTRE[AUTRE[bon]], {}), 'faux'],
      [r(bon, { rotation: l[0] + 3 * dehors }), 'place'], [r(bon, { rotation: l[1] - 3 * dehors }), 'place'], [r(bon, { rotation: e.rotation + 90 }), 'place'], [r(bon, { rotation: e.rotation + 180 }), 'place'],
      [r(bon, { x: e.x + 6 }), 'place'], [r(bon, { visible: false }), 'place'], [r('', {}), 'vide']];
  }
};
