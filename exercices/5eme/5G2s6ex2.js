/*
 * 5G2s6ex2.js — « Droites remarquables (tracés) »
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
    const NATURE = ['mediatrice', 'bissectrice', 'hauteur', 'mediane', 'hauteur'], NOMS = ['médiatrices', 'bissectrices', 'hauteurs', 'médianes', 'hauteurs'];
    return T.exerciceDroites({
      id: '5G2s6ex2',
      titre: 'Droites remarquables (tracés)',
      nature: 'toutes',
      outilsPlan: ['crayon', 'gomme', 'regle', 'equerre', 'rapporteur', 'requerre', 'compas'],
      modesPlan: ['point', 'droite'],
      tirer: function (numero, alea) { return Object.assign(T.tirerDroites(alea, [0, 1, 2].map(function (i) { return [NATURE[numero - 1], i]; })), { nom: NOMS[numero - 1] }); },
      consigne: function (q) { return 'Trace les trois ' + q.nom + ' du triangle ' + q.noms.join('') + '.'; },
      enPlus: function () { return 'Les trois droites sont concourantes : elles passent par un même point.'; },
      aide: function (zone) {
        T.figures(zone, T.NATURES);
        T.phrases(zone, ['Fais la même construction trois fois : une fois pour chaque côté ou pour chaque sommet.']);
        G.liseAide(zone, '', ['Médiatrice d’un côté : perpendiculaire à ce côté en son milieu (compas, ou règle graduée et équerre).', 'Bissectrice : elle partage l’angle en deux angles de même mesure (compas ou rapporteur).', 'Hauteur : elle passe par un sommet et elle est perpendiculaire au côté opposé (équerre). Elle peut tomber en dehors du triangle.', 'Médiane : elle passe par un sommet et par le milieu du côté opposé (règle graduée).'], 'Pour vérifier : tes trois droites doivent passer par un même point.');
      }
    });
  };

  if (typeof module !== 'undefined') module.exports = definir();
  else COMMUNS.reduce(function (avant, f) { return avant.then(function () { return MEP.charger('exercices/communs/' + f + '.js'); }); }, Promise.resolve()).then(function () { MEP.lancer(definir()); });
})(typeof window !== 'undefined' ? window : global);
// Pour les tests : exercices/communs/6G3figures.js, exercices/communs/6G3construire.js, exercices/communs/6G6construire.js, exercices/communs/5G2figures.js, exercices/communs/5G2droites.js
