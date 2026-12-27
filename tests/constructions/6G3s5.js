/*
 * tests/constructions/6G3s5.js — cas de test : triangles à construire
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
'use strict';
const point = (p, nom) => ({ type: 'point', p, nom });
const sommet = (q, juste, { geo, avec, exo }) => { // [AB] donné : C
  const un = (p, plus) => avec(juste, {}, [point(p, 'C')].concat(plus || [])), l = [[un(geo.polaire(q.C, 2, 70)), 'juste'], [avec(juste, {}, [{ type: 'segment', a: q.A, b: q.C }]), 'absent']];
  const bas = geo.symetrique ? geo.symetrique(q.C, q.A, q.B) : null;
  if (bas) l.push([un(bas), exo.dessus ? 'dessous' : 'juste']);
  l.push([un(geo.polaire(q.A, geo.distance(q.A, q.C), geo.cap(q.A, q.C) + 9)), 'une']);
  const loin = geo.polaire(q.C, 60, -90);
  l.push([un(loin), Math.abs(geo.distance(loin, q.A) - q.l.AC * 3) > 3 && Math.abs(geo.distance(loin, q.B) - q.l.BC * 3) > 3 ? 'deux' : 'une']);
  const m = geo.milieu(q.A, q.B), t = geo.cap(q.A, q.B) + 90, inverse = geo.symetrique(q.C, m, geo.polaire(m, 50, t)); // l'autre triangle, AC et BC échangés
  if (Math.abs(q.l.AC - q.l.BC) > 1) l.push([un(inverse), 'echange']);
  return l;
};
const tout = (q, juste, { geo, avec, MEP }) => {
  const n = q.noms, place = f => avec(juste, {}, n.map(x => point(f(q.P[x], x), x)));
  const l = [[place(p => geo.polaire(geo.polaire([360, 210], geo.distance([360, 210], p), geo.cap([360, 210], p) + 57), 4, 0)), 'juste'], [place(p => [720 - p[0], p[1]]), 'juste'],
    [avec(juste, {}, n.slice(1).map(x => point(q.P[x], x))), 'absent'], [place((p, x) => x === n[1] ? geo.polaire(q.P[n[0]], 6, 0) : p), 'confondus']];
  // Un seul sommet déplacé : on compte les erreurs avec la définition, sans la fonction de l'exercice.
  const code = P => {
    let e = Object.keys(q.l).filter(s => Math.abs(geo.distance(P[s[0]], P[s[1]]) - 3 * q.l[s]) > 3).length;
    if (q.droit) { const [a, s, b] = q.droit.split('').map(x => P[x]); if (Math.abs((a[0] - s[0]) * (b[0] - s[0]) + (a[1] - s[1]) * (b[1] - s[1])) / geo.distance(a, s) / geo.distance(b, s) > Math.sin(2 * Math.PI / 180)) e++; }
    return ['juste', 'une', 'deux', 'trois', 'quatre'][e];
  };
  const essayer = f => { const P = {}; n.forEach(x => { P[x] = f(q.P[x], x); }); l.push([place(f), code(P)]); };
  essayer((p, x) => x === n[2] ? [p[0] + 25, p[1] - 14] : p);
  essayer((p, x) => x === n[0] ? geo.polaire(p, 20, geo.cap(q.P[n[1]], p)) : p);
  const c = geo.milieu(q.P[n[0]], q.P[n[1]]);
  essayer(p => geo.polaire(c, geo.distance(c, p) * 1.3, geo.cap(c, p)));
  if (l.slice(-1)[0][1] === 'juste') l.pop();
  if (n.length === 4) { // losange : un seul côté faux, puis trois
    essayer((p, x) => x === 'D' ? geo.polaire(q.P.A, 3 * q.cote, geo.cap(q.P.A, p) + 15) : p);
    essayer((p, x) => x === 'A' ? geo.polaire(q.P.B, 3 * q.cote, geo.cap(q.P.B, p) - 12) : x === 'C' ? geo.polaire(p, 14, geo.cap(q.P.A, p)) : p);
  }
  return l;
};
module.exports = { cas: (q, juste, outils) => q.noms ? tout(q, juste, outils) : sommet(q, juste, outils) };
