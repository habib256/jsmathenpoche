/*
 * 5G1s2ex5.js — « Symétriques des chiffres »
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
    // Chiffres d'un afficheur, 1 carreau de large et 2 de haut, avec le moins de segments possible.
    const H = [[0, 0], [1, 0]], M = [[0, 1], [1, 1]], B = [[0, 2], [1, 2]], G = [[0, 0], [0, 2]], D = [[1, 0], [1, 2]], GH = [[0, 0], [0, 1]], GB = [[0, 1], [0, 2]], DH = [[1, 0], [1, 1]], DB = [[1, 1], [1, 2]];
    const CHIFFRES = [[H, B, G, D], [D], [H, M, B, DH, GB], [H, M, B, D], [GH, M, D], [H, M, B, GH, DB], [H, M, B, G, DB], [H, D], [H, M, B, G, D], [H, M, B, GH, D]];
    const LONGS = ['713 705', '3 771 350', '53 773', '31 505', '351 073'];
    const exo = {
      id: '5G1s2ex5',
      titre: 'Symétriques des chiffres',
      questions: 5,
      modules: ['quadrillage', 'exercices/communs/6G5', 'exercices/communs/6G6quadrillage', 'exercices/communs/5G1'],
      large: true,
      // Q1-2 : un chiffre ; Q3-4 : un nombre de deux chiffres, sans 3, 4 ni 7 ; Q5 : un grand nombre
      tirer: function (numero, alea, partie) {
        const avant = partie && partie.precedentes ? partie.precedentes.map(function (p) { return p.nombre; }) : [];
        let t;
        do { t = numero < 3 ? String(alea.entier(0, 9)) : numero < 5 ? String(alea.un([1, 2, 5, 6, 8, 9])) + alea.un([0, 1, 2, 5, 6, 8, 9]) : alea.un(LONGS); } while (avant.indexOf(t) >= 0);
        const large = t.length * 2 - 1 - (t.split(' ').length - 1), O = [9, 4], x0 = numero < 5 ? alea.entier(1, 17 - large) : Math.floor((18 - large) / 2);
        const q = { nombre: t, chiffres: true, O: O, base: [] };
        let x = x0;
        t.split('').forEach(function (c) {
          if (c === ' ') { x += 1; return; }
          CHIFFRES[Number(c)].forEach(function (s) { q.base.push(s.map(function (p) { return [p[0] + x, p[1] + 1]; })); });
          x += 2;
        });
        q.traits = q.base.map(function (s) { return gc.imageSegment(s, O); });
        return q;
      },
      consigne: function (q) { return 'En traçant le moins de segments possible, trace le symétrique du ' + (q.nombre.length > 1 ? 'nombre ' : 'chiffre ') + q.nombre + ' par rapport au point O.'; },
      explication: function (q) { return 'Il faut ' + (q.traits.length > 1 ? 'au moins ' + q.traits.length + ' segments' : 'un seul segment') + '. Après un demi-tour autour de O, le haut est en bas, et la gauche est à droite.'; },
      remarques: { vide: 'Trace un segment avant de valider !', incomplet: 'Ta figure est incomplète !', trop: 'Tu peux réaliser la figure en traçant moins de segments !' },
      messages: { faux: function (q, r) { const n = exo.mauvais(q, r); return n > 10 ? 'Plus de dix erreurs !' : g6.erreurs(n); } },
      saisie: function (q) { return gc.saisieSegments(q, 18, 8); },
      aide: function (zone) {
        g6.schemaQuadrillage(zone, 10, 6, 'points', 'La lettre L et son symétrique, en pointillés, par rapport au point M', function (g, place) {
          const O = [5, 3], s = [[[2, 0], [2, 2]], [[2, 2], [3, 2]]];
          s.forEach(function (t) {
            [t, gc.imageSegment(t, O)].forEach(function (u, k) { MEP.svg('path', { d: 'M' + u.map(function (p) { return place(p[0], p[1]).join(' '); }).join('L'), fill: 'none', stroke: k ? '#a81414' : '#1c2733', 'stroke-width': 4, 'stroke-dasharray': k ? '9 5' : 'none' }, g); });
          });
          g6.fleches(g, place, [[[2, 0], [8, 6]], [[3, 2], [7, 4]]]);
          gc.dessinerCentre(g, place, O, 'M');
        });
        g5.puces(zone, ['Cherche le symétrique de chaque extrémité : compte les points jusqu’au centre, puis refais le même déplacement à partir du centre.', 'Tu peux aussi placer un premier point, puis tracer la suite à partir de lui, en faisant tout à l’envers : le haut devient le bas, la gauche devient la droite.', 'Trace chaque côté d’un seul trait, sans t’arrêter au milieu.', 'Tourne la tête, ou imagine un demi-tour, pour vérifier.']);
      }
    };
    return Object.assign(exo, g6.exerciceSegments(exo));
  };

  if (typeof module !== 'undefined') module.exports = definir();
  else COMMUNS.reduce(function (avant, f) { return avant.then(function () { return MEP.charger(f + '.js'); }); }, Promise.resolve()).then(function () { MEP.lancer(definir()); });
})(typeof window !== 'undefined' ? window : global);
