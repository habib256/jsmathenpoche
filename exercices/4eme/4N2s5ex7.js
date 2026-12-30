/*
 * 4N2s5ex7.js — « Divisions de fractions (à trous, bis) »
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
    id: '4N2s5ex7',
    titre: 'Divisions de fractions (à trous, bis)',
    essais: 2,
    modules: ['deroulement', 'champs', 'choix', 'nombres', 'nombres-reels', 'formules', 'exercices/communs/6N4fractions', 'exercices/communs/4N2s5calculs'],
    outils: ['calculatrice'],

    tirer: function (numero, alea, partie) { return MEP.divisions4N2.tirer(numero, alea, partie, { bornes: true, communs: true, signes: true }); },
    consigne: function (q) { return [MEP.divisions4N2.p('Calcule ce quotient de nombres relatifs en le transformant en produit :'), MEP.divisions4N2.enonce(q)]; },
    temps: function (q) { return [MEP.divisions4N2.tempsProduit(q, { relatifs: true }), MEP.divisions4N2.tempsResultat()]; },
    aide: function (zone) { MEP.divisions4N2.aideDivision(zone, true); }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
