/*
 * 6G3s5ex2.js — « Constructions de triangles quelconques (bis) »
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
    return G.placerSommet({
      id: '6G3s5ex2',
      titre: 'Constructions de triangles quelconques (bis)',
      tirer: function (numero, alea) { return G.tirerTriangle(alea, 40, 99, function () { return 0; }, 355); },
      consigne: function (q) { return 'Place le point C pour que le triangle ABC ait les dimensions données : ' + 'AB = ' + G.cm(q.l.AB, 1) + ', AC = ' + G.cm(q.l.AC, 1) + ' et BC = ' + G.cm(q.l.BC, 1) + '.'; }
    });
  };

  // Les modèles du chapitre sont chargés avant l'exercice, qui s'appuie sur eux.
  if (typeof module !== 'undefined') module.exports = definir();
  else ['6G3figures', '6G3construire', '6G3modeles'].reduce(function (avant, f) { return avant.then(function () { return MEP.charger('exercices/communs/' + f + '.js'); }); }, Promise.resolve()).then(function () { MEP.lancer(definir()); });
})(typeof window !== 'undefined' ? window : global);
// Pour les tests : exercices/communs/6G3figures.js, exercices/communs/6G3construire.js, exercices/communs/6G3modeles.js
