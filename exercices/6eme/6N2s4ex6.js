/*
 * 6N2s4ex6.js — « Divisions par 10, 100, 1 000 »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;

  // Par question : exposants de 10 du diviseur (de, à), nombre (de, à), zéros ajoutés au plus à ce nombre.
  const BORNES = [[1, 2, 2, 20, 0], [1, 2, 10, 100, 0], [1, 2, 10, 100, 1], [2, 3, 10, 100, 1], [2, 4, 10, 100, 1],
  [2, 4, 100, 1000, 1], [2, 4, 10, 1000, 2], [1, 3, 10, 10000, 2], [1, 4, 10, 100, 3], [2, 3, 10, 1000, 3]];

  const exo = {
    id: '6N2s4ex6',
    titre: 'Divisions par 10, 100, 1 000',
    essais: 1,
    modules: ['nombres', 'exercices/communs/numeration', 'exercices/communs/6N2calcul'],
    tirer: function (numero, alea) {
      const b = BORNES[numero - 1], exposant = alea.entier(b[0], b[1]);
      return { quotient: alea.entier(b[2], b[3]) * Math.pow(10, alea.entier(0, b[4])), diviseur: Math.pow(10, exposant) };
    },
    remarques: { vide: 'Il faut écrire une réponse !', ecriture: 'Ton nombre est mal écrit ! Vérifie les espaces entre les classes.', zeros: 'Supprime les zéros inutiles !' },
    verifier: function (q, reponse) { return MEP.numeration.verifier(reponse, q.quotient); },
    solution: function (q) { return MEP.saisi(q.quotient); },
    explication: function (q) {
      const t = MEP.calcul.texte, a = t(q.quotient * q.diviseur), b = t(q.diviseur), c = t(q.quotient);
      return 'Chaque chiffre de ' + a + ' prend une valeur ' + b + ' fois plus petite : ' + a + ' ÷ ' + b + ' = ' + c + '. On vérifie : ' + c + ' × ' + b + ' = ' + a + '.';
    },
    consigne: function (q) { return MEP.calcul.texte(q.quotient * q.diviseur) + ' ÷ ' + MEP.calcul.texte(q.diviseur) + ' = {reponse}'; },
    saisie: { type: 'champs', touches: '1234567890 '.split(''), max: 12 },
    regles: function (zone) { MEP.numeration.regles(zone); },
    exemples: function (q) { return MEP.calcul.exemplesEspaces(q.quotient); },
    aide: function (zone) { MEP.calcul.aideDivisionPuissances(zone); }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
