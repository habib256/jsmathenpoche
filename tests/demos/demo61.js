/*
 * tests/demos/demo61.js — calculatrice réduite aux touches utiles (π et carré)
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
    id: 'demo61',
    titre: 'Calculatrice avec π et le carré',
    questions: 5,
    essais: 2,
    modules: ['nombres-reels'],
    outils: ['calculatrice-scientifique'],
    calculatrice: { avec: ['π', '²'] },
    remarques: { vide: 'Il faut donner une réponse !', ecriture: 'Ton nombre est mal écrit !' },
    messages: { faux: 'Faux !', diametre: 'Tu as pris le diamètre au lieu du rayon !' },
    tirer: function (numero, alea) { return { r: alea.entier(2, 12) }; },
    verifier: function (q, r) {
      const lu = MEP.lireNombre(r), aire = function (x) { return MEP.arrondiReel('π×' + x + '²', 1); };
      if (lu.code === 'vide') return 'vide';
      if (!lu.valeur) return 'ecriture';
      return lu.valeur.egale(aire(q.r)) ? 'juste' : lu.valeur.egale(aire(2 * q.r)) ? 'diametre' : 'faux';
    },
    solution: function (q) { return MEP.saisi(MEP.arrondiReel('π×' + q.r + '²', 1)); },
    explication: function (q) { return ['L’aire est ', MEP.formule('π×' + q.r + '²'), ' cm², soit environ ' + exo.solution(q) + ' cm².']; },
    consigne: function (q) { return 'Un disque a un rayon de ' + q.r + ' cm. Son aire, arrondie au dixième, est {reponse} cm².'; },
    saisie: { type: 'champs', touches: '1234567890'.split('').concat(',', ' '), max: 8 },
    exemples: function (q) { return [[MEP.saisi(MEP.arrondiReel('π×' + 2 * q.r + '²', 1)), 'diametre']]; },
    aide: function (zone) { zone.append(MEP.html('p', {}, ['L’aire d’un disque de rayon r est ', MEP.formule('π×r²'), '. Pour un rayon de 20 cm : ', MEP.formule('π×20² ≈ 1256,6'), '.'])); }
  };
  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
