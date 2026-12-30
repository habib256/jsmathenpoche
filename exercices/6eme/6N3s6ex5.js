/*
 * 6N3s6ex5.js — « Résolution (bis) »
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
    id: '6N3s6ex5',
    titre: 'Résolution (bis)',
    essais: 2,
    modules: ['champs', 'nombres', 'exercices/communs/numeration', 'exercices/communs/6N1decimaux', 'exercices/communs/6N3problemes'],
    outils: ['calculatrice'],
    outilsPour: function (q) { return q.numero > 4 ? ['calculatrice'] : []; }, // comme dans l’original
    remarques: { vide: 'Il faut écrire une réponse !', ecriture: 'Ton nombre est mal écrit ! Relis les consignes.', zeros: 'Supprime les zéros inutiles !' },
    preparer: function (alea) { return MEP.problemes.preparer(alea); },
    tirer: function (numero, alea, partie) { return Object.assign(MEP.problemes.tirer(numero, alea, partie.serie, 2), { numero: numero }); },
    verifier: function (q, reponse) { return MEP.problemes.verifier(q, reponse); },
    solution: function (q) { return MEP.problemes.solution(q); },
    explication: function (q) { return MEP.problemes.expliquer(q); },
    consigne: function (q, champ) { return MEP.problemes.consigne(q, champ); },
    saisie: { type: 'champs', touches: '1234567890, '.split(''), max: 9 },
    regles: function (zone) { MEP.decimaux.regles(zone); },
    exemples: function (q) { return MEP.problemes.exemples(q); },
    aide: function (zone) { MEP.problemes.aideDeux(zone); }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
