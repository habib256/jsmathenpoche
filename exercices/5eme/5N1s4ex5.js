/*
 * 5N1s4ex5.js — « Le compte est bon (chronométré) »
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
    id: '5N1s4ex5',
    titre: 'Le compte est bon (chronométré)',
    questions: 5,
    modules: ['expressions', 'formules', 'nombres', 'exercices/communs/5N1calculs', 'exercices/communs/5N1compte'],
    essais: 1,
    duree: 45, // secondes
    presentation: function (zone) {
      const h = MEP.html;
      zone.append(h('p', {}, h('strong', {}, 'Le compte est bon, contre la montre')), h('p', {}, 'Tu as 45 secondes par calcul, pour cinq calculs. À la fin, tu connaîtras ton meilleur temps et ton temps cumulé.'),
        h('p', {}, 'Exemple : avec les nombres 4, 6 et 50, obtenir 176. Solution : 4 × (50 − 6).'));
      MEP.compteEstBon.regles(zone);
    },
    remarques: {
      vide: 'Il faut écrire une réponse !', etranger: 'Tu dois utiliser les nombres proposés !', repete: 'Tu ne peux pas utiliser deux fois le même nombre !',
      paires: 'Une seule paire de parenthèses est autorisée !', ecriture: 'Ton calcul est mal écrit !', parenthese: 'Il manque une parenthèse !',
      signes: 'Il y a deux signes à la suite !', zero: 'Tu as divisé par 0 !', parentheses_inutiles: 'Des parenthèses sont inutiles !'
    },
    messages: { faux: function (q, r) { return MEP.compteEstBon.faux(q, r); } },
    preparer: function (alea) { return MEP.compteEstBon.serie(alea); },
    tirer: function (numero, alea, partie) { return MEP.compteEstBon.tirer(partie.serie[numero - 1], alea); },
    verifier: function (q, r) { return MEP.compteEstBon.verifier(q, r); },
    solution: function (q) { return q.solution; },
    explication: function (q) { return MEP.compteEstBon.explication(q); },
    consigne: function (q, champ) { return MEP.compteEstBon.consigne(q, champ); },
    saisie: { type: 'expressions', touches: '1234567890+−×÷()'.split(''), max: 24 },
    exemples: function (q) { return MEP.compteEstBon.exemples(q); },
    regles: function (zone) { MEP.compteEstBon.regles(zone); },
    aide: function (zone) { MEP.compteEstBon.aide(zone); }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
