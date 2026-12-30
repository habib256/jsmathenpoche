/*
 * 3N8s5ex12.js — « Calcul d’antécédent »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const A = function () { return MEP.affines3N8s4; };
  const S = function () { return MEP.systemes3N4; };
  const exo = {
    id: '3N8s5ex12',
    titre: 'Calcul d’antécédent',
    questions: 5,
    essais: 2,
    modules: ['expressions', 'formules', 'equations', 'nombres-reels', 'choix', 'exercices/communs/3N4s1systemes', 'exercices/communs/3N8s4affines'],
    get remarques() { return A().remarques(); },
    get messages() { return A().messages(['faux', 'signe', 'arrondi', 'image']); },
    tirer: function (numero, alea) { return A().antecedent(A().tirerAntecedent(numero, alea, true), 'Calcule l’antécédent de K par $f$.'); },
    aide: function (zone) {
      A().aide(zone, A().aideAntecedent.concat(['Exemple 1 : $g(x) = −4x+20$', A().resoudre(-4, 20, 0, 12), 'L’antécédent de 12 par $g$ est 2.', 'Exemple 2 : $g(x) = 13x+7$', A().resoudre(13, 7, 0, 12), 'Ce quotient n’est pas un nombre décimal : on le laisse sous la forme d’une fraction irréductible.']));
    }
  };
  // Les autres fonctions sont communes aux exercices : voir exercices/communs/3N8s4affines.js.
  ['verifier', 'fautes', 'solution', 'autresJustes', 'exemples', 'consigne', 'explication', 'saisie'].forEach(function (nom) {
    if (!exo[nom]) exo[nom] = function () { return MEP.affines3N8s4[nom].apply(exo, arguments); };
  });

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
