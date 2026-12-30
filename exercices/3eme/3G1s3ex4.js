/*
 * 3G1s3ex4.js — « Parallélisme ou pas (à trous) »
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
    id: '3G1s3ex4',
    titre: 'Parallélisme ou pas (à trous)',
    questions: 5,
    essais: 2,
    large: true,
    modules: ['nombres', 'figures', 'champs', 'exercices/communs/6G3figures', 'exercices/communs/6G3construire', 'exercices/communs/4G2', 'exercices/communs/4G2s1preuves', 'exercices/communs/3G1s3calculs'],
    outils: ['calculatrice'],
    get remarques() { return MEP.thales3G1s3.remarques; },
    get messages() { return MEP.thales3G1s3.messages; },
    preparer: function (alea) { return MEP.thales3G1s3.serie(alea); },
    tirer: function (numero, alea, partie) { const s = partie.serie; return MEP.thales3G1s3.tirer(alea, { conf: s.conf[numero - 1], egal: s.egal[numero - 1], fraction: numero > 3 }); },
    solution: function (q) { return MEP.thales3G1s3.solution(q, true); },
    verifier: function (q, r) { return MEP.thales3G1s3.verifier(q, r, true); },
    fautes: function (q, r) { return MEP.thales3G1s3.fautes(q, r, true); },
    exemples: function (q) { return MEP.thales3G1s3.exemples(q, true); },
    explication: function (q) { return MEP.thales3G1s3.explication(q); },
    consigne: function (q, champ) { const K = MEP.thales3G1s3; return K.page(function (z) { K.figure(q, z); }, K.consigne(q, champ, true)); },
    saisie: function (q) { return MEP.thales3G1s3.saisie(q, true); },
    aide: function (zone) { MEP.thales3G1s3.aide(zone, true); }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
