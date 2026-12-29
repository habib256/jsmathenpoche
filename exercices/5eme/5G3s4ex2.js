/*
 * 5G3s4ex2.js — « Parallélogrammes (règle et équerre) »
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
      id: '5G3s4ex2',
      titre: 'Parallélogrammes (règle et équerre)',
      // Trois noms parmi les cinq premières variantes, deux parmi les suivantes, comme l'original.
      preparer: function (alea) { return alea.melange([0, 1, 2, 3, 4]).slice(0, 3).concat(alea.melange([6, 7, 8, 9]).slice(0, 2)); },
      // Questions 1 et 2 : une parallèle est tracée, l'autre se trace avec la règle et l'équerre ; ensuite, le compas.
      tirer: function (numero, alea, partie) {
        const q = C.tirer(alea, C.UN[partie.serie[numero - 1]], C.suite(alea, 4));
        return Object.assign(q, { tour: C.tour(q.nom, q.manque[0], alea.entier(0, 1)), cotes: numero < 4, aide: numero < 3 ? 'd' : '', outils: numero < 3 ? ['regle', 'requerre'] : ['regle', 'compas'] });
      },
      etapes: function (q) { return q.aide ? C.etapesParallele(q) : C.etapesCompas(q); },
      consigne: function (q) {
        const t = q.tour;
        return 'Place le point ' + q.manque[0] + ' pour que le quadrilatère ' + q.nom + ' soit un parallélogramme. ' + (q.aide ? 'La droite (d) est parallèle au côté [' + t[1] + t[2] + ']. Utilise la règle et l’équerre.' : 'Utilise le compas.');
      },
      explication: function (q) { return q.aide ? 'Les côtés opposés d’un parallélogramme sont parallèles : ' + q.manque[0] + ' est au croisement de deux parallèles aux côtés donnés.' : 'Les côtés opposés d’un parallélogramme ont la même longueur : ' + q.manque[0] + ' est au croisement de deux arcs de cercle.'; },
      aide: function (zone) {
        C.dessin(zone, 'Parallélogramme EFGH : G est au croisement de deux parallèles', { segments: ['EF', 'EH'], tirets: ['FG', 'GH'] });
        MEP.g3.liseAide(zone, 'Exemple : E, F et H sont donnés. On cherche G pour que EFGH soit un parallélogramme.', ['Repère le contour : E, F, G, H. Les côtés opposés sont [EF] et [GH], [FG] et [EH].', 'Avec la règle et l’équerre : trace la parallèle à (EH) passant par F, et la parallèle à (EF) passant par H. G est au croisement.', 'Avec le compas : trace un arc de centre H et de rayon EF, puis un arc de centre F et de rayon EH. G est au croisement, du bon côté.'],
          'La règle et l’équerre sont réunies : pose un côté de l’équerre sur le côté donné, puis fais-la coulisser le long de la règle jusqu’au point.');
      }
    });
  };

  if (typeof module !== 'undefined') module.exports = definir();
  else ['6G2figures', '6G2tracer', '6G3figures', '6G3construire', '6G3modeles', '5G3s4construire'].reduce(function (avant, f) { return avant.then(function () { return MEP.charger('exercices/communs/' + f + '.js'); }); }, Promise.resolve()).then(function () { MEP.lancer(definir()); });
})(typeof window !== 'undefined' ? window : global);
// Pour les tests : exercices/communs/6G2figures.js, exercices/communs/6G2tracer.js, exercices/communs/6G3figures.js, exercices/communs/6G3construire.js, exercices/communs/6G3modeles.js, exercices/communs/5G3s4construire.js
