/*
 * 3N2s5ex3.js — « Résolutions (niveau 1) »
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
    id: '3N2s5ex3',
    titre: 'Résolutions (niveau 1)',
    questions: 5,
    essais: 2,
    modules: ['equations', 'nombres-reels', 'expressions', 'formules', 'exercices/communs/4N4s2lignes', 'exercices/communs/3N2s1calculs', 'exercices/communs/3N2s4equations'],
    get remarques() { return MEP.equations3N2.REMARQUES; },
    get messages() { const m = Object.assign({}, MEP.equations3N2.MESSAGES); delete m.une_seule; return m; }, // toutes ces équations ont deux solutions

    tirer: function (numero, alea) { return Object.assign(MEP.equations3N2.tirerProduit(numero, alea), { note: 'Utilise un brouillon. Donne des valeurs exactes : un nombre entier, un nombre décimal ou une fraction simplifiée.' }); },
    aide: function (zone) {
      const p = MEP.identites3N2.p;
      zone.append(p('Si un produit est nul, alors l’un au moins de ses facteurs est nul : $A×B=0$ équivaut à $A=0$ ou $B=0$.'), p('Exemple : $(11x+4)(x−12)=0$'), p('$11x+4=0$ ou $x−12=0$'), p('$11x=−4$ ou $x=12$'), p('$x=−4/11$ ou $x=12$'), p('Cette équation a deux solutions. Une valeur arrondie comme $−0,36$ n’est pas une solution.'));
    }
  };
  // Le reste est commun aux séries 5 à 7 : voir exercices/communs/3N2s4equations.js.
  ['consigne', 'saisie', 'verifier', 'fautes', 'solution', 'autresJustes', 'exemples', 'explication'].forEach(function (nom) { if (!exo[nom]) exo[nom] = function (q, r) { return MEP.equations3N2[nom](q, r); }; });

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
