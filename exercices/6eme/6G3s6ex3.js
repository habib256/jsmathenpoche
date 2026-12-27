/*
 * 6G3s6ex3.js — « Constructions de rectangles (bis) »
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
    const G = MEP.g3;
    return G.quatrieme({
      id: '6G3s6ex3',
      titre: 'Constructions de rectangles (bis)',
      nature: 'rectangle',
      outilsPlan: ['crayon', 'gomme', 'compas'],
      modesPlan: ['point', 'segment'],
      tirer: function (numero, alea) { return G.tirerRectangle(alea, numero, function () { return alea.entier(20, 109); }, function () { return alea.entier(15, 59); }); },
      etapes: G.etapesQuatrieme(false),
      explication: function (q) {
        const n = q.nom;
        return 'Les côtés opposés d’un rectangle ont la même longueur : ' + n[0] + n[3] + ' = ' + n[1] + n[2] + ' et ' + n[2] + n[3] + ' = ' + n[1] + n[0] + '.';
      },
      aide: function (zone) {
        G.dessinQuatrieme(zone, false);
        G.liseAide(zone, 'Exemple : E, F et G sont donnés, avec un angle droit en F. On cherche H pour que EFGH soit un rectangle.', ['Les côtés opposés ont la même longueur : EH = FG et GH = FE.', 'Prends l’écartement FG avec le compas, place la pointe en E et trace un arc.', 'Prends l’écartement FE, place la pointe en G et trace un autre arc.', 'H est au croisement des deux arcs.'], G.PRATIQUE);
      }
    });
  };

  // Les modèles du chapitre sont chargés avant l'exercice, qui s'appuie sur eux.
  if (typeof module !== 'undefined') module.exports = definir();
  else ['6G3figures', '6G3construire', '6G3modeles'].reduce(function (avant, f) { return avant.then(function () { return MEP.charger('exercices/communs/' + f + '.js'); }); }, Promise.resolve()).then(function () { MEP.lancer(definir()); });
})(typeof window !== 'undefined' ? window : global);
// Pour les tests : exercices/communs/6G3figures.js, exercices/communs/6G3construire.js, exercices/communs/6G3modeles.js
