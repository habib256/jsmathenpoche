/*
 * 5G3s4ex5.js — « Avec le centre »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;

  const definir = function () {
    const C = MEP.g5c;
    const exo = C.construire({
      id: '5G3s4ex5',
      titre: 'Avec le centre',
      questions: 10,
      tolerance: 10, // celle de l'original
      // Questions 1 à 5 : sur des carreaux de 1 cm ; questions 6 à 10 : sur une feuille blanche, avec les instruments.
      tirer: function (numero, alea) {
        const l = C.suite(alea, 5), q = C.tirer(alea, C.DEUX[(numero - 1) % 5], l, numero < 6 ? C.CARREAUX : C.FEUILLE);
        return Object.assign(q, { carreaux: numero < 6, outils: numero < 6 ? [] : ['regle', 'compas'] });
      },
      etapes: function (q) { return q.carreaux ? C.etapesCarreaux(q) : C.etapesCentre(q); },
      consigne: function (q) { return [MEP.html('p', {}, 'Place les points ' + q.manque.join(' et ') + ' pour que le quadrilatère ' + q.nom + ' soit un parallélogramme de centre ' + q.O + '.'), MEP.html('p', { 'class': 'mode' }, MEP.g3.ordre(q.manque))]; },
      explication: function (q) { return 'Le centre ' + q.O + ' est le milieu des diagonales [' + q.nom[0] + q.nom[2] + '] et [' + q.nom[1] + q.nom[3] + '] : chaque sommet est le symétrique du sommet opposé par rapport à ' + q.O + '.'; },
      aide: function (zone) { C.aideCentre(zone, true); }
    });
    const figure = exo.figure;
    exo.figure = function (q, zone) {
      const f = figure(q, zone), donnees = q.carreaux && zone.querySelector('.calque-donnees');
      if (donnees) { // carreaux imprimés sous la figure
        let d = '';
        for (let x = 0; x <= 720; x += 30) d += 'M' + x + ' 0V420';
        for (let y = 0; y <= 420; y += 30) d += 'M0 ' + y + 'H720';
        donnees.insertBefore(MEP.svg('path', { d: d, fill: 'none', stroke: '#c3d0da', 'stroke-width': 1 }), donnees.firstChild);
      }
      return f;
    };
    return exo;
  };

  if (typeof module !== 'undefined') module.exports = definir();
  else ['6G2figures', '6G2tracer', '6G3figures', '6G3construire', '6G3modeles', '5G3s4construire'].reduce(function (avant, f) { return avant.then(function () { return MEP.charger('exercices/communs/' + f + '.js'); }); }, Promise.resolve()).then(function () { MEP.lancer(definir()); });
})(typeof window !== 'undefined' ? window : global);
// Pour les tests : exercices/communs/6G2figures.js, exercices/communs/6G2tracer.js, exercices/communs/6G3figures.js, exercices/communs/6G3construire.js, exercices/communs/6G3modeles.js, exercices/communs/5G3s4construire.js
