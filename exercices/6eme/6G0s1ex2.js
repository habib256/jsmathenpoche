/*
 * 6G0s1ex2.js — « La règle »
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
      id: '6G0s1ex2', titre: 'La règle', instrument: 'regle', article: 'la règle',
      messages: { zero: 'Le zéro de la règle n’est ni sur A ni sur B !', aligne: 'Le bord de la règle ne passe pas par l’autre point !' },
      poser: function (numero, alea) { return { x: alea.entier(60, 200), y: 170, rotation: numero === 4 ? alea.signe() * alea.entier(3, 10) : 0 }; },
      cinquieme: {
        tirer: function (alea) {
          const A = [alea.entier(80, 220), 180];
          return { A: A, B: geo.polaire(A, alea.entier(100, 400), alea.entier(-10, 10)) };
        },
        consigne: 'Place la règle pour mesurer le segment [AB].',
        options: function (q) {
          return { objets: [{ type: 'segment', a: q.A, b: q.B }, { type: 'point', p: q.A, nom: 'A', lettre: [-14, -14] }, { type: 'point', p: q.B, nom: 'B', lettre: [14, -14] }] };
        },
        verifier: function (q, r) {
          const e = r.instruments.regle;
          if (!e.visible) return 'cache';
          const surA = geo.poseJuste(e, { x: q.A[0], y: q.A[1] }), surB = geo.poseJuste(e, { x: q.B[0], y: q.B[1] });
          if (!surA && !surB) return 'zero';
          const cap = surA ? geo.cap(q.A, q.B) : geo.cap(q.B, q.A);
          return Math.abs(geo.ecartAngle(e.rotation, cap)) <= geo.TOL.poseAngle ? 'juste' : 'aligne';
        },
        etapes: function (q) {
          return [
            { texte: 'Le zéro de la règle va sur le point A.', instruments: { regle: { x: q.A[0], y: q.A[1] } } },
            { texte: 'La règle pivote autour de A jusqu’à ce que son bord passe par B. On lit la longueur en face de B.', instruments: { regle: { rotation: geo.cap(q.A, q.B) } } }
          ];
        },
        explication: 'Le zéro est sur une extrémité et le bord gradué passe par l’autre extrémité.'
      },
      aide: [
        'Touche le bouton « Règle » pour la montrer ; touche-le à nouveau pour la ranger. Un cadre épais entoure le bouton de l’outil choisi.',
        'Fais glisser la règle avec le doigt. Si elle est assez proche de la cible, sa position est affinée.',
        'Tourne-la avec une poignée ronde, ou avec les boutons de 1° et de 10°. Elle pivote autour de son zéro.',
        'Les flèches la déplacent un tout petit peu à la fois.',
        'Pour mesurer un segment : place le zéro de la règle sur une extrémité, puis fais pivoter la règle jusqu’à ce que son bord rencontre l’autre extrémité.'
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
