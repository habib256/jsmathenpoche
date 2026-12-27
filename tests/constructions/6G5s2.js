/*
 * tests/constructions/6G5s2.js — cas de test : symétriques construits aux instruments (6G5s2 et 6G5s3)
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
'use strict';
const point = (p, nom) => Object.assign({ type: 'point', p }, nom ? { nom } : {});
module.exports = {
  cas: (q, juste, { avec, geo }) => {
    const n = q.points.length, axe = q.axes[q.cible], S = q.images, x = q.nomsImages, pose = (f, plus) => avec(juste, {}, S.map((p, i) => point(f(p, i), x[i])).concat(plus || []));
    const cote = geo.cap(axe.a, axe.b), pied = geo.projete(q.points[0], axe.a, axe.b), autres = q.axes.filter(d => d !== axe);
    const l = [[pose(p => geo.polaire(p, 3, 40)), 'juste'], [pose(p => p, [{ type: 'droite', a: axe.a, b: [axe.a[0] + 50, axe.a[1] + 31] }]), 'juste'], // point placé autrement, traits en plus
      [avec(juste, {}, [{ type: 'droite', a: q.points[0], b: S[0] }]), 'aucun'], [pose(p => geo.polaire(p, 7, 100)), 'precision'], [pose((p, i) => q.points[i]), 'cote']];
    autres.forEach(d => l.push([pose((p, i) => geo.symetrique(q.points[i], d.a, d.b)), 'autreaxe']));
    if (n === 1) {
      l.push([avec(juste, {}, [point(S[0])]), 'juste'], [avec(juste, {}, [point(pied, x[0]), point(S[0])]), 'juste'], [pose(p => p, [point(geo.polaire(S[0], 40, 10))]), 'trop']);
      const loin = geo.polaire(S[0], 20, geo.cap(pied, S[0]));
      l.push([pose(() => loin), 'distance']);
      const le_long = geo.polaire(S[0], 25, cote);
      if (!autres.some(d => geo.distance(geo.symetrique(q.points[0], d.a, d.b), le_long) < 6)) l.push([pose(() => le_long), 'perp']);
    } else {
      l.push([avec(juste, {}, [0, 1].map(i => point(S[i], x[i]))), 'incomplet'], [pose((p, i) => S[(i + 1) % 3]), 'inverse'], [pose((p, i) => S[[1, 0, 2][i]]), 'inverse'],
        [pose((p, i) => i ? p : geo.polaire(p, 22, 200)), 'un'], [pose((p, i) => i === 2 ? p : geo.polaire(p, 22, 200)), 'deux'], [pose(p => geo.polaire(p, 27, cote)), 'faux']);
    }
    return l;
  }
};
