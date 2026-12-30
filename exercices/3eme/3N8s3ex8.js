/*
 * 3N8s3ex8.js — « Résolution graphique d’une équation »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const D = function () { return MEP.droites3N8; };

  const exo = {
    id: '3N8s3ex8',
    titre: 'Résolution graphique d’une équation',
    questions: 10,
    essais: 2,
    toujoursExpliquer: true, // comme l'original
    modules: ['champs', 'repere', 'formules', 'nombres', 'nombres-reels', 'exercices/communs/3N7s1fonctions', 'exercices/communs/3N8s1droites'],
    get remarques() { return D().remarques({ vide: 'Il faut écrire une réponse !' }); },
    messages: { faux: 'Faux !' },
    tirer: function (numero, alea, partie) { return D().tirerResoudre(numero, alea, partie, true, 'equation'); },
    verifier: function (q, r) { return D().verifier({ reponse: q.n }, r); },
    solution: function (q) { return D().fr(q.n); },
    exemples: function (q) { return D().exemplesNombre(q.n, q.k); },
    explication: function (q) { return D().explicationResoudre(q); },
    consigne: function (q, champ) { return D().consigneResoudre(q, champ); },
    saisie: function () { return D().champs(['reponse']); },
    figure: function (q, zone) { return D().figureResoudre(q, zone); },
    aide: function (zone, c) { D().aideResoudre(zone, c && c.question, true); }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
