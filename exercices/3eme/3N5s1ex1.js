/*
 * 3N5s1ex1.js — « Tester une inégalité »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const I = function () { return MEP.inequations3N5; };
  const exo = {
    id: '3N5s1ex1',
    titre: 'Tester une inégalité',
    essais: 2,
    modules: ['champs', 'choix', 'expressions', 'formules', 'equations', 'nombres', 'nombres-reels', 'exercices/communs/3N5s1inequations'],
    outils: ['calculatrice'],
    get remarques() { return I().remarques([]); },
    get messages() { return I().messages(['faux']); },
    preparer: function (alea) { return I().typesTest(alea); },
    tirer: function (numero, alea, partie) {
      const q = I().tirerTest(numero, alea, partie.serie);
      q.bas = ['Pour $' + q.x + ' = ' + q.val + '$, l’inégalité suivante est-elle vérifiée ?', { l: [[null, q.relation]] }];
      q.corr = I().corrTest(q, q.vrai ? 'l’inégalité est vérifiée.' : 'l’inégalité n’est pas vérifiée.');
      return q;
    },
    aide: function (zone) {
      I().aide(zone, ['Remplace l’inconnue par sa valeur dans chaque membre, calcule, puis compare les deux résultats.', 'Exemple : pour $x = −3$, l’inégalité $−4x+12 > 7$ est-elle vérifiée ?', { l: [[null, '−4×(−3)+12 = 12+12 = 24']] }, '$24 > 7$ est vrai : l’inégalité est vérifiée.',
        'Attention : $5 ≤ 5$ est vrai (inférieur ou égal), mais $5 < 5$ est faux (strictement inférieur).']);
    }
  };
  // Les autres fonctions sont communes au chapitre : voir exercices/communs/3N5s1inequations.js.
  ['verifier', 'fautes', 'solution', 'autresJustes', 'exemples', 'consigne', 'explication', 'saisie'].forEach(function (nom) {
    if (!exo[nom]) exo[nom] = function () { return MEP.inequations3N5[nom].apply(exo, arguments); };
  });

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
