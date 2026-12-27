/*
 * 6G4s1ex8.js — « Donner le nom de l’angle »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;

  const FIGURES = ['secantes', 'secantes', 'secantes', 'etoile', 'etoile', 'etoile', 'etoile', 'triangle', 'triangle', 'triangle']; // une par question

  const exo = {
    id: '6G4s1ex8',
    titre: 'Donner le nom de l’angle',
    essais: 2,
    modules: ['figures', 'champs', 'exercices/communs/6G4figures'],
    remarques: { vide: 'Il faut saisir trois noms d’angles !', incomplet: 'Ta réponse est incomplète !' },
    messages: {
      notation: 'Notation incorrecte : le nom d’un angle s’écrit avec trois lettres.',
      deux: 'Deux réponses justes !', une: 'Une réponse juste !', faux: 'Faux !'
    },
    tirer: function (numero, alea) { return MEP.figuresAngles.nommer.tirer(FIGURES[numero - 1], alea); },
    verifier: function (q, r) { return MEP.figuresAngles.nommer.verifier(q, r); },
    fautes: function (q, r) { return MEP.figuresAngles.nommer.fautes(q, r); },
    solution: function (q) { return MEP.figuresAngles.nommer.solution(q); },
    autresJustes: function (q) { return MEP.figuresAngles.nommer.autresJustes(q); },
    exemples: function (q) { return MEP.figuresAngles.nommer.exemples(q); },
    explication: function (q) { return MEP.figuresAngles.nommer.explication(q); },
    saisie: {
      type: 'champs', max: 5, majuscules: true, accepte: /^[A-Z]$/,
      touches: function (q) { return q.lettres.slice().sort(); },
      montrer: function (t) { return MEP.chapeau(t); },
      champs: { n1: { etiquette: 'Nom de l’angle 1' }, n2: { etiquette: 'Nom de l’angle 2' }, n3: { etiquette: 'Nom de l’angle 3' } }
    },
    consigne: function (q, champ) {
      const h = MEP.html, F = MEP.figuresAngles;
      return [h('p', {}, 'Écris le nom de chaque angle marqué.')].concat(['n1', 'n2', 'n3'].map(function (n, i) {
        return h('div', { style: 'margin:8px 0' }, [F.pastille(i), ' ', champ(n)]);
      }));
    },
    figure: function (q, zone) {
      const F = MEP.figuresAngles;
      F.dessiner(zone, q.figure, q.lettres, { secteurs: F.secteursNumerotes(q) });
      return { lire: F.nommer.lire(q) };
    },
    aide: function (zone) { MEP.figuresAngles.aideNoms(zone); }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
