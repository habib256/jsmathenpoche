/*
 * exercices/4eme/4G6s3ex1.js — tracer aux instruments une droite remarquable d’un triangle
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const COMMUNS = ['6G3figures', '6G3construire', '6G6construire', '5G2figures', '5G2droites', '4G6s3instruments']; // chargés avant l'exercice, qui s'en sert dès sa définition

  const definir = function () {
    const T = MEP.t5, I = MEP.inst4G6;
    return T.exerciceDroites({
      id: '4G6s3ex1',
      titre: 'Tracé d’une droite',
      nature: 'hauteur',
      messages: I.messages(),
      outilsPlan: I.OUTILS,
      modesPlan: ['point', 'droite'],
      // Médiatrice, médiane, hauteur, bissectrice, puis hauteur qui tombe en dehors d'un triangle obtusangle.
      tirer: function (numero, alea) {
        if (numero === 5) return I.tirerObtus(alea, [['hauteur', alea.un([1, 2])]]);
        return Object.assign(T.tirerDroites(alea, [[['mediatrice', 'mediane', 'hauteur', 'bissectrice'][numero - 1], alea.entier(0, 2)]]), { relative: numero === 2 && alea.un([true, false]) });
      },
      consigne: function (q) {
        const e = T.elements(q, q.demandes[0][1]), n = q.demandes[0][0], cote = '[' + e.na + e.nb + '].';
        return n === 'mediatrice' ? 'Trace la médiatrice du côté ' + cote : q.relative ? 'Trace la médiane relative au côté ' + cote : 'Trace la ' + { mediane: 'médiane', hauteur: 'hauteur', bissectrice: 'bissectrice' }[n] + ' issue du sommet ' + e.ns + '.';
      },
      aide: function (zone, c) { I.aide(zone, c && c.question ? c.question.demandes[0][0] : 'mediatrice'); }
    });
  };

  if (typeof module !== 'undefined') module.exports = definir();
  else COMMUNS.reduce(function (avant, f) { return avant.then(function () { return MEP.charger('exercices/communs/' + f + '.js'); }); }, Promise.resolve()).then(function () { MEP.lancer(definir()); });
})(typeof window !== 'undefined' ? window : global);
// Pour les tests : exercices/communs/6G3figures.js, exercices/communs/6G3construire.js, exercices/communs/6G6construire.js, exercices/communs/5G2figures.js, exercices/communs/5G2droites.js, exercices/communs/4G6s3instruments.js
