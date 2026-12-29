/*
 * tests/constructions/5G1s3.js — symétrie centrale : un point ou un triangle
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
'use strict';
const point = (p, nom) => Object.assign({ type: 'point', p }, nom ? { nom } : {});
const sym = (p, o) => [2 * o[0] - p[0], 2 * o[1] - p[1]];
module.exports = {
  depart: q => q.regle ? { regle: q.regle } : {},
  cas: (q, juste, { exo, avec, geo }) => {
    if (q.but) { // un seul point
      const B = q.but, A = q.A, O = q.O, S = q.S, c = geo.cap(A, S), d = geo.distance(A, O), un = (p, plus) => avec(juste, {}, [point(p, q.nomBut)].concat(plus || []));
      const l = [[un(geo.polaire(B, 3, 40)), 'juste'], [un(B, [{ type: 'droite', a: A, b: O }]), 'juste'], [avec(juste, {}, [point(A), point(B)]), 'juste'],
        [avec(juste, {}, [{ type: 'droite', a: A, b: O }]), 'aucun'], [un(geo.polaire(B, 7, 100)), 'precision'], [un(B, [point(geo.polaire(B, 40, 10))]), 'trop']];
      if (q.milieu) l.push([un(geo.polaire(O, 30, c)), 'longueur'], [un(sym(A, S)), 'centre'], [un(sym(S, A)), 'centre'], [un(geo.polaire(O, 30, c + 90)), 'faux']);
      else l.push([un(geo.milieu(A, O)), 'milieu'], [un(sym(O, A)), 'ordre'], [un(A), 'cote'], [un(geo.polaire(S, 25, c)), 'distance'], [un(geo.polaire(O, d, c + 25)), 'aligne'], [un(geo.polaire(S, 60, c + 90)), 'faux']);
      return l;
    }
    const cherches = exo.cherches(q), n = cherches.length, S = q.images, pose = (f, plus) => avec(juste, {}, cherches.map(i => point(f(S[i], i), q.nomsImages[i])).concat(plus || []));
    const c = geo.cap(q.points[cherches[0]], q.O);
    const plie = f => { // un triangle qui a un axe : son image par pliage occupe les mêmes places
      const p = cherches.map(i => f(q.points[i]));
      return [pose((s, i) => f(q.points[i])), cherches.every(i => p.some(x => geo.distance(x, S[i]) <= 10)) ? 'inverse' : 'pliage'];
    };
    const l = [[pose(p => geo.polaire(p, 3, 40)), 'juste'], [pose(p => p, [{ type: 'droite', a: q.points[0], b: q.points[1] }]), 'juste'], [avec(juste, {}, [{ type: 'droite', a: q.points[0], b: q.points[1] }]), 'aucun'],
      [pose(p => geo.polaire(p, 7, 100)), 'precision'], [avec(juste, {}, [point(S[cherches[0]], q.nomsImages[cherches[0]])]), 'incomplet'],
      [pose((p, i) => S[cherches[(cherches.indexOf(i) + 1) % n]]), 'inverse'], [pose((p, i) => i === cherches[0] ? geo.polaire(p, 25, c + 60) : p), 'un'],
      plie(p => [p[0], 2 * q.O[1] - p[1]]), plie(p => [2 * q.O[0] - p[0], p[1]]), [pose(p => geo.polaire(p, 22, 200)), 'faux']];
    if (n === 3) l.push([pose((p, i) => i === 1 ? p : geo.polaire(p, 22, 200)), 'deux']);
    return l;
  }
};
