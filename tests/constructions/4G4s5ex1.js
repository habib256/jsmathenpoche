/*
 * tests/constructions/4G4s5ex1 — cas de test
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
'use strict';
module.exports = {
  cas: (q, juste, { MEP, exo }) => {
    const l = (juste.releves || '').split(' ; ');
    if (q.rang === 5) return [[Object.assign({}, juste, { prop: 'prop' }), 'faux'], [Object.assign({}, juste, { prop: 'inverses' }), 'faux'], [Object.assign({}, juste, { releves: l.slice(0, 3).join(' ; ') }), 'releves'], [Object.assign({}, juste, { releves: '' }), 'releves'], [Object.assign({}, juste, { prop: '' }), 'choix']];
    if (q.rang < 4) return q.rang === 3 ? [[{ x: '5' }, 'faux'], [{ x: '89' }, 'faux']] : q.rang === 1 ? [[{ n: juste.d, d: juste.n }, 'faux'], [{ n: juste.d, d: juste.d }, 'faux']] : [[{ a: juste.a, b: 'ordonnee' }, 'faux'], [{ a: juste.a, b: 'origine' }, 'faux']];
    const d = exo.description(q), m = Math.acos(q.x / 100) * 180 / Math.PI, e = a => ({ figure: MEP.ecrireFigure(d, { [q.n.B]: 360 - a }) });
    return [[e(m > 45 ? m - 3 : m + 3), 'faux'], [e(90 - m > 45 === m > 45 ? 45 : m > 45 ? m - 20 : m + 20), 'faux'], [{ figure: '' }, 'bouge']];
  }
};
