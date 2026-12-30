/*
 * 3N2s3ex5.js — « Identités en vrac »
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
    id: '3N2s3ex5',
    titre: 'Identités en vrac',
    questions: 5,
    essais: 2,
    modules: ['expressions', 'formules', 'exercices/communs/4N4s2lignes', 'exercices/communs/3N2s1calculs'],
    get remarques() { return MEP.identites3N2.remarques(MEP.identites3N2.codesIdentite.r); },
    get messages() { return MEP.identites3N2.messages(MEP.identites3N2.codesIdentite.m); },

    // Types 1 à 3 : (x+b)², (x−b)², (x+b)(x−b) ; 4 à 6 : avec ax ; 7 à 9 : le nombre d'abord. Les trois identités sont toujours présentes.
    preparer: function (alea) {
      return MEP.identites3N2.jusqua(function () { return alea.parmi(2, [1, 2, 3]).concat(alea.parmi(2, [4, 5, 6]), alea.entier(7, 9)); }, function (l) { return [0, 1, 2].every(function (r) { return l.some(function (t) { return t % 3 === r; }); }); });
    },
    tirer: function (numero, alea, partie) {
      const I = MEP.identites3N2, type = partie.serie[numero - 1], nom = 'ABCDE'[numero - 1], genre = ['+', '−', type > 6 || type < 4 ? 'd' : 'c'][(type - 1) % 3];
      if (type < 4) return I.questionIdentite(genre, [1, 'x'], [alea.entier(3, 9), ''], nom);
      const t = I.couple(alea, 1, type === 6 || type === 9);
      return type < 7 ? I.questionIdentite(genre, [t[0], 'x'], [t[1], ''], nom) : I.questionIdentite(genre, [t[1], ''], [t[0], 'x'], nom);
    },
    aide: function (zone) {
      MEP.identites3N2.aide(zone, ['Choisis l’identité qui convient :', [[null, '(a+b)² = a²+2ab+b²'], [null, '(a−b)² = a²−2ab+b²'], [null, '(a+b)(a−b) = a²−b²']], 'Repère ensuite ce que valent $a$ et $b$. Exemples :', [['M', '(10n+11)²'], ['', '(10n)²+2×10n×11+11²'], ['', '100n²+220n+121']], [['N', '(11−10n)(11+10n)'], ['', '11²−(10n)²'], ['', '121−100n²']]]);
    }
  };
  // Les autres fonctions sont communes aux séries 1 à 3 : voir exercices/communs/3N2s1calculs.js.
  ['verifier', 'fautes', 'solution', 'autresJustes', 'exemples', 'consigne', 'explication', 'saisie'].forEach(function (nom) {
    if (!exo[nom]) exo[nom] = function () { return MEP.identites3N2[nom].apply(exo, arguments); };
  });

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
