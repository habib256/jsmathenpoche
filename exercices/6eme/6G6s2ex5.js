/*
 * 6G6s2ex5.js — « Constructions de médiatrices avec équerre et règle graduée »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const COMMUNS = ['exercices/communs/6G6construire']; // chargés avant l'exercice, qui s'en sert dès sa définition

  const definir = function () {
    const exo = {
      id: '6G6s2ex5',
      titre: 'Constructions de médiatrices avec équerre et règle graduée',
      aide: function (zone) {
        const h = MEP.html, s = MEP.svg('svg', { viewBox: '0 0 420 170', 'class': 'schema', role: 'img', 'aria-label': 'Segment [EF] de 6 cm, coupé en son milieu, à angle droit, par une droite' }, zone);
        MEP.trait([110, 100], [310, 100], s);
        MEP.svg('path', { 'class': 'axe', d: 'M210 10L210 165' }, s);
        MEP.svg('path', { 'class': 'trait', d: 'M210 84L226 84L226 100' }, s);
        MEP.croix(110, 100, s); MEP.croix(310, 100, s);
        MEP.lettre(90, 100, 'E', s); MEP.lettre(330, 100, 'F', s); MEP.lettre(160, 124, '3 cm', s); MEP.lettre(260, 124, '3 cm', s);
        zone.append(h('p', {}, 'La médiatrice d’un segment est la droite perpendiculaire à ce segment qui passe par son milieu.'),
          h('ol', {}, ['Mesure le segment avec la règle graduée. Exemple : EF = 6 cm.', 'Divise par 2, puis marque le milieu avec le crayon, en mode « Point ».', 'Pose le coin de l’équerre sur le milieu, un côté de l’angle droit le long du segment.', 'En mode « Droite », trace le long de l’autre côté de l’angle droit.'].map(function (t) { return h('li', {}, t); })));
      }
    };
    return Object.assign(exo, MEP.g6.exerciceMediatrice(exo));
  };

  if (typeof module !== 'undefined') module.exports = definir();
  else COMMUNS.reduce(function (avant, f) { return avant.then(function () { return MEP.charger(f + '.js'); }); }, Promise.resolve()).then(function () { MEP.lancer(definir()); });
})(typeof window !== 'undefined' ? window : global);
