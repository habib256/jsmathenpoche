/*
 * 3N2s4ex5.js — « Différence de deux carrés (niveau 1) »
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
    id: '3N2s4ex5',
    titre: 'Différence de deux carrés (niveau 1)',
    questions: 5,
    essais: 2,
    modules: ['expressions', 'formules', 'exercices/communs/4N4s2lignes', 'exercices/communs/3N2s1calculs', 'exercices/communs/3N2s4factoriser'],
    get remarques() { return MEP.factoriser3N2.remarques(['un', 'zero', 'reduire']); },
    get messages() { return MEP.factoriser3N2.messages(['ligne1', 'direct', 'carre_x', 'final', 'autre_final', 'identite']); },

    tirer: function (numero, alea) { return MEP.factoriser3N2.tirerDifference(numero, alea); },
    aide: function (zone) {
      MEP.identites3N2.aide(zone, ['On reconnaît une différence de deux carrés, puis on applique $a²−b²=(a−b)(a+b)$.',
        [['G', '100y²−121'], ['', '(10y)²−11²', 'a = 10y et b = 11'], ['', '(10y−11)(10y+11)', 'on applique l’identité']], 'Attention : $100y²$ est le carré de $10y$, il ne s’écrit pas $10y²$.', 'L’ordre des deux facteurs n’a pas d’importance.']);
    }
  };
  // Le reste est commun : voir exercices/communs/3N2s4factoriser.js.
  ['verifier', 'fautes', 'solution', 'autresJustes', 'exemples'].forEach(function (nom) { if (!exo[nom]) exo[nom] = function (q, r) { return MEP.factoriser3N2[nom](q, r); }; });
  ['consigne', 'explication', 'saisie'].forEach(function (nom) { if (!exo[nom]) exo[nom] = function (q, champ) { return MEP.identites3N2[nom](q, champ); }; });

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
