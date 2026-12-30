/*
 * tests/constructions/4G2s2ex7.js — cas de test
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
'use strict';
const { point, vers } = require('./4G2-outils.js');
module.exports = {
  cas: (q, juste, { exo, avec, geo }) => {
    const P = q.P, n = q.n, faire = (p, nom) => avec(juste, {}, [point(p, nom)]);
    if (q.grille) return [[faire(vers(P.I, 1.5, 1.5), n.I), 'juste'], [avec(juste, {}, []), 'absent'], [faire([P.I[0] + 0.1 * (P.B[0] - P.A[0]), P.I[1] + 0.1 * (P.B[1] - P.A[1])], n.I), 'milieu'], [faire(vers(P.I, 0, 20), n.I), 'dehors'], [faire(P.J, n.I), 'dehors']];
    return [[faire(vers(P.C, 3, 3), n.C), 'juste'], [faire(P.C, n.I), 'juste'], [faire([P.C[0], 2 * P.A[1] - P.C[1]], n.C), 'juste'], // de l'autre côté de [AB]
      [faire(P.J, n.J), 'absent'], [faire(geo.polaire(P.B, 3 * q.l.BC, geo.cap(P.B, P.C) + 25), n.C), 'une'], [faire([0.4, 0.5, 0.3, 1.5, 1.7].map(k => [P.B[0] + k * (P.C[0] - P.B[0]), P.B[1] + k * (P.C[1] - P.B[1])]).find(p => exo.ecarts(q, p).length === 2), n.C), 'deux']];
  }
};
