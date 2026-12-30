/*
 * tests/constructions/4G2s1ex2.js — cas de test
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
    const P = q.P, n = q.n, faire = (M, N) => avec(juste, {}, [point(M, n.M)].concat(N ? [point(N, n.N)] : [])), l = [];
    if (q.rang === 5) return [[faire(vers(P.M, 3, 3), vers(P.N, -3, 3)), 'juste'], [faire(P.N, P.M), 'echange'], [faire(vers(P.M, 0, 9), P.N), 'un'], [faire(P.B, P.C), 'deux'], [faire(P.M), 'absent']];
    l.push([faire(vers(P.M, 2, 2)), 'juste'], [avec(juste, {}, []), 'absent']);
    const c = q.cote || 'A' + q.centre, a = P[c[0]], b = P[c[1]], u = geo.polaire([0, 0], 12, geo.cap(a, b));
    if (q.cote) l.push([faire(vers(P.M, u[0], u[1])), 'milieu'], [faire(vers(P.M, -u[1], u[0])), 'dehors'], [faire(vers(P.M, 3.9, 0)), 'juste']);
    else l.push([faire(vers(P.M, u[0], u[1])), 'egales'], [faire(vers(P.M, -u[1], u[0])), 'alignes'], [faire(geo.milieu(a, b)), 'egales']);
    return l;
  }
};
