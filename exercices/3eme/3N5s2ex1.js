/*
 * 3N5s2ex1.js — « Un nombre est-il solution ? »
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
    id: '3N5s2ex1',
    titre: 'Un nombre est-il solution ?',
    essais: 2,
    modules: ['champs', 'choix', 'expressions', 'formules', 'equations', 'nombres', 'nombres-reels', 'exercices/communs/3N5s1inequations'],
    outils: ['calculatrice'],
    get remarques() { return I().remarques([]); },
    get messages() { return I().messages(['faux']); },
    preparer: function (alea) { return I().typesTest(alea); },
    tirer: function (numero, alea, partie) {
      const q = I().tirerTest(numero, alea, partie.serie);
      q.bas = ['Le nombre $' + q.val + '$ est-il solution de cette inéquation ?', { l: [[null, q.relation]] }];
      q.corr = I().corrTest(q, '$' + q.val + (q.vrai ? '$ est solution de l’inéquation.' : '$ n’est pas solution de l’inéquation.'));
      return q;
    },
    aide: function (zone) {
      I().aide(zone, ['Un nombre est solution d’une inéquation si l’inégalité est vraie quand on remplace l’inconnue par ce nombre.', 'Exemple : $−2$ est-il solution de $5x−1 < 2x+3$ ?', { l: [[null, '5×(−2)−1 = −11'], [null, '2×(−2)+3 = −1']] }, '$−11 < −1$ est vrai : $−2$ est solution.',
        'Attention : $5 ≤ 5$ est vrai (inférieur ou égal), mais $5 < 5$ est faux (strictement inférieur).']);
    }
  };
  // Les autres fonctions sont communes au chapitre : voir exercices/communs/3N5s1inequations.js.
  ['verifier', 'fautes', 'solution', 'autresJustes', 'exemples', 'consigne', 'explication', 'saisie'].forEach(function (nom) {
    if (!exo[nom]) exo[nom] = function () { return MEP.inequations3N5[nom].apply(exo, arguments); };
  });

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
