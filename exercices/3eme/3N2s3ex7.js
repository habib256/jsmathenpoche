/*
 * 3N2s3ex7.js — « Développements (sans changement de signes) »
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
    id: '3N2s3ex7',
    titre: 'Développements (sans changement de signes)',
    questions: 5,
    essais: 2,
    modules: ['expressions', 'formules', 'exercices/communs/4N4s2lignes', 'exercices/communs/3N2s1calculs'],
    get remarques() { return MEP.identites3N2.remarques(MEP.identites3N2.codesDouble.r); },
    get messages() { return MEP.identites3N2.messages(MEP.identites3N2.codesDouble.m.filter(function (c) { return c !== 'suppression'; })); },
    tirer: function (numero, alea) { return MEP.identites3N2.tirerDouble(1, numero, alea); },
    aide: function (zone) {
      MEP.identites3N2.aide(zone, ['Les trois identités remarquables :', [[null, '(a+b)² = a²+2ab+b²'], [null, '(a−b)² = a²−2ab+b²'], [null, '(a+b)(a−b) = a²−b²']], 'Exemple :', [['M', '(n+10)²+(n−6)(n+9)'], ['', '(n²+20n+100)+(n²+9n−6n−54)', 'on développe'], ['', 'n²+20n+100+n²+9n−6n−54', 'sans parenthèses'], ['', '2n²+23n+46', 'on réduit']], 'Après un signe +, on supprime les parenthèses sans changer les signes.']);
    }
  };
  // Les autres fonctions sont communes aux séries 1 à 3 : voir exercices/communs/3N2s1calculs.js.
  ['verifier', 'fautes', 'solution', 'autresJustes', 'exemples', 'consigne', 'explication', 'saisie'].forEach(function (nom) {
    if (!exo[nom]) exo[nom] = function () { return MEP.identites3N2[nom].apply(exo, arguments); };
  });

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
