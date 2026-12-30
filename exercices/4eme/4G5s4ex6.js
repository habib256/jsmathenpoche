/*
 * 4G5s4ex6.js — « Volume et pyramides (en deux temps) »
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
    id: '4G5s4ex6',
    titre: 'Volume et pyramides (en deux temps)',
    questions: 5,
    essais: 2,
    modules: ['champs', 'deroulement', 'nombres', 'nombres-reels', 'formules', 'figures', 'solides', 'exercices/communs/4G5s4volumes'],
    outils: ['calculatrice-scientifique'],
    calculatrice: { avec: ['π', '²', '√'] },
    note: 'dernier',
    remarques: { vide: 'Il faut saisir une réponse !' },
    preparer: function (alea) { return { cas: alea.parmi(5, [1, 2, 4, 5, 6, 8]) }; },
    // 1 : volume exact décimal ; 2 : exact non décimal ; 3 : arrondi à l'unité ; 4 : deux unités ; 5 : capacité.
    tirer: function (numero, alea, partie) { return MEP.volumes4G5.tirerPyramide(numero, alea, partie.serie.cas[numero - 1]); },
    consigne: function (q) { return MEP.volumes4G5.enoncePyramide(q); },
    figure: function (q, zone) { const V = MEP.volumes4G5, t = V.dessinerInscrite(zone, q); return { bloquer: function () { V.corrigerInscrite(t, q); } }; }, // à la fin de la question : la hauteur apparaît
    temps: function (q) {
      const V = MEP.volumes4G5, d = V.PYRAMIDES[q.cas];
      return [V.tempsAire({ attendu: V.aire(q), avant: 'Aire(' + d.base + ') =', explication: V.explicationAire(q) }), V.tempsVolume({ q: q, nom: 'la pyramide ' + d.nom, explication: V.explicationPyramide(q, true) })];
    },
    aide: function (zone) { MEP.volumes4G5.aideVolume(zone, 'pyramide'); }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
