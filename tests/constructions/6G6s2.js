/*
 * tests/constructions/6G6s2.js — cas de test : médiatrices avec l’équerre ou le compas
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
'use strict';
module.exports = {
  cas: (q, juste, { exo, geo, avec }) => {
    const m = geo.milieu(q.a, q.b), c = geo.cap(q.a, q.b), t = juste.objets[juste.objets.length - 1], arcs = juste.objets.filter(o => o.type === 'arc');
    const droite = (p, cap, plus) => Object.assign({}, t, { a: p, b: geo.polaire(p, 100, cap) }, plus), un = (...a) => avec(juste, {}, arcs.concat(droite(...a)));
    const l = [[un(geo.polaire(m, -80, c + 90), c + 90), 'juste'], [un(m, c + 91.5), 'juste'], [avec(juste, {}, arcs), 'aucune'], [avec(juste, {}, arcs.concat(droite(m, c + 90), droite(q.a, c + 90))), 'trop']];
    const decale = geo.polaire(m, 9, c);
    if (exo.id === '6G6s2ex5') {
      const regle = { x: m[0], y: m[1], rotation: c + 90 };
      return l.concat([[un(m, c + 90, { bord: 'regle', poses: { equerre: t.poses.equerre, regle } }), 'juste'], [un(m, c + 90, { bord: null }), 'mal'], [un(m, c + 90, { bord: 'regle', poses: { regle } }), 'mal'],
        [un(decale, c + 90), 'milieu'], [un(m, c + 84), 'perp'], [un(decale, c + 80), 'faux']]);
    }
    // Autres rayons, cercles entiers, et deux paires d'arcs d'un même côté.
    const h = geo.distance(q.a, q.b) / 2, cercle = (p, r) => ({ type: 'arc', centre: p, rayon: r, depart: 0, balayage: 360 }), avecArcs = (a, d) => avec(juste, {}, a.concat(d || droite(m, c + 90)));
    const K = v => geo.polaire(m, v, c - 90), petit = (p, v) => ({ type: 'arc', centre: p, rayon: geo.distance(p, K(v)), depart: geo.cap(p, K(v)) - 12, balayage: 24 });
    l.push([avecArcs([cercle(q.a, h + 20), cercle(q.b, h + 20)]), 'juste'], [avecArcs([40, 100].reduce((r, v) => r.concat(petit(q.a, v), petit(q.b, v)), [])), 'juste']);
    l.push([avecArcs([]), 'compas'], [avecArcs([petit(q.a, 80), petit(q.b, 80)]), 'compas'], [avecArcs([cercle(q.a, h - 10), cercle(q.b, h - 10)]), 'compas']);
    const u = cercle(q.a, h + 40), v = cercle(q.b, h + 15), x = geo.intersections(u, v);
    l.push([avecArcs([u, v], { type: 'droite', a: x[0], b: x[1] }), 'ecart'], [un(decale, c + 90), 'faux'], [un(m, c + 80), 'faux']);
    return l;
  }
};
