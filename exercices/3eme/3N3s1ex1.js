/*
 * 3N3s1ex1.js — « Carrés et calcul mental »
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
    id: '3N3s1ex1',
    titre: 'Carrés et calcul mental',
    modules: ['nombres', 'nombres-reels', 'formules', 'champs', 'choix', 'deroulement', 'exercices/communs/3N3s1racines'],
    remarques: { vide: 'Il faut donner une réponse !', incomplet: 'Il faut compléter toutes les réponses !', ecriture: 'Ce nombre est mal écrit !', zeros: 'Supprime les zéros inutiles !' },
    messages: { faux: 'Faux !' },
    // Dix nombres différents, de 1 à 12 ; les deux formes de question alternent.
    preparer: function (alea) { const n = alea.entier(1, 12), l = []; for (let i = 1; i < 11; i++) l.push((n + i) % 12 + 1); return { l: alea.melange(l), sens: alea.entier(0, 1) }; },
    tirer: function (numero, alea, partie) { return { n: partie.serie.l[numero - 1], direct: numero % 2 === partie.serie.sens }; },
    decrire: function (q) {
      const n = q.n, c = n * n;
      return {
        enonce: ['Complète l’égalité :', q.direct ? '$' + n + '² = {r1}$' : '${r1}² = ' + c + '$'],
        att: { r1: { v: q.direct ? c : n, max: 3, e: q.direct ? 'Carré de ' + n : 'Nombre positif dont le carré est ' + c } },
        cor: [(q.direct ? '$' + n + '² = ' + n + '×' + n + '$' : '$' + c + ' = ' + n + '×' + n + '$') + ' donc $' + n + '² = ' + c + '$.']
      };
    },
    aide: function (zone) {
      MEP.racines3N3.aide(zone, ['Le carré d’un nombre est le produit de ce nombre par lui-même.', 'Exemples : $15² = 15×15 = 225$ et $20² = 20×20 = 400$.',
        'Pour retrouver un nombre positif dont on connaît le carré, cherche dans la table de multiplication un produit de deux facteurs égaux : $225 = 15×15$ donc $225 = 15²$.']);
    }
  };
  // consigne, saisie, verifier, solution… viennent de decrire(q) : voir exercices/communs/3N3s1racines.js.
  ['consigne', 'saisie', 'verifier', 'fautes', 'solution', 'explication', 'autresJustes', 'exemples'].forEach(function (nom) {
    exo[nom] = function (q) { return MEP.racines3N3.temps(exo.decrire(q))[nom].apply(null, arguments); };
  });

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
