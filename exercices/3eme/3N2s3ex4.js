/*
 * 3N2s3ex4.js — « Produit de la somme par la différence »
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
    id: '3N2s3ex4',
    titre: 'Produit de la somme par la différence',
    questions: 5,
    essais: 2,
    modules: ['expressions', 'formules', 'exercices/communs/4N4s2lignes', 'exercices/communs/3N2s1calculs'],
    get remarques() { return MEP.identites3N2.remarques(MEP.identites3N2.codesIdentite.r); },
    get messages() { return MEP.identites3N2.messages(MEP.identites3N2.codesIdentite.m.filter(function (c) { return c !== 'double'; })); },
    tirer: function (numero, alea) { return MEP.identites3N2.tirerIdentite('c', numero, alea); },
    aide: function (zone) {
      MEP.identites3N2.aide(zone, ['Pour tous nombres $a$ et $b$ :', [[null, '(a−b)(a+b) = (a+b)(a−b) = a²−b²']], 'Avec $a=10n$ et $b=11$ :', [['M', '(10n−11)(10n+11)'], ['', '(10n)²−11²', 'développement détaillé'], ['', '100n²−121', 'forme réduite']], 'N’oublie pas les parenthèses autour de $10n$ : $(10n)²=10n×10n=100n²$.']);
    }
  };
  // Les autres fonctions sont communes aux séries 1 à 3 : voir exercices/communs/3N2s1calculs.js.
  ['verifier', 'fautes', 'solution', 'autresJustes', 'exemples', 'consigne', 'explication', 'saisie'].forEach(function (nom) {
    if (!exo[nom]) exo[nom] = function () { return MEP.identites3N2[nom].apply(exo, arguments); };
  });

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
