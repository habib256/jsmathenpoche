/*
 * 6G0s1ex3.js — « L’équerre »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  if (typeof module !== 'undefined' && !(racine.MEP && racine.MEP.priseEnMain)) {
    ['moteur', 'figures', 'rapporteur', 'instruments'].forEach(function (f) { require('../../' + f + '.js'); });
  }
  const MEP = racine.MEP;

  // Construit après le chargement des instruments.
  const definir = function () {
    const geo = MEP.geo;

    const exo = MEP.priseEnMain({
      id: '6G0s1ex3', titre: 'L’équerre', instrument: 'equerre', article: 'l’équerre',
      messages: { sommet: 'Le coin de l’angle droit de l’équerre n’est pas sur le sommet de l’angle !', cotes: 'Les côtés de l’angle droit de l’équerre ne recouvrent pas les côtés de l’angle !' },
      poser: function (numero, alea) { return { x: alea.entier(230, 460), y: numero === 4 ? 235 : 290, rotation: numero === 4 ? alea.signe() * alea.entier(15, 80) : 0 }; },
      cinquieme: {
        // Angle droit de sommet S : côtés de directions cap et cap - 90, comme l'équerre.
        tirer: function (alea) { return { S: [360, 215], cap: alea.entier(5, 175) * alea.signe() }; },
        consigne: 'Place l’équerre pour vérifier si cet angle est un angle droit.',
        options: function (q) {
          return { objets: [{ type: 'demi-droite', a: q.S, b: geo.polaire(q.S, 150, q.cap) }, { type: 'demi-droite', a: q.S, b: geo.polaire(q.S, 150, q.cap - 90) }] };
        },
        verifier: function (q, r) {
          const e = r.instruments.equerre;
          if (!e.visible) return 'cache';
          if (!geo.poseJuste(e, { x: q.S[0], y: q.S[1] })) return 'sommet';
          return Math.abs(geo.ecartAngle(e.rotation, q.cap)) <= geo.TOL.poseAngle ? 'juste' : 'cotes';
        },
        etapes: function (q) {
          return [
            { texte: 'Le coin de l’angle droit de l’équerre va sur le sommet de l’angle.', instruments: { equerre: { x: q.S[0], y: q.S[1] } } },
            { texte: 'L’équerre pivote : ses deux côtés recouvrent les deux côtés de l’angle. Cet angle est droit.', instruments: { equerre: { rotation: MEP.normaliser(q.cap) } } }
          ];
        },
        explication: 'Les deux côtés de l’angle droit de l’équerre coïncident avec les côtés de l’angle : c’est un angle droit.'
      },
      aide: [
        'Touche le bouton « Équerre » pour la montrer ; touche-le à nouveau pour la ranger. Un cadre épais entoure le bouton de l’outil choisi.',
        'Fais glisser l’équerre avec le doigt. Si elle est assez proche de la cible, sa position est affinée.',
        'Tourne-la avec la poignée ronde, ou avec les boutons de 1° et de 10°. Elle pivote autour du coin de son angle droit, marqué d’un petit carré.',
        'Les flèches la déplacent un tout petit peu à la fois.',
        'Pour vérifier un angle droit : place le coin marqué sur le sommet, puis tourne l’équerre pour voir si ses deux côtés coïncident avec les côtés de l’angle.'
      ]
    });

    return exo;
  };
  if (typeof module !== 'undefined') module.exports = definir();
  else {
    ['figures', 'rapporteur', 'instruments'].reduce(function (avant, f) {
      return avant.then(function () { return MEP.charger(f + '.js'); });
    }, Promise.resolve()).then(function () { MEP.lancer(definir()); });
  }
})(typeof window !== 'undefined' ? window : global);
