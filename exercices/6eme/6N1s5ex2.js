/*
 * 6N1s5ex2.js — « Lecture d'un nombre (bis) »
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
    id: '6N1s5ex2',
    titre: 'Lecture d’un nombre (bis)',
    essais: 2,
    modules: ['champs', 'nombres', 'exercices/communs/numeration', 'exercices/communs/6N1decimaux', 'droite-graduee', 'exercices/communs/6N1droite'],
    remarques: { vide: 'Il faut écrire une réponse !', ecriture: 'Ton nombre est mal écrit ! Relis les consignes.', zeros: 'Supprime les zéros inutiles !' },
    tirer: function (numero, alea) { return MEP.droites.tirer(numero, alea, true); },
    verifier: function (q, reponse) { return MEP.decimaux.verifier(reponse, MEP.droites.abscisse(q)); },
    solution: function (q) { return MEP.saisi(MEP.droites.abscisse(q)); },
    explication: function (q) { return MEP.droites.expliquer(q); },
    consigne: function (q) { return 'Observe bien la position du point ' + q.nom + ' sur la droite graduée. Le point ' + q.nom + ' a pour abscisse : {reponse}'; },
    saisie: { type: 'champs', touches: '1234567890, '.split(''), max: 10 },
    figure: function (q, zone) { MEP.dessinerDroite(zone, MEP.droites.dessin(q, true)); },
    exemples: function (q) { return MEP.droites.exemples(q); },
    regles: function (zone) { MEP.decimaux.regles(zone); },
    aide: function (zone) { MEP.droites.aide(zone, true, false); }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
