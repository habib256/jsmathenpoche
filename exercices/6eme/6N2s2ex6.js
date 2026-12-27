/*
 * 6N2s2ex6.js — « Ordre de grandeur d’un produit »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;

  // Par question : plus petit et plus grand multiplicateur, rang d'arrondi de chaque facteur, 1 pour un produit facile.
  const TIRAGES = [[1, 10, [10, 10]], [1, 10, [10, 100]], [1, 10, [10, 10], 1], [1, 10, [1000, 10]], [1, 10, [10, 1000]],
  [1, 15, [10, 100], 1], [1, 10, [1000, 100]], [1, 10, [100, 10, 10]], [1, 10, [10, 100, 100]], [1, 10, [1000, 10, 10], 1]];

  const exo = {
    id: '6N2s2ex6',
    titre: 'Ordre de grandeur d’un produit',
    essais: 2,
    modules: ['champs', 'nombres', 'exercices/communs/numeration', 'exercices/communs/6N2grandeur'],
    tirer: function (numero, alea) {
      const t = TIRAGES[numero - 1], g = t[2].map(function (r) { return alea.entier(t[0], t[1]) * r; });
      if (t[3]) alea.un([[2, 5], [4, 25], [8, 125]]).forEach(function (f, i) { g[i] = f * t[2][i]; }); // produits faciles : 2 × 5, 4 × 25, 8 × 125
      return MEP.grandeur.question(numero, '×', g, t[2], alea);
    },
    remarques: {
      vide: 'Il faut écrire une réponse !', ecriture: 'Ton nombre est mal écrit ! Attention aux espaces !', zeros: 'Supprime les zéros inutiles !',
      autre: function (q) { return MEP.grandeur.remarqueAutre(q); }
    },
    messages: {
      exact: function (q) { return MEP.grandeur.messageExact(q); },
      arrondi: function (q) { return MEP.grandeur.messageArrondi(q); },
      faux: 'Faux !'
    },
    verifier: function (q, reponse) { return MEP.grandeur.verifier(q, reponse); },
    solution: function (q) { return MEP.saisi(MEP.grandeur.solution(q)); },
    explication: function (q) { return MEP.grandeur.explication(q); },
    consigne: function (q) { return MEP.grandeur.consigne(q); },
    figure: function (q, zone) { return MEP.grandeur.figure(q, zone); },
    saisie: { type: 'champs', touches: '1234567890 '.split(''), max: 16 },
    regles: function (zone) { MEP.numeration.regles(zone); },
    exemples: function (q) { return MEP.grandeur.exemples(q); },
    aide: function (zone) {
      MEP.grandeur.aide(zone, 'Un ordre de grandeur est une valeur proche, facile à calculer de tête. On remplace chaque facteur par un nombre rond proche.', [
        ['119 × 301', [['119', '120'], ['301', '300']], '120 × 300 = 36 000', '35 819'],
        ['41 × 25 001 × 92', [['41', '40'], ['25 001', '25 000'], ['92', '90']], '40 × 25 000 = 1 000 000, puis 1 000 000 × 90 = 90 000 000', '94 303 772']
      ]);
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
