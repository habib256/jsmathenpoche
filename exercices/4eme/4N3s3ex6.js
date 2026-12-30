/*
 * 4N3s3ex6.js — « Puissances négatives de 10 (application) »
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
    id: '4N3s3ex6',
    titre: 'Puissances négatives de 10 (application)',
    questions: 5,
    essais: 2,
    modules: ['deroulement', 'champs', 'choix', 'nombres', 'nombres-reels', 'formules', 'formules-reponses', 'exercices/communs/6N4fractions', 'exercices/communs/5N3s5sommes', 'exercices/communs/4N2s5calculs', 'exercices/communs/4N3s1puissances'],
    remarques: { vide: 'Il faut écrire une réponse !', incomplet: 'Réponse incomplète !', ecriture: 'Ce nombre est mal écrit !', zeros: 'Supprime les zéros inutiles !' },
    messages: { e1: 'Une erreur !', e2: 'Deux erreurs !' },
    // Dix exposants : les quatre premiers sont repris à la fin, sans répéter une question ; 10 exposant −1 n’est pas à la première question.
    preparer: function (alea) {
      const d = alea.parmi(2, [-2, -3, -4, -5, -6]), p = d.concat(alea.melange([-1, -2, -3, -4, -5, -6].filter(function (n) { return d.indexOf(n) < 0; })));
      return { p: p.concat(p.slice(1, 5)) };
    },
    tirer: function (numero, alea, partie) { const P = MEP.puissances4N3, s = partie.serie.p; return P.dix(s[2 * numero - 2], s[2 * numero - 1], numero < 3 ? P.REGLE_DIX_NEGATIF : ''); },
    aide: function (zone) { MEP.puissances4N3.aideDix(zone, 0, 8); }
  };

  // Chaque question suit son genre : voir MEP.puissances4N3.genres.
  ['verifier', 'fautes', 'solution', 'exemples', 'consigne', 'saisie', 'explication'].forEach(function (nom) {
    exo[nom] = function (q) { const g = MEP.puissances4N3.genres[q.genre]; return g[nom].apply(g, arguments); };
  });

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
