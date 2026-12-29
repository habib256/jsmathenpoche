/*
 * 5G1s2ex4.js — « Symétrique d’une figure »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const COMMUNS = ['exercices/communs/6G5', 'exercices/communs/6G6quadrillage', 'exercices/communs/5G1']; // chargés avant l'exercice, qui s'en sert dès sa définition

  const definir = function () {
    const g5 = MEP.g5, g6 = MEP.g6, gc = MEP.gc;
    const exo = {
      id: '5G1s2ex4',
      titre: 'Symétrique d’une figure',
      questions: 5,
      modules: ['quadrillage', 'exercices/communs/6G5', 'exercices/communs/6G6quadrillage', 'exercices/communs/5G1'],
      // Un segment de plus à chaque question, à partir de deux ; aucun n'est vertical, ni parallèle à un autre, ni sur une droite qui passe par O.
      tirer: function (numero, alea) {
        const n = numero + 1;
        for (;;) {
          const O = [alea.entier(6, 8), alea.entier(3, 5)], a = Math.min(O[0], 14 - O[0]), b = Math.min(O[1], 8 - O[1]), base = [], pris = [O];
          for (let i = 0; i < 400 && base.length < n; i++) {
            const s = [0, 1].map(function () { return [O[0] + alea.entier(-a, a), O[1] + alea.entier(-b, b)]; }), tous = s.concat(gc.imageSegment(s, O)), d = gc.dist(s[0], s[1]);
            const pente = function (t) { return (t[1][1] - t[0][1]) / (t[1][0] - t[0][0]); };
            if (s[0][0] === s[1][0] || d < 1.5 || d > 6.5 || !g5.ecartes(tous.concat(pris), 0.9) || g5.loin(O, { a: s[0], b: s[1] }) < 0.3) continue;
            if (base.some(function (t) { return Math.abs(pente(t) - pente(s)) < 1e-9; })) continue;
            base.push(s);
            tous.forEach(function (p) { pris.push(p); });
          }
          if (base.length === n) return { O: O, base: base, traits: base.map(function (s) { return gc.imageSegment(s, O); }) };
        }
      },
      consigne: function (q) { return 'En traçant exactement ' + g6.NOMBRES[q.traits.length] + ' segments, trace le symétrique de la figure par rapport au point O.'; },
      explication: function () { return 'Le point O est le milieu de chaque segment qui joint un point de la figure à son symétrique.'; },
      saisie: function (q) { return gc.saisieSegments(q, 14, 8); },
      aide: function (zone) {
        g6.schemaQuadrillage(zone, 12, 6, 'points', 'Deux segments, et leurs symétriques en pointillés par rapport au point M', function (g, place) {
          const s = [[[1, 1], [4, 2]], [[2, 5], [5, 4]]], O = [6, 3];
          s.forEach(function (t) {
            [t, gc.imageSegment(t, O)].forEach(function (u, k) { MEP.svg('path', { d: 'M' + u.map(function (p) { return place(p[0], p[1]).join(' '); }).join('L'), fill: 'none', stroke: k ? '#a81414' : '#1c2733', 'stroke-width': 3.5, 'stroke-dasharray': k ? '9 5' : 'none' }, g); });
          });
          g6.fleches(g, place, [[[4, 2], [8, 4]], [[5, 4], [7, 2]]]);
          gc.dessinerCentre(g, place, O, 'M', [0, -22]);
        });
        g5.puces(zone, ['Pour chaque segment, cherche les symétriques de ses deux extrémités, puis joins-les.', 'Pour une extrémité, compte les points jusqu’au centre, puis refais le même déplacement à partir du centre.', 'Un segment et son symétrique sont parallèles et ont la même longueur : sers-t’en pour vérifier.']);
      }
    };
    return Object.assign(exo, g6.exerciceSegments(exo));
  };

  if (typeof module !== 'undefined') module.exports = definir();
  else COMMUNS.reduce(function (avant, f) { return avant.then(function () { return MEP.charger(f + '.js'); }); }, Promise.resolve()).then(function () { MEP.lancer(definir()); });
})(typeof window !== 'undefined' ? window : global);
