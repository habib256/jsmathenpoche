/*
 * 6G0s1ex6.js — « Le compas »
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
      id: '6G0s1ex6', titre: 'Le compas', instrument: 'compas', article: 'le compas',
      messages: { centre: 'La pointe du compas n’est pas sur le point O !', rayon: 'L’écartement du compas ne va pas de O à A !', court: 'L’arc est bien placé, mais il ne passe pas par A : prolonge-le !', rien: 'Il n’y a pas encore d’arc !' },
      plan: { instruments: { compas: { visible: false, x: 90, y: 330, rotation: 0, ecart: 60 } } },
      poser: function (numero, alea) { return { x: alea.entier(260, 520), y: 300, rotation: numero === 4 ? alea.entier(20, 60) : 0, ecart: 60 }; },
      cinquieme: {
        tirer: function (alea) {
          const O = [alea.entier(250, 470), alea.entier(200, 260)];
          return { O: O, A: [O[0] + alea.signe() * alea.entier(60, 120), O[1]] };
        },
        consigne: 'Trace un arc de cercle de centre O et qui passe par A.',
        options: function (q) {
          const s = q.A[0] > q.O[0] ? 1 : -1;
          return { outils: ['compas', 'gomme'], objets: [{ type: 'point', p: q.O, nom: 'O', lettre: [-14 * s, 18] }, { type: 'point', p: q.A, nom: 'A', lettre: [16 * s, 18] }] };
        },
        verifier: function (q, r) {
          const R = geo.distance(q.O, q.A), arcs = r.objets.filter(geo.estRond);
          if (!r.instruments.compas.visible && !arcs.length) return 'cache';
          if (!arcs.length) return 'rien';
          const bons = arcs.filter(function (o) { return geo.estArc(o, q.O, R); });
          if (bons.some(function (o) { return geo.surTrace(o, q.A); })) return 'juste';
          if (bons.length) return 'court';
          return arcs.some(function (o) { return geo.distance(o.centre, q.O) <= geo.TOL.centre; }) ? 'rayon' : 'centre';
        },
        etapes: function (q) {
          const R = geo.distance(q.O, q.A), cap = geo.cap(q.O, q.A);
          return [
            { texte: 'La pointe du compas va sur le point O.', instruments: { compas: { x: q.O[0], y: q.O[1] } } },
            { texte: 'On écarte le compas jusqu’à ce que la mine touche le point A.', instruments: { compas: { ecart: R, rotation: MEP.normaliser(cap - 40) } } },
            { texte: 'On tourne le compas : l’arc a pour centre O et passe par A.', objets: [{ type: 'arc', centre: q.O, rayon: R, depart: cap - 40, balayage: 80 }] }
          ];
        },
        explication: 'La pointe est en O et l’écartement du compas est égal à la longueur OA.'
      },
      aide: [
        'Touche le bouton « Compas » pour le montrer ; touche-le à nouveau pour le ranger. Un cadre épais entoure le bouton de l’outil choisi.',
        'Fais glisser le compas par ses branches. Si la pointe est assez proche de la cible, sa position est affinée.',
        'La poignée « écarter » déplace la mine : elle règle l’écartement et la direction, sans tracer.',
        'La poignée « tracer » fait tourner le compas autour de sa pointe en traçant un arc.',
        'Pour tracer un arc de centre O qui passe par A : pose la pointe sur O, amène la mine sur A avec « écarter », puis tourne avec « tracer ».',
        'Aux boutons : « Poser la mine », puis tourne de 1° ou de 10°.'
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
