/*
 * tests/constructions/2N8s4ex11.js — cas de test : courbes proposées d’après deux tableaux
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
'use strict';
module.exports = {
  cas: (q, juste) => {
    const p = juste.courbe.split(' ').map(s => s.split(';').map(Number)), c = l => ({ courbe: l.map(v => v.join(';')).join(' ') }), n = p.length;
    const oppose = p.map(v => [v[0], -v[1] || 0]), haut = p.map(v => [v[0], v[1] + 1]);
    const l = [[{ courbe: '' }, 'vide'], [c(p.slice().reverse()), 'juste'], [c([[-5.5, p[0][1]]].concat(p.slice(1))), 'domaine'], [c(p.slice(0, -1).concat([[-6, 1]])), 'fonction']];
    if (n > 2) l.push([c([p[0], p[n - 1]]), 'nombre']);
    if (q.S.x.length > 2) l.push([c(haut), 'signes']);
    if (q.V.sens.length > 1 && q.S.x.length > 2) { // une valeur de plus au bord : même signe, autre variation
      const i = q.V.x[1] === p[1][0] ? 0 : n - 1, voisin = p[i ? n - 2 : 1][1], v = p.map(w => w.slice());
      if (voisin) { v[i][1] = Math.sign(voisin) * (Math.abs(p[i][1]) > Math.abs(voisin) ? .5 : 6); if (Math.abs(voisin) > .5 && v[i][1] !== voisin) l.push([c(v), 'variations']); }
    }
    l.push([c(oppose), q.V.sens.every(s => s === 'constante') ? 'signes' : 'tableaux']);
    if (n === 2 && p[0][1] !== p[1][1]) l.push([c([p[0], [0, (p[0][1] + p[1][1]) / 2], p[1]]), 'juste']); // un point de plus sur la même courbe
    return l;
  }
};
