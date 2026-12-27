/*
 * tests/constructions/6G3s6.js — cas de test : figures à déplacer et quadrilatères par les diagonales
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
'use strict';
const point = (p, nom) => ({ type: 'point', p, nom });
const NOMS = ['A', 'B', 'C', 'D'];
module.exports = {
  reponse: (plan, q, { exo }) => q.mobile ? { gestes: plan.gestes, etat: exo.mobile(q).but, texte: q.ordre && plan.gestes ? exo.solution(q) : '' } : plan,
  cas: (q, juste, { exo, geo, avec }) => {
    if (q.mobile) return deplacer(q, juste, exo, geo);
    const cote = (a, b) => ({ type: 'segment', a, b });
    // Construction faite avec d'autres points : ceux de f remplacent ceux de la figure juste.
    const autre = (f, sans) => { const P = Object.assign({}, q.P, f); return avec(juste, {}, q.noms.map(n => point(P[n], n)).concat(sans ? [] : NOMS.map((n, i) => cote(P[n], P[NOMS[(i + 1) % 4]])))); };
    const l = [[autre({}), 'juste'], [autre({}, true), 'trace'], [avec(juste, {}, []), 'absent']], P = q.P, id = exo.id;
    const droites = avec(juste, {}, q.noms.map(n => point(P[n], n)).concat(NOMS.map((n, i) => ({ type: 'droite', a: P[n], b: P[NOMS[(i + 1) % 4]] }))));
    l.push([droites, 'juste']);
    const loin = (n, d, c) => ({ [n]: geo.polaire(P[n], d, c) }), O = P.O || P.I || geo.milieu(P.A, P.C), sur = (n, k) => [O[0] + k * (P[n][0] - O[0]), O[1] + k * (P[n][1] - O[1])];
    if (id === '6G3s6ex5') {
      const n = q.noms[q.noms.length - 1], axe = geo.cap(P.B, P.D);
      if (n === 'C') l.push([autre(loin('C', 25, axe)), 'cotes'], [autre({ C: geo.polaire(P.B, geo.distance(P.A, P.B), geo.cap(P.B, P.C) + 14) }), 'equidistant']);
      else l.push([autre(loin(n, 20, axe)), 'juste'], [autre(loin(n, 20, axe + 90)), 'equidistant'], [autre({ D: geo.symetrique(P.B, P.A, P.C) }), 'losange'], [autre({ D: P.B }), 'confondus']);
      if (q.noms.length === 2) l.push([autre(Object.assign(loin('B', 20, axe + 90), loin('D', 20, axe + 90))), 'cotes'], [autre({ B: P.D, D: P.B }), 'juste']);
    } else if (id === '6G3s6ex6') {
      const axe = q.rang === 2 || q.rang === 5 ? 'BD' : 'AC', trav = axe === 'AC' ? 'BD' : 'AC', c = geo.cap(P[axe[0]], P[axe[1]]), t = trav[1];
      if (q.rang !== 2) l.push([autre({ [t]: sur(t, 1.4) }), 'milieu']);
      if (q.rang === 1) { l.push([autre({ B: sur('B', 1.3), D: sur('D', 1.3) }), 'longueur'], [autre({ B: P.D, D: P.B }), 'juste'], [autre({ B: geo.polaire(O, 3 * q.l.OB, c + 80), D: geo.polaire(O, 3 * q.l.OB, c + 260) }), 'perp']); }
      if (q.rang === 2) l.push([autre({ B: sur('B', 1.3) }), 'longueur'], [autre({ I: geo.polaire(P.I, 8, c + 90), B: geo.polaire(P.B, 8, c + 90), D: geo.polaire(P.D, 8, c + 90) }), 'milieu'], [autre({ B: P.D, D: P.B }), 'longueur'], [autre({ B: geo.polaire(O, 3 * q.l.IB, c + 170), D: geo.polaire(O, 3 * q.l.ID, c - 10) }), 'perp']);
      if (q.rang > 2) {
        const tourner = (n, d) => geo.polaire(O, geo.distance(O, P[n]), geo.cap(O, P[n]) + d);
        l.push([autre(q.rang === 4 ? { B: tourner('B', 8), D: tourner('D', 8) } : { [axe[0]]: tourner(axe[0], 8), [axe[1]]: tourner(axe[1], 8) }), 'perp'],
          [autre({ [axe[1]]: geo.symetrique(P[axe[0]], P[trav[0]], P[trav[1]]) }), 'losange'], [autre({ [axe[1]]: tourner(axe[1], 25) }), 'alignes']);
        if (q.rang === 5) { const T = NOMS.reduce((r, n) => { r[n] = tourner(n, 40); return r; }, {}); l.push([autre(T), 'juste']); }
      }
    } else { // rectangle, losange, carré
      const [b, d] = q.noms.slice(-2), tourner = (n, a) => geo.polaire(O, geo.distance(O, P[n]), geo.cap(O, P[n]) + a), libre = id === '6G3s6ex7';
      l.push([autre({ [b]: P[d], [d]: P[b] }), 'juste'], [autre({ [d]: sur(d, 1.3) }), 'milieu'], [autre({ [b]: sur(b, 1.25), [d]: sur(d, 1.25) }), id === '6G3s6ex8' ? 'bd' : 'longueur'], [autre({ [b]: tourner(b, 9), [d]: tourner(d, 9) }), libre ? 'juste' : 'perp']);
      if (q.rang === 4 && id === '6G3s6ex8') l.push([autre({ C: sur('C', 1.2), B: [P.B[0] + 0.05 * (P.C[0] - P.A[0]), P.B[1] + 0.05 * (P.C[1] - P.A[1])], D: [P.D[0] + 0.05 * (P.C[0] - P.A[0]), P.D[1] + 0.05 * (P.C[1] - P.A[1])] }), 'ac']);
    }
    return l;
  }
};
function deplacer(q, juste, exo, geo) {
  const m = exo.mobile(q), e = m.but, un = f => ({ gestes: 3, texte: '', etat: Object.assign({}, e, f) }), id = exo.id;
  if (q.ordre) return [[{ gestes: 0, etat: e, texte: exo.solution(q) }, 'juste'], [{ gestes: 5, etat: e, texte: '' }, 'vide']].concat(q.ordre.filter(n => n !== exo.solution(q)).map(n => [{ gestes: 0, etat: e, texte: n }, q.genre === 'carre' || q.genre === 'losange' && n === 'cerfvolant' ? 'incomplet' : 'faux']));
  const P = m.points(e), milieu = P.I;
  if (id === '6G3s2ex5') {
    const s = v => { const r = {}; Object.keys(e).forEach(k => { r[k] = Array.isArray(e[k]) ? [e[k][0] + v, e[k][1]] : e[k]; }); return r; }, agrandi = {};
    Object.keys(e).forEach(k => { agrandi[k] = Array.isArray(e[k]) ? [360 + 1.2 * (e[k][0] - 360), 210 + 1.2 * (e[k][1] - 210)] : k === 'h' ? 1.2 * e.h : e[k]; });
    const l = [[un(s(9)), 'juste'], [un(agrandi), Object.keys(q.l).length === 2 ? 'deux' : 'une']];
    if (q.l.AD) l.push([un(q.genre === 'rectangle' ? { h: e.h + 12 } : { D: geo.polaire(e.D, 12, geo.cap(e.A, e.D)) }), 'une']);
    if (q.genre === 'cerfvolant') l.push([un({ D: geo.symetrique(e.D, e.A, [e.A[0] + 50, e.A[1]]) }), q.creux ? 'dehors' : 'dedans']);
    return l;
  }
  if (id === '6G3s6ex5') {
    const n = q.bouge, c = geo.cap(P.B, P.D);
    return n === 'C' ? [[un({ C: geo.polaire(P.C, 1.5, 0) }), 'juste'], [un({ C: geo.polaire(P.C, 25, c) }), 'cotes'], [un({ C: P.A }), 'confondus'], [un({ C: geo.polaire(P.B, geo.distance(P.A, P.B), geo.cap(P.B, P.C) + 14) }), 'equidistant']]
      : [[un({ D: geo.polaire(P.D, 15, c) }), 'juste'], [un({ D: geo.polaire(P.D, 15, c + 90) }), 'equidistant'], [un({ D: geo.symetrique(P.B, P.A, P.C) }), 'losange']];
  }
  if (id === '6G3s6ex8') return q.rang === 1 ? [[un({ cap: e.cap + 0.6 }), 'juste'], [un({ cap: e.cap + 180 }), 'juste'], [un({ cap: e.cap + 5 }), 'perp'], [un({ b: e.b + 9 }), 'milieu'], [un({ b: e.b + 9, d: e.d - 9 }), 'bd'], [un({ d: e.b }), 'confondus']]
    : [[un({ b: e.d, d: e.b }), 'juste'], [un({ c: e.c + 1 }), 'juste'], [un({ c: e.c + 12 }), 'ac'], [un({ b: e.b + 12 }), 'bd'], [un({ e: e.e + 9 }), 'milieu']];
  const T = a => ({ B: geo.polaire(milieu, geo.distance(milieu, P.B), geo.cap(milieu, P.B) + a), D: geo.polaire(milieu, geo.distance(milieu, P.D), geo.cap(milieu, P.D) + a) }), k = v => ({ B: geo.polaire(milieu, v * geo.distance(milieu, P.B), geo.cap(milieu, P.B)), D: geo.polaire(milieu, v * geo.distance(milieu, P.D), geo.cap(milieu, P.D)) });
  return [[un({ B: e.D, D: e.B }), 'juste'], [un(T(1)), 'juste'], [un(T(10)), exo.carre ? 'perp' : 'juste'], [un(k(1.2)), 'longueur'], [un({ D: geo.polaire(e.D, 20, 30) }), 'milieu']];
}
