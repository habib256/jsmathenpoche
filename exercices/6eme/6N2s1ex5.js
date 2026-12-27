/*
 * 6N2s1ex5.js — « Soustractions de tête avec chronomètre »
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
    id: '6N2s1ex5',
    titre: 'Soustractions de tête avec chronomètre',
    essais: 1,
    modules: ['nombres', 'exercices/communs/6N2calcul'],
    duree: 6, // secondes
    presentation: function (zone) { MEP.calcul.presentation(zone, 'Dix soustractions contre la montre', 'Tu as 6 secondes par soustraction.', '13 − 6 = 7'); },
    // Le premier nombre prend les valeurs 1 à 10 dans le désordre ; le second va de 2 à 10.
    preparer: function (alea) { return MEP.calcul.tables(alea); },
    tirer: function (numero, alea, partie) { const t = partie.serie[numero - 1]; return { a: t[0], b: t[1] }; },
    remarques: { vide: 'Il faut écrire une réponse !', zeros: 'Supprime les zéros inutiles !' },
    attendu: function (q) { return q.b; },
    verifier: function (q, reponse) { return MEP.calcul.verifier(reponse, exo.attendu(q)); },
    solution: function (q) { return String(exo.attendu(q)); },
    explication: function (q) { return (q.a + q.b) + ' − ' + q.a + ' = ' + q.b + ', car ' + q.a + ' + ' + q.b + ' = ' + (q.a + q.b) + '.'; },
    consigne: function (q) { return (q.a + q.b) + ' − ' + q.a + ' = {reponse}'; },
    saisie: { type: 'champs', touches: '1234567890'.split(''), max: 4 },
    exemples: function (q) { return MEP.calcul.exemples(exo.attendu(q)); },
    aide: function (zone) { MEP.calcul.aideSoustraction(zone); }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
