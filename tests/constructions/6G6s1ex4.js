/*
 * tests/constructions/6G6s1ex4.js — cas de test : tracer les segments symétriques
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
'use strict';
module.exports = {
  cas: (q, juste, { MEP }) => {
    const finale = r => MEP.ecrireSegments(q.base.concat(MEP.lireSegments(r.figure))), e = l => ({ figure: MEP.ecrireSegments(l) }), t = q.traits, n = t.length, bouge = (p, dx) => [p[0] + (p[0] + dx > 14 || p[0] + dx < 0 ? -dx : dx), p[1]];
    const faux = [1, 2].map(k => t.map((s, i) => i ? s : [bouge(s[0], k), s[1]])).concat([t.map((s, i) => i ? s : [s[0], bouge(s[1], 1)]), t.map((s, i) => i ? s : [bouge(s[0], 1), bouge(s[1], 1)])]);
    const l = faux.map(e).filter(r => r.figure && r.figure.split(' ').length === n && r.figure !== juste.figure).map(r => [r, finale(r) === finale(juste) ? 'juste' : 'faux']) // un trait qui repasse sur la figure imprimée ne la change pas;
    const seul = [[0, 0], [14, 0], [14, 8], [0, 8]].map((p, i, c) => [p, c[(i + 1) % 4]]);
    const trop = seul.map(s => e(t.concat([s]))).find(r => r.figure.split(' ').length === n + 1);
    if (trop) l.push([trop, 'trop']);
    if (n > 1) l.push([e(t.slice(1)), 'incomplet']);
    return l.concat([[{ figure: '' }, 'vide']]);
  }
};
