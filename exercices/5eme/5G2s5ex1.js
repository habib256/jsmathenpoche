/*
 * 5G2s5ex1.js — « Médiatrices »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const COMMUNS = ['6G3figures', '6G3construire', '6G6construire', '5G2figures', '5G2droites']; // chargés avant l'exercice, qui s'en sert dès sa définition

  const definir = function () {
    const G = MEP.g3, T = MEP.t5;
    return T.exerciceDroites({
      id: '5G2s5ex1',
      titre: 'Médiatrices',
      nature: 'mediatrice',
      outilsPlan: ['crayon', 'gomme', 'compas'],
      tirer: function (numero, alea) { return T.tirerDroites(alea, [['mediatrice', [2, 0, 1, 2, 0][numero - 1]]]); },
      consigne: function (q) { const e = T.elements(q, q.demandes[0][1]); return 'Trace la médiatrice du côté [' + e.na + e.nb + '].'; },
      aide: function (zone) {
        T.phrases(zone, [T.definition('mediatrice'), 'Tous ses points sont à égale distance des deux extrémités du côté. On peut donc la tracer avec le compas.']);
        MEP.g6.aideCompas(zone);
      }
    });
  };

  if (typeof module !== 'undefined') module.exports = definir();
  else COMMUNS.reduce(function (avant, f) { return avant.then(function () { return MEP.charger('exercices/communs/' + f + '.js'); }); }, Promise.resolve()).then(function () { MEP.lancer(definir()); });
})(typeof window !== 'undefined' ? window : global);
// Pour les tests : exercices/communs/6G3figures.js, exercices/communs/6G3construire.js, exercices/communs/6G6construire.js, exercices/communs/5G2figures.js, exercices/communs/5G2droites.js
