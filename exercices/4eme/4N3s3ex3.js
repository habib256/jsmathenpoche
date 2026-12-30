/*
 * 4N3s3ex3.js — « Puissances positives de 10 (découverte) »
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
    id: '4N3s3ex3',
    titre: 'Puissances positives de 10 (découverte)',
    questions: 5,
    essais: 2,
    modules: ['deroulement', 'champs', 'choix', 'nombres', 'nombres-reels', 'formules', 'formules-reponses', 'exercices/communs/6N4fractions', 'exercices/communs/5N3s5sommes', 'exercices/communs/4N2s5calculs', 'exercices/communs/4N3s1puissances'],
    remarques: { vide: 'Il faut écrire une réponse !', incomplet: 'Réponse incomplète !', ecriture: 'Ce nombre est mal écrit !', zeros: 'Supprime les zéros inutiles !', inutiles: 'Ces parenthèses sont inutiles !', calcul_oublie: 'Tu as oublié de calculer ton produit !' },
    messages: { e1: 'Une erreur !', e2: 'Deux erreurs !', e3: 'Trois erreurs !', e4: 'Quatre erreurs !', resultat: 'Le produit est correct, mais le résultat final est faux !', nombre: 'Le nombre de facteurs est incorrect !', produit: 'Le produit est faux !', faux: 'Corrige tes erreurs !' },
    preparer: function (alea) { return { p: alea.parmi(2, [4, 5, 6, 7, 8, 9]) }; },
    tirer: function (numero, alea, partie) {
      const P = MEP.puissances4N3, t = '10^(', s = partie.serie.p;
      if (numero === 1) return { genre: 'cases', corps: ['Complète :', '$10^(0) = {r1}$', '$10^(1) = {r2}$', '$10^(2) = {r3}$', '$10^(3) = {r4}$'], t: { r1: '1', r2: '10', r3: '100', r4: MEP.saisi(MEP.nb(1000)) }, plus: ' ', max: 7, expl: ['$10^(0) = 1$ et $10^(1) = 10$', '$10^(2) = 10×10 = 100$', '$10^(3) = 10×10×10 = ' + MEP.saisi(MEP.nb(1000)) + '$'] };
      if (numero === 2) return { genre: 'liste', b: '10', n: alea.entier(5, 7), maxi: 8, res: true };
      if (numero === 3) { const p = alea.entier(11, 19); return { genre: 'cases', corps: ['Complète :', '10 puissance ' + p + ' s’écrit sous forme décimale de la façon suivante :', 'le chiffre {r1} suivi de {r2} zéros.'], t: { r1: '1', r2: String(p) }, plus: 'n', max: 3, expl: ['$10^(' + p + ')$ est un produit de ' + p + ' facteurs égaux à 10. Chaque multiplication par 10 ajoute un zéro : c’est le chiffre 1 suivi de ' + p + ' zéros.'] }; }
      if (numero === 4) return { genre: 'cases', corps: ['Complète :', 'Une puissance de 10 d’exposant un entier naturel n différent de 0 s’écrit sous forme décimale de la façon suivante :', 'le chiffre {r1} suivi de {r2} zéros.'], t: { r1: '1', r2: 'n' }, plus: 'n', max: 3, expl: ['$10^(n)$ est un produit de n facteurs égaux à 10 : c’est le chiffre 1 suivi de n zéros.'] };
      return P.dix(s[0], s[1], P.REGLE_DIX);
    },
    aide: function (zone) { MEP.puissances4N3.aideDix(zone, 10); zone.append(MEP.puissances4N3.p('Pour tout nombre a différent de 0, $a^(0) = 1$ et $a^(1) = a$. Exemples : $25^(0) = 1$ et $25^(1) = 25$.')); }
  };

  // Chaque question suit son genre : voir MEP.puissances4N3.genres.
  ['verifier', 'fautes', 'solution', 'exemples', 'consigne', 'saisie', 'explication'].forEach(function (nom) {
    exo[nom] = function (q) { const g = MEP.puissances4N3.genres[q.genre]; return g[nom].apply(g, arguments); };
  });

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
