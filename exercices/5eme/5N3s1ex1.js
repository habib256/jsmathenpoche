/*
 * 5N3s1ex1.js — « Ascenseur (lecture) »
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
    id: '5N3s1ex1',
    titre: 'Ascenseur (lecture)',
    questions: 5,
    essais: 2,
    modules: ['champs', 'nombres', 'nombres-reels', 'exercices/communs/numeration', 'exercices/communs/6N1decimaux', 'zones', 'exercices/communs/5N3lire', 'exercices/communs/5N3echelle'],
    remarques: { vide: 'Il faut écrire une réponse !', ecriture: 'Ton nombre est mal écrit !', signes: 'Tu as mal placé un signe !', zeros: 'Supprime les zéros inutiles !' },
    messages: { signe: 'Erreur de signe !', faux: 'Faux !' },
    preparer: function (alea) { return MEP.echelles5.tirage(alea, 5, -15, 9); },
    tirer: function (numero, alea, partie) { return { v: String(partie.serie[numero - 1]) }; },
    verifier: function (q, r) { return MEP.lire5.verifier(r, MEP.echelles5.nombre(q.v)); },
    solution: function (q) { return MEP.lire5.saisir(MEP.echelles5.nombre(q.v)); },
    explication: function (q) { return MEP.echelles5.expliquerEtage(q.v); },
    consigne: function () { return 'Écris le nombre relatif qui correspond au niveau colorié : {reponse}'; },
    saisie: { type: 'champs', touches: '1234567890+−'.split(''), max: 3 },
    figure: function (q, zone) { MEP.dessinerEchelle(MEP.echelles5.svg(zone, 'Immeuble dont un niveau est colorié'), Object.assign({ niveau: q.v }, MEP.echelles5.ETAGES)); },
    exemples: function (q) {
      const n = MEP.echelles5.nombre(q.v), e = MEP.lire5.malEcrits(n).concat([[MEP.saisi(n.plus(40)), 'faux']]);
      return n.signe() ? e.concat([[MEP.saisi(n.oppose()), 'signe']]) : e.concat([['−0', 'juste']]);
    },
    aide: function (zone, etat) { MEP.echelles5.aideEtages(zone, etat && etat.question && etat.question.v); }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
