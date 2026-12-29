/*
 * 5N1s4ex1.js — « Traduire en calcul »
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
    id: '5N1s4ex1',
    titre: 'Traduire en calcul',
    questions: 5,
    essais: 1,
    modules: ['champs', 'choix', 'nombres', 'exercices/communs/5N1calculs', 'exercices/communs/5N1enonces'],
    remarques: { vide: 'Il faut choisir une réponse !' },
    preparer: function (alea) { return MEP.enonces.preparer(alea); },
    tirer: function (numero, alea, partie) { return MEP.enonces.tirer(numero, alea, partie, false); },
    verifier: function (q, reponse) { return !reponse ? 'vide' : reponse === 'juste' ? 'juste' : 'faux'; },
    solution: function () { return 'juste'; },
    explication: function (q) {
      const n = MEP.enonces.nature(q);
      return 'On cherche ' + n[0] + ' : ' + n[1] + ' est l’opération à effectuer en dernier. Le calcul est ' + MEP.calculs.montrer(MEP.enonces.juste(q)) + '.';
    },
    consigne: function (q) {
      return [MEP.html('p', {}, 'Retrouve le calcul qui correspond à cette phrase :'), MEP.html('p', {}, MEP.html('strong', {}, MEP.enonces.phrase(q)))];
    },
    saisie: { type: 'choix', choix: function (q) { return MEP.enonces.choix(q, MEP.enonces.calculs(q)); } },
    exemples: function () { return [['faux1', 'faux'], ['faux2', 'faux']]; },
    aide: function (zone) {
      const p = function (t) { zone.append(MEP.html('p', {}, t)); };
      p('Le premier nom de la phrase donne l’opération que l’on effectue en dernier : somme (+), différence (−), produit (×) ou quotient (÷).');
      p('« La différence entre 25 et le produit de 8 par 3 » : c’est 25 moins un produit. On écrit 25 − 8 × 3. Les parenthèses sont inutiles, car la multiplication est prioritaire.');
      p('« Le produit de 13 par la somme de 7 et de 4 » : c’est 13 fois une somme. On écrit 13 × (7 + 4). Il faut des parenthèses pour que l’addition se fasse en premier.');
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
