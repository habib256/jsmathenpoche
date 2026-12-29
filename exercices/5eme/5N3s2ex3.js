/*
 * 5N3s2ex3.js — « Lire l’abscisse d’un point (graduations entières) »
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
    id: '5N3s2ex3',
    titre: 'Lire l’abscisse d’un point (graduations entières)',
    essais: 2,
    modules: ['champs', 'nombres', 'nombres-reels', 'exercices/communs/numeration', 'exercices/communs/6N1decimaux', 'droite-graduee', 'exercices/communs/6N1droite', 'exercices/communs/5N3placer', 'exercices/communs/5N3lire'],
    remarques: { vide: 'Il faut écrire une réponse !', ecriture: 'Ton nombre est mal écrit ! Relis les consignes.', signes: 'Tu as mal placé un signe ! Relis les consignes.', zeros: 'Supprime les zéros inutiles !' },
    messages: { faux: 'Faux !' },
    tirer: function (numero, alea) { return MEP.lire5.tirer(numero, alea, 'entiers'); },
    verifier: function (q, r) { const code = MEP.lire5.verifier(r, MEP.droites.abscisse(q)); return code === 'signe' ? 'faux' : code; },
    solution: function (q) { return MEP.lire5.saisir(MEP.droites.abscisse(q)); },
    explication: function (q) { return MEP.placer5.expliquer(q); },
    consigne: function (q) { return 'Observe bien la position du point ' + q.nom + ' sur la droite graduée. Le point ' + q.nom + ' a pour abscisse : {reponse}'; },
    saisie: { type: 'champs', touches: '1234567890, +−'.split(''), max: 8 },
    figure: function (q, zone) { MEP.dessinerDroite(zone, MEP.lire5.dessin(q)); },
    exemples: function (q) { return MEP.lire5.exemples(q).map(function (e) { return e[1] === 'signe' ? [e[0], 'faux'] : e; }); },
    regles: function (zone) { MEP.lire5.regles(zone); },
    aide: function (zone, etat) { MEP.lire5.aide(zone, false, etat); }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
