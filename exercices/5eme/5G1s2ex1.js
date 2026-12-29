/*
 * 5G1s2ex1.js — « Symétrique d’un point »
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
    return gc.pointGrille({
      id: '5G1s2ex1',
      titre: 'Symétrique d’un point',
      // Q1-3 : points alignés à l'horizontale ; Q4-6 : à la verticale ; ensuite : en biais
      tirer: function (numero, alea) {
        const dx = numero < 4 ? alea.entier(2, 6) : numero < 7 ? 0 : alea.entier(2, 6), dy = numero < 4 ? 0 : alea.entier(2, 4);
        const u = [alea.signe() * dx, alea.signe() * dy], O = [alea.entier(1 + dx, g5.COLONNES - 1 - dx), alea.entier(1 + dy, g5.LIGNES - 1 - dy)];
        const q = { noms: alea.lettres(3), O: O, A: [O[0] + u[0], O[1] + u[1]] };
        q.S = gc.image(q.A, O);
        return q;
      },
      consigne: function (q) { return 'Place, dans le quadrillage, le point ' + q.noms[2] + ', symétrique du point ' + q.noms[0] + ' par rapport au point ' + q.noms[1] + '.'; },
      aide: gc.aideDeplacement
    });
  };

  if (typeof module !== 'undefined') module.exports = definir();
  else COMMUNS.reduce(function (avant, f) { return avant.then(function () { return MEP.charger(f + '.js'); }); }, Promise.resolve()).then(function () { MEP.lancer(definir()); });
})(typeof window !== 'undefined' ? window : global);
