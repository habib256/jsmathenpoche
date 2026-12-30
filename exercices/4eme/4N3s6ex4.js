/*
 * 4N3s6ex4.js — « D’une écriture à une autre (assisté) »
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
    id: '4N3s6ex4',
    titre: 'D’une écriture à une autre (assisté)',
    modules: ['deroulement', 'champs', 'choix', 'nombres', 'nombres-reels', 'formules', 'formules-reponses', 'exercices/communs/6N4fractions', 'exercices/communs/5N3s5sommes', 'exercices/communs/4N2s5calculs', 'exercices/communs/4N3s1puissances', 'exercices/communs/4N3s6ecritures'],
    essais: 2,
    remarques: { vide: function (q) { return q.exposant ? 'Trouve l’exposant manquant !' : 'Trouve le nombre décimal manquant !'; }, ecriture: 'Ce nombre est mal écrit !', zeros: 'Supprime les zéros inutiles !' },
    messages: { faux: 'Faux !' },
    tirer: function (numero, alea) {
      const E = MEP.ecritures4N3, x = E.passage(numero, alea), q = E.questionPassage(x, numero % 2 === 1);
      // Questions 1 et 2 : l'exemple part du même nombre que la question.
      q.exemple = numero < 3 ? { facteur: x.a, exposant: x.p } : { facteur: E.v(alea.entier(2, 9), alea.entier(-2, 1)), exposant: alea.entier(2, 5) };
      q.exposant = numero % 2 === 1;
      return q;
    },
    figure: function (q, zone) { zone.append(MEP.html('p', {}, 'Exemple : utilise les boutons pour modifier l’exposant et le nombre décimal du membre de droite, et observe.'), MEP.exposantABoutons(q.exemple)); },
    aide: function (zone) { MEP.ecritures4N3.aidePassage(zone); }
  };

  // Une ou deux cases : voir MEP.puissances4N3.genres.cases.
  ['verifier', 'fautes', 'solution', 'exemples', 'consigne', 'saisie', 'explication'].forEach(function (nom) {
    exo[nom] = function () { const g = MEP.puissances4N3.genres.cases; return g[nom].apply(g, arguments); };
  });

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
