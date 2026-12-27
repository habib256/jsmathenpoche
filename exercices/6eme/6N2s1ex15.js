/*
 * 6N2s1ex15.js — « Multiplication par 10, 100, 1 000 avec chronomètre »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;

  // Par question : exposants de 10 (de, à), nombre (de, à), nombre de facteurs.
  const BORNES = [[1, 2, 2, 20, 2], [1, 2, 2, 50, 2], [1, 3, 10, 100, 2], [2, 3, 10, 100, 2], [2, 5, 10, 100, 2],
  [2, 5, 100, 1000, 2], [2, 5, 10, 1000, 2], [2, 5, 10, 10000, 2], [1, 3, 10, 100, 3], [1, 3, 10, 100, 3]];

  const exo = {
    id: '6N2s1ex15',
    titre: 'Multiplication par 10, 100, 1 000 avec chronomètre',
    essais: 1,
    modules: ['nombres', 'exercices/communs/6N2calcul'],
    duree: 12, // secondes
    presentation: function (zone) { MEP.calcul.presentation(zone, 'Dix multiplications contre la montre', 'Tu as 12 secondes par multiplication par 10, 100, 1 000… Les espaces entre les classes se mettent tout seuls dans ta réponse.', '48 × 100 = 4 800'); },
    tirer: function (numero, alea) { return MEP.calcul.tirerPuissances(BORNES[numero - 1], alea); },
    remarques: { vide: 'Il faut écrire une réponse !', zeros: 'Supprime les zéros inutiles !' },
    verifier: function (q, reponse) { return MEP.calcul.verifier(reponse, MEP.calcul.produit(q)); },
    solution: function (q) { return String(MEP.calcul.produit(q)); },
    explication: function (q) { return MEP.calcul.expliquerPuissances(q); },
    consigne: function (q) { return q.facteurs.map(MEP.calcul.texte).join(' × ') + ' = {reponse}'; },
    saisie: { type: 'champs', touches: '1234567890'.split(''), max: 11, montrer: function (t) { return MEP.calcul.grouper(t); } },
    exemples: function (q) { return MEP.calcul.exemples(MEP.calcul.produit(q)); },
    aide: function (zone) { MEP.calcul.aidePuissances(zone); }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
