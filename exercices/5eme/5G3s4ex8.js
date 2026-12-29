/*
 * 5G3s4ex8.js — « Le quatrième sommet, au compas »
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
    const C = MEP.g5c, G = MEP.g3;
    return C.construire({
      id: '5G3s4ex8',
      titre: 'Le quatrième sommet, au compas',
      preparer: function (alea) { return alea.melange(['1', '2', '3', '4']).concat(alea.parmi(1, ['1', '2', '3', '4'])); }, // chaque sommet manque au moins une fois
      // Questions 1 et 2 : deux côtés et une parallèle sont tracés ; ensuite, trois points seulement.
      tirer: function (numero, alea, partie) {
        const q = C.tirer(alea, ['1234', partie.serie[numero - 1]], G.lettres(alea, 4, 4));
        return Object.assign(q, { tour: C.tour(q.nom, q.manque[0], alea.entier(0, 1)), cotes: numero < 3, aide: numero < 3 ? 'd' : '', tracer: true, outils: ['regle', 'compas'] });
      },
      etapes: C.etapesCompas,
      consigne: function (q) {
        const t = q.tour;
        return [MEP.html('p', {}, 'Construis le point ' + q.manque[0] + ' pour que le quadrilatère ' + q.nom + ' soit un parallélogramme, puis trace le quadrilatère ' + q.nom + '.')].concat(q.aide ? [MEP.html('p', {}, 'La droite (d) est parallèle au côté [' + t[1] + t[2] + '].')] : []);
      },
      explication: function (q) {
        const t = q.tour;
        return q.aide ? 'Le cercle de centre ' + t[0] + ' et de rayon ' + t[1] + t[2] + ' coupe (d) en deux points : ' + t[3] + ' est celui qui donne le quadrilatère ' + q.nom + ', dans l’ordre des lettres.'
          : t[3] + ' est l’un des deux points communs au cercle de centre ' + t[0] + ' et de rayon ' + t[1] + t[2] + ', et au cercle de centre ' + t[2] + ' et de rayon ' + t[1] + t[0] + '.';
      },
      aide: C.aideCompas
    });
  };

  if (typeof module !== 'undefined') module.exports = definir();
  else ['6G2figures', '6G2tracer', '6G3figures', '6G3construire', '6G3modeles', '5G3s4construire'].reduce(function (avant, f) { return avant.then(function () { return MEP.charger('exercices/communs/' + f + '.js'); }); }, Promise.resolve()).then(function () { MEP.lancer(definir()); });
})(typeof window !== 'undefined' ? window : global);
// Pour les tests : exercices/communs/6G2figures.js, exercices/communs/6G2tracer.js, exercices/communs/6G3figures.js, exercices/communs/6G3construire.js, exercices/communs/6G3modeles.js, exercices/communs/5G3s4construire.js
