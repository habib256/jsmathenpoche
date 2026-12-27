/*
 * 6N2s2ex5.js — « Ordre de grandeur d’une différence »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;

  // Par question : multiplicateurs du premier terme (de, à), du deuxième (de, à), puis rang d'arrondi de chacun.
  const TIRAGES = [[2, 20, 1, 10, 100, 100], [2, 50, 1, 10, 100, 100], [2, 10, 1, 10, 1000, 100], [2, 10, 1, 10, 1000, 100], [2, 20, 1, 10, 1000, 1000],
  [2, 100, 1, 20, 1000, 1000], [2, 50, 1, 20, 10000, 10000], [2, 10, 1, 10, 10000, 1000], [2, 100, 1, 20, 100000, 10000], [2, 10, 1, 100, 100000, 10000]];

  const exo = {
    id: '6N2s2ex5',
    titre: 'Ordre de grandeur d’une différence',
    essais: 2,
    modules: ['champs', 'nombres', 'exercices/communs/numeration', 'exercices/communs/6N2grandeur'],
    tirer: function (numero, alea) {
      const t = TIRAGES[numero - 1];
      let g;
      do g = [alea.entier(t[0], t[1]) * t[4], alea.entier(t[2], t[3]) * t[5]]; while (g[0] <= g[1]); // jamais un ordre de grandeur nul
      return MEP.grandeur.question(numero, '−', g, [t[4], t[5]], alea);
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
        ['1 432 − 497', [['1 432', '1 400'], ['497', '500']], '1 400 − 500 = 900', '935'],
        ['22 005 − 398', [['22 005', '22 000'], ['398', '400']], '22 000 − 400 = 21 600', '21 607']
      ]);
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
