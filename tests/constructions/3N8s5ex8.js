/*
 * tests/constructions/3N8s5ex8.js — tableaux et droites faux
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
'use strict';
module.exports = {
  cas: (q, juste, { MEP }) => {
    const A = MEP.affines3N8s4, change = o => Object.assign({}, juste, o), plus = (t, n) => MEP.saisi(MEP.lireRelatif(t).valeur.plus(n)), vide = {};
    Object.keys(juste).forEach(n => { vide[n] = ''; });
    const l = [[vide, 'vide'], [change({ y1: '' }), 'incomplet'], [change({ droite: '' }), 'tracer'], [change({ y1: plus(juste.y1, 1) }), 't1'], [change({ y1: plus(juste.y1, 1), y2: plus(juste.y2, 2) }), 't2'], [change({ y2: '5−' }), 'ecriture'],
      [change({ droite: MEP.droiteRepere(MEP.quotient(q.n, q.d), q.b + 1) }), 'trace'], [change({ droite: MEP.droiteRepere(MEP.quotient(-q.n, q.d), q.b) }), 'trace']];
    if (!q.x) {
      l.push([change({ x2: juste.x1, y2: juste.y1 }), 'memes'], [change({ x1: '10' }), 'domaine'], [change({ x1: '0,3' }), 'placer']);
      const autre = [-4, -2, 2, 4, 6].filter(X => A.ordonnee(q, X) !== null && A.demis(X) !== juste.x2)[0];
      if (autre !== undefined) l.push([change({ x1: A.demis(autre), y1: A.demis(A.ordonnee(q, autre)) }), 'juste']);
    }
    return l;
  }
};
