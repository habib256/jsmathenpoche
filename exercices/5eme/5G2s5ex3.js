/*
 * 5G2s5ex3.js — « Hauteurs »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const COMMUNS = ['6G3figures', '6G3construire', '6G6construire', '5G2figures', '5G2droites']; // chargés avant l'exercice, qui s'en sert dès sa définition

  const definir = function () {
    const G = MEP.g3, T = MEP.t5;
    return T.exerciceDroites({
      id: '5G2s5ex3',
      titre: 'Hauteurs',
      nature: 'hauteur',
      outilsPlan: ['crayon', 'gomme', 'regle', 'equerre'],
      tirer: function (numero, alea) { return Object.assign(T.tirerDroites(alea, [['hauteur', [2, 0, 1, 2, 0][numero - 1]]]), { relative: alea.un([true, false]) }); },
      consigne: function (q) { const e = T.elements(q, q.demandes[0][1]); return q.relative ? 'Trace la hauteur relative au côté [' + e.na + e.nb + '].' : 'Trace la hauteur issue du sommet ' + e.ns + '.'; },
      enPlus: function (q) { const e = T.elements(q, q.demandes[0][1]); return 'Ici, la hauteur issue de ' + e.ns + ' est aussi la hauteur relative au côté [' + e.na + e.nb + '].'; },
      aide: function (zone) {
        T.figures(zone, ['hauteur', 'dehors']);
        G.liseAide(zone, T.definition('hauteur'), ['Repère le sommet et le côté opposé. Dans ces exemples, la hauteur issue de G est aussi la hauteur relative au côté [EF].', 'Pose un côté de l’angle droit de l’équerre le long du côté opposé.', 'Fais glisser l’équerre jusqu’à ce que l’autre côté de l’angle droit passe par le sommet, puis trace la droite.'], 'La hauteur peut tomber en dehors du triangle : prolonge alors le côté.');
      }
    });
  };

  if (typeof module !== 'undefined') module.exports = definir();
  else COMMUNS.reduce(function (avant, f) { return avant.then(function () { return MEP.charger('exercices/communs/' + f + '.js'); }); }, Promise.resolve()).then(function () { MEP.lancer(definir()); });
})(typeof window !== 'undefined' ? window : global);
// Pour les tests : exercices/communs/6G3figures.js, exercices/communs/6G3construire.js, exercices/communs/6G6construire.js, exercices/communs/5G2figures.js, exercices/communs/5G2droites.js
