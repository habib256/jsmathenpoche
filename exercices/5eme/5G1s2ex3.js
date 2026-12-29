/*
 * 5G1s2ex3.js — « Symétrique d’un triangle (bis) »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const COMMUNS = ['exercices/communs/6G5', 'exercices/communs/5G1']; // chargés avant l'exercice, qui s'en sert dès sa définition

  const definir = function () {
    const g5 = MEP.g5, gc = MEP.gc;
    return gc.triangleGrille({
      id: '5G1s2ex3',
      titre: 'Symétrique d’un triangle (bis)',
      // Q1-3 : des sommets à gauche, à droite, au-dessus et au-dessous du centre ; Q4-5 : le centre est un sommet
      tirer: function (numero, alea) {
        const O = [8, 5], cotes = function (l, k) { return l.some(function (p) { return p[k] < O[k]; }) && l.some(function (p) { return p[k] > O[k]; }); };
        for (;;) {
          const q = { O: O, centre: numero < 4 ? -1 : alea.entier(0, 2) };
          q.points = [0, 1, 2].map(function (i) { return i === q.centre ? O : [alea.entier(2, 14), alea.entier(1, 9)]; });
          q.images = q.points.map(function (p) { return gc.image(p, O); });
          const hors = gc.enlever(q.points, q.centre), sym = gc.enlever(q.images, q.centre);
          if (!g5.ecartes(hors.concat(sym, [O]), 1.9) || g5.hauteur(q.points) < 1.7 || numero < 4 && !(cotes(q.points, 0) && cotes(q.points, 1))) continue;
          return gc.nommer(q, alea, false);
        }
      },
      aide: function (zone) { gc.aideTriangle(zone); gc.aideTriangle(zone, true); }
    });
  };

  if (typeof module !== 'undefined') module.exports = definir();
  else COMMUNS.reduce(function (avant, f) { return avant.then(function () { return MEP.charger(f + '.js'); }); }, Promise.resolve()).then(function () { MEP.lancer(definir()); });
})(typeof window !== 'undefined' ? window : global);
