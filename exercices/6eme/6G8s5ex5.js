/*
 * 6G8s5ex5.js — « Tangram »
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
    id: '6G8s5ex5',
    titre: 'Tangram',
    questions: 1,
    essais: 2,
    modules: ['pieces'],
    remarques: { vide: 'Il faut placer les pièces sur la silhouette !', incomplet: 'Il faut utiliser les sept pièces !' },
    messages: { dehors: 'Une pièce dépasse de la silhouette !', dessus: 'Deux pièces se recouvrent !' },
    tirer: function (numero, alea) { return { figure: MEP.tangram.figure(alea.un(MEP.tangram.noms)) }; },
    verifier: function (q, r) { return MEP.tangram.analyser(q.figure, r).code; }, // toute disposition qui recouvre la silhouette est juste
    fautes: function (q, r) { return MEP.tangram.analyser(q.figure, r).fautes; },
    solution: function (q) { return q.figure.solution; },
    explication: function () { return 'Voici une façon de faire. Il y en a souvent d’autres.'; },
    consigne: function (q) { return 'Reproduis cette silhouette (' + q.figure.nom + ') avec les sept pièces du tangram. Les pièces ne doivent pas se recouvrir.'; },
    saisie: function (q) { return MEP.tangram.saisie(q.figure); },
    figure: function (q, zone, champ) { zone.append(champ('pieces')); },
    aide: function (zone) {
      zone.append(MEP.html('ul', {}, ['Commence par les deux grands triangles : ils occupent à eux seuls la moitié de l’aire.', 'Cherche ensuite les coins de la silhouette : quel angle a chaque pièce ?', 'Deux petits triangles réunis recouvrent exactement le carré, le triangle moyen ou le parallélogramme.', 'Essaie de tourner une pièce, et de retourner le parallélogramme.'].map(function (t) { return MEP.html('li', {}, t); })));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
