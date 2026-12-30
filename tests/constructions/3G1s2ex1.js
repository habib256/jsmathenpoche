/*
 * tests/constructions/3G1s2ex1.js — cas de test
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
'use strict';
module.exports = {
  cas: (q, juste, { MEP, exo }) => {
    const n = q.n, [M, N] = exo.primes(q);
    if (q.numero === 5) {
      const c = o => ({ figure: MEP.ecrireConstruction(o) }), g = MEP.figureDe(exo.fig(q), juste.figure), ici = (p, dx) => ['point', Math.round(g.point(p)[0] * 10) / 10 + (dx || 0), Math.round(g.point(p)[1] * 10) / 10];
      return [[c({ [N]: ['symetrique', n.J, n.A], [M]: ['symetrique', n.I, n.A] }), 'juste'], [c({ [M]: ici(M), [N]: ici(N) }), 'deforme'], [c({ [M]: ['symetrique', n.J, n.A], [N]: ['symetrique', n.I, n.A] }), 'echange'],
        [c({ [M]: ['symetrique', n.I, n.B], [N]: ['symetrique', n.J, n.C] }), 'construction'], [c({ [M]: ['milieu', n.A, n.B], [N]: ['milieu', n.A, n.C] }), 'construction'], [c({ [M]: ['symetrique', n.I, n.A] }), 'absent']];
    }
    const f = exo.fig(q), e = t => MEP.ecrireFigure(f, { [n.I]: t });
    return [[{ figure: juste.figure, c: 'non' }, 'egaux'], [{ figure: e(q.numero === 2 ? 0.7 : 0.7), c: 'non' }, 'egaux'], [{ figure: e(0.7), c: 'oui' }, 'juste'], [{ figure: e(0.3), c: 'oui' }, 'place'], [{ figure: '', c: 'oui' }, 'vide'], [{ figure: juste.figure, c: '' }, 'choix']];
  }
};
