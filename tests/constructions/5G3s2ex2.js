/*
 * tests/constructions/5G3s2ex2.js — figures à déplacer et propriétés à compléter
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
'use strict';
module.exports = {
  reponse: (plan, q, { exo }) => { const r = exo.reponseJuste(q), n = plan.gestes; return { gestes: n && r.gestes, etat: r.etat, champs: n ? r.champs : {} }; },
  cas: (q, juste, { exo, geo, MEP }) => {
    const e = juste.etat, un = (etat, champs) => ({ gestes: 3, etat: Object.assign({}, e, etat), champs: champs || {} });
    const noms = Object.keys(juste.champs), ch = f => un({}, Object.assign({}, juste.champs, f));
    if (q.attendus) {
      const v = juste.champs[noms[0]];
      return [[ch({}), 'juste'], [ch({ [noms[0]]: '1' + v }), 'faux'], [ch({ [noms[1]]: '777' }), 'faux'], [ch({ [noms[0]]: '' }), 'incomplet'], [ch({ [noms[0]]: '0' + v }), 'zeros'], [ch({ [noms[0]]: ',' }), 'ecriture']];
    }
    if (q.attendu) {
      const l = [[ch({}), 'juste']], listes = exo.LISTES;
      noms.forEach(n => listes[q.listes[n]].filter(c => c[0] !== q.attendu[n]).forEach(c => l.push([ch({ [n]: c[0] }), q.attendu.d ? c[0] === 'x' ? 'deux' : 'double' : exo.messages.une && noms.length > 1 ? 'une' : 'faux'])));
      if (noms.length > 1) l.push([ch({ [noms[1]]: '' }), 'incomplet']);
      if (q.attendu.d) l.push([ch({ a: 'p', b: 'm', d: 'l' }), 'juste'], [ch({ a: 'm', b: 'm', d: 'm' }), 'triple'], [ch({ a: 'x', b: 'l', d: 'p' }), 'deux']);
      return l;
    }
    const agrandi = k => { const r = {}; Object.keys(e).forEach(n => { r[n] = Array.isArray(e[n]) ? [360 + k * (e[n][0] - 360), 210 + k * (e[n][1] - 210)] : n === 'h' && !q.double ? k * e.h : e[n]; }); return r; };
    const decale = {}; Object.keys(e).forEach(n => { decale[n] = Array.isArray(e[n]) ? [e[n][0] + 9, e[n][1]] : e[n]; });
    if (!MEP.g5o.dedans(q.genre, e, 18)) throw new Error('la figure de la correction sort de la feuille');
    const code = q.angle ? 'angle' : q.cible ? 'faux' : 'figure', l = [[un(decale), 'juste'], [q.angle ? un({ C: geo.polaire(e.B, geo.distance(e.B, e.C), geo.cap(e.B, e.C) + 5) }) : un(agrandi(1.2)), code]];
    if (q.cible && !q.diagonales) l.push([un({ A: geo.polaire(e.B, geo.distance(e.A, e.B) + 6, geo.cap(e.B, e.A)) }), 'imprecis'], [un({ C: geo.polaire(e.B, geo.distance(e.C, e.B), geo.cap(e.B, e.A) + 4) }), 'plat']);
    return l;
  }
};
