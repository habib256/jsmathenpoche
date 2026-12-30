/*
 * 3N8s5ex3.js — « Problèmes générateurs (tarifs) »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const A = function () { return MEP.affines3N8s4; };
  const S = function () { return MEP.systemes3N4; };
  const exo = {
    id: '3N8s5ex3',
    titre: 'Problèmes générateurs (tarifs)',
    questions: 10,
    essais: 2,
    modules: ['expressions', 'formules', 'equations', 'nombres-reels', 'choix', 'exercices/communs/3N4s1systemes', 'exercices/communs/3N8s4affines'],
    get remarques() { return A().remarques(); },
    get messages() { return A().messages(['faux']); },
    outils: ['calculatrice'],
    // Comme 3N8s4ex1 ; trois des cinq tarifs comportent une partie fixe
    preparer: function (alea) { return A().preparerTarifs(alea, true); },
    tirer: function (numero, alea, partie) { return A().tirerTarif(numero, alea, partie.serie); },
    aide: function (zone) {
      A().aide(zone, ['Regarde bien si le tarif comporte une partie fixe (un forfait), à payer une seule fois.', 'Exemple : une piscine demande un abonnement de 20 €, puis 2 € par entrée.', 'Pour 7 entrées, on paie $20+2×7 = 34$ euros. Pour $x$ entrées, on paie $20+2×x$ euros, c’est-à-dire $2x+20$ euros.', 'La fonction qui à $x$ associe $2x+20$ est une fonction affine. Sans partie fixe, on obtient une fonction linéaire, comme $2x$.', 'Prendre 60 % d’un nombre, c’est le multiplier par $60÷100 = 0,6$ : 60 % de $x$ s’écrit $0,6x$.']);
    }
  };
  // Les autres fonctions sont communes aux exercices : voir exercices/communs/3N8s4affines.js.
  ['verifier', 'fautes', 'solution', 'autresJustes', 'exemples', 'consigne', 'explication', 'saisie'].forEach(function (nom) {
    if (!exo[nom]) exo[nom] = function () { return MEP.affines3N8s4[nom].apply(exo, arguments); };
  });

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
