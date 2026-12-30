/*
 * 4G5s1ex8.js — « Faces, arêtes, sommets dans un cube (bis) »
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
    id: '4G5s1ex8',
    titre: 'Faces, arêtes, sommets dans un cube (bis)',
    questions: 5,
    essais: 2,
    modules: ['solides', 'nombres', 'champs', 'deroulement', 'tableaux', 'exercices/communs/4G5s1compter'],
    remarques: { vide: 'Tu dois compléter toutes les zones de saisie !' },
    messages: {
      faux: 'Faux !',
      croise: 'Pour nommer la base, écris ses sommets dans l’ordre, en suivant ses côtés !',
      laterale: 'C’est bien une face de la pyramide, mais une face latérale, pas sa base !',
      correspond: 'Le sommet que tu as nommé ne correspond pas à la base que tu as choisie !'
    },
    preparer: function (alea) { return MEP.compter4G5.preparerCube(alea, 2); },
    tirer: function (numero, alea, partie) { return MEP.compter4G5.tirerCube(alea, partie.serie[numero - 1]); },
    solide: function (q) { return MEP.compter4G5.solideCube(q); },
    verifier: function (q, r) { return MEP.compter4G5.verifier(exo.solide(q), r); },
    fautes: function (q, r) { return MEP.compter4G5.fautes(exo.solide(q), r); },
    solution: function (q) { return MEP.compter4G5.bon(exo.solide(q)); },
    autresJustes: function (q) { return MEP.compter4G5.autresJustes(exo.solide(q)); },
    exemples: function (q) { return MEP.compter4G5.exemples(exo.solide(q)); },
    explication: function (q) { return MEP.compter4G5.explication(exo.solide(q)); },
    consigne: function (q, champ) { return MEP.compter4G5.consigne(exo.solide(q), champ, true); },
    saisie: function (q) { return MEP.compter4G5.saisie(exo.solide(q)); },
    figure: function (q, zone) { MEP.creerSolideTournant(zone, MEP.compter4G5.dessinCube(q, true)); },
    aide: function (zone) { MEP.compter4G5.aide(zone); }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
