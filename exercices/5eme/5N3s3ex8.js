/*
 * 5N3s3ex8.js — « Lire les coordonnées (synthèse) »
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
    id: '5N3s3ex8',
    titre: 'Lire les coordonnées (synthèse)',
    essais: 2,
    modules: ['champs', 'nombres', 'repere', 'exercices/communs/5N3repere'],
    remarques: { vide: 'Il faut écrire les deux coordonnées !', abscisse: 'Il manque la première coordonnée !', ordonnee: 'Il manque la deuxième coordonnée !', ecriture: 'Un nombre est mal écrit !' },
    messages: { inverse: 'Tu confonds abscisse et ordonnée !', faux: 'Faux !' },
    tirer: function (numero, alea) { return MEP.reperes5.tirer(numero, alea); },
    verifier: function (q, r) { return MEP.reperes5.verifierLecture(q, r); },
    solution: function (q) { return MEP.reperes5.solutionLecture(q); },
    explication: function (q) { return MEP.reperes5.lireSurAxes(q); },
    consigne: function (q, champ) { return MEP.reperes5.consigneLecture(q, champ); },
    saisie: { type: 'champs', touches: '1234567890+−'.split(''), max: 3, champs: { x: { etiquette: 'Première coordonnée' }, y: { etiquette: 'Deuxième coordonnée' } } },
    figure: function (q, zone) { return MEP.reperes5.figure(zone, q, 'un'); },
    exemples: function (q) { return MEP.reperes5.exemplesLecture(q); },
    aide: function (zone, etat) { MEP.reperes5.aideLecture(zone, 'un', etat); }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
