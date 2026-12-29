/*
 * tests/constructions/5G2s4.js — cas de test : triangles à partir d’un côté, d’angles et de longueurs
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
'use strict';
const seize = require('./6G3s5.js');
const point = (p, nom) => ({ type: 'point', p, nom });
module.exports = {
  cas: (q, juste, outils) => {
    if (!q.conditions) return seize.cas(q, juste, outils); // 5G2s4ex1 : trois côtés
    const { geo, avec } = outils, { A, B, C } = q.P, nom = q.noms[2], un = p => avec(juste, {}, [point(p, nom)]);
    // Les erreurs sont comptées ici d'après les données, sans la fonction de l'exercice.
    const angle = (a, s, b) => Math.abs(geo.ecartAngle(geo.cap(s, a), geo.cap(s, b)));
    const code = p => {
      const P = { A, B, C: p };
      const n = q.conditions.filter(([s, v]) => s.length === 2 ? Math.abs(geo.distance(P[s[0]], P[s[1]]) - 3 * v) > 3 : Math.abs(angle(P[s[0]], P[s[1]], P[s[2]]) - v) > 2).length;
      return ['juste', 'une', 'deux'][n];
    };
    const miroir = geo.symetrique(C, A, B), l = [[un(geo.polaire(C, 0.7, 40)), 'juste'], [un(miroir), 'juste'], [avec(juste, {}, [{ type: 'segment', a: A, b: C }]), 'absent'], [un(geo.milieu(A, B)), 'confondus']];
    for (const p of [geo.polaire(A, geo.distance(A, C), geo.cap(A, C) + 7), geo.polaire(B, geo.distance(B, C), geo.cap(B, C) + 7), geo.polaire(A, geo.distance(A, C) + 25, geo.cap(A, C)), geo.polaire(B, geo.distance(B, C) + 25, geo.cap(B, C)), geo.polaire(C, 45, -60)]) l.push([un(p), code(p)]);
    return l;
  }
};
