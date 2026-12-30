/*
 * tests/constructions/2G5s3.js — cas de test : images par une rotation, construites aux instruments
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
'use strict';
module.exports = {
  cas: (q, juste, { avec, geo, MEP }) => {
    const I = q.images, autre = q.pts.map(p => MEP.image(p, ['rotation', q.O, q.angle, q.sens === 'direct' ? 'indirect' : 'direct'])), d = (p, r, a) => geo.polaire(p, r, a), pose = l => avec(juste, {}, l), pt = (p, nom) => Object.assign({ type: 'point', p }, nom ? { nom } : {});
    if (q.genre === 'point') {
      const c = geo.cap(q.O, I[0]), r = geo.distance(q.O, I[0]);
      return [[pose([pt(d(I[0], 3, 40))]), 'juste'], [pose([pt([100, 300]), pt(I[0])]), 'juste'], [pose([pt(I[0]), pt(autre[0])]), 'sens'], [pose([pt(d(q.O, r, c + 12))]), 'angle'], [pose([pt(d(q.O, r - 14, c))]), 'distance'], [pose([pt(d(q.O, r - 20, c + 20))]), 'faux'], [pose([{ type: 'demi-droite', a: q.O, b: I[0] }]), 'vide']];
    }
    if (q.genre === 'segment' || q.genre === 'droite') {
      const b = i => i.length === 2 ? i : [q.O, i[0]], t = (l, x, y) => ({ type: q.genre, a: d(b(l)[0], x || 0, 30), b: d(b(l)[1], y || 0, 200) });
      return [[pose([t(autre), t(I, 2, 2)]), 'juste'], [pose([{ type: q.genre, a: b(I)[1], b: b(I)[0] }]), 'juste'], [pose([t(I), t(autre)]), 'sens'], [pose([{ type: q.genre, a: b(q.pts)[0], b: b(q.pts)[1] }]), 'faux'], [pose(I.map(p => pt(p))), 'vide'],
        [pose([q.genre === 'droite' ? { type: 'droite', a: d(I[0], 20, geo.cap(I[0], I[1]) + 90), b: d(I[1], 20, geo.cap(I[0], I[1]) + 90) } : { type: 'segment', a: d(b(I)[0], 15, 10), b: b(I)[1] }]), 'faux']];
    }
    if (q.genre === 'cercle') {
      const c = (p, r, b) => ({ type: 'arc', centre: p, rayon: r, depart: 20, balayage: b || 360 });
      return [[pose([c(I[0], q.rayon + 1, 200), Object.assign(c(I[0], q.rayon, 200), { depart: 210 })]), 'juste'], [pose([c(I[0], q.rayon), c(q.O, 40, 30)]), 'juste'], [pose([c(I[0], q.rayon, 300)]), 'entier'], [pose([c(I[0], q.rayon + 10)]), 'rayon'], [pose([c(autre[0], q.rayon)]), 'sens'], [pose([c(d(I[0], 12, geo.cap(autre[0], I[0])), q.rayon)]), 'centre'], [pose([pt(I[0])]), 'vide']];
    }
    const n = q.nomsImages, tri = l => pose(l.map((p, i) => pt(p, n[i])));
    return [[tri(I.map(p => d(p, 3, 77))), 'juste'], [tri([I[1], I[0], I[2]]), 'noms'], [tri(autre), 'sens'], [tri([I[0], I[1], d(I[2], 12, 45)]), 'faux'], [tri(I.slice(0, 2)), 'incomplet'], [pose(I.map(p => pt(p))), 'vide']];
  }
};
