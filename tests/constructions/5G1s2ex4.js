/*
 * tests/constructions/5G1s2ex4.js — symétriques de segments mal tracés
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
'use strict';
module.exports = {
  cas: (q, juste, { MEP }) => {
    const s = MEP.lireSegments(juste.figure), ecrire = l => ({ figure: MEP.ecrireSegments(l) }), n = s.length, l = [[{ figure: '' }, 'vide']];
    const autre = [[0, 7], [1, 8]], encore = [[0, 8], [1, 7]]; // en biais, dans un coin
    const compter = t => t.figure.split(' ').length;
    if (n > 1) l.push([ecrire(s.slice(1)), 'incomplet']);
    if (!juste.figure.includes(MEP.ecrireSegments([autre]))) l.push([ecrire(s.slice(1).concat([autre])), 'faux'], [ecrire(s.concat([autre])), 'trop'], [ecrire(s.concat([autre, encore])), 'trop']);
    // Pliages : même nombre de segments, mais une autre figure (sauf pour les chiffres qui ont un axe).
    [0, 1].forEach(k => { const p = ecrire(q.base.map(t => t.map(x => MEP.gc.pliages(x, q.O)[k]))); if (p.figure !== juste.figure && compter(p) === n) l.push([p, 'faux']); });
    l.push([ecrire(s.map(t => [t[1], t[0]]).reverse()), 'juste']);
    return l;
  }
};
