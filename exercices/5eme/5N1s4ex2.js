/*
 * 5N1s4ex2.js — « Énoncer un calcul »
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
    id: '5N1s4ex2',
    titre: 'Énoncer un calcul',
    questions: 5,
    essais: 1,
    modules: ['champs', 'choix', 'nombres', 'exercices/communs/5N1calculs', 'exercices/communs/5N1enonces'],
    remarques: { vide: 'Il faut choisir une réponse !' },
    preparer: function (alea) { return MEP.enonces.preparer(alea); },
    tirer: function (numero, alea, partie) { return MEP.enonces.tirer(numero, alea, partie, true); },
    verifier: function (q, reponse) { return !reponse ? 'vide' : reponse === 'juste' ? 'juste' : 'faux'; },
    solution: function () { return 'juste'; },
    explication: function (q) {
      const n = MEP.enonces.nature(q);
      return 'Dans ce calcul, ' + n[1] + ' est l’opération à effectuer en dernier : c’est ' + n[0] + '. ' + MEP.enonces.phrase(q);
    },
    consigne: function (q) {
      return [MEP.html('p', {}, 'Retrouve la phrase qui correspond à ce calcul :'), MEP.html('p', {}, MEP.html('strong', {}, MEP.calculs.montrer(MEP.enonces.juste(q))))];
    },
    saisie: { type: 'choix', choix: function (q) { return MEP.enonces.choix(q, MEP.enonces.phrases(q)); } },
    exemples: function () { return [['faux1', 'faux'], ['faux2', 'faux']]; },
    aide: function (zone) {
      const p = function (t) { zone.append(MEP.html('p', {}, t)); };
      p('On cherche l’opération à effectuer en dernier : c’est elle que la phrase nomme en premier.');
      p('25 − 8 × 3 : la multiplication est prioritaire, on finit par la soustraction. C’est « la différence entre 25 et le produit de 8 par 3 ».');
      p('13 × (7 + 4) : on commence par la parenthèse, on finit par la multiplication. C’est « le produit de 13 par la somme de 7 et de 4 ».');
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
