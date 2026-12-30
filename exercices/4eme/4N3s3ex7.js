/*
 * 4N3s3ex7.js — « Puissances de 10 (synthèse) »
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
    id: '4N3s3ex7',
    titre: 'Puissances de 10 (synthèse)',
    questions: 5,
    essais: 2,
    modules: ['deroulement', 'champs', 'choix', 'nombres', 'nombres-reels', 'formules', 'formules-reponses', 'exercices/communs/6N4fractions', 'exercices/communs/5N3s5sommes', 'exercices/communs/4N2s5calculs', 'exercices/communs/4N3s1puissances'],
    remarques: { vide: 'Il faut écrire une réponse !', incomplet: 'Réponse incomplète !', ecriture: 'Ce nombre est mal écrit !', zeros: 'Supprime les zéros inutiles !' },
    messages: { e1: 'Une erreur !', e2: 'Deux erreurs !' },
    preparer: function (alea) { for (;;) { const p = alea.melange([1, 2, 3, 4, 5, 6]); if (p[4] <= 5 && p[5] <= 4) return { p: p.concat(p.slice(0, 4)) }; } },
    tirer: function (numero, alea, partie) {
      const P = MEP.puissances4N3, s = partie.serie.p, signe = numero === 3 || numero === 5 ? -1 : 1, a = signe * s[2 * numero - 2], b = signe * s[2 * numero - 1];
      if (numero < 4) return P.dix(a, b);
      const x = '(−10)^(' + P.n(a) + ')', y = '−10^(' + P.n(b) + ')', v = P.v(x), w = P.v(y);
      return { genre: 'cases', corps: ['Donne l’écriture décimale :', '$' + x + ' = {r1}$', '$' + y + ' = {r2}$'], t: { r1: v, r2: w }, plus: '−, ', max: 17, expl: ['Avec les parenthèses, c’est −10 qui est répété. ' + Math.abs(a) + ' est un nombre ' + (a % 2 ? 'impair : le résultat est négatif' : 'pair : le résultat est positif') + ' :', '$' + x + ' = ' + v + '$', 'Sans parenthèses, c’est l’opposé de $10^(' + P.n(b) + ')$ :', '$' + y + ' = ' + w + '$'] };
    },
    aide: function (zone) { MEP.puissances4N3.aideDix(zone, 9, 8); MEP.puissances4N3.aideSigne(zone); }
  };

  // Chaque question suit son genre : voir MEP.puissances4N3.genres.
  ['verifier', 'fautes', 'solution', 'exemples', 'consigne', 'saisie', 'explication'].forEach(function (nom) {
    exo[nom] = function (q) { const g = MEP.puissances4N3.genres[q.genre]; return g[nom].apply(g, arguments); };
  });

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
