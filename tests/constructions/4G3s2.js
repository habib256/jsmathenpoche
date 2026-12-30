/*
 * tests/constructions/4G3s2.js — cas de test : distances
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
'use strict';
const cas = require('./4G3-cas.js');
const tout = cas.tout({
  tourner: (q, m, { exo }) => [[{ a: 4 }, 'sens'], [{ a: q.angle }, 'sens'], [{ a: q.angle }, 'vide', '']],
  placer: (q, m, { geo }) => { const A = q.n.A, p = m.but[A]; return [[{ [A]: geo.polaire(p, 60, q.cap) }, 'juste'], [{ [A]: geo.polaire(q.p, 3 * q.d, geo.cap(p, geo.projete(p, q.p, geo.polaire(q.p, 50, q.cap)))) }, 'juste'], [{ [A]: geo.polaire(p, 8, q.cap + 90) }, 'faux'], [{ [A]: q.depart }, 'faux']]; },
  sur: (q, m, { geo }) => { const A = q.n.A, p = m.but[A], I = q.I; return [[{ [A]: [2 * I[0] - p[0], 2 * I[1] - p[1]] }, 'juste'], [{ [A]: geo.polaire(p, 25, q.cap2) }, 'faux'], [{ [A]: q.depart }, 'vide']]; },
  deux: (q, m, { geo }) => { const A = q.n.A, p = m.but[A], C = q.C; return [[{ [A]: [2 * C[0] - p[0], 2 * C[1] - p[1]] }, 'juste'], [{ [A]: geo.polaire(p, 14, q.cap) }, 'seconde'], [{ [A]: geo.polaire(p, 14, q.cap + q.e) }, 'premiere'], [{ [A]: geo.polaire(C, 200, q.cap) }, 'faux']]; },
  egale: (q, m, { geo }) => { const A = q.n.A, p = m.but[A], C = q.C; return [[{ [A]: geo.polaire(C, 70, q.cap + q.e / 2 + 90) }, 'juste'], [{ [A]: geo.polaire(p, 30, q.cap + q.e / 2) }, 'juste'], [{ [A]: geo.polaire(p, 14, q.cap + q.e / 2 + 90) }, 'faux'], [{ [A]: q.depart }, 'faux']]; }
});
module.exports = {
  reponse: tout.reponse,
  cas: (q, juste, outils) => {
    const l = tout.cas(q, juste, outils), f = outils.exo.leurre(q);
    if (f) l.push([Object.assign(outils.avec(juste, {}, f.droites.map(d => ({ type: 'droite', a: d[0], b: d[1] }))), { texte: f.texte }), 'faux'], [Object.assign(outils.avec(juste, {}, []), { texte: 'oui' }), 'tracer']);
    if (q.genre === 'demi') l.push([outils.avec(juste, {}, [{ type: 'demi-droite', a: q.C, b: outils.geo.polaire(q.C, 100, q.cap + q.e / 2 + 180) }]), 'demi']);
    if (q.genre === 'tracer') return l.map(c => c[1] === 'vide' && c[0].texte === 'oui' ? [c[0], 'tracer'] : c);
    return l;
  }
};
