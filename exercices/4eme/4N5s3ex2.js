/*
 * 4N5s3ex2.js — « Ax + b = cx + d »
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
    id: '4N5s3ex2',
    titre: 'Ax + b = cx + d',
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
    // Questions 1 à 5 : signes de a − c et de d − b imposés ; 8 : solution 0 ; 9 : pas de solution ; 10 : tous les nombres.
    tirer: function (numero, alea) {
      const R = MEP.resolution4N5, S = R.somme, x = MEP.ineg.lettre(alea), e = function (min, max) { return alea.entier(min, max); };
      const q = MEP.guide4N5.jusqua(function () {
        const t = { a: e(2, 10), b: e(1, 9), c: e(2, 10), d: e(1, 9) };
        if (numero === 2) { t.a = e(3, 11); t.c = t.a - 1; }
        if (numero === 6) { t.c = t.a + 1; t.d = e(2, 10); }
        if (numero === 7) t.d = 0;
        if (numero === 8) t.d = t.b;
        if (numero === 9) { t.c = t.a; t.d = e(2, 10); }
        if (numero === 10) { t.c = t.a; t.d = t.b; }
        return t;
      }, function (t) {
        return numero === 1 ? t.a > t.c && t.d > t.b : numero === 2 ? t.d > t.b : numero === 3 ? t.a > t.c && t.d < t.b : numero === 4 ? t.a < t.c && t.d > t.b : numero === 5 ? t.a < t.c && t.d < t.b : numero === 6 || numero === 9 ? t.b !== t.d : numero === 10 || t.a !== t.c;
      });
      return { r: { e: S([[q.a, x], [q.b]]) + '=' + (numero === 10 ? S([[q.b], [q.a, x]]) : S([[q.c, x], [q.d]])), s: q.a === q.c ? (q.b === q.d ? 'toutes' : 'aucune') : R.quotient(q.d - q.b, q.a - q.c) } };
    },
    aide: function (zone) {
      MEP.resolution4N5.aide(zone, ['9x+2=4x+17', '6x+1=6x+5', '6x+5=5+6x']);
      zone.append(MEP.ineg.para('Quand l’inconnue disparaît : si l’égalité obtenue est fausse, l’équation n’a pas de solution ; si elle est vraie, tous les nombres sont solutions.'));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
