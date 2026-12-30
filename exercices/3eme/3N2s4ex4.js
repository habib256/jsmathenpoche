/*
 * 3N2s4ex4.js — « Obtention du carré d’une différence »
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
    id: '3N2s4ex4',
    titre: 'Obtention du carré d’une différence',
    questions: 5,
    essais: 2,
    modules: ['expressions', 'formules', 'exercices/communs/4N4s2lignes', 'exercices/communs/3N2s1calculs', 'exercices/communs/3N2s4factoriser'],
    get remarques() { return MEP.factoriser3N2.remarques(['un', 'zero', 'reduire']); },
    get messages() { return MEP.factoriser3N2.messages(['ligne1', 'autre1', 'direct', 'final', 'autre_final', 'identite']); },

    tirer: function (numero, alea) { return MEP.factoriser3N2.tirerCarre('−', numero, alea); },
    aide: function (zone) {
      MEP.identites3N2.aide(zone, ['On cherche deux carrés, $a²$ et $b²$, puis on vérifie que le troisième terme est le double produit $2×a×b$. Alors $a²−2ab+b²=(a−b)²$.',
        [['G', '16y²−56y+49'], ['', '(4y)²−2×4y×7+7²', 'a = 4y et b = 7'], ['', '(4y−7)²', 'on applique l’identité']], 'Les termes peuvent être donnés dans un autre ordre : cherche d’abord les deux carrés.', 'Pour vérifier, on développe la réponse : on doit retrouver l’expression de départ.']);
    }
  };
  // Le reste est commun : voir exercices/communs/3N2s4factoriser.js.
  ['verifier', 'fautes', 'solution', 'autresJustes', 'exemples'].forEach(function (nom) { if (!exo[nom]) exo[nom] = function (q, r) { return MEP.factoriser3N2[nom](q, r); }; });
  ['consigne', 'explication', 'saisie'].forEach(function (nom) { if (!exo[nom]) exo[nom] = function (q, champ) { return MEP.identites3N2[nom](q, champ); }; });

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
