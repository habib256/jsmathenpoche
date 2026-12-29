/*
 * 5N6s5ex1.js — « Effectifs cumulés croissants »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const T = function (n) { return MEP.stats.T(n); };
  // Fabriqués au premier usage : 5N6commun.js n'est pas encore chargé à la lecture de ce fichier.
  let problemes = null;
  const fabriquer = function () { return MEP.stats.cumules(true); };

  const exo = {
    id: '5N6s5ex1',
    titre: 'Effectifs cumulés croissants',
    questions: 5,
    essais: 2,
    modules: ['champs', 'choix', 'nombres', 'tableaux', 'exercices/communs/6N4fractions', 'exercices/communs/6N5problemes', 'exercices/communs/5N5problemes', 'exercices/communs/5N6commun'],
    remarques: { vide: 'Il faut écrire une réponse !', incomplet: 'Réponse incomplète !', ecriture: 'Ton nombre est mal écrit ! Relis les consignes.', zeros: 'Supprime les zéros inutiles !' },
    messages: { faux: 'Faux !', e1: 'Une erreur !', e2: 'Deux erreurs !', e3: 'Trois erreurs !', e4: 'Quatre erreurs !', e5: 'Cinq erreurs !', e6: 'Six erreurs !' },
    get liste() { return problemes || (problemes = fabriquer()); },
    regles: function (zone) { MEP.stats.regles(zone); },
    aide: function (zone) {
      const p = MEP.problemes6N5.p, liste = MEP.problemes6N5.liste;
      const L = 'Effectifs cumulés croissants';
      zone.append(p('Exemple : voici le nombre de livres lus par les 20 élèves d’un atelier pendant l’année.'), MEP.tableauDonnees([['Livres lus L', '0 ≤ L < 3', '3 ≤ L < 6', '6 ≤ L < 9', '9 ≤ L < 12'], ['Effectifs', '4', '7', '6', '3'], [L].concat(['4', '11', '17', '20'])], { debout: true }),
        liste(['On part de la première classe : 4 élèves ont lu moins de 3 livres.', 'On ajoute l’effectif de la classe suivante : 4 + 7 = 11 élèves ont lu moins de 6 livres.', 'On continue : 11 + 6 = 17, puis 17 + 3 = 20.', 'Le dernier effectif cumulé est l’effectif total.']));
    }
  };

  // Les fonctions de l'exercice sont celles de 5N6commun.js, appliquées à la liste de problèmes.
  ['tirer', 'verifier', 'fautes', 'solution', 'explication', 'consigne', 'exemples', 'saisie', 'figure'].forEach(function (n) {
    exo[n] = function (a, b, c) { return MEP.stats[n](exo, a, b, c); };
  });

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
