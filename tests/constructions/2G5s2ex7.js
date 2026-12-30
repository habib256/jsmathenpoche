/*
 * tests/constructions/2G5s2ex7.js — cas des images de droites, demi-droites, segments et points alignés
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
'use strict';
module.exports = {
  cas: (q, juste, { MEP, exo }) => {
    const n = q.numero, a = q.a, b = q.b, c = q.c, A = a + '’', B = b + '’', C = c + '’', k = o => ({ figure: MEP.ecrireConstruction(o) }), im = (x, s) => ['image', x, 'rotation', 'O', q.angle, s || 'direct'];
    if (n < 7 && n % 2) return [[Object.assign({}, juste, { a: 'depart' }), 'faux'], [Object.assign({}, juste, { a: 'cercle' }), 'faux'], [Object.assign({}, juste, { figure: '' }), 'incomplet'], [{ figure: '', a: '' }, 'vide']];
    if (n < 7) {
      const g = { 2: 'droite', 4: 'demi-droite', 6: 'segment' }[n], l = [[k({ [A]: im(a), [B]: im(b) }), 'trait'], [k({ [A]: im(a), [B]: im(b), e: im('d') }), 'juste'], [k({ [A]: im(a), [B]: im(b), e: [g, a, B] }), 'trait'], [k({ [A]: im(b), [B]: im(a), e: [g, A, B] }), 'noms'], [k({ e: im('d') }), 'images'], [{ figure: '' }, 'vide']];
      return n === 4 ? l.concat([[k({ [A]: im(a), [B]: im(b), e: [g, B, A] }), 'trait']]) : l;
    }
    const X = n === 7 ? B : C, x = n === 7 ? b : c, p = MEP.figureDe(exo.depart(q), juste.figure).point(X).map(v => Math.round(v * 100) / 100), l = [[k({ [X]: ['point', p[0], p[1]] }), 'deforme'], [k({ [X]: ['milieu', a, 'O'] }), 'faux'], [k({ c1: ['cercle', A, a, x] }), 'absent'], [{ figure: '' }, 'vide']];
    if (n < 10) [1, 2].forEach(i => { const r = k({ c1: ['cercle', A, a, x], [X]: ['intersection', n === 8 ? A + B : 'e', 'c1', i] }); if (r.figure !== juste.figure && n !== 8) l.push([r, 'cote']); });
    return l;
  }
};
