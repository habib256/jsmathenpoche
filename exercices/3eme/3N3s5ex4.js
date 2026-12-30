/*
 * 3N3s5ex4.js — « Sommes algébriques (niveau 2) »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const R = function () { return MEP.radicaux3N3s4; };
  const exo = {
    id: '3N3s5ex4',
    titre: 'Sommes algébriques (niveau 2)',
    essais: 2,
    modules: ['nombres-reels', 'formules', 'exercices/communs/3N3s4radicaux'],
    outils: ['calculatrice-scientifique'],
    get remarques() { return R().textes(R().REMARQUES, ['vide', 'ecriture', 'zeros', 'non_simplifie']); },
    get messages() { return R().textes(R().MESSAGES, ['faux', 'signe', 'valeur_exacte']); },
    preparer: function (alea) { return R().sommes(alea, function (nom) { return 'Écris $' + nom + '$ sous la forme $a√(b)$, où $a$ et $b$ sont des nombres entiers, $b$ étant le plus petit possible :'; }); },
    tirer: function (numero, alea, partie) { return partie.serie[numero - 1]; },
    regles: function (zone) { R().regles(zone); },
    aide: function (zone) { R().aideSommes(zone, 'On simplifie chaque radical en cherchant le plus grand carré parfait : le même radical apparaît alors dans tous les termes.'); }
  };
  // Le reste est commun : voir exercices/communs/3N3s4radicaux.js.
  ['verifier', 'fautes', 'solution', 'autresJustes', 'exemples', 'consigne', 'explication', 'saisie'].forEach(function (n) { if (!exo[n]) exo[n] = function (a, b) { return R()[n](a, b); }; });

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
