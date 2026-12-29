/*
 * 5G3s4ex3.js — « Parallélogrammes (compas) »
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
    const C = MEP.g5c;
    return C.construire({
      id: '5G3s4ex3',
      titre: 'Parallélogrammes (compas)',
      // Trois noms parmi les cinq premières variantes, deux parmi les suivantes, comme l'original.
      preparer: function (alea) { return alea.melange([0, 1, 2, 3, 4]).slice(0, 3).concat(alea.melange([6, 7, 8, 9]).slice(0, 2)); },
      // Questions 1 et 2 : deux côtés et une parallèle ; question 3 : deux côtés ; questions 4 et 5 : les points seulement.
      tirer: function (numero, alea, partie) {
        const q = C.tirer(alea, C.UN[partie.serie[numero - 1]], C.suite(alea, 4));
        return Object.assign(q, { tour: C.tour(q.nom, q.manque[0], alea.entier(0, 1)), cotes: numero < 4, aide: numero < 3 ? 'd' : '', outils: ['compas'] });
      },
      etapes: C.etapesCompas,
      consigne: function (q) { return 'Place le point ' + q.manque[0] + ' pour que le quadrilatère ' + q.nom + ' soit un parallélogramme. Utilise le compas.' + (q.aide ? ' La droite (d) est parallèle au côté [' + q.tour[1] + q.tour[2] + '].' : ''); },
      explication: function (q) { return 'Les côtés opposés d’un parallélogramme ont la même longueur : ' + q.tour[0] + q.tour[3] + ' = ' + q.tour[1] + q.tour[2] + ' et ' + q.tour[2] + q.tour[3] + ' = ' + q.tour[1] + q.tour[0] + '.'; },
      aide: C.aideCompas
    });
  };

  if (typeof module !== 'undefined') module.exports = definir();
  else ['6G2figures', '6G2tracer', '6G3figures', '6G3construire', '6G3modeles', '5G3s4construire'].reduce(function (avant, f) { return avant.then(function () { return MEP.charger('exercices/communs/' + f + '.js'); }); }, Promise.resolve()).then(function () { MEP.lancer(definir()); });
})(typeof window !== 'undefined' ? window : global);
// Pour les tests : exercices/communs/6G2figures.js, exercices/communs/6G2tracer.js, exercices/communs/6G3figures.js, exercices/communs/6G3construire.js, exercices/communs/6G3modeles.js, exercices/communs/5G3s4construire.js
