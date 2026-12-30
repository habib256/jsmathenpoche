/*
 * tests/constructions/3N8s6ex2.js — points mal placés
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
'use strict';
module.exports = {
  cas: (q, juste, { MEP }) => {
    const noms = Object.keys(juste), change = o => Object.assign({}, juste, o), vide = {}, pris = noms.map(n => juste[n]);
    const [libre, libre2] = [[-7, 7], [9, -7], [9, 7], [-7, -7]].map(p => MEP.pointRepere([p[0] * q.px, p[1] * q.py])).filter(p => pris.indexOf(p) < 0);
    noms.forEach(n => { vide[n] = ''; });
    return [[vide, 'vide'], [change({ E: '' }), 'incomplet'], [change({ A: libre }), 'e1'], [change({ E: libre2 }), 'e1'], [change({ A: libre, E: libre2 }), 'e2'], [change({ B: juste.A }), 'e1'], ...[3, 4, 5].map(k => [change(noms.slice(0, k).reduce((o, n, i) => { o[n] = [libre, libre2, libre, libre2, libre][i]; return o; }, {})), 'e' + k])];
  }
};
