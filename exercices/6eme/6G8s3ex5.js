/*
 * 6G8s3ex5.js — « Conversion des unités d’aire »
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
    id: '6G8s3ex5',
    titre: 'Conversion des unités d’aire',
    essais: 2,
    modules: ['champs', 'nombres', 'figures', 'exercices/communs/numeration', 'exercices/communs/6N1decimaux', 'exercices/communs/6G7volumes', 'exercices/communs/6G8aires'],
    remarques: { vide: 'Il faut saisir une réponse !', ecriture: 'Ton nombre est mal écrit ! Relis les consignes.', zeros: 'Supprime les zéros inutiles !' },
    messages: { faux: 'Faux !' },
    tirer: function (numero, alea) {
      const e = function (a, b) { return alea.entier(a, b); }, cinq = function () { return 10 * e(1, 9) + 5; }, quart = function () { return 25 * (2 * e(2, 7) + 1); };
      // [entier, puissance de dix, unité de départ, unité d'arrivée] ; unités : mm² (1) à km² (7).
      const u = numero === 6 ? e(2, 4) : numero === 9 ? e(4, 7) : e(3, 5);
      const t = {
        1: [e(2, 9), 0, 4, 3], 2: [e(2, 9), 0, 4, 5], 3: [e(2, 9), e(-2, -1), 4, 3], 4: [e(11, 99), e(1, 2), 1, 2], 5: [e(11, 99), e(-3, -2), 5, 4],
        6: [e(11, 99), e(1, 2), u, u + 1], 7: [cinq(), e(-3, -1), 4, 3], 8: [cinq(), e(-1, 1), u, u + 2], 9: [quart(), e(-1, 1), u, u - 2], 10: [quart(), e(1, 2), u, u + 2]
      }[numero];
      return MEP.volumes.question(t[0], t[1], MEP.aires.unite(t[2] - 1, true), MEP.aires.unite(t[3] - 1, true));
    },
    verifier: function (q, r) { return MEP.decimaux.conversion.verifier(q, r); },
    solution: function (q) { return MEP.decimaux.conversion.solution(q); },
    exemples: function (q) { return MEP.volumes.exemples(q); },
    explication: function (q) { return MEP.decimaux.conversion.explication(q); },
    consigne: function (q, champ) { return MEP.decimaux.conversion.consigne(q, champ); },
    saisie: { type: 'champs', touches: '1234567890, '.split(''), max: 24 },
    outils: ['conversion-aires'],
    regles: function (zone) { MEP.decimaux.regles(zone); },
    aide: function (zone) { MEP.aires.aideTableau(zone, true); }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
