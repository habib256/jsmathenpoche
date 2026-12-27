/*
 * tests/constructions/6G5s2ex1.js — points mal placés sur le quadrillage
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
'use strict';
module.exports = {
  cas: (q, juste, { MEP }) => {
    const g5 = MEP.g5, ecrire = p => ({ point: MEP.ecrirePoints([p]) }), dedans = p => p[0] >= 0 && p[1] >= 0 && p[0] <= g5.COLONNES && p[1] <= g5.LIGNES && p.every(Number.isInteger);
    const u = [q.S[0] - q.A[0], q.S[1] - q.A[1]], autres = q.axes.filter((d, i) => i !== q.cible).map(d => g5.sym(q.A, d)).filter(dedans);
    const l = [[ecrire(q.A), autres.some(p => g5.dist(p, q.A) < 1e-6) ? 'autreaxe' : 'cote']];
    autres.forEach(p => l.push([ecrire(p), 'autreaxe']));
    const libre = p => dedans(p) && g5.dist(p, q.S) > 0.1 && !autres.some(a => g5.dist(a, p) < 0.1);
    // Bonne distance, mais plus loin le long de l'axe.
    const axe = q.axes[q.cible], v = [axe.b[0] - axe.a[0], axe.b[1] - axe.a[1]].map(t => Math.abs(axe.b[0] - axe.a[0]) > 6 || Math.abs(axe.b[1] - axe.a[1]) > 6 ? Math.sign(t) : t);
    [1, -1].map(s => [q.S[0] + s * v[0], q.S[1] + s * v[1]]).filter(libre).forEach(p => l.push([ecrire(p), 'perp']));
    const pied = g5.pied(q.A, axe);
    if (pied.every(Number.isInteger) && libre(pied)) l.push([ecrire(pied), 'distance']);
    for (const d of [[1, 0], [0, 1], [-1, 0], [0, -1], [2, 1], [-2, -1]]) { const p = [q.S[0] + d[0], q.S[1] + d[1]]; if (libre(p)) l.push([ecrire(p), g5.erreur(p, q, 0.01)]); }
    l.push([{ point: '' }, 'vide']);
    return l;
  }
};
