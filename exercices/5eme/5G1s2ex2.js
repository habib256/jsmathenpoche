/*
 * 5G1s2ex2.js — « Symétrique d’un triangle »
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
      id: '5G1s2ex2',
      titre: 'Symétrique d’un triangle',
      // Q1-2 : triangle à gauche du centre ; Q3 : à droite ; Q4 : de part et d'autre, à la hauteur du centre ; Q5 : au-dessous
      tirer: function (numero, alea) {
        const O = [8, 5];
        for (;;) {
          const q = { O: O, centre: -1 };
          q.points = [1, 2, 3].map(function () {
            return [numero < 3 ? alea.entier(3, 7) : numero === 3 ? alea.entier(9, 13) : alea.entier(2, 14), numero < 4 ? alea.entier(1, 9) : numero === 4 ? alea.entier(3, 7) : alea.entier(6, 9)];
          });
          q.images = q.points.map(function (p) { return gc.image(p, O); });
          if (!g5.ecartes(q.points.concat(q.images, [O]), 1.9) || g5.hauteur(q.points) < 1.7) continue;
          if (numero === 4 && !(q.points.some(function (p) { return p[0] < 8; }) && q.points.some(function (p) { return p[0] > 8; }))) continue;
          return gc.nommer(q, alea, numero < 3);
        }
      },
      aide: function (zone) { gc.aideTriangle(zone); }
    });
  };

  if (typeof module !== 'undefined') module.exports = definir();
  else COMMUNS.reduce(function (avant, f) { return avant.then(function () { return MEP.charger(f + '.js'); }); }, Promise.resolve()).then(function () { MEP.lancer(definir()); });
})(typeof window !== 'undefined' ? window : global);
