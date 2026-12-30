/*
 * 3N8s3ex4.js — « Éléments caractéristiques »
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
    id: '3N8s3ex4',
    titre: 'Éléments caractéristiques',
    questions: 10,
    essais: 2,
    modules: ['champs', 'repere', 'formules', 'nombres', 'nombres-reels', 'exercices/communs/3N7s1fonctions', 'exercices/communs/3N8s1droites'],
    get remarques() { return D().remarques({ vide: 'Il faut écrire une réponse !' }); },
    messages: { faux: 'Faux !' },
    tirer: function (numero, alea, partie) { return D().tirerPente(numero, alea, partie, true); },
    verifier: function (q, r) { return D().verifier({ reponse: q[q.quoi] }, r); },
    solution: function (q) { return D().fr(q[q.quoi]); },
    exemples: function (q) { return D().exemplesNombre(q[q.quoi], q.quoi === 'a' ? q.b : q.a); },
    explication: function (q) { return MEP.fonctions3N7.blocs([q.quoi === 'b' ? D().calculOrdonnee(q) : D().calculPente(q)]); },
    consigne: function (q, champ) { return MEP.fonctions3N7.blocs(D().consignePente(q), champ); },
    saisie: function () { return D().champs(['reponse']); },
    figure: function (q, zone) { return D().dessin(zone, q, q.quoi === 'b' ? D().lireOrdonnee(q) : D().escalier(q)); },
    aide: function (zone) { D().aidePente(zone, true); }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
