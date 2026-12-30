/*
 * 4G4s1ex4.js — « Nommer dans le triangle rectangle »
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
    id: '4G4s1ex4',
    titre: 'Nommer dans le triangle rectangle',
    essais: 1,
    modules: ['nombres', 'figures', 'champs', 'exercices/communs/6G3figures', 'exercices/communs/4G1commun', 'exercices/communs/4G4s1triangles'],
    get remarques() { return MEP.g44.remarques; },
    get messages() { return MEP.g44.messages; },
    tirer: function (numero, alea) { return MEP.g44.vocabulaire(numero, alea); },
    verifier: function (q, r) { return MEP.g44.jugerCote(q, r); },
    solution: function (q) { return '[' + MEP.g44.cherche(q) + ']'; },
    autresJustes: function (q) { return MEP.g3.autresNoms([MEP.g44.cherche(q)]); },
    exemples: function (q) {
      const G = MEP.g44, k = function (s) { return '[' + s + ']'; };
      return [[G.cherche(q), 'ecriture'], [k(q.l[0] + q.l[0]), 'double']].concat(q.hyp ? [[k(G.adjacent(q)), 'droit']] : [[k(G.hypotenuse(q)), 'hyp'], [k(G.oppose(q)), 'oppose']]);
    },
    consigne: function (q, champ) { return [MEP.g44.demande(q, 'Nomme ', ' du triangle ' + MEP.g44.triangle(q) + ', rectangle en ' + q.l[q.droit] + '.'), MEP.html('p', {}, ['Réponse : ', champ('reponse')])]; },
    saisie: { type: 'champs', touches: function (q) { return q.l.slice().sort().concat('[', ']'); }, max: 4, majuscules: true },
    figure: function (q, zone) { MEP.g44.dessiner(zone, q); },
    explication: function (q) { return MEP.g44.expliquer(q); },
    aide: function (zone) { MEP.g44.aideHypotenuse(zone); MEP.g44.aideAdjacent(zone); zone.append(MEP.html('p', {}, 'Un côté est un segment : son nom s’écrit entre crochets.')); }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
