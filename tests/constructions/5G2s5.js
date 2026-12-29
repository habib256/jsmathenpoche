/*
 * tests/constructions/5G2s5.js — cas de test : droites remarquables d’un triangle
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
'use strict';
const droite = (a, b) => ({ type: 'droite', a, b });
// 5G2s5ex5 : cercle circonscrit
const cercle = (q, juste, { geo, avec }) => {
  const arc = (centre, rayon, depart, balayage) => ({ type: 'arc', centre, rayon, depart: depart || 0, balayage: balayage || 360 }), un = (...o) => avec(juste, {}, o), [A, B] = q.pts, m = geo.milieu(A, B), u = [q.o[0] + 1, q.o[1] - 1];
  const vers = geo.cap(m, q.o), d = geo.distance(m, q.o) + 25, c = geo.polaire(m, d, vers);
  return [[un(arc(q.o, q.r)), 'juste'], [un(arc(q.o, q.r, 20, 190), arc(q.o, q.r, 205, 180)), 'juste'], [un(arc(A, 60, 0, 30), arc(u, q.r, 40, -360)), 'juste'], [un({ type: 'droite', a: A, b: q.o }), 'vide'],
    [un(arc(q.o, q.r, 0, 300)), 'incomplet'], [un(arc(q.o, q.r + 12)), 'centre'], [un(arc(geo.polaire(A, 40, geo.cap(q.o, A)), 40)), 'un'], [un(arc(c, geo.distance(c, A))), 'deux']];
};
module.exports = {
  cas: (q, juste, { geo, avec }) => {
    if (!q.demandes) return cercle(q, juste, { geo, avec });
    const l = [], un = (...o) => avec(juste, {}, o);
    // Droites exactes calculées ici, sans les fonctions de l'exercice.
    const exacte = (nature, i) => {
      const s = q.pts[i], a = q.pts[(i + 1) % 3], b = q.pts[(i + 2) % 3], m = geo.milieu(a, b), c = geo.cap(a, b);
      if (nature === 'mediatrice') return { p: m, cap: c + 90 };
      if (nature === 'hauteur') return { p: s, cap: c + 90 };
      if (nature === 'mediane') return { p: s, cap: geo.cap(s, m) };
      const u = geo.polaire([0, 0], 1, geo.cap(s, a)), v = geo.polaire([0, 0], 1, geo.cap(s, b));
      return { p: s, cap: geo.cap([0, 0], [u[0] + v[0], u[1] + v[1]]) };
    };
    const trait = (e, tour) => droite(geo.polaire(e.p, -90, e.cap + (tour || 0)), geo.polaire(e.p, 70, e.cap + (tour || 0)));
    const ecarte = e => trait({ p: geo.polaire(e.p, 12, e.cap + 90), cap: e.cap });
    const t = q.demandes.map(d => trait(exacte(...d))), cote = droite(q.pts[0], q.pts[1]);
    l.push([un(...t), 'juste'], [un(cote, ...t), 'juste'], [un(...q.demandes.map(d => trait(exacte(...d), 1))), 'juste'], [un(cote), 'vide'], [un(...t, trait({ p: [360, 210], cap: 12 })), 'trop']);
    if (q.demandes.length === 3) {
      const f = q.demandes.map(d => ecarte(exacte(...d)));
      return l.concat([[un(t[0], t[1]), 'vide'], [un(t[2], t[0], t[1]), 'juste'], [un(t[0], t[1], f[2]), 'deux'], [un(f[0], t[1], f[2]), 'uneseule'], [un(t[0], t[0], t[1]), 'deux'], [un(f[0], f[1], f[2]), 'aucune']]);
    }
    const [nature, i] = q.demandes[0], e = exacte(nature, i), autre = { mediatrice: 'hauteur', hauteur: 'mediane', mediane: 'hauteur', bissectrice: 'mediane' }[nature];
    // Rotation qui ne redonne aucune droite remarquable du triangle.
    const caps = [0, 1, 2].reduce((r, k) => r.concat(['mediatrice', 'bissectrice', 'hauteur', 'mediane'].map(n => exacte(n, k).cap)), []);
    const biais = depuis => { for (let d = depuis; ; d += 1) if (caps.every(c => Math.abs(geo.ecartAngle(c, e.cap + d, 180)) > 3)) return d; };
    l.push([un(trait(exacte(nature, (i + 1) % 3))), 'autre']);
    const x = exacte(autre, i);
    if (nature !== 'bissectrice' || Math.abs(geo.ecartAngle(x.cap, e.cap, 180)) > 2.5) l.push([un(trait(x)), 'confusion']);
    if (nature === 'mediatrice') l.push([un(ecarte(e)), 'milieu']);
    if (nature === 'mediatrice') l.push([un(trait(e, biais(5))), 'perp'], [un(trait({ p: geo.polaire(e.p, 40, e.cap + 90), cap: e.cap + biais(30) })), 'faux']);
    if (nature === 'bissectrice') l.push([un(trait(e, biais(5))), 'angle'], [un(trait({ p: geo.polaire(e.p, 15, e.cap + 90), cap: e.cap })), 'sommet']);
    if (nature === 'mediane') l.push([un(trait(e, biais(5))), 'milieu'], [un(trait({ p: geo.milieu(q.pts[(i + 1) % 3], q.pts[(i + 2) % 3]), cap: e.cap + biais(9) })), 'sommet']);
    if (nature === 'hauteur') l.push([un(trait(e, biais(5))), 'perp']);
    if (nature === 'hauteur') l.push([un(ecarte(e)), 'sommet']);
    return l;
  }
};
