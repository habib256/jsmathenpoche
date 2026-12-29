/*
 * 5N3s1ex2.js — « Thermomètre (lecture) »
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
    id: '5N3s1ex2',
    titre: 'Thermomètre (lecture)',
    essais: 2,
    modules: ['champs', 'nombres', 'nombres-reels', 'exercices/communs/numeration', 'exercices/communs/6N1decimaux', 'zones', 'exercices/communs/5N3lire', 'exercices/communs/5N3echelle'],
    remarques: { vide: 'Il faut écrire une réponse !', ecriture: 'Ton nombre est mal écrit ! Relis les consignes.', signes: 'Tu as mal placé un signe ! Relis les consignes.', zeros: 'Supprime les zéros inutiles !' },
    messages: { faux: 'Faux !' },
    preparer: function (alea) { return MEP.echelles5.tirage(alea, 10, 1, 41); },
    tirer: function (numero, alea, partie) {
      const p = MEP.echelles5.partie(numero), rang = partie.serie[numero - 1] - (p ? 30 : 20);
      return { partie: p, rang: rang, v: MEP.echelles5.machine(rang, p) };
    },
    verifier: function (q, r) { const code = MEP.lire5.verifier(r, MEP.echelles5.nombre(q.v)); return code === 'signe' ? 'faux' : code; },
    solution: function (q) { return MEP.lire5.saisir(MEP.echelles5.nombre(q.v)); },
    explication: function (q) { return MEP.echelles5.expliquerTemperature(q.v, q.rang, q.partie); },
    consigne: function () { return 'Écris la température indiquée par le thermomètre : {reponse} °C'; },
    saisie: { type: 'champs', touches: '1234567890,+−'.split(''), max: 5 },
    figure: function (q, zone) { MEP.dessinerEchelle(MEP.echelles5.svg(zone, 'Thermomètre à lire'), Object.assign({ niveau: q.v }, MEP.echelles5.thermometre(q.partie))); },
    exemples: function (q) {
      const n = MEP.echelles5.nombre(q.v), e = MEP.lire5.malEcrits(n).concat([[MEP.saisi(n.plus(30)), 'faux'], ['5,', 'ecriture']]);
      return n.signe() ? e.concat([[MEP.saisi(n.oppose()), 'faux']]) : e.concat([['−0', 'juste']]);
    },
    regles: function (zone) { MEP.lire5.regles(zone); },
    aide: function (zone, etat) { MEP.echelles5.aideTemperature(zone, etat && etat.question && etat.question.v); }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
