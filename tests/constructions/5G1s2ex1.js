/*
 * tests/constructions/5G1s2ex1.js — points mal placés sur le quadrillage
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
'use strict';
module.exports = {
  cas: (q, juste, { MEP }) => {
    const { g5, gc } = MEP, ecrire = p => ({ point: MEP.ecrirePoints([p]) }), entier = p => p.every(Number.isInteger) && p[0] >= 0 && p[1] >= 0 && p[0] <= g5.COLONNES && p[1] <= g5.LIGNES;
    const { A, O, S } = q, u = [A[0] - O[0], A[1] - O[1]], l = [[ecrire(A), 'cote'], [ecrire(O), 'cote'], [{ point: '' }, 'vide']];
    const m = [(A[0] + O[0]) / 2, (A[1] + O[1]) / 2], inverse = [A[0] + u[0], A[1] + u[1]], tourne = [O[0] + u[1], O[1] - u[0]], plus = [S[0] - Math.sign(u[0]), S[1] - Math.sign(u[1])];
    if (entier(m)) l.push([ecrire(m), 'milieu']);
    if (entier(inverse)) l.push([ecrire(inverse), 'ordre']);
    if (entier(tourne)) l.push([ecrire(tourne), 'aligne']);
    if (entier(plus) && (!u[0] || !u[1] || Math.abs(u[0]) === Math.abs(u[1]))) l.push([ecrire(plus), 'distance']);
    if (u[0] && u[1]) l.push([ecrire([S[0], A[1]]), 'aligne'], [ecrire([A[0], S[1]]), 'aligne']); // pliage
    const pres = u[0] ? [S[0], S[1] + 1] : [S[0] + 1, S[1]];
    if (gc.erreur(pres, q, 0.01) === 'faux') l.push([ecrire(pres), 'faux']);
    return l;
  }
};
