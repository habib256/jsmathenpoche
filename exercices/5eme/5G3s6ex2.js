/*
 * 5G3s6ex2.js — « Démontrer qu’un quadrilatère est un parallélogramme »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const mode = function (n) { return n < 4 ? 'fin' : n < 7 ? 'moitie' : 'tout'; };
  const fiche = function (q) { return MEP.rediger5.fichePreuve(q.n, q.m, q.genre, q.k, mode(q.numero)); };
  const exo = {
    id: '5G3s6ex2',
    titre: 'Démontrer qu’un quadrilatère est un parallélogramme',
    questions: 10,
    essais: 2,
    modules: ['champs', 'deroulement', 'demonstration', 'figures', 'exercices/communs/6G3figures', 'exercices/communs/5G3regler', 'exercices/communs/5G3rediger'],
    // Comme l'original : genres 1 à 4 pour les six premières questions, 1 à 5 ensuite.
    preparer: function (alea) { return alea.melange([1, 2, 3, 4]).slice(0, 3).concat(alea.melange([1, 2, 3, 4]).slice(0, 3), alea.melange([1, 2, 3, 4, 5]).slice(0, 4)); },
    tirer: function (numero, alea, partie) {
      const genre = partie.serie[numero - 1];
      return { numero: numero, genre: genre, n: MEP.rediger5.lettres(alea), m: MEP.rediger5.tirerMesures(alea, genre === 2 ? 2 : 1), k: alea.entier(0, 1) };
    },
    remarques: { vide: 'Il faut compléter la démonstration !', incomplet: 'Ta réponse est incomplète !', ecriture: 'Un nombre est mal écrit !', orthographe: 'Attention à l’orthographe !' },
    messages: { faux: function (q, r) { return MEP.rediger5.message(fiche(q), r); } },
    verifier: function (q, r) { return MEP.rediger5.juger(fiche(q), r).code; },
    fautes: function (q, r) { return MEP.rediger5.juger(fiche(q), r).fautes; },
    solution: function (q) { return Object.assign({}, fiche(q).juste); },
    autresJustes: function (q) { return MEP.rediger5.autres(fiche(q)); },
    exemples: function (q) { return MEP.rediger5.exemples(fiche(q)); },
    explication: function (q) { return fiche(q).dire; },
    consigne: function (q) { return MEP.rediger5.consigne(fiche(q), q.numero < 4 ? 'Complète la propriété et la conclusion.' : 'Complète les données, la propriété et la conclusion.'); },
    saisie: function (q) { return MEP.rediger5.saisie(fiche(q)); },
    figure: function (q, zone, champ) { MEP.rediger5.figure(fiche(q), zone, champ); },
    aide: function (zone) { MEP.rediger5.aide(zone, MEP.rediger5.LIVRE()); }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
