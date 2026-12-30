/*
 * tests/constructions/3G1s5ex1.js — cas de test
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
'use strict';
const { point, vers } = require('./4G2-outils.js');
module.exports = {
  cas: (q, juste, { avec }) => {
    const P = q.P, n = q.n, a = q.num, b = q.den, sur = k => [P.A[0] + k * (P.B[0] - P.A[0]), P.A[1] + k * (P.B[1] - P.A[1])];
    const faire = (m, m2) => avec(juste, {}, [point(m, n.M)].concat(m2 ? [point(m2, n.N)] : []));
    if (q.rang < 3) return [[faire(vers(P.M, 2, 2)), 'juste'], [avec(juste, {}, []), 'absent'], [faire(vers(P.M, 0, 25)), 'dehors'], [faire(sur(1 - a / b)), 'bout'], [faire(sur(a / b + (a / b > 0.5 ? -0.05 : 0.05))), 'faux'], [faire(sur(0.5)), 'faux']];
    return [[faire(P.N, P.M), 'juste'], [faire(vers(P.M, 2, 2), P.N), 'juste'], [faire(P.M), 'absent'], [faire(P.M, vers(P.M, 2, 1)), 'confondus'], [faire(vers(P.M, 0, 20), P.N), 'dehors'],
      [faire(P.M, sur(0.5)), 'un'], [faire(sur(b / (a + b)), sur(b / (b - a))), 'inverse'], [faire(sur(0.5), sur(0.02)), 'faux']];
  }
};
