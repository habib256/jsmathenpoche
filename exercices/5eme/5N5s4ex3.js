/*
 * 5N5s4ex3.js — « Conversions (h, min, s) »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const T = function (n) { return MEP.nb(n).texte(); };
  const tirer = function (max) { return function (alea) { return { a: alea.entier(1, max), b: alea.entier(1, 59) }; }; }; // a grandes unités et b petites
  // k : nombre de petites unités dans la grande
  const versPetite = function (max, k, u, dire) {
    return {
      tirer: tirer(max), texte: function (q) { return ['Complète :', q.a + ' ' + u[0] + ' ' + q.b + ' ' + u[1] + ' = {reponse} ' + u[1]]; }, reponses: function (q) { return { reponse: [k * q.a + q.b] }; },
      dire: function (q) { return ['1 ' + u[0] + ' = ' + T(k) + ' ' + u[1] + '. ' + q.a + ' × ' + T(k) + ' = ' + T(k * q.a) + ', donc ' + q.a + ' ' + u[0] + ' = ' + T(k * q.a) + ' ' + u[1] + '.', T(k * q.a) + ' + ' + q.b + ' = ' + T(k * q.a + q.b) + ', donc ' + T(k * q.a + q.b) + ' ' + u[1] + '.']; }
    };
  };
  const versGrande = function (max, u) {
    return {
      tirer: tirer(max), texte: function (q) { return ['Complète avec le plus grand nombre entier ' + (u[0] === 'h' ? 'd’heures' : 'de minutes') + ' possible :', T(60 * q.a + q.b) + ' ' + u[1] + ' = {r1} ' + u[0] + ' {r2} ' + u[1]]; },
      reponses: function (q) { return { r1: [q.a, u[0] === 'h' ? 'Heures' : 'Minutes'], r2: [q.b, u[1] === 's' ? 'Secondes' : 'Minutes'] }; },
      juger: function (q, r) { return !MEP.nb(r.r1).fois(60).plus(r.r2).egale(60 * q.a + q.b) ? null : /,/.test(r.r1 + r.r2) ? 'entiers' : 'soixante'; },
      pieges: function (q) { return [[{ r1: String(q.a - 1), r2: String(q.b + 60) }, 'soixante']].concat(q.b % 6 ? [] : [[{ r1: MEP.saisi(MEP.decimal(10 * q.a + q.b / 6, 1)), r2: '0' }, 'entiers']]); },
      dire: function (q) { return ['1 ' + u[0] + ' = 60 ' + u[1] + '. On fait la division euclidienne de ' + T(60 * q.a + q.b) + ' par 60 : ' + T(60 * q.a + q.b) + ' = ' + q.a + ' × 60 + ' + q.b + '.', 'Donc ' + T(60 * q.a + q.b) + ' ' + u[1] + ' = ' + q.a + ' ' + u[0] + ' ' + q.b + ' ' + u[1] + '.']; }
    };
  };

  const PROBLEMES = [versPetite(23, 60, ['h', 'min']), versPetite(59, 60, ['min', 's']), versPetite(23, 3600, ['h', 's']), versGrande(23, ['h', 'min']), versGrande(59, ['min', 's'])];

  const exo = {
    id: '5N5s4ex3',
    titre: 'Conversions (h, min, s)',
    questions: 5,
    essais: 2,
    modules: ['champs', 'choix', 'nombres', 'exercices/communs/6N4fractions', 'exercices/communs/6N5problemes', 'exercices/communs/5N5problemes'],
    outils: ['calculatrice'],
    remarques: { vide: 'Il faut écrire une réponse !', incomplet: 'Réponse incomplète !', ecriture: 'Ton nombre est mal écrit ! Relis les consignes.', zeros: 'Supprime les zéros inutiles !', soixante: 'C’est bien la même durée, mais le dernier nombre doit être plus petit que 60 !', entiers: 'C’est bien la même durée, mais il faut écrire deux nombres entiers !' },
    messages: { faux: 'Faux !', e1: 'Une erreur !', e2: 'Deux erreurs !' },
    liste: PROBLEMES,
    tirer: function (numero, alea, partie) { return MEP.grandeurs.tirer(exo, numero - 1, alea, partie); },
    verifier: function (q, r) { return MEP.grandeurs.verifier(exo, q, r); },
    fautes: function (q, r) { return MEP.grandeurs.fautes(exo, q, r); },
    solution: function (q) { return MEP.grandeurs.solution(exo, q); },
    explication: function (q) { return MEP.grandeurs.explication(exo, q); },
    consigne: function (q, champ) { return MEP.grandeurs.consigne(exo, q, champ); },
    exemples: function (q) { return MEP.grandeurs.exemples(exo, q); },
    saisie: function (q) { return MEP.grandeurs.saisie(exo, q); },
    regles: function (zone) { MEP.grandeurs.regles(zone); },
    aide: function (zone) {
      const p = MEP.problemes6N5.p, liste = MEP.problemes6N5.liste;
      zone.append(p('À savoir : 1 h = 60 min, 1 min = 60 s et 1 h = 3 600 s.'), p('Exemple 1 : écrire 2 h 25 min en minutes.'), liste(['2 h = 2 × 60 min = 120 min.', '120 + 25 = 145, donc 2 h 25 min = 145 min.']),
        p('Exemple 2 : écrire 200 min en heures et minutes.'), liste(['Dans 200, il y a 3 fois 60 : 3 × 60 = 180.', 'Il reste 200 − 180 = 20, donc 200 min = 3 h 20 min.']), p('Avec la calculatrice, 200 ÷ 60 donne 3,333… : garde seulement le nombre entier d’heures, puis calcule ce qui reste.'));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
