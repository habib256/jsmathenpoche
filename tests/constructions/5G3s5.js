/*
 * tests/constructions/5G3s5.js — rectangles, losanges et carrés : points décalés, échangés ou oubliés
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
'use strict';
module.exports = {
  cas: (q, juste, { exo, geo, avec, MEP }) => {
    const id = exo.id, noms = q.noms || q.cherches || [q.X], P = q.P;
    const points = (f, base) => avec(juste, {}, noms.map(n => ({ type: 'point', p: (f || {})[n] || (base || P)[n], nom: n }))), loin = (n, d, cap) => ({ [n]: geo.polaire(P[n], d, cap === undefined ? 30 : cap) });
    // La figure de la correction est bien celle que demande la consigne.
    const v = (a, b) => [P[b][0] - P[a][0], P[b][1] - P[a][1]], [a, b, c, d] = q.nom.split(''), u = v(a, b), w = v(a, d), k = v(d, c), pres = (x, y) => Math.abs(x - y) < 0.05;
    const plat = Math.abs(u[0] * w[0] + u[1] * w[1]) / Math.hypot(...u) / Math.hypot(...w);
    if (!pres(u[0], k[0]) || !pres(u[1], k[1])) throw new Error(q.nom + ' n’est pas un parallélogramme');
    if (q.type !== 'losange' && plat > 0.001) throw new Error(q.nom + ' n’a pas d’angle droit');
    if (q.type !== 'rectangle' && !pres(Math.hypot(...u), Math.hypot(...w))) throw new Error(q.nom + ' n’a pas quatre côtés égaux');
    if (id === '5G3s5ex1') return [[points(loin(q.X, 4)), 'juste'], [points(loin(q.X, 10)), 'presque'], [points(loin(q.X, 40)), 'faux'], [avec(juste, {}, [{ type: 'segment', a: [50, 50], b: [90, 90] }]), 'absent']];
    if (id === '5G3s5ex4') {
      const O = P.O, tourner = (n, t, centre) => geo.polaire(centre, geo.distance(centre, P[n]), geo.cap(centre, P[n]) + t), tous = (t, centre, l) => l.reduce((r, n) => { r[n] = tourner(n, t, centre); return r; }, {}), sur = (n, x) => [O[0] + x * (P[n][0] - O[0]), O[1] + x * (P[n][1] - O[1])];
      const l = [[points(tous(37, P[q.a], noms)), 'juste'], [points(loin(q.b, 1.5)), 'juste'], [points({ [q.b]: sur(q.b, 1.2), [q.d]: sur(q.d, 1.2) }), 'longueur'], [points({ [q.c]: sur(q.c, 1.3) }), 'longueur'],
        [points({ [q.b]: [P[q.b][0] + 14, P[q.b][1]], [q.d]: [P[q.d][0] + 14, P[q.d][1]] }), 'milieu'], [points(tous(4, O, [q.b, q.d])), q.libre ? 'juste' : 'angle'], [avec(juste, {}, [{ type: 'point', p: P[q.c], nom: q.c }]), 'absent']];
      if (q.libre) { const t = geo.cap(O, P[q.a]) + 6; l.push([points({ [q.b]: geo.polaire(O, q.bd / 2, t), [q.d]: geo.polaire(O, q.bd / 2, t + 180) }), 'aplati']); }
      if (q.type !== 'rectangle') l.push([points({ [q.b]: P[q.d], [q.d]: P[q.b] }), 'juste']);
      if (!q.libre) { const m = MEP.geo.angle ? geo.ecartAngle(geo.cap(O, P[q.a]), geo.cap(O, P[q.b])) : 0; if (Math.abs(Math.abs(m) - q.angle) > 0.1) throw new Error('angle ' + m + ' au lieu de ' + q.angle); }
      return l;
    }
    const [x, y] = noms, l = [[points(loin(x, 8)), 'juste'], [points(loin(x, 14)), 'un'], [points({ [x]: P[y], [y]: P[x] }), 'inverse'], [points(Object.assign(loin(x, 30), loin(y, 30))), 'faux'], [avec(juste, {}, [{ type: 'point', p: P[x], nom: x }]), 'absent']];
    if (q.autre) l.push([points({}, q.autre), 'juste'], [points({ [x]: q.autre[x] }), 'cotes'], [points(loin(x, 40), q.autre), 'un'], [points({ [x]: q.autre[y], [y]: q.autre[x] }), 'inverse']);
    if (q.grille) for (const n of Object.keys(P)) if (P[n].some(t => t % 20)) throw new Error(n + ' n’est pas sur un nœud');
    if (q.angle) { const t = Math.abs(geo.ecartAngle(geo.cap(P[q.b], P[q.a]), geo.cap(P[q.b], P[q.x]))); if (Math.abs(t - q.angle) > 0.1) throw new Error('angle ' + t + ' au lieu de ' + q.angle); }
    return l;
  }
};
