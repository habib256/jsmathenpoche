/*
 * 6N3s1ex3.js — « Additions de tête (avec chronomètre) »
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
    id: '6N3s1ex3',
    titre: 'Additions de tête (avec chronomètre)',
    essais: 1,
    modules: ['champs', 'nombres', 'exercices/communs/numeration', 'exercices/communs/6N1decimaux', 'exercices/communs/6N2calcul', 'exercices/communs/6N3mental'],
    duree: 18,
    presentation: function (zone) { MEP.calcul.presentation(zone, 'Additions de tête', 'Tu vas calculer dix additions. Tu as 18 secondes pour chacune.', '10,7 + 8,52 = 19,22.'); },
    remarques: { vide: 'Il faut écrire une réponse !', ecriture: 'Ton nombre est mal écrit ! Relis les consignes.', zeros: 'Supprime les zéros inutiles !' },
    tirer: function (numero, alea) { return MEP.mental.tirerSomme(numero, alea); },
    verifier: function (q, reponse) { return MEP.mental.verifier(q, reponse); },
    solution: function (q) { return MEP.mental.solution(q); },
    explication: function (q) { return MEP.mental.expliquer(q); },
    consigne: function (q) { return MEP.mental.ecrire(q) + ' = {reponse}'; },
    saisie: { type: 'champs', touches: '1234567890, '.split(''), max: 10 },
    regles: function (zone) { MEP.decimaux.regles(zone); },
    exemples: function (q) { return MEP.mental.exemples(q); },
    aide: function (zone) { MEP.mental.aideSomme(zone); }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
