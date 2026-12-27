/*
 * 6G2s1ex1.js — « Droites visiblement perpendiculaires »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const COMMUNS = ['exercices/communs/6G2figures', 'exercices/communs/6G2couleurs']; // chargés avant l'exercice, qui s'en sert dès sa définition

  const definir = function () {
    const MODULES = ['figures'].concat(COMMUNS);
    const exo = {
      id: '6G2s1ex1',
      titre: 'Droites visiblement perpendiculaires',
      aide: function (zone) {
        const h = MEP.html;
        MEP.g2.schemaPositions(zone, ['sécantes', 'perpendiculaires']);
        zone.append(h('p', {}, 'Deux droites sécantes se coupent en un point.'),
          h('p', {}, 'Deux droites perpendiculaires se coupent en formant un angle droit : elles sont sécantes, mais pas n’importe comment.'),
          h('p', {}, 'Imagine le coin de ton équerre posé là où les droites se coupent. S’il remplit exactement l’espace entre les deux droites, elles sont perpendiculaires.'));
        exo.regles(zone);
      }
    };
    // Une ligne par question ; « perp » : une paire à trouver ; « par » : deux parallèles, pour vérifier que l'on ne confond pas.
    // Une même classe donne une même direction ; deux classes différentes ne sont jamais proches d'un angle droit.
    const S = 'seul';
    Object.assign(exo, MEP.g2.exerciceCouleurs({ relation: 'perp', mot: 'perpendiculaires', modulo: 90, questions: [
      { groupes: [['perp', 0], [S, 1]], classes: 2, long: 330, depart: 0 },
      { groupes: [['perp', 0], [S, 1]], classes: 2, long: 330 },
      { groupes: [['perp', 0], [S, 0]], classes: 2, long: 300 },
      { groupes: [['perp', 0], ['par', 1]], classes: 2, long: 300 },
      { groupes: [['perp', 0], [S, 1], [S, 2]], classes: 3, long: 300 },
      { groupes: [['perp', 0], ['perp', 1], [S, 2]], classes: 3, long: 270 },
      { groupes: [['perp', 0], ['perp', 1], ['par', 2]], classes: 3, long: 260 },
      { groupes: [['perp', 0], ['perp', 1], ['perp', 2], [S, 3]], classes: 4, long: 240 },
      { groupes: [['perp', 0], ['perp', 1], ['perp', 2], ['par', 3]], classes: 4, long: 230 },
      { groupes: [['perp', 0], ['perp', 1], ['perp', 2], ['perp', 3]], classes: 4, long: 230 }
    ] }, exo));
    return exo;
  };

  if (typeof module !== 'undefined') module.exports = definir();
  else COMMUNS.reduce(function (avant, f) { return avant.then(function () { return MEP.charger(f + '.js'); }); }, Promise.resolve()).then(function () { MEP.lancer(definir()); });
})(typeof window !== 'undefined' ? window : global);
