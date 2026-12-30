/*
 * 4G5s4ex5.js — « Volume et cône (en deux temps) »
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
    id: '4G5s4ex5',
    titre: 'Volume et cône (en deux temps)',
    questions: 5,
    essais: 2,
    modules: ['champs', 'deroulement', 'nombres', 'nombres-reels', 'formules', 'figures', 'solides', 'exercices/communs/4G5s4volumes'],
    outils: ['calculatrice-scientifique'],
    calculatrice: { avec: ['π', '²', '√'] },
    note: 'dernier',
    remarques: { vide: 'Il faut saisir une réponse !' },
    // 1 : volume exact décimal ; 2 : exact non décimal ; 3 : arrondi à l'unité ; 4 : deux unités ; 5 : capacité.
    tirer: function (numero, alea) { return MEP.volumes4G5.tirerCone(numero, alea); },
    consigne: function (q) { return MEP.volumes4G5.enonceCone(q); },
    figure: function (q, zone) { MEP.volumes4G5.figureCone(q, zone); },
    temps: function (q) {
      const V = MEP.volumes4G5;
      return [V.tempsAire({ attendu: q.r * q.r + 'π', explication: V.explicationAireCone(q) }), V.tempsVolume({ q: q, nom: 'ce cône', explication: V.explicationCone(q, ['Volume = aire de la base × hauteur ÷ 3.']) })];
    },
    aide: function (zone) { MEP.volumes4G5.aideVolume(zone, 'cone'); }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
