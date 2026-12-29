/*
 * 5G1s3ex3.js — « Symétrique d’un triangle (règle graduée) »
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
      id: '5G1s3ex3',
      titre: 'Symétrique d’un triangle (règle graduée)',
      methode: 'regle',
      // Q1 : à gauche du centre, une image déjà placée ; Q2 : à droite, règle déjà posée ; Q3-5 : de part et d'autre
      tirer: function (numero, alea) {
        const q = gc.nommer(gc.tirerTriangle(alea, { cote: numero === 1 ? -1 : numero === 2 ? 1 : 0, min: 66, max: numero < 3 ? 174 : 222, deja: numero === 1 ? 0 : -1 }), alea, numero < 4);
        q.methode = 'regle';
        if (numero === 2) q.regle = gc.pose(q.points[0], q.O);
        return q;
      }
    });
  };

  if (typeof module !== 'undefined') module.exports = definir();
  else COMMUNS.reduce(function (avant, f) { return avant.then(function () { return MEP.charger(f + '.js'); }); }, Promise.resolve()).then(function () { MEP.lancer(definir()); });
})(typeof window !== 'undefined' ? window : global);
