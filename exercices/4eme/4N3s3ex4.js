/*
 * 4N3s3ex4.js — « Puissances positives de 10 (application) »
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
    id: '4N3s3ex4',
    titre: 'Puissances positives de 10 (application)',
    questions: 5,
    essais: 2,
    modules: ['deroulement', 'champs', 'choix', 'nombres', 'nombres-reels', 'formules', 'formules-reponses', 'exercices/communs/6N4fractions', 'exercices/communs/5N3s5sommes', 'exercices/communs/4N2s5calculs', 'exercices/communs/4N3s1puissances'],
    remarques: { vide: 'Il faut écrire une réponse !', incomplet: 'Réponse incomplète !', ecriture: 'Ce nombre est mal écrit !', zeros: 'Supprime les zéros inutiles !' },
    messages: { e1: 'Une erreur !', e2: 'Deux erreurs !' },
    preparer: function (alea) { return { p: alea.melange([1, 2, 3, 4, 5, 6, 7, 8, 9, 10]) }; },
    tirer: function (numero, alea, partie) { const P = MEP.puissances4N3, s = partie.serie.p; return P.dix(s[2 * numero - 2], s[2 * numero - 1], numero < 3 ? P.REGLE_DIX : ''); },
    aide: function (zone) { MEP.puissances4N3.aideDix(zone, 12); }
  };

  // Chaque question suit son genre : voir MEP.puissances4N3.genres.
  ['verifier', 'fautes', 'solution', 'exemples', 'consigne', 'saisie', 'explication'].forEach(function (nom) {
    exo[nom] = function (q) { const g = MEP.puissances4N3.genres[q.genre]; return g[nom].apply(g, arguments); };
  });

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
