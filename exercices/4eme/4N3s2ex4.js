/*
 * 4N3s2ex4.js — « Exposants négatifs (prise en main) »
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
    id: '4N3s2ex4',
    titre: 'Exposants négatifs (prise en main)',
    essais: 2,
    modules: ['deroulement', 'champs', 'choix', 'nombres', 'nombres-reels', 'formules', 'formules-reponses', 'exercices/communs/6N4fractions', 'exercices/communs/5N3s5sommes', 'exercices/communs/4N2s5calculs', 'exercices/communs/4N3s1puissances'],
    get remarques() { return MEP.puissances4N3.REMARQUES_VALEUR; },
    get messages() { return MEP.puissances4N3.MESSAGES_VALEUR; },
    preparer: function (alea) { return MEP.puissances4N3.serieNegatifs(alea); },
    tirer: function (numero, alea, partie) { return MEP.puissances4N3.negatif(numero, alea, partie.serie); },
    consigne: function (q, champ) { const P = MEP.puissances4N3; return [P.p(P.NEGATIF)].concat(P.corps(['Complète. Donne une fraction simplifiée, ou un nombre décimal si c’est possible :', '$' + q.calcul + ' = …$'])).concat(MEP.html('p', {}, [champ('reponse')])); },
    aide: function (zone) { MEP.puissances4N3.aideInverse(zone); }
  };

  // Questions à nombre ou fraction. q : { calcul, f: [numérateur, dénominateur], formes, expl }
  exo.verifier = function (q, r) { return MEP.puissances4N3.verifierValeur(r, q.f); };
  exo.solution = function (q) { return q.formes ? MEP.divisions4N2.simple(q.f) : MEP.puissances4N3.v(q.calcul); };
  exo.exemples = function (q) { return MEP.puissances4N3.exemplesValeur(q.f, !q.formes); };
  exo.autresJustes = function (q) { return q.formes ? MEP.puissances4N3.autresValeurs(q.f) : []; };
  exo.saisie = function (q) { return q.formes ? { type: 'deroulement:forme', formes: MEP.puissances4N3.FORMES } : { type: 'champs', touches: '1234567890'.split('').concat(',', '−'), max: 6 }; };
  exo.explication = function (q) { return MEP.puissances4N3.expliquer(q.expl); };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
