/*
 * 5G1s3ex2.js — « Symétrique d’un point »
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
    return gc.unPoint({
      id: '5G1s3ex2',
      titre: 'Symétrique d’un point',
      questions: 5,
      // Q1-3 : règle graduée ; Q4-5 : compas ; Q1 et Q4 : le point de départ est à gauche
      tirer: function (numero, alea) { return gc.tirerSymetrique(alea, numero < 4 ? 'regle' : 'compas', 99, 201, numero === 1 || numero === 4); },
      consigne: function (q) { return [MEP.html('p', {}, 'Place le point ' + q.noms[2] + ', symétrique du point ' + q.noms[0] + ' par rapport au point ' + q.noms[1] + '.'), MEP.html('p', {}, gc.AVEC[q.methode])]; },
      explication: gc.expliquer,
      etapes: function (q) { return gc.etapesPoint(q.methode, q.A, q.O, q.S, q.noms[0], q.noms[1], q.noms[2]); },
      aide: function (zone) { gc.aideConstruction(zone, 'regle'); zone.append(MEP.html('p', {}, 'Sans graduations, on reporte la distance avec le compas : pointe sur le centre, écartement jusqu’au point, puis un arc de l’autre côté.')); }
    });
  };

  if (typeof module !== 'undefined') module.exports = definir();
  else COMMUNS.reduce(function (avant, f) { return avant.then(function () { return MEP.charger(f + '.js'); }); }, Promise.resolve()).then(function () { MEP.lancer(definir()); });
})(typeof window !== 'undefined' ? window : global);
