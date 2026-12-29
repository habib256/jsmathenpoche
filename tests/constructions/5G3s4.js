/*
 * tests/constructions/5G3s4.js — sommets manquants d’un parallélogramme
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
'use strict';
module.exports = {
  cas: (q, juste, { MEP, geo, avec }) => {
    if (!juste.objets) { // quadrillage
      const X = q.P[q.manque[0]], t = MEP.g5c.tour(q.nom, q.manque[0]), [a, s, b] = [t[0], t[1], t[2]].map(n => q.P[n]), r = p => ({ point: MEP.ecrirePoints([p]) });
      return [[r([X[0] > 8 ? X[0] - 1 : X[0] + 1, X[1]]), 'faux'], [r(s), 'faux'], [{ point: '' }, 'vide']]
        .concat([[a, s, b], [b, s, a]].map(([u, v, w]) => [u[0] + v[0] - w[0], u[1] + v[1] - w[1]]).filter(p => p[0] >= 0 && p[1] >= 0 && p[0] <= 16 && p[1] <= 10).map(p => [r(p), 'ordre']));
    }
    const noms = q.manque, reste = juste.objets.filter(o => o.type !== 'point'), traits = q.tracer ? reste : [], tol = q.O && !q.tracer || q.sa ? 10 : 5;
    const mis = (d, t) => avec(juste, {}, (t || traits).concat(noms.map((n, i) => ({ type: 'point', p: geo.polaire(q.P[n], d[i] || 0, 30 + 75 * i), nom: n }))));
    if (q.ac) { // diagonales
      const P = q.P, A = P[q.a], un = F => avec(juste, {}, noms.map(n => ({ type: 'point', p: F[n], nom: n }))), tourner = (p, c, x) => geo.polaire(c, geo.distance(c, p), geo.cap(c, p) + x), autour = f => { const F = {}; noms.forEach(n => { F[n] = f(P[n], n); }); return F; };
      const O = P.O, vers = (c, k, x) => geo.polaire(c[0], 15 * k, geo.cap(c[0], c[1]) + (x || 0));
      const fait = (ac, bd, x) => { const o = vers([A, O], ac), F = { [q.c]: vers([A, O], 2 * ac) }; F[q.b] = geo.polaire(o, 15 * bd, geo.cap(O, P[q.b]) + (x || 0)); F[q.d] = geo.polaire(o, 15 * bd, geo.cap(O, P[q.d]) + (x || 0)); return un(F); };
      return [[un(autour(p => tourner(p, A, 25))), 'juste'], [un(autour(p => geo.symetrique ? tourner(p, A, 180) : p)), 'juste'], [fait(q.ac + 1, q.bd), 'une'], [fait(q.ac, q.bd + 1), 'une'], [fait(q.ac + 1, q.bd - 1), q.donne ? 'une' : 'une'],
        [un(autour((p, n) => n === q.c ? p : [p[0] + 25, p[1]])), 'une'], [avec(juste, {}, traits), 'absent'], [fait(q.ac, q.bd, 0.5), 'juste']]
        .concat(q.donne ? [[fait(q.ac, q.bd, 12), 'une'], [fait(q.ac + 1, q.bd, 12), 'deux'], [(() => { const r = fait(q.ac + 1, q.bd, 12); r.objets.forEach(o => { if (o.type === 'point' && (o.nom === q.b || o.nom === q.d)) { const c = geo.cap(A, O); o.p = geo.polaire(o.p, 25, c); } }); return r; })(), 'trois']] : [[(() => { const F = {}; F[q.c] = P[q.c]; F[q.b] = geo.polaire(O, 15 * q.bd, geo.cap(O, A) + 6); F[q.d] = geo.polaire(O, 15 * q.bd, geo.cap(O, A) + 186); return un(F); })(), 'plat']]);
    }
    const l = [[mis([tol - 1]), 'juste'], [mis([tol + 5, tol + 5]), 'presque'], [mis([60, 70]), 'faux'], [avec(juste, {}, traits), 'absent']];
    if (noms.length === 2) {
      l.push([mis([0, 40]), 'un'], [mis([40, 0]), 'un']);
      l.push([avec(juste, {}, traits.concat(noms.map((n, i) => ({ type: 'point', p: q.P[noms[1 - i]], nom: n })))), 'inverse']);
    }
    if (q.autre) l.push([avec(juste, {}, noms.map(n => ({ type: 'point', p: q.autre[n], nom: n }))), 'juste']);
    if (q.tracer) l.push([mis([0, 0], traits.filter(o => o.type !== 'segment')), 'trace']);
    // Deux côtés déjà tracés : les deux autres suffisent.
    if (q.tracer && q.cotes) { const X = noms[0], i = q.nom.indexOf(X), v = [q.nom[(i + 1) % 4], q.nom[(i + 3) % 4]]; l.push([mis([0], v.map(n => ({ type: 'segment', a: q.P[X], b: q.P[n] }))), 'juste'], [mis([0], [{ type: 'segment', a: q.P[X], b: q.P[v[0]] }]), 'trace']); }
    return l;
  }
};
