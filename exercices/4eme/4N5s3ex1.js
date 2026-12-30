/*
 * 4N5s3ex1.js — « Ax + b = c »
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
    id: '4N5s3ex1',
    titre: 'Ax + b = c',
    essais: 2,
    modules: ['champs', 'choix', 'nombres', 'expressions', 'nombres-reels', 'formules', 'equations', 'fonctions-et-donnees', 'exercices/communs/4N5inegalites', 'exercices/communs/4N5guide', 'exercices/communs/4N5resolution'],
    outils: ['calculatrice'],
    remarques: { vide: 'Il faut choisir une conclusion et compléter la zone de saisie !', incomplet: 'Il faut compléter la zone de saisie !', inacheve: 'Tu n’as pas achevé la résolution avant de conclure : écris les étapes jusqu’à la valeur de l’inconnue !', ligne: 'La dernière ligne de ta résolution est à revoir avant de conclure !',
      ecriture: 'Ta réponse est mal écrite !', zeros: 'Supprime les zéros inutiles !', denominateur_nul: 'Un dénominateur n’est jamais égal à 0 !', non_simplifie: 'Tu n’as pas simplifié la fraction !', denominateur: 'Écris la fraction avec un dénominateur entier et positif !', valeur_exacte: 'Donne la valeur exacte ! Tu peux saisir une fraction en utilisant la touche « / ».' },
    messages: { faux: 'Faux !' },
    verifier: function (q, r) { return MEP.resolution4N5.verifier(q.r, r); },
    fautes: function (q, r) { return MEP.resolution4N5.fautes(q.r, r); },
    solution: function (q) { return MEP.resolution4N5.solution(q.r); },
    explication: function (q) { return MEP.resolution4N5.explication(q.r); },
    exemples: function (q) { return MEP.resolution4N5.exemples(q.r); },
    autresJustes: function (q) { return MEP.resolution4N5.autresJustes(q.r); },
    saisie: function (q) { return MEP.resolution4N5.saisie(q.r); },
    consigne: function (q, champ) { return MEP.resolution4N5.consigne(q.r, champ); },
    figure: function (q, zone, champ) { MEP.resolution4N5.figure(q.r, zone, champ); },
    tirer: function (numero, alea) {
      const J = MEP.guide4N5.jusqua, S = MEP.resolution4N5.somme, e = function (min, max) { return alea.entier(min, max); }, x = MEP.ineg.lettre(alea), n = MEP.guide4N5.n;
      // ax + b = c, sous la forme [termes de gauche, droite, a, b, c]
      const trois = function (si) { return J(function () { return { a: e(2, 20), b: e(1, 99), c: e(1, 99) }; }, si); };
      let q, g, a, b, c;
      if (numero === 1) { a = 1; b = -e(1, 19); c = e(1, 19); }
      else if (numero === 3) { a = 1; b = e(1, 99); c = e(1, 99); g = [[b], [1, x]]; }
      else if (numero === 2 || numero === 4) { q = trois(function (t) { return t.b < 10 * t.a && t.a !== t.b; }); a = numero === 2 ? q.a : -q.a; b = 0; c = q.b; }
      else if (numero === 5) { q = trois(function (t) { return Math.abs(t.c - t.b) < 10 * t.a && t.c - t.b !== t.a && t.b !== t.c; }); a = q.a; b = q.b; c = q.c; }
      else if (numero === 6) { q = trois(function (t) { return Math.abs(t.b - t.c) < 10 * t.a && t.b - t.c !== t.a; }); a = q.a; b = -q.b; c = -q.c; }
      else if (numero === 7) { q = trois(function (t) { return Math.abs(t.a - t.c) < 10 * t.b && t.a - t.c !== t.b && t.b > 1; }); a = -q.b; b = q.a; c = q.c; g = [[b], [a, x]]; }
      else if (numero === 8) { q = trois(function (t) { return t.b < 10 * t.a; }); a = -q.a; b = -q.b; c = 0; }
      else if (numero === 9) { a = -1; b = 1; c = e(2, 20); g = [[1], [-1, x]]; }
      else { q = trois(function (t) { return t.c + t.b < 10 * t.a && t.c + t.b !== t.a; }); a = -q.a; b = q.b; c = -q.c; }
      return { r: { e: S(g || [[a, x], [b]]) + '=' + n(c), s: MEP.resolution4N5.quotient(c - b, a) } };
    },
    aide: function (zone) { MEP.resolution4N5.aide(zone, ['3x+8=2', '7−4x=10']); }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
