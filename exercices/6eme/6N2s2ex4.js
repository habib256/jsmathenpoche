/*
 * 6N2s2ex4.js — « Ordre de grandeur d’une somme »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;

  // Par question : plus petit et plus grand multiplicateur, puis rang d'arrondi de chaque terme.
  const TIRAGES = [[1, 10, [100, 100]], [1, 20, [100, 100]], [1, 10, [1000, 100]], [1, 20, [1000, 1000]], [10, 100, [1000, 1000]],
  [1, 10, [10000, 10000]], [1, 100, [10000, 1000]], [1, 10, [1000, 100, 100]], [1, 10, [100, 1000, 1000]], [1, 20, [10000, 1000, 1000]]];

  const exo = {
    id: '6N2s2ex4',
    titre: 'Ordre de grandeur d’une somme',
    essais: 2,
    modules: ['champs', 'nombres', 'exercices/communs/numeration', 'exercices/communs/6N2grandeur'],
    tirer: function (numero, alea) {
      const t = TIRAGES[numero - 1];
      return MEP.grandeur.question(numero, '+', t[2].map(function (r) { return alea.entier(t[0], t[1]) * r; }), t[2], alea);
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
      MEP.grandeur.aide(zone, 'Un ordre de grandeur est une valeur proche, facile à calculer de tête. On remplace chaque terme par un nombre rond proche.', [
        ['289 + 1 203', [['289', '300'], ['1 203', '1 200']], '300 + 1 200 = 1 500', '1 492'],
        ['375 + 1 821 + 799', [['375', '400'], ['1 821', '1 800'], ['799', '800']], '400 + 1 800 + 800 = 3 000', '2 995']
      ]);
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
