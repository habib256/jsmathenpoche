/*
 * 6N1s6ex1.js — « La course aux nombres entiers »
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
    id: '6N1s6ex1',
    titre: 'La course aux nombres entiers',
    questions: 1,
    essais: 1,
    modules: ['figures', 'surface', 'nombres', 'exercices/communs/6N1course'],
    presentation: function (zone) { zone.append(MEP.html('p', {}, MEP.course.consigne), MEP.course.regle(), MEP.html('p', {}, 'Le chrono part quand tu touches « Commencer ».')); },
    remarques: { vide: function () { return MEP.course.remarques.vide; }, incomplet: function (q, r) { return MEP.course.remarques.incomplet(q, r); } },
    messages: { arret: 'Partie arrêtée !' },
    // Chaque nombre est tiré entre 0 et le précédent, moins un.
    tirer: function (numero, alea) {
      let l;
      do { l = [alea.entier(0, 999)]; while (l.length < 10 && l[l.length - 1] > 0) l.push(alea.entier(0, l[l.length - 1] - 1)); } while (l.length < 10);
      return { nombres: l.map(String), places: MEP.course.places(alea) };
    },
    verifier: function (q, reponse) { return MEP.course.verifier(q, reponse); },
    solution: function () { return {}; },
    reponseJuste: function () { return MEP.course.entiere(); },
    explication: function (q) { return MEP.course.explication(q); },
    consigne: function () { return [MEP.html('p', {}, MEP.course.consigne), MEP.course.regle()]; },
    saisie: [],
    figure: function (q, zone) { return MEP.course.figure(q, zone); },
    exemples: function () { return MEP.course.exemples(); },
    aide: function (zone) {
      const h = MEP.html;
      zone.append(h('ul', {}, [
        'Promène d’abord le cercle partout, pour repérer les dix nombres.',
        'Un entier qui a plus de chiffres est plus grand : 1 002 > 987.',
        'Avec autant de chiffres, compare les chiffres un par un, à partir de la gauche : 1 536 > 1 498, car 5 > 4.'
      ].map(function (t) { return h('li', {}, t); })));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
