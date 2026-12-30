/*
 * tests/constructions/2G5s2ex6.js — cas des mesures conservées
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
'use strict';
module.exports = {
  cas: (q, juste, { MEP, exo }) => {
    const d = exo.depart(q);
    if (q.numero < 4) {
      const g = MEP.figureDe(d, juste.figure), e = (n, x, y) => { const p = {}; [q.a, q.b, q.c].forEach(m => { p[m] = g.point(m); }); p[n] = [p[n][0] + 3 * Math.round(x / 3), p[n][1] + 3 * Math.round(y / 3)]; const t = MEP.ecrireFigure(d, p), h = MEP.figureDe(d, t); return Math.hypot(p[n][0] - d.objets[n][1], p[n][1] - d.objets[n][2]) > 13 && d.accepte(h) && d.garder.every(z => h.dans(z)) ? { figure: t } : null; };
      const loin = (n) => { const a = g.point(q.a), b = g.point(n), l = Math.hypot(b[0] - a[0], b[1] - a[1]); return [30 * (a[0] - b[0]) / l, 30 * (a[1] - b[1]) / l]; }, u = loin(q.b), v = loin(q.c), w = [-v[1] * 1.5, v[0] * 1.5];
      const ou = (n, l) => l.map(k => e(n, ...k)).find(Boolean), neg = k => k.map(x => -x);
      if (q.numero === 1) return [[ou(q.b, [u, neg(u)]), 'premier'], [ou(q.c, [v, neg(v)]), 'second'], [{ figure: '' }, 'vide']];
      if (q.numero === 2) return [[ou(q.c, [v, neg(v)]), 'faux'], [ou(q.b, [u, neg(u)]), 'faux'], [{ figure: '' }, 'vide']];
      return [[ou(q.c, [w, neg(w)]), 'faux'], [ou(q.c, [neg(w), w.map(x => x * .7), w.map(x => x * .5), w.map(x => -x * .6), w.map(x => x * 1.3)]), 'faux'], [{ figure: '' }, 'vide']];
    }
    const c = o => Object.assign({}, juste, { figure: MEP.ecrireConstruction(o) }), g = MEP.figureDe(d, juste.figure), p = n => ['point', ...g.point(n).map(x => Math.round(x * 100) / 100)], A = q.a + '’', B = q.b + '’', m = ['milieu', q.a, q.b];
    const l = [[c({ I: p('I'), 'I’': ['milieu', 'I', q.a] }), 'image'], [c({ I: ['milieu', q.a, 'O'], 'I’': ['milieu', 'I', 'O'] }), 'deux'], [c({ I: m }), 'absent']];
    if (q.numero === 4) return [[c({ I: p('I'), 'I’': ['image', 'I', 'rotation', 'O', q.angle, 'direct'] }), 'deforme'], [c({ I: m, 'I’': ['milieu', A, B] }), 'demande'], [Object.assign({}, juste, { a: 'triangle' }), 'faux'], [Object.assign({}, juste, { a: '' }), 'incomplet']];
    return [[c({ I: m, 'I’': p('I’') }), 'deforme'], [c({ I: ['milieu', 'O', q.a], 'I’': ['milieu', A, B] }), 'I']].concat(l, [[{ figure: '' }, 'vide']]);
  }
};
