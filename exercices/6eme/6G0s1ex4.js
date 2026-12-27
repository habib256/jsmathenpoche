/*
 * 6G0s1ex4.js — « Le rapporteur »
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
      id: '6G0s1ex4', titre: 'Le rapporteur', instrument: 'rapporteur', article: 'le rapporteur',
      messages: { centre: 'Le centre du rapporteur n’est pas sur le sommet de l’angle !', zero: 'Aucun côté de l’angle ne passe par un zéro du rapporteur !', dehors: 'Un côté de l’angle n’est pas sous les graduations : tourne le rapporteur !' },
      poser: function (numero, alea) { return { x: alea.entier(260, 460), y: 270, rotation: numero === 4 ? alea.signe() * alea.entier(5, 20) : 0 }; },
      cinquieme: {
        // Côtés de directions cap et cap - mesure : l'angle est au-dessus du premier côté.
        tirer: function (alea) { return { S: [360, 230], cap: -alea.entier(0, 150), mesure: alea.entier(30, 150) }; },
        consigne: 'Place le rapporteur comme si tu voulais mesurer cet angle.',
        options: function (q) {
          return { objets: [{ type: 'segment', a: q.S, b: geo.polaire(q.S, 215, q.cap) }, { type: 'segment', a: q.S, b: geo.polaire(q.S, 215, q.cap - q.mesure) }] };
        },
        verifier: function (q, r) {
          const e = r.instruments.rapporteur, T = geo.TOL.poseAngle;
          if (!e.visible) return 'cache';
          if (!geo.poseJuste(e, { x: q.S[0], y: q.S[1] })) return 'centre';
          // Un côté sur un zéro et tout l'angle sous les graduations : deux rotations conviennent.
          if (Math.abs(geo.ecartAngle(e.rotation, q.cap)) <= T || Math.abs(geo.ecartAngle(e.rotation, q.cap - q.mesure + 180)) <= T) return 'juste';
          const bas = Math.abs(geo.ecartAngle(e.rotation, q.cap, 180)) <= T || Math.abs(geo.ecartAngle(e.rotation, q.cap - q.mesure, 180)) <= T;
          return bas ? 'dehors' : 'zero';
        },
        etapes: function (q) {
          return [
            { texte: 'Le centre du rapporteur va sur le sommet de l’angle.', instruments: { rapporteur: { x: q.S[0], y: q.S[1] } } },
            { texte: 'Le rapporteur pivote : un côté passe par le zéro, l’autre est sous les graduations.', instruments: { rapporteur: { rotation: MEP.normaliser(q.cap) } } }
          ];
        },
        explication: 'Le centre est sur le sommet, un côté passe par un zéro et l’autre côté passe sous les graduations.'
      },
      aide: [
        'Touche le bouton « Rapporteur » pour le montrer ; touche-le à nouveau pour le ranger. Un cadre épais entoure le bouton de l’outil choisi.',
        'Fais glisser le rapporteur avec le doigt. S’il est assez proche de la cible, sa position est affinée.',
        'Tourne-le avec une poignée ronde, ou avec les boutons de 1° et de 10°. Il pivote autour de son centre.',
        'Les flèches le déplacent un tout petit peu à la fois.',
        'Pour mesurer un angle : place le centre du rapporteur sur le sommet de l’angle, puis fais-le pivoter jusqu’à ce que son zéro coïncide avec l’un des côtés. L’autre côté doit être sous les graduations.'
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
