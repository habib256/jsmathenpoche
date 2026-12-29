/*
 * 5G1s3ex5.js — « Symétrique autour d’un sommet du triangle »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const COMMUNS = ['exercices/communs/6G5', 'exercices/communs/5G1', 'exercices/communs/5G1construire']; // chargés avant l'exercice, qui s'en sert dès sa définition

  const definir = function () {
    const gc = MEP.gc;
    return gc.triangle({
      id: '5G1s3ex5',
      titre: 'Symétrique autour d’un sommet du triangle',
      methode: 'compas',
      sommet: true,
      // Le centre est l'un des trois sommets, au hasard ; les deux autres sont à plus de 3 cm de lui.
      tirer: function (numero, alea) {
        const q = gc.nommer(gc.tirerTriangle(alea, { min: 102, max: 222, centre: alea.entier(0, 2) }), alea, numero < 4);
        q.methode = 'compas';
        return q;
      }
    });
  };

  if (typeof module !== 'undefined') module.exports = definir();
  else COMMUNS.reduce(function (avant, f) { return avant.then(function () { return MEP.charger(f + '.js'); }); }, Promise.resolve()).then(function () { MEP.lancer(definir()); });
})(typeof window !== 'undefined' ? window : global);
