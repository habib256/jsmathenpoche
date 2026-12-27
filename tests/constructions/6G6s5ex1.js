/*
 * tests/constructions/6G6s5ex1.js — cas de test : médiatrices au compas, puis sommets à déplacer
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
'use strict';
const compas = require('./6G6s2.js');
module.exports = {
  reponse: (plan, q, { exo }) => q.mobile ? { gestes: plan.gestes, etat: exo.mobile(q).but, texte: '' } : plan,
  cas: (q, juste, outils) => {
    if (!q.mobile) return compas.cas(q, juste, outils);
    const { geo } = outils, e = juste.etat, un = f => ({ gestes: 3, texte: '', etat: Object.assign({}, e, f) }), vers = (p, d, c) => geo.polaire(p, d, c), tourne = (p, a) => vers([360, 210], geo.distance([360, 210], p), geo.cap([360, 210], p) + a);
    const l = [[{ gestes: 2, texte: '', etat: { A: tourne(e.A, 70), B: tourne(e.B, 70), C: tourne(e.C, 70) } }, 'juste'], [un({ B: e.C, C: e.B }), 'juste'], [un({ A: [360, e.B[1] - 10] }), 'plat'], [un({ B: e.C }), 'plat']];
    if (q.rang === 5) return l.concat([[un({ A: vers(e.A, 3, 0) }), 'juste'], [un({ A: vers(e.A, 25, -90) }), 'equilateral'], [un({ A: vers(e.A, 25, 0) }), 'equilateral']]);
    return l.concat([[un({ A: vers(e.A, 40, 90) }), 'juste'], [un({ A: vers(e.A, 25, 0) }), 'isocele'], [un({ A: e.B, B: e.A }), 'sommet']]);
  }
};
