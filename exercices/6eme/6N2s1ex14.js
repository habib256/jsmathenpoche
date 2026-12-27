/*
 * 6N2s1ex14.js — « Multiplication par 10, 100, 1 000 »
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
  const BORNES = [[1, 2, 2, 20, 2], [1, 2, 2, 20, 2], [1, 2, 10, 20, 2], [2, 2, 10, 20, 2], [2, 3, 2, 10, 2],
  [2, 3, 10, 20, 2], [2, 3, 30, 100, 2], [2, 3, 10, 100, 2], [1, 2, 2, 10, 3], [1, 2, 10, 20, 3]];

  const exo = {
    id: '6N2s1ex14',
    titre: 'Multiplication par 10, 100, 1 000',
    essais: 1,
    modules: ['nombres', 'exercices/communs/numeration', 'exercices/communs/6N2calcul'],
    tirer: function (numero, alea) { return MEP.calcul.tirerPuissances(BORNES[numero - 1], alea); },
    remarques: { vide: 'Il faut écrire une réponse !', ecriture: 'Ton nombre est mal écrit ! Vérifie les espaces entre les classes.', zeros: 'Supprime les zéros inutiles !' },
    verifier: function (q, reponse) { return MEP.numeration.verifier(reponse, MEP.calcul.produit(q)); },
    solution: function (q) { return MEP.saisi(MEP.calcul.produit(q)); },
    explication: function (q) { return MEP.calcul.expliquerPuissances(q); },
    consigne: function (q) { return q.facteurs.map(MEP.calcul.texte).join(' × ') + ' = {reponse}'; },
    saisie: { type: 'champs', touches: '1234567890 '.split(''), max: 12 },
    regles: function (zone) { MEP.numeration.regles(zone); },
    exemples: function (q) { return MEP.calcul.exemplesEspaces(MEP.calcul.produit(q)); },
    aide: function (zone) { MEP.calcul.aidePuissances(zone); }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
