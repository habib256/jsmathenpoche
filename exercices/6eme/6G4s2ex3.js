/*
 * 6G4s2ex3.js — « Mesure à dix degrés »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;

  const exo = {
    id: '6G4s2ex3',
    titre: 'Mesure à dix degrés',
    essais: 2,
    modules: ['rapporteur', 'exercices/communs/6G4mesure'],
    messages: {
      place: 'Le rapporteur est mal placé !',
      unite: 'Tu as oublié l’unité de mesure !',
      ligne: 'Tu t’es trompé de ligne de graduation !',
      ecriture: 'L’écriture de ta réponse est incorrecte !',
      faux: 'Faux !'
    },
    // Mesure : un multiple de 10, de 10° à 180°.
    tirer: function (numero, alea) { return Object.assign(MEP.mesurer.situation(numero, alea), { mesure: 10 * alea.entier(1, 18) }); },
    // reponse : { texte, position du centre du rapporteur }
    verifier: function (q, r) { return MEP.mesurer.verifier(q, r); },
    solution: function (q) { return q.mesure + '°'; },
    reponseJuste: function (q) { return { texte: q.mesure + '°', position: q.sommet }; },
    exemples: function (q) { return MEP.mesurer.exemples(q); },
    explication: function (q) { return MEP.mesurer.explication(q); },
    consigne: function () { return 'Cet angle a pour mesure :'; },
    saisie: { type: 'pave', max: 5, accepte: /^[0-9°]$/, touches: ['1', '2', '3', '4', '5', '6', '7', '8', '9', '0', '°'] },
    rotationJuste: function (q) { return MEP.mesurer.rotationJuste(q); },
    figure: function (q, zone) { return MEP.mesurer.figure(q, zone, q.mesure, true); },
    aide: function (zone) {
      const M = MEP.mesurer;
      M.aide(zone, M.POSER.concat('Ici, toutes les mesures vont de dix en dix : le côté passe juste sur un nombre écrit.', M.VERIFIER, M.UNITE), true);
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
