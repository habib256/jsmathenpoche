/*
 * tests/constructions/6G2s2.js — cas de test : perpendiculaires et parallèles aux instruments
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
'use strict';
module.exports = {
  cas: (q, juste, { exo, geo, avec }) => {
    const n = exo.id.slice(-1), d = q.demandes[0], cap = geo.cap(d.a, d.b) + (d.rel === 'perp' ? 90 : 0);
    const poses = (juste.objets[0] || {}).poses, bon = juste.objets[0].bord;
    const trait = (x, p, c, bord, pose) => ({ type: 'droite', a: p, b: geo.polaire(p, 100, c), bord: bord === undefined ? bon : bord, poses: pose || poses });
    const un = (...a) => avec(juste, {}, [trait(null, ...a)]), decale = geo.polaire(d.P, 8, cap + 90);
    const l = [[un(d.P, cap + 1.5), 'juste'], [un(geo.polaire(d.P, 2, cap + 90), cap), 'juste'], [Object.assign({}, juste, { objets: [] }), 'aucune']];
    if (n !== '5') l.push([avec(juste, {}, [trait(null, d.P, cap), trait(null, d.P, cap + 13)]), 'trop'], [avec(juste, {}, [trait(null, d.P, cap), trait(null, d.a, geo.cap(d.a, d.b), null)]), 'juste']);
    if (n === '1') {
      const e = poses.equerre, bouge = { equerre: Object.assign({}, e, { x: d.P[0] + 5 * Math.cos(cap * Math.PI / 180) + (d.b[1] === d.a[1] ? 0 : 60), y: d.P[1] + 60 }) };
      const loin = geo.polaire([e.x, e.y], 60, geo.cap(d.a, d.b)), h = geo.versPlan({ x: d.P[0], y: d.P[1], rotation: cap }, [40, 0]);
      l.push([un(d.P, cap, null), 'outil'], [un(d.P, cap + 6), 'trace'], [un(decale, cap), 'trace'], [un(d.P, cap, 'equerre', { equerre: { x: h[0], y: h[1], rotation: cap } }), geo.distance(d.P, geo.projete(d.P, d.a, d.b)) < 5 ? 'mal' : 'mal'],
        [un(d.P, cap + 6, 'equerre', { equerre: { x: loin[0], y: loin[1], rotation: e.rotation } }), 'faux'], [un(loin, cap, 'equerre', { equerre: { x: loin[0], y: loin[1], rotation: e.rotation } }), 'faux']);
    } else if (n === '2') {
      const e = poses.requerre;
      l.push([un(d.P, cap, null), 'sans'], [un(d.P, cap + 6, null), 'outil'], [un(d.P, cap + 6), 'trace'], [un(decale, cap), 'trace'], [un(d.P, cap + 90, 'requerre', { requerre: Object.assign({}, e, { rotation: e.rotation + 90 }) }), 'faux'],
        [un(d.P, cap, 'requerre', { requerre: { x: d.P[0], y: d.P[1], rotation: cap, glisse: 0 } }), 'mal']);
    } else if (n === '3') {
      const e = poses.equerre, loin = geo.polaire([e.x, e.y], 40, cap + 90);
      l.push([un(d.P, cap, null), 'sans'], [un(d.P, cap + 6, null), 'outil'], [un(d.P, cap + 6), 'trace'], [un(d.P, cap, 'equerre', { equerre: e }), 'regle'], [un(d.P, cap, 'equerre', { equerre: e, regle: Object.assign({}, poses.regle, { rotation: poses.regle.rotation + 20 }) }), 'regle'],
        [un(d.P, cap + 20, 'equerre', { equerre: Object.assign({}, e, { rotation: e.rotation + 20 }), regle: poses.regle }), 'mal'], [un(loin, cap, 'equerre', { equerre: Object.assign({}, e, { x: loin[0], y: loin[1] }), regle: poses.regle }), 'faux']);
    } else if (n === '4') l.push([un(d.P, cap, null), 'juste'], [un(decale, cap), 'point'], [un(d.P, cap + 90), 'confusion'], [un(d.P, cap + 6), 'faux']);
    else {
      const f = q.demandes[1], c2 = geo.cap(f.a, f.b) + (f.rel === 'perp' ? 90 : 0), deux = (a, b) => avec(juste, {}, [trait(null, ...a), trait(null, ...b)]);
      return [[l[2][0], 'aucune'], [deux([f.P, c2 + 1], [d.P, cap - 1]), 'juste'], [un(d.P, cap), 'incomplet'], [deux([d.P, cap], [f.P, c2 + 6]), 'une'], [deux([d.P, cap + 6], [f.P, c2 + 6]), 'faux'], [avec(juste, {}, juste.objets.concat(trait(null, d.P, cap + 17))), 'trop']];
    }
    return l;
  }
};
