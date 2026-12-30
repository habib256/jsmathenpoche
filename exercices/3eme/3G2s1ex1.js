/*
 * 3G2s1ex1.js — « Reconnaître dans le triangle rectangle »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;

  const cotes = function (q) { const l = q.l; return [l[0] + l[1], l[1] + l[2], l[0] + l[2]]; };
  const meme = function (q, s) { return cotes(q).filter(function (c) { return MEP.g3.memesLettres(c, s); })[0]; };

  const exo = {
    id: '3G2s1ex1',
    titre: 'Reconnaître dans le triangle rectangle',
    essais: 1,
    modules: ['nombres', 'figures', 'champs', 'exercices/communs/6G3figures', 'exercices/communs/4G1commun', 'exercices/communs/4G4s1triangles', 'exercices/communs/3G2s1trigo'],
    remarques: { vide: 'Il faut choisir un côté !', ecriture: 'Il faut choisir un côté !', double: 'Il faut choisir un côté !' },
    get messages() { return MEP.trigo3G2.messagesCote; },
    solution: function (q) { return meme(q, MEP.trigo3G2.nomCote(q, q.cherche)); },
    autresJustes: function () { return []; },
    exemples: function (q) { return MEP.trigo3G2.vocabulaire.exemples(q).filter(function (e) { return e[1] !== 'ecriture' && e[1] !== 'double'; }).map(function (e) { return [meme(q, e[0]), e[1]]; }); },
    consigne: function (q) { const G = MEP.g44; return [MEP.g3.phrase('Dans le triangle ' + G.triangle(q) + ' rectangle en ' + q.l[q.droit] + ', touche'), MEP.g3.phrase(MEP.trigo3G2.phraseCote(q.cherche, G.nomAngle(q)) + '.')]; },
    saisie: [],
    figure: function (q, zone) {
      const f = MEP.g44.figure(q), t = MEP.g41.toucher(zone, { titre: MEP.g44.titre(q), figure: f, segments: cotes(q), invite: 'Touche un côté du triangle.' });
      return { lire: t.lire, bloquer: t.bloquer, corriger: function () { t.corriger([exo.solution(q)]); } };
    }
  };
  // Les autres fonctions sont communes à plusieurs exercices : voir exercices/communs/3G2s1trigo.js.
  ['tirer', 'verifier', 'explication', 'aide'].forEach(function (nom) {
    exo[nom] = function () { return MEP.trigo3G2.vocabulaire[nom].apply(exo, arguments); };
  });

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
