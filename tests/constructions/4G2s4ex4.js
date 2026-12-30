/*
 * tests/constructions/4G2s4ex4.js — cas de test
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
'use strict';
module.exports = {
  cas: (q, juste, { MEP, exo }) => {
    const c = o => ({ figure: MEP.ecrireConstruction(o) }), ici = p => ['point', Math.round(p[0] * 10) / 10, Math.round(p[1] * 10) / 10];
    // Loin des deux triangles semblables : parallèle à (AB), ou angles échangés.
    const carre = (a, b) => (a[0] - b[0]) ** 2 + (a[1] - b[1]) ** 2, autre = q.numero === 1 ? 1 - (1 - q.m) * carre(q.B, q.C) / carre(q.A, q.C) : 0, loin = [0.1, 0.2, 0.8, 0.9].find(t => Math.abs(t - q.m) > 0.1 && Math.abs(t - autre) > 0.06);
    if (q.numero === 1) return [
      [c({ d2: ['parallele', 'BA', 'M'], N: ['intersection', 'AC', 'd2'] }), 'juste'],
      [c({ N: ['sur', 'AC', q.m] }), 'deforme'], [c({ N: ['sur', 'AC', loin] }), 'faux'], [c({ d1: ['parallele', 'AB', 'M'] }), 'absent']];
    if (q.genre !== 'trame') {
      const g = MEP.figureDe(exo.depart(q), juste.figure), D = g.point('D'), E = g.point('E'), F = g.point('F'), X = q.grand ? 'AC' : 'AB';
      const l = [[c({ d1: ['parallele', 'BC', 'D'], d2: ['parallele', X, 'E'], F: ['intersection', 'd1', 'd2'] }), 'juste'], // angles échangés
        [c({ F: ici(F) }), 'deforme'], [c({ F: ['milieu', 'D', 'E'] }), 'faux'], [c({ F: ici([(D[0] + E[0]) / 2, F[1] - 40]) }), 'faux'], [c({ d1: ['parallele', X, 'D'] }), 'absent']];
      const d = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]), t = [d(q.A, q.B), d(q.B, q.C), d(q.C, q.A)].sort((a, b) => a - b), de = d(D, E), k = q.grand ? de / t[2] : de / t[0];
      if (q.grand ? k < 0.98 : k > 1.02) {
        const r = q.grand ? [t[0] * k, t[1] * k] : [t[1] * k, t[2] * k], x = (r[0] * r[0] - r[1] * r[1] + de * de) / (2 * de), y = Math.sqrt(r[0] * r[0] - x * x), u = [(E[0] - D[0]) / de, (E[1] - D[1]) / de];
        const p = [1, -1].map(s => [D[0] + u[0] * x - s * u[1] * y, D[1] + u[1] * x + s * u[0] * y]).filter(z => z[0] > 20 && z[0] < 700 && z[1] > 20 && z[1] < 400)[0];
        if (p) l.push([c({ F: ici(p) }), 'taille']);
      }
      return l;
    }
    const e = p => ({ figure: MEP.ecrireFigure(exo.fig(q), { [q.n.D]: [p[0] * 30, p[1] * 30] }) }), S = q.t.S, x = S[0] === q.t.E[0] ? q.t.F[0] : S[0], l = [[e([S[0], S[1] - 1]), 'faux'], [e([S[0] + 1, S[1]]), 'faux'], [e([S[0], 12]), 'faux'], [e([x, S[1]]), 'juste']];
    if (x === S[0]) l.push([{ figure: juste.figure + '' }, 'juste']);
    for (let i = 1; i < 23; i++) for (let j = 1; j < 13; j++) { const v = exo.juger(q, [i, j]); if (v !== 'faux' && (i !== S[0] || j !== S[1])) l.push([e([i, j]), v]); }
    return l;
  }
};
