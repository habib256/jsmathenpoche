/*
 * tests/constructions/4G2s3ex7.js — cas de test
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
'use strict';
const { point, vers } = require('./4G2-outils.js');
module.exports = {
  cas: (q, juste, { avec, geo }) => {
    const P = q.P, n = q.n, faire = (...l) => avec(juste, {}, l.map((p, i) => point(p, i ? undefined : n.M))), sur = k => [P.A[0] + k * (P.B[0] - P.A[0]), P.A[1] + k * (P.B[1] - P.A[1])], W = q.V === 'A' ? 'B' : 'A', k = q.V === 'A' ? q.k / q.d : 1 - q.k / q.d;
    return [[faire(vers(P.M, 1.5, -1.5)), 'juste'], [faire(P.N, P.M), 'juste'], [avec(juste, {}, []), 'absent'], [faire(P.N), 'hors'], [faire(sur(1 - k)), 'bout'], [faire(sur(k + (k > 0.5 ? -0.05 : 0.05))), 'faux'], [faire(P[W]), 'faux']];
  }
};
