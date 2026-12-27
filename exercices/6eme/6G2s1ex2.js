/*
 * 6G2s1ex2.js — « Droites visiblement parallèles »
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
      id: '6G2s1ex2',
      titre: 'Droites visiblement parallèles',
      aide: function (zone) {
        const h = MEP.html;
        MEP.g2.schemaPositions(zone, ['parallèles', 'sécantes']);
        zone.append(h('p', {}, 'Deux droites parallèles ne se coupent pas, même si on les prolonge très loin.'),
          h('p', {}, 'Attention : deux droites peuvent se couper en dehors du dessin. Imagine que tu les prolonges : si elles se rapprochent, elles ne sont pas parallèles.'),
          h('p', {}, 'L’écart entre deux droites parallèles est le même partout, comme entre deux rails.'));
        exo.regles(zone);
      }
    };
    const S = 'seul';
    Object.assign(exo, MEP.g2.exerciceCouleurs({ relation: 'par', mot: 'parallèles', modulo: 180, questions: [
      { groupes: [['par', 0], [S, 1]], classes: 3, long: 300 },
      { groupes: [['par', 0], [S, 1]], classes: 2, long: 300, depart: 0 },
      { groupes: [['par', 0], [S, 1], [S, 2]], classes: 4, long: 300 },
      { groupes: [['par', 0], [S, 1], [S, 2]], classes: 3, long: 300 },
      { groupes: [['par', 0], [S, 1], [S, 2], [S, 3]], classes: 5, long: 280 },
      { groupes: [['par', 0], ['par', 1], [S, 2], [S, 3]], classes: 5, long: 260 },
      { groupes: [['par', 0], ['par', 1], [S, 2], [S, 3]], classes: 6, long: 250 },
      { groupes: [['par', 0], ['par', 1], ['par', 2], [S, 3]], classes: 6, long: 230 },
      { groupes: [['par', 0], ['par', 1], ['par', 2], [S, 3], [S, 4]], classes: 7, long: 220 },
      { groupes: [['par', 0], ['par', 1], ['par', 2], ['par', 3], [S, 4], [S, 5]], classes: 7, long: 200 }
    ] }, exo));
    return exo;
  };

  if (typeof module !== 'undefined') module.exports = definir();
  else COMMUNS.reduce(function (avant, f) { return avant.then(function () { return MEP.charger(f + '.js'); }); }, Promise.resolve()).then(function () { MEP.lancer(definir()); });
})(typeof window !== 'undefined' ? window : global);
