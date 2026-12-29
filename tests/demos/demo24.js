/*
 * tests/demos/demo24.js — mots avec accents, durées et heures
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const MOTS = { 'médiane': 'dans un triangle, la droite qui passe par un sommet et par le milieu du côté opposé', 'diamètre': 'dans un cercle, une corde qui passe par le centre', 'hypoténuse': 'dans un triangle rectangle, le côté opposé à l’angle droit' };
  const exo = {
    id: 'demo24',
    titre: 'Mots, durées et heures',
    questions: 5,
    essais: 2,
    modules: ['deroulement'], // saisie est une fonction : le composant se cite
    remarques: { vide: 'Il faut donner une réponse !', incomplet: 'Réponse incomplète !', ecriture: 'Ce nombre est mal écrit !', accent: 'C’est le bon mot, mais vérifie les accents !' },
    messages: { soixante: 'La durée est juste, mais il y a trop de minutes : 60 min font 1 h !', faux: 'Faux !' },
    tirer: function (numero, alea) {
      if (numero % 2) return { genre: 'mot', mot: alea.un(Object.keys(MOTS)) };
      return { genre: numero === 2 ? 'duree' : 'heure', debut: 60 * alea.entier(7, 9) + 5 * alea.entier(8, 11), minutes: 60 * alea.entier(1, 3) + 5 * alea.entier(5, 11) };
    },
    verifier: function (q, r) {
      if (q.genre === 'mot') return MEP.comparerMot(r, [q.mot, q.mot + 's']);
      return MEP.comparerDuree(r, 60 * (q.genre === 'duree' ? q.minutes : q.debut + q.minutes), { heure: q.genre === 'heure' });
    },
    solution: function (q) { return q.genre === 'mot' ? q.mot : MEP.ecrireDuree(60 * (q.genre === 'duree' ? q.minutes : q.debut + q.minutes), ['h', 'min']); },
    autresJustes: function (q) { return q.genre === 'mot' ? [q.mot + 's'] : q.genre === 'duree' ? [q.minutes + ' min'] : []; },
    exemples: function (q) {
      if (q.genre === 'mot') return [[q.mot.replace(/[éèô]/, function (c) { return c === 'ô' ? 'o' : 'e'; }), 'accent'], ['angle', 'faux']];
      const h = Math.floor(q.minutes / 60);
      return [['1 h … min', 'incomplet'], ['4 h 01 min', 'faux']].concat(q.genre === 'duree' ? [[(h - 1) + ' h ' + (q.minutes - 60 * (h - 1)) + ' min', 'soixante']] : []);
    },
    explication: function (q) { return q.genre === 'mot' ? 'Le mot est « ' + q.mot + ' ».' : 'On ajoute les minutes, et 60 min font 1 h.'; },
    consigne: function (q) {
      if (q.genre === 'mot') return 'Complète : ' + MOTS[q.mot] + ' s’appelle : {reponse}';
      const d = MEP.ecrireDuree(60 * q.debut, ['h', 'min']), f = MEP.ecrireDuree(60 * (q.debut + q.minutes), ['h', 'min']);
      return q.genre === 'duree' ? 'Un train part à ' + d + ' et arrive à ' + f + '. Quelle est la durée du trajet ? {reponse}' : 'Un train part à ' + d + '. Le trajet dure ' + MEP.ecrireDuree(60 * q.minutes, ['h', 'min']) + '. À quelle heure arrive-t-il ? {reponse}';
    },
    saisie: function (q) {
      return q.genre === 'mot' ? { type: 'deroulement:mot' } : q.genre === 'duree' ? { type: 'deroulement:duree', formes: [['h', 'min'], ['h'], ['min']] } : { type: 'deroulement:duree', unites: ['h', 'min'] };
    },
    aide: function (zone) { zone.append(MEP.html('p', {}, 'Exemple : de 8 h 50 min à 10 h 05 min, il y a 10 min + 1 h + 5 min, soit 1 h 15 min.')); }
  };
  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
